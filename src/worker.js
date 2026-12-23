import { DurableObject } from "cloudflare:workers";
import {
  TREASURES,
  TREASURE_MAP,
  PLAYER_PRESETS,
  PUSH_ARROWS,
  shuffle,
  generateBoardAndSpare,
  simulateShift,
  computeReachable,
  chooseBestAIMove,
  chooseBestReachableCell
} from "./engine.js";

const ROOM_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateRoomCode() {
  let code = "";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 4; i++) {
    code += ROOM_CODE_CHARS[bytes[i] % ROOM_CODE_CHARS.length];
  }
  return code;
}

export class LabyrinthRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.room = null;
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_state (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data TEXT NOT NULL
        )
      `);
      const row = this.ctx.storage.sql
        .exec("SELECT data FROM room_state WHERE id = 1")
        .toArray()[0];
      if (row) {
        this.room = JSON.parse(row.data);
      }
    });
  }

  saveState() {
    if (!this.room) return;
    this.ctx.storage.sql.exec(
      "INSERT OR REPLACE INTO room_state (id, data) VALUES (1, ?)",
      JSON.stringify(this.room)
    );
  }

  ensureRoom(roomCode) {
    if (!this.room) {
      this.room = {
        code: roomCode,
        status: "LOBBY", // LOBBY | PLAYING | GAMEOVER
        hostId: null,
        config: {
          aiDiff: "smart",
          cardsMode: "quick"
        },
        players: [], // { id, name, token, isAI, connected, disconnectedAt, color, label, cornerName, startR, startC, r, c, cards, cardIdx, totalCards }
        board: null,
        spare: null,
        currentPlayer: 0,
        phase: "SHIFT", // SHIFT | MOVE
        forbiddenArrowId: null,
        turnCount: 1,
        logs: [],
        winnerId: null,
        pendingAiTarget: null,
        lastMovePath: null,
        lastPushArrow: null
      };
      this.saveState();
    }
    return this.room;
  }

  addLog(text) {
    this.room.logs.unshift(text);
    if (this.room.logs.length > 35) this.room.logs.pop();
  }

  getActiveSocketsForPlayer(playerId, excludeWs = null) {
    return this.ctx.getWebSockets().filter((ws) => {
      if (ws === excludeWs) return false;
      const att = ws.deserializeAttachment();
      return att && att.playerId === playerId;
    });
  }

  syncConnectionFlags() {
    if (!this.room) return;
    const connectedIds = new Set();
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (att && att.playerId !== undefined && att.playerId !== null) {
        connectedIds.add(att.playerId);
      }
    }
    for (const p of this.room.players) {
      if (!p.isAI) {
        p.connected = connectedIds.has(p.id);
      }
    }
  }

  reassignHostIfNeeded() {
    const currentHost = this.room.players.find(
      (p) => p.id === this.room.hostId && !p.isAI && p.connected
    );
    if (currentHost) return;
    const nextHuman = this.room.players.find((p) => !p.isAI && p.connected);
    if (nextHuman) {
      this.room.hostId = nextHuman.id;
    }
  }

  buildPersonalizedPayload(viewerId) {
    const r = this.room;
    const reachableObj = {};
    if (r.status === "PLAYING" && r.phase === "MOVE" && r.board) {
      const cp = r.players[r.currentPlayer];
      if (cp && cp.id === viewerId) {
        const reach = computeReachable(r.board, cp.r, cp.c);
        for (const [k, path] of reach.entries()) {
          reachableObj[k] = path;
        }
      }
    }

    const sanitizedPlayers = r.players.map((p) => {
      const isViewer = p.id === viewerId;
      return {
        id: p.id,
        name: p.name,
        isAI: p.isAI,
        connected: p.isAI ? true : p.connected,
        aiTakeover: !p.isAI && !p.connected,
        color: p.color,
        label: p.label,
        cornerName: p.cornerName,
        startR: p.startR,
        startC: p.startC,
        r: p.r,
        c: p.c,
        cardIdx: p.cardIdx,
        totalCards: p.totalCards,
        currentTargetId:
          isViewer && r.status !== "LOBBY" && p.cardIdx < p.totalCards
            ? p.cards[p.cardIdx]
            : null
      };
    });

    const viewer = r.players.find((p) => p.id === viewerId);

    return {
      type: "state",
      you: viewer
        ? { id: viewer.id, token: viewer.token, name: viewer.name, isHost: r.hostId === viewer.id }
        : null,
      room: {
        code: r.code,
        status: r.status,
        hostId: r.hostId,
        config: r.config,
        players: sanitizedPlayers,
        board: r.board,
        spare: r.spare,
        currentPlayer: r.currentPlayer,
        phase: r.phase,
        forbiddenArrowId: r.forbiddenArrowId,
        turnCount: r.turnCount,
        logs: r.logs,
        winnerId: r.winnerId,
        reachable: reachableObj,
        lastMovePath: r.lastMovePath,
        lastPushArrow: r.lastPushArrow
      }
    };
  }

  broadcast(toast = null) {
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (!att) continue;
      try {
        ws.send(JSON.stringify(this.buildPersonalizedPayload(att.playerId)));
        if (toast) {
          ws.send(JSON.stringify({ type: "toast", message: toast }));
        }
      } catch {
        // Ignore broken sockets; webSocketClose will clean up
      }
    }
  }

  async scheduleAiIfNeeded(delayMs = 1100) {
    if (!this.room || this.room.status !== "PLAYING") {
      await this.ctx.storage.deleteAlarm();
      return;
    }
    const cp = this.room.players[this.room.currentPlayer];
    if (!cp) return;
    if (cp.isAI || !cp.connected) {
      await this.ctx.storage.setAlarm(Date.now() + delayMs);
    } else {
      await this.ctx.storage.deleteAlarm();
    }
  }

  async fetch(request) {
    const url = new URL(request.url);

    // Room metadata check
    if (url.pathname.endsWith("/info")) {
      if (!this.room) {
        return Response.json({ exists: false }, { status: 404 });
      }
      this.syncConnectionFlags();
      return Response.json({
        exists: true,
        code: this.room.code,
        status: this.room.status,
        playerCount: this.room.players.length,
        disconnectedSeats: this.room.players
          .filter((p) => !p.isAI && !p.connected)
          .map((p) => ({ id: p.id, name: p.name, color: p.color }))
      });
    }

    // Initialize room explicitly on POST /init
    if (url.pathname.endsWith("/init") && request.method === "POST") {
      const { roomCode } = await request.json();
      this.ensureRoom(roomCode);
      return Response.json({ ok: true, roomCode });
    }

    // WebSocket upgrade
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }

    const roomCode = (url.searchParams.get("code") || "").toUpperCase();
    const rawName = (url.searchParams.get("name") || "").trim().slice(0, 16);
    const token = (url.searchParams.get("token") || "").trim();
    const reclaimParam = url.searchParams.get("reclaim");

    this.ensureRoom(roomCode);
    this.syncConnectionFlags();

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    // 1. Try matching existing player by token (seamless reconnect!)
    let player = token
      ? this.room.players.find((p) => !p.isAI && p.token === token)
      : null;
    let isReconnect = false;

    // 2. Or explicit reclaim of a disconnected seat (if switching devices)
    if (!player && reclaimParam !== null && reclaimParam !== "") {
      const seatId = Number(reclaimParam);
      const candidate = this.room.players.find(
        (p) => p.id === seatId && !p.isAI && !p.connected
      );
      if (candidate) {
        player = candidate;
        player.token = token || crypto.randomUUID();
        if (rawName) player.name = rawName;
        isReconnect = true;
      }
    }

    if (player) {
      isReconnect = true;
      // Close any previous open socket for this seat
      for (const oldWs of this.getActiveSocketsForPlayer(player.id)) {
        try {
          oldWs.close(4000, "Reconnected from another tab");
        } catch {}
      }
      player.connected = true;
      player.disconnectedAt = null;
      if (this.room.status === "LOBBY" && rawName) {
        player.name = rawName;
      }
    } else {
      // New player joining
      if (this.room.status !== "LOBBY") {
        const disconnectedSeats = this.room.players
          .filter((p) => !p.isAI && !p.connected)
          .map((p) => ({ id: p.id, name: p.name, color: p.color }));
        this.ctx.acceptWebSocket(server);
        server.send(
          JSON.stringify({
            type: "error",
            code: disconnectedSeats.length > 0 ? "CAN_RECLAIM" : "ROOM_IN_PROGRESS",
            message:
              disconnectedSeats.length > 0
                ? "遊戲已開始，你可以接管以下斷線玩家嘅座位："
                : "遊戲已經開始且沒有空缺座位。",
            disconnectedSeats
          })
        );
        server.close(4001, "Game already in progress");
        return new Response(null, { status: 101, webSocket: client });
      }

      if (this.room.players.length >= 4) {
        this.ctx.acceptWebSocket(server);
        server.send(
          JSON.stringify({
            type: "error",
            code: "ROOM_FULL",
            message: "房間已滿（最多 4 位玩家）。"
          })
        );
        server.close(4002, "Room full");
        return new Response(null, { status: 101, webSocket: client });
      }

      // Assign lowest free seat id 0..3
      const usedIds = new Set(this.room.players.map((p) => p.id));
      let seatId = 0;
      while (usedIds.has(seatId)) seatId++;
      const preset = PLAYER_PRESETS[seatId];

      player = {
        id: seatId,
        name: rawName || `玩家 ${seatId + 1}`,
        token: token || crypto.randomUUID(),
        isAI: false,
        connected: true,
        disconnectedAt: null,
        color: preset.color,
        label: preset.label,
        cornerName: preset.cornerName,
        startR: preset.corner.r,
        startC: preset.corner.c,
        r: preset.corner.r,
        c: preset.corner.c,
        cards: [],
        cardIdx: 0,
        totalCards: 0
      };
      this.room.players.push(player);
      this.room.players.sort((a, b) => a.id - b.id);
      if (this.room.hostId === null) {
        this.room.hostId = player.id;
      }
      this.addLog(`👋 ${player.name} 加入咗房間！`);
    }

    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ playerId: player.id, token: player.token });

    if (isReconnect) {
      this.addLog(`🔄 ${player.name} 已重新連線，收回控制權！`);
      // If it was their turn and AI was waiting to take over, cancel alarm!
      if (
        this.room.status === "PLAYING" &&
        this.room.players[this.room.currentPlayer]?.id === player.id
      ) {
        this.room.pendingAiTarget = null;
        await this.ctx.storage.deleteAlarm();
      }
    }

    this.reassignHostIfNeeded();
    this.saveState();
    this.broadcast(isReconnect ? `🔄 ${player.name} 已重新連線！` : null);

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, rawMessage) {
    const att = ws.deserializeAttachment();
    if (!att || !this.room) return;

    let msg;
    try {
      msg = JSON.parse(typeof rawMessage === "string" ? rawMessage : new TextDecoder().decode(rawMessage));
    } catch {
      return;
    }

    if (msg.type === "ping") {
      ws.send(JSON.stringify({ type: "pong" }));
      return;
    }

    const sender = this.room.players.find((p) => p.id === att.playerId);
    if (!sender) return;

    const isHost = this.room.hostId === sender.id;

    // Lobby actions
    if (this.room.status === "LOBBY") {
      if (msg.type === "set_config" && isHost) {
        if (msg.aiDiff === "easy" || msg.aiDiff === "smart") {
          this.room.config.aiDiff = msg.aiDiff;
        }
        if (msg.cardsMode === "quick" || msg.cardsMode === "standard") {
          this.room.config.cardsMode = msg.cardsMode;
        }
        this.saveState();
        this.broadcast();
        return;
      }

      if (msg.type === "add_ai" && isHost) {
        if (this.room.players.length >= 4) return;
        const usedIds = new Set(this.room.players.map((p) => p.id));
        let seatId = 0;
        while (usedIds.has(seatId)) seatId++;
        const preset = PLAYER_PRESETS[seatId];
        const aiNum = this.room.players.filter((p) => p.isAI).length + 1;
        this.room.players.push({
          id: seatId,
          name: `電腦 AI ${aiNum}`,
          token: null,
          isAI: true,
          connected: true,
          disconnectedAt: null,
          color: preset.color,
          label: preset.label,
          cornerName: preset.cornerName,
          startR: preset.corner.r,
          startC: preset.corner.c,
          r: preset.corner.r,
          c: preset.corner.c,
          cards: [],
          cardIdx: 0,
          totalCards: 0
        });
        this.room.players.sort((a, b) => a.id - b.id);
        this.addLog(`🤖 房主加入了電腦 AI`);
        this.saveState();
        this.broadcast();
        return;
      }

      if (msg.type === "remove_ai" && isHost) {
        const idx = [...this.room.players].reverse().findIndex((p) => p.isAI);
        if (idx === -1) return;
        const realIdx = this.room.players.length - 1 - idx;
        const removed = this.room.players.splice(realIdx, 1)[0];
        this.addLog(`移除咗 ${removed.name}`);
        this.saveState();
        this.broadcast();
        return;
      }

      if (msg.type === "start_game" && isHost) {
        if (this.room.players.length < 2) {
          ws.send(JSON.stringify({ type: "toast", message: "最少需要 2 位玩家（可先加 AI）！" }));
          return;
        }
        this.startNewMatch();
        this.saveState();
        this.broadcast("🎮 遊戲開始！");
        await this.scheduleAiIfNeeded(1200);
        return;
      }
    }

    // Rematch after Game Over
    if (this.room.status === "GAMEOVER" && msg.type === "rematch" && isHost) {
      this.room.status = "LOBBY";
      this.room.board = null;
      this.room.spare = null;
      this.room.winnerId = null;
      this.room.lastMovePath = null;
      this.room.lastPushArrow = null;
      this.room.pendingAiTarget = null;
      this.addLog("🔁 房主重開大廳，準備下一局！");
      await this.ctx.storage.deleteAlarm();
      this.saveState();
      this.broadcast("返回大廳，準備開新局！");
      return;
    }

    // Active Gameplay Actions
    if (this.room.status === "PLAYING") {
      const cp = this.room.players[this.room.currentPlayer];
      if (!cp || cp.id !== sender.id) return;

      if (msg.type === "rotate_spare" && this.room.phase === "SHIFT") {
        const delta = msg.delta === -1 ? -1 : 1;
        this.room.spare.rot = (this.room.spare.rot + delta + 4) % 4;
        this.saveState();
        this.broadcast();
        return;
      }

      if (msg.type === "push" && this.room.phase === "SHIFT") {
        const arrowId = msg.arrowId;
        if (!arrowId || arrowId === this.room.forbiddenArrowId) {
          ws.send(JSON.stringify({ type: "toast", message: "唔可以即刻推返上一手推出嘅位置！" }));
          return;
        }
        const arrow = PUSH_ARROWS.find((a) => a.id === arrowId);
        if (!arrow) return;

        this.applyPush(arrowId, false);
        this.saveState();
        this.broadcast();
        return;
      }

      if (msg.type === "move" && this.room.phase === "MOVE") {
        const { r, c } = msg;
        const reach = computeReachable(this.room.board, cp.r, cp.c);
        const path = reach.get(`${r},${c}`);
        if (!path) return;

        const toast = this.applyMove(r, c, path);
        this.saveState();
        this.broadcast(toast);
        await this.scheduleAiIfNeeded(1100);
      }
    }
  }

  startNewMatch() {
    const { board, spare } = generateBoardAndSpare();
    const deck = shuffle(TREASURES.map((t) => t.id));
    const count = this.room.players.length;
    const cardsPerPlayer =
      this.room.config.cardsMode === "quick" ? 5 : Math.floor(24 / count);

    this.room.players.forEach((p, idx) => {
      const preset = PLAYER_PRESETS[p.id];
      p.startR = preset.corner.r;
      p.startC = preset.corner.c;
      p.r = preset.corner.r;
      p.c = preset.corner.c;
      p.cards = deck.slice(idx * cardsPerPlayer, (idx + 1) * cardsPerPlayer);
      p.cardIdx = 0;
      p.totalCards = p.cards.length;
    });

    this.room.board = board;
    this.room.spare = spare;
    this.room.status = "PLAYING";
    this.room.currentPlayer = 0;
    this.room.phase = "SHIFT";
    this.room.forbiddenArrowId = null;
    this.room.turnCount = 1;
    this.room.winnerId = null;
    this.room.pendingAiTarget = null;
    this.room.lastMovePath = null;
    this.room.lastPushArrow = null;
    this.room.logs = [`開局！每人需收集 ${cardsPerPlayer} 件寶物再返起點。`];
  }

  applyPush(arrowId, isAutoTakeover) {
    const arrow = PUSH_ARROWS.find((a) => a.id === arrowId);
    const cp = this.room.players[this.room.currentPlayer];
    const sim = simulateShift(this.room.board, this.room.spare, this.room.players, arrowId);
    this.room.board = sim.board;
    this.room.spare = sim.spare;
    this.room.players = sim.players;
    this.room.forbiddenArrowId = sim.forbiddenArrowId;
    this.room.phase = "MOVE";
    this.room.lastPushArrow = arrowId;
    this.room.lastMovePath = null;

    const prefix = isAutoTakeover ? "🤖[AI代管] " : "";
    this.addLog(`${prefix}${cp.name}：${arrow.label}`);
  }

  applyMove(targetR, targetC, path) {
    const cp = this.room.players[this.room.currentPlayer];
    cp.r = targetR;
    cp.c = targetC;
    this.room.lastMovePath = path;
    this.room.pendingAiTarget = null;

    let toast = null;
    const landedTile = this.room.board[cp.r][cp.c];

    if (cp.cardIdx < cp.totalCards) {
      const targetId = cp.cards[cp.cardIdx];
      if (landedTile.treasure === targetId) {
        const tInfo = TREASURE_MAP[targetId];
        cp.cardIdx++;
        const remaining = cp.totalCards - cp.cardIdx;
        toast =
          remaining > 0
            ? `${cp.name} 收集到 ${tInfo.icon} ${tInfo.name}！（尚餘 ${remaining} 件）`
            : `${cp.name} 搵齊所有寶物！返去 ${cp.cornerName} 即刻贏！`;
        this.addLog(`✨ ${toast}`);
      }
    } else if (cp.r === cp.startR && cp.c === cp.startC) {
      this.room.status = "GAMEOVER";
      this.room.winnerId = cp.id;
      toast = `🏆 ${cp.name} 返到起點，贏得今局！`;
      this.addLog(toast);
      return toast;
    }

    this.room.currentPlayer = (this.room.currentPlayer + 1) % this.room.players.length;
    if (this.room.currentPlayer === 0) this.room.turnCount++;
    this.room.phase = "SHIFT";
    return toast;
  }

  async handleDisconnect(ws) {
    const att = ws.deserializeAttachment();
    if (!att || !this.room) return;

    // If another socket is still active for the same player, do nothing
    if (this.getActiveSocketsForPlayer(att.playerId, ws).length > 0) return;

    const player = this.room.players.find((p) => p.id === att.playerId);
    if (!player || player.isAI) return;

    player.connected = false;
    player.disconnectedAt = Date.now();
    this.reassignHostIfNeeded();

    if (this.room.status === "PLAYING") {
      const msg = `⚠️ ${player.name} 已斷線，AI 暫時代管（重連即可收回）`;
      this.addLog(msg);
      this.saveState();
      this.broadcast(msg);

      // If it's currently the disconnected player's turn, AI takes over after 2.5s grace period
      if (this.room.players[this.room.currentPlayer]?.id === player.id) {
        await this.scheduleAiIfNeeded(2500);
      }
    } else {
      this.addLog(`⚠️ ${player.name} 離開咗大廳`);
      this.saveState();
      this.broadcast();
    }
  }

  async webSocketClose(ws) {
    await this.handleDisconnect(ws);
  }

  async webSocketError(ws) {
    await this.handleDisconnect(ws);
  }

  async alarm() {
    if (!this.room || this.room.status !== "PLAYING") return;
    this.syncConnectionFlags();

    const cp = this.room.players[this.room.currentPlayer];
    if (!cp) return;

    // Player reconnected in time — abort AI takeover!
    if (!cp.isAI && cp.connected) {
      this.room.pendingAiTarget = null;
      this.saveState();
      return;
    }

    const isTakeover = !cp.isAI;
    const diff = isTakeover ? "smart" : this.room.config.aiDiff;

    if (this.room.phase === "SHIFT") {
      const choice = chooseBestAIMove(
        this.room.board,
        this.room.spare,
        this.room.players,
        this.room.currentPlayer,
        this.room.forbiddenArrowId,
        diff
      );
      this.room.spare.rot = choice.rot;
      this.room.pendingAiTarget = choice.bestCell;
      this.applyPush(choice.arrowId, isTakeover);
      this.saveState();
      this.broadcast();
      await this.ctx.storage.setAlarm(Date.now() + 900);
      return;
    }

    if (this.room.phase === "MOVE") {
      const reach = computeReachable(this.room.board, cp.r, cp.c);
      let target = this.room.pendingAiTarget;
      if (!target || !reach.has(`${target.r},${target.c}`)) {
        target = chooseBestReachableCell(this.room.board, cp, diff);
      }
      const path = reach.get(`${target.r},${target.c}`) || [{ r: cp.r, c: cp.c }];
      const toast = this.applyMove(target.r, target.c, path);
      this.saveState();
      this.broadcast(toast);
      await this.scheduleAiIfNeeded(1100);
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // POST /api/rooms -> create a new room code
    if (url.pathname === "/api/rooms" && request.method === "POST") {
      const roomCode = generateRoomCode();
      const stub = env.LABYRINTH_ROOM.getByName(roomCode);
      await stub.fetch("https://room.internal/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomCode })
      });
      return Response.json({ roomCode });
    }

    // GET /api/rooms/:code/info -> check room status
    const infoMatch = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{4})\/info$/);
    if (infoMatch && request.method === "GET") {
      const code = infoMatch[1].toUpperCase();
      const stub = env.LABYRINTH_ROOM.getByName(code);
      return stub.fetch("https://room.internal/info");
    }

    // GET /api/rooms/:code/ws -> upgrade WebSocket to Durable Object
    const wsMatch = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{4})\/ws$/);
    if (wsMatch) {
      const code = wsMatch[1].toUpperCase();
      const stub = env.LABYRINTH_ROOM.getByName(code);
      const forwardUrl = new URL(request.url);
      forwardUrl.searchParams.set("code", code);
      return stub.fetch(new Request(forwardUrl.toString(), request));
    }

    // Serve static frontend assets (public/index.html)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  }
};
