// Pure authoritative Ravensburger Labyrinth (變幻迷宮) rules & AI engine
// Supports: classic, rush (Shared Treasure Rush), coop (Co-op Escape), and wall-pass spell

export const DIRS = [
  { dr: -1, dc: 0 }, // N
  { dr: 0, dc: 1 },  // E
  { dr: 1, dc: 0 },  // S
  { dr: 0, dc: -1 }  // W
];

export const BASE_OPENINGS = {
  I: [true, false, true, false],
  L: [true, true, false, false],
  T: [false, true, true, true]
};

export function getOpenings(type, rot) {
  const base = BASE_OPENINGS[type];
  const r = ((rot % 4) + 4) % 4;
  const out = [false, false, false, false];
  for (let i = 0; i < 4; i++) {
    out[(i + r) % 4] = base[i];
  }
  return out;
}

export const TREASURES = [
  // 12 Fixed Treasures
  { id: 'helmet',  name: '騎士頭盔', icon: '🪖', fixed: true,  r: 0, c: 2 },
  { id: 'candle',  name: '金燭台',   icon: '🕯️', fixed: true,  r: 0, c: 4 },
  { id: 'sword',   name: '聖劍',     icon: '🗡️', fixed: true,  r: 2, c: 0 },
  { id: 'emerald', name: '綠寶石',   icon: '💎', fixed: true,  r: 2, c: 2 },
  { id: 'chest',   name: '藏寶箱',   icon: '🧰', fixed: true,  r: 2, c: 4 },
  { id: 'ring',    name: '魔戒',     icon: '💍', fixed: true,  r: 2, c: 6 },
  { id: 'skull',   name: '骷髏頭',   icon: '💀', fixed: true,  r: 4, c: 0 },
  { id: 'keys',    name: '鑰匙串',   icon: '🗝️', fixed: true,  r: 4, c: 2 },
  { id: 'crown',   name: '黃金皇冠', icon: '👑', fixed: true,  r: 4, c: 4 },
  { id: 'map',     name: '藏寶圖',   icon: '🗺️', fixed: true,  r: 4, c: 6 },
  { id: 'gold',    name: '金幣袋',   icon: '💰', fixed: true,  r: 6, c: 2 },
  { id: 'book',    name: '魔法書',   icon: '📖', fixed: true,  r: 6, c: 4 },
  // 6 Movable L Treasures
  { id: 'owl',     name: '貓頭鷹',   icon: '🦉', fixed: false, tileType: 'L' },
  { id: 'spider',  name: '黑蜘蛛',   icon: '🕷️', fixed: false, tileType: 'L' },
  { id: 'scarab',  name: '聖甲蟲',   icon: '🪲', fixed: false, tileType: 'L' },
  { id: 'moth',    name: '夜蛾',     icon: '🦋', fixed: false, tileType: 'L' },
  { id: 'mouse',   name: '小老鼠',   icon: '🐭', fixed: false, tileType: 'L' },
  { id: 'lizard',  name: '綠蜥蜴',   icon: '🦎', fixed: false, tileType: 'L' },
  // 6 Movable T Treasures
  { id: 'ghost',   name: '小幽靈',   icon: '👻', fixed: false, tileType: 'T' },
  { id: 'genie',   name: '神燈精靈', icon: '🧞', fixed: false, tileType: 'T' },
  { id: 'dragon',  name: '噴火龍',   icon: '🐉', fixed: false, tileType: 'T' },
  { id: 'bat',     name: '吸血蝙蝠', icon: '🦇', fixed: false, tileType: 'T' },
  { id: 'troll',   name: '石巨魔',   icon: '👹', fixed: false, tileType: 'T' },
  { id: 'witch',   name: '女巫帽',   icon: '🧙', fixed: false, tileType: 'T' }
];

export const TREASURE_MAP = Object.fromEntries(TREASURES.map(t => [t.id, t]));

export const FIXED_TILES = [
  { r: 0, c: 0, type: 'L', rot: 1, startCorner: 0 },
  { r: 0, c: 2, type: 'T', rot: 0, treasure: 'helmet' },
  { r: 0, c: 4, type: 'T', rot: 0, treasure: 'candle' },
  { r: 0, c: 6, type: 'L', rot: 2, startCorner: 1 },

  { r: 2, c: 0, type: 'T', rot: 3, treasure: 'sword' },
  { r: 2, c: 2, type: 'T', rot: 3, treasure: 'emerald' },
  { r: 2, c: 4, type: 'T', rot: 0, treasure: 'chest' },
  { r: 2, c: 6, type: 'T', rot: 1, treasure: 'ring' },

  { r: 4, c: 0, type: 'T', rot: 3, treasure: 'skull' },
  { r: 4, c: 2, type: 'T', rot: 2, treasure: 'keys' },
  { r: 4, c: 4, type: 'T', rot: 1, treasure: 'crown' },
  { r: 4, c: 6, type: 'T', rot: 1, treasure: 'map' },

  { r: 6, c: 0, type: 'L', rot: 0, startCorner: 2 },
  { r: 6, c: 2, type: 'T', rot: 2, treasure: 'gold' },
  { r: 6, c: 4, type: 'T', rot: 2, treasure: 'book' },
  { r: 6, c: 6, type: 'L', rot: 3, startCorner: 3 }
];

export const PLAYER_PRESETS = [
  { id: 0, label: '紅', color: '#e11d48', corner: { r: 0, c: 0 }, cornerName: '左上紅角' },
  { id: 1, label: '藍', color: '#2563eb', corner: { r: 0, c: 6 }, cornerName: '右上藍角' },
  { id: 2, label: '綠', color: '#16a34a', corner: { r: 6, c: 0 }, cornerName: '左下綠角' },
  { id: 3, label: '黃', color: '#d97706', corner: { r: 6, c: 6 }, cornerName: '右下黃角' }
];

export const PUSH_ARROWS = [
  { id: 'T1', dir: 'down',  index: 1, opposite: 'B1', label: '第 2 直行向下推' },
  { id: 'T3', dir: 'down',  index: 3, opposite: 'B3', label: '第 4 直行向下推' },
  { id: 'T5', dir: 'down',  index: 5, opposite: 'B5', label: '第 6 直行向下推' },
  { id: 'B1', dir: 'up',    index: 1, opposite: 'T1', label: '第 2 直行向上推' },
  { id: 'B3', dir: 'up',    index: 3, opposite: 'T3', label: '第 4 直行向上推' },
  { id: 'B5', dir: 'up',    index: 5, opposite: 'T5', label: '第 6 直行向上推' },
  { id: 'L1', dir: 'right', index: 1, opposite: 'R1', label: '第 2 橫行向右推' },
  { id: 'L3', dir: 'right', index: 3, opposite: 'R3', label: '第 4 橫行向右推' },
  { id: 'L5', dir: 'right', index: 5, opposite: 'R5', label: '第 6 橫行向右推' },
  { id: 'R1', dir: 'left',  index: 1, opposite: 'L1', label: '第 2 橫行向左推' },
  { id: 'R3', dir: 'left',  index: 3, opposite: 'L3', label: '第 4 橫行向左推' },
  { id: 'R5', dir: 'left',  index: 5, opposite: 'L5', label: '第 6 橫行向左推' }
];

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateBoardAndSpare() {
  const board = Array.from({ length: 7 }, () => Array(7).fill(null));
  for (const ft of FIXED_TILES) {
    // Corners are always Ground (0); inner fixed tiles have varied tower heights (1 or 2)
    let h = 0;
    if (ft.startCorner === undefined) {
      h = (ft.r === 2 || ft.r === 4) && (ft.c === 2 || ft.c === 4) ? 2 : 1;
    }
    board[ft.r][ft.c] = {
      type: ft.type,
      rot: ft.rot,
      fixed: true,
      h,
      treasure: ft.treasure || null,
      startCorner: ft.startCorner !== undefined ? ft.startCorner : null
    };
  }

  const movablePool = [];
  for (let i = 0; i < 12; i++) movablePool.push({ type: 'I', fixed: false, treasure: null });
  for (let i = 0; i < 10; i++) movablePool.push({ type: 'L', fixed: false, treasure: null });
  for (const t of TREASURES) {
    if (!t.fixed) movablePool.push({ type: t.tileType, fixed: false, treasure: t.id });
  }

  // Balanced tower heights across the 34 movable tiles: 12x 0F, 14x 1F, 8x 2F
  const heights = shuffle([
    ...Array(12).fill(0),
    ...Array(14).fill(1),
    ...Array(8).fill(2)
  ]);

  const shuffledMovable = shuffle(movablePool).map((tile, i) => ({
    ...tile,
    h: heights[i] ?? 1,
    rot: Math.floor(Math.random() * 4),
    startCorner: null
  }));

  let idx = 0;
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if (!board[r][c]) board[r][c] = shuffledMovable[idx++];
    }
  }
  return { board, spare: shuffledMovable[idx] };
}

export function simulateShift(board, spare, players, arrowId) {
  const arrow = PUSH_ARROWS.find(a => a.id === arrowId);
  if (!arrow) throw new Error('Invalid arrowId');

  const newBoard = board.map(row => row.slice());
  const newPlayers = players.map(p => ({ ...p }));
  let pushedOut;

  if (arrow.dir === 'down') {
    const c = arrow.index;
    pushedOut = newBoard[6][c];
    for (let r = 6; r > 0; r--) newBoard[r][c] = newBoard[r - 1][c];
    newBoard[0][c] = spare;
    for (const p of newPlayers) {
      if (p.c === c) p.r = (p.r + 1) % 7;
    }
  } else if (arrow.dir === 'up') {
    const c = arrow.index;
    pushedOut = newBoard[0][c];
    for (let r = 0; r < 6; r++) newBoard[r][c] = newBoard[r + 1][c];
    newBoard[6][c] = spare;
    for (const p of newPlayers) {
      if (p.c === c) p.r = (p.r + 6) % 7;
    }
  } else if (arrow.dir === 'right') {
    const r = arrow.index;
    pushedOut = newBoard[r][6];
    for (let c = 6; c > 0; c--) newBoard[r][c] = newBoard[r][c - 1];
    newBoard[r][0] = spare;
    for (const p of newPlayers) {
      if (p.r === r) p.c = (p.c + 1) % 7;
    }
  } else if (arrow.dir === 'left') {
    const r = arrow.index;
    pushedOut = newBoard[r][0];
    for (let c = 0; c < 6; c++) newBoard[r][c] = newBoard[r][c + 1];
    newBoard[r][6] = spare;
    for (const p of newPlayers) {
      if (p.r === r) p.c = (p.c + 6) % 7;
    }
  }

  return {
    board: newBoard,
    spare: pushedOut,
    players: newPlayers,
    forbiddenArrowId: arrow.opposite
  };
}

export function computeReachable(board, startR, startC, opts = false) {
  const allowWallPass = typeof opts === 'boolean' ? opts : Boolean(opts?.allowWallPass);
  const is3D = typeof opts === 'object' && Boolean(opts?.is3D);
  const allowFly = typeof opts === 'object' && Boolean(opts?.allowFly);

  const canStepHeight = (r1, c1, r2, c2) => {
    if (!is3D || allowFly) return true;
    const h1 = board[r1][c1].h || 0;
    const h2 = board[r2][c2].h || 0;
    return Math.abs(h1 - h2) <= 1;
  };

  if (!allowWallPass) {
    const visited = new Map();
    const queue = [{ r: startR, c: startC, path: [{ r: startR, c: startC }] }];
    visited.set(`${startR},${startC}`, [{ r: startR, c: startC }]);

    while (queue.length > 0) {
      const cur = queue.shift();
      const curOpen = getOpenings(board[cur.r][cur.c].type, board[cur.r][cur.c].rot);

      for (let d = 0; d < 4; d++) {
        if (!curOpen[d]) continue;
        const nr = cur.r + DIRS[d].dr;
        const nc = cur.c + DIRS[d].dc;
        if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7) continue;
        const key = `${nr},${nc}`;
        if (visited.has(key)) continue;

        const nextOpen = getOpenings(board[nr][nc].type, board[nr][nc].rot);
        if (!nextOpen[(d + 2) % 4]) continue;
        if (!canStepHeight(cur.r, cur.c, nr, nc)) continue;

        const nextPath = [...cur.path, { r: nr, c: nc }];
        visited.set(key, nextPath);
        queue.push({ r: nr, c: nc, path: nextPath });
      }
    }
    return visited;
  }

  // BFS with 1 wall-pass charge (can cross 1 wall anywhere along the route!)
  const bestPaths = new Map();
  const seenStates = new Set();
  const queue = [{ r: startR, c: startC, usedWall: 0, path: [{ r: startR, c: startC }] }];
  seenStates.add(`${startR},${startC},0`);
  bestPaths.set(`${startR},${startC}`, [{ r: startR, c: startC }]);

  while (queue.length > 0) {
    const cur = queue.shift();
    const curOpen = getOpenings(board[cur.r][cur.c].type, board[cur.r][cur.c].rot);

    for (let d = 0; d < 4; d++) {
      const nr = cur.r + DIRS[d].dr;
      const nc = cur.c + DIRS[d].dc;
      if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7) continue;
      if (!canStepHeight(cur.r, cur.c, nr, nc)) continue;

      const nextOpen = getOpenings(board[nr][nc].type, board[nr][nc].rot);
      const isOpen = curOpen[d] && nextOpen[(d + 2) % 4];
      const nextUsed = isOpen ? cur.usedWall : cur.usedWall + 1;
      if (nextUsed > 1) continue;

      const stateKey = `${nr},${nc},${nextUsed}`;
      if (seenStates.has(stateKey)) continue;
      seenStates.add(stateKey);

      const nextPath = [...cur.path, { r: nr, c: nc }];
      const cellKey = `${nr},${nc}`;
      if (!bestPaths.has(cellKey)) {
        bestPaths.set(cellKey, nextPath);
      }
      queue.push({ r: nr, c: nc, usedWall: nextUsed, path: nextPath });
    }
  }
  return bestPaths;
}

export function findTreasureCoords(board, treasureId) {
  if (!treasureId) return null;
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      if (board[r][c].treasure === treasureId) {
        return { r, c, isHome: false, treasureId };
      }
    }
  }
  return null;
}

export function findTargetCoords(board, player, modeContext = null) {
  const ruleset = modeContext?.ruleset || 'classic';
  if (ruleset === 'rush') {
    return findTreasureCoords(board, modeContext.sharedTargetId);
  }
  if (ruleset === 'coop') {
    if (modeContext.sharedTargetId) {
      return findTreasureCoords(board, modeContext.sharedTargetId);
    }
    return { r: player.startR, c: player.startC, isHome: true };
  }
  // Classic
  if (player.cardIdx >= player.totalCards) {
    return { r: player.startR, c: player.startC, isHome: true };
  }
  return findTreasureCoords(board, player.cards[player.cardIdx]);
}

export function chooseBestAIMove(board, spare, players, playerIdx, forbiddenArrowId, difficulty = 'smart', modeContext = null) {
  const candidates = [];
  const is3D = Boolean(modeContext?.is3D);

  for (const arrow of PUSH_ARROWS) {
    if (arrow.id === forbiddenArrowId) continue;
    const rotCount = spare.type === 'I' ? 2 : 4;

    for (let rot = 0; rot < rotCount; rot++) {
      const testSpare = { ...spare, rot };
      const sim = simulateShift(board, testSpare, players, arrow.id);
      const simAI = sim.players[playerIdx];
      const reach = computeReachable(sim.board, simAI.r, simAI.c, { is3D });
      const target = findTargetCoords(sim.board, simAI, modeContext);

      let bestCell = { r: simAI.r, c: simAI.c };
      let score = -1e9;

      for (const [key] of reach.entries()) {
        const [r, c] = key.split(',').map(Number);
        let cellScore = 0;

        if (target && r === target.r && c === target.c) {
          cellScore += 10000;
        } else if (target) {
          const dist = Math.abs(r - target.r) + Math.abs(c - target.c);
          cellScore -= dist * 45;
        } else {
          const centerDist = Math.abs(r - 3) + Math.abs(c - 3);
          cellScore -= centerDist * 20;
        }

        cellScore += Math.min(reach.size, 18) * 3.5;
        if (r === simAI.r && c === simAI.c) cellScore -= 4;
        cellScore += Math.random() * (difficulty === 'easy' ? 75 : 8);

        if (cellScore > score) {
          score = cellScore;
          bestCell = { r, c };
        }
      }

      candidates.push({ arrowId: arrow.id, rot, bestCell, score });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  if (difficulty === 'easy' && candidates[0].score < 9000) {
    const pool = candidates.slice(0, Math.min(6, candidates.length));
    return pool[Math.floor(Math.random() * pool.length)];
  }
  return candidates[0];
}

export function chooseBestReachableCell(board, player, difficulty = 'smart', modeContext = null) {
  const reach = computeReachable(board, player.r, player.c, { is3D: Boolean(modeContext?.is3D) });
  const target = findTargetCoords(board, player, modeContext);
  let bestCell = { r: player.r, c: player.c };
  let bestScore = -1e9;

  for (const [key] of reach.entries()) {
    const [r, c] = key.split(',').map(Number);
    let score = 0;
    if (target && r === target.r && c === target.c) {
      score += 10000;
    } else if (target) {
      score -= (Math.abs(r - target.r) + Math.abs(c - target.c)) * 45;
    }
    score += Math.random() * (difficulty === 'easy' ? 40 : 5);
    if (score > bestScore) {
      bestScore = score;
      bestCell = { r, c };
    }
  }
  return bestCell;
}
