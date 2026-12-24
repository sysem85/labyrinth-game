// Bilingual Cantonese (zh) / English (en) translations for Labyrinth

window.LabyrinthI18n = (() => {
  const TREASURE_NAMES = {
    zh: {
      helmet: '騎士頭盔', candle: '金燭台', sword: '聖劍', emerald: '綠寶石',
      chest: '藏寶箱', ring: '魔戒', skull: '骷髏頭', keys: '鑰匙串',
      crown: '黃金皇冠', map: '藏寶圖', gold: '金幣袋', book: '魔法書',
      owl: '貓頭鷹', spider: '黑蜘蛛', scarab: '聖甲蟲', moth: '夜蛾',
      mouse: '小老鼠', lizard: '綠蜥蜴', ghost: '小幽靈', genie: '神燈精靈',
      dragon: '噴火龍', bat: '吸血蝙蝠', troll: '石巨魔', witch: '女巫帽'
    },
    en: {
      helmet: 'Knight Helmet', candle: 'Gold Candle', sword: 'Magic Sword', emerald: 'Emerald Gem',
      chest: 'Treasure Chest', ring: 'Magic Ring', skull: 'Friendly Skull', keys: 'Golden Keys',
      crown: 'Golden Crown', map: 'Treasure Map', gold: 'Bag of Gold', book: 'Spell Book',
      owl: 'Wise Owl', spider: 'Happy Spider', scarab: 'Blue Beetle', moth: 'Magic Moth',
      mouse: 'Little Mouse', lizard: 'Green Lizard', ghost: 'Cute Ghost', genie: 'Genie Lamp',
      dragon: 'Baby Dragon', bat: 'Purple Bat', troll: 'Goofy Troll', witch: 'Witch Hat'
    }
  };

  const CORNER_NAMES = {
    zh: ['左上紅角', '右上藍角', '左下綠角', '右下黃角'],
    en: ['Red Castle (Top-Left)', 'Blue Castle (Top-Right)', 'Green Castle (Bottom-Left)', 'Yellow Castle (Bottom-Right)']
  };

  const STRINGS = {
    zh: {
      appTitle: '變幻迷宮 Labyrinth',
      appSubDefault: '單人 vs AI · 本機多人 · 多人連線',
      btnLight: '☀️ 淺色',
      btnDark: '🌙 深色',
      btnSoundOn: '🔊 音效',
      btnSoundOff: '🔇 靜音',
      btnRules: '📖 規則',
      btnMenu: '選單 / 開房',
      btnLangToggle: '🌐 EN',
      phaseReady: '準備開局',
      phaseOver: '🏆 遊戲結束',
      phaseShiftYou: '① 輪到你：推入迷宮',
      phaseMoveYou: '② 輪到你：移動棋子',
      phaseMoving: '移動中...',
      stripReady: '請選擇模式開始遊戲',
      stripWaitShift: '等待推板塊',
      stripWaitMove: '等待行棋',
      stripShift: '① 推入板塊',
      stripMove: '② 移動棋子',
      stripOver: '已分勝負',
      legendArrow: '金色箭咀：推入迷宮',
      legendReach: '亮起格：可行位置',
      shortcutHint: '快捷鍵：<kbd>R</kbd> 旋轉板塊',
      targetLabel: '目前目標任務',
      targetReady: '準備開局',
      targetReadySub: '揀好模式即可開玩！',
      btnHide: '🙈 隱藏',
      btnShow: '👁️ 顯示',
      btnStay: '留喺原位',
      spareTitle: '多出板塊 (Spare Tile)',
      spareSub: '推入前可以自由旋轉方向',
      btnRotLeft: '↺ 左轉',
      btnRotRight: '右轉 ↻',
      playersTitle: '玩家狀態',
      btnCopySmall: '🔗 複製房號連結',
      logTitle: '對局紀錄',
      // Setup modal
      setupTitle: '變幻迷宮 · 選擇模式',
      setupSub: '單人離線、本機多人、或開房與朋友即時連線',
      lblMode: '遊戲模式',
      modeOnline: '🌐 線上連線',
      modeOnlineDesc: '開房 / 加入',
      modeSolo: '🤖 單人 AI',
      modeSoloDesc: '離線對戰',
      modePass: '👥 本機多人',
      modePassDesc: '同機輪流',
      fileWarning: '⚠️ 你而家係用本地檔案（<code>file://</code>）開啟，線上連線模式需要透過 Cloudflare 網址或本地 <code>npm run dev</code> 伺服器先用到。離線「單人 AI」同「本機多人」可以照常玩！',
      lblNickname: '你嘅暱稱',
      phNickname: '例如：阿明',
      btnCreateRoom: '🏠 做房主開新房 (Host)',
      btnCreatingRoom: '建立房間中...',
      orJoin: '— 或者加入朋友嘅房間 —',
      phRoomCode: '4位房號',
      btnJoinRoom: '加入房間',
      btnRejoinNow: '🔄 立即重連',
      lblPlayers: '總人數',
      p2: '2 人', p3: '3 人', p4: '4 人',
      lblAiDiff: 'AI 難度',
      diffEasy: '🌱 輕鬆 AI',
      diffSmart: '🧠 進階 AI',
      privacyTitle: '換人過場遮罩',
      privacyDesc: '防止下一位玩家偷睇你張目標寶物卡',
      lblCards: '每位玩家目標寶物數',
      cardsQuick: '⚡ 快速試玩（5 張）',
      cardsStd: '🏆 原版標準（24 張平分）',
      btnStartGame: '開始遊戲',
      // Lobby modal
      lobbyTitle: '🌐 多人連線大廳',
      lobbyHostSub: '你係房主！邀請朋友入房，或者加 AI 填滿座位即可開局',
      lobbyGuestSub: '已加入房間，等待房主開始遊戲',
      btnLeaveLobby: '離開房間',
      lblRoomCode: '房間代碼',
      btnCopyInvite: '🔗 複製邀請連結',
      lblLobbyPlayers: '房間玩家',
      btnAddAi: '+ 加電腦 AI',
      btnRemAi: '- 移走 AI',
      lblLobbyDiff: 'AI 難度（電腦／斷線代管）',
      btnLobbyStart: '🚀 開始連線對戰',
      lobbyGuestWait: '⏳ 正在等待房主開始遊戲...（中途斷線可隨時用同一個瀏覽器重連，期間由 AI 代管）',
      // Handoff & Rules & Victory
      handoffSub: '輪到下一位玩家',
      handoffDesc: '確認畫面已交到對方手上，再撳下面掣揭曉秘密寶物卡。',
      btnHandoffReady: '我係呢位玩家，開始回合',
      rulesTitle: '📖 《變幻迷宮》遊戲規則',
      rulesHtml: `
        <p><strong>勝利目標：</strong>依序收集齊自己手上所有秘密任務卡嘅寶物，最後第一個返到自己出發嘅彩色城堡起點就贏！</p>
        <p><strong>每回合兩大步驟：</strong></p>
        <ol>
          <li><strong>推入迷宮（必做）：</strong>先旋轉「多出板塊」，再揀棋盤四邊 12 個金色箭咀其中一個推入，令成行／成列移動一格，另一邊跌出嚟嘅就會變成新嘅多出板塊。</li>
          <li><strong>移動棋子：</strong>棋子可以沿住暢通嘅通道行去任何連通格（唔限步數，亦可以留喺原位）。如果停喺目前目標寶物嗰格，就會自動收集並抽出下一張任務卡！</li>
        </ol>
        <p><strong>連線模式規則：</strong></p>
        <ul>
          <li><strong>斷線 AI 接管：</strong>如果有玩家中途斷線或關閉網頁，系統會喺 2.5 秒後自動由進階 AI 代管佢嘅回合，唔會拖慢大家進度。</li>
          <li><strong>隨時重連：</strong>斷線玩家重新打開同一條房號連結（或輸入房號），系統會自動認返你嘅身份並即時收回控制權！</li>
        </ul>`,
      btnRulesOk: '明白，返去玩！',
      victoryTag: '迷宮大贏家',
      btnPlayAgain: '再玩一鋪',
      btnBackLobby: '返回大廳再開一局',
      btnWaitHostLobby: '等待房主重開大廳',
      btnReconnectNow: '立即重連',
      // Dynamic templates
      turnBanner: (t, name, aiTakeover) => `第 ${t} 回合 · ${name}${aiTakeover ? '（AI 代管）' : ''}`,
      progressBadge: (cur, tot) => `已收集 ${cur} / ${tot}`,
      cardYourSecret: (name) => `${name}（你嘅秘密任務）`,
      cardAiSuffix: '（電腦）',
      secretAiTitle: '秘密任務卡',
      secretAiSub: (name) => `${name} 正在尋找下一個目標...`,
      secretHiddenTitle: '已隱藏任務卡',
      secretHiddenSub: '按右邊「顯示」查看你嘅目標寶物',
      targetOnSpare: '💡 呢件寶物而家喺多出板塊上面！',
      targetOnBoard: '棋盤上有發光浮動標記呢件寶物！',
      returnHomeTitle: (corner) => `返回起點（${corner}）`,
      returnHomeSub: '已集齊所有寶物！返到起點即刻贏！',
      instShift: '輪到你！先旋轉多出板塊，再撳棋盤四邊嘅金色箭咀推入迷宮。',
      instMove: '點擊棋盤上亮起嘅格子移動棋子，或選擇留喺原位。',
      instWait: (name) => `等待 ${name} 完成回合...`,
      instTakeover: (name) => `${name} 斷線中，AI 正在自動幫佢完成呢個回合...`,
      instWin: (name) => `🏆 ${name} 勝出！`,
      tagYou: '你',
      tagHost: '房主',
      tagTurn: '回合',
      tagAiTakeover: '斷線·AI代管',
      statusHome: '返起點中',
      statusCards: (c, t) => `${c} / ${t} 寶物`,
      statusReady: '🟢 就緒',
      statusOffline: '⚪ 離線',
      forbiddenTip: '禁止：唔可以即時推返上一手位置',
      forbiddenToast: '唔可以即刻推返上一手推出嘅位置！',
      savedRoomLabel: (code) => `上次連線房間：${code}`,
      copiedToast: (code) => `已複製邀請連結（房號 ${code}）！`,
      victoryTitle: (name) => `${name} 勝出！`,
      victoryDesc: (turns, total) => `共進行 ${turns} 回合，成功集齊 ${total} 件寶物並返回起點。`,
      handoffTitle: (name) => `請交俾 ${name}`,
      subSolo: (aiCount, smart) => `單人離線模式 · vs ${aiCount} 位${smart ? '進階' : '輕鬆'} AI`,
      subPass: (n) => `本機多人模式 · ${n} 位玩家輪流對戰`,
      subOnline: (code) => `線上連線模式 · 房間 ${code}`,
      arrowLabel: (dir, idx) => {
        const n = idx + 1;
        if (dir === 'down') return `第 ${n} 直行向下推`;
        if (dir === 'up') return `第 ${n} 直行向上推`;
        if (dir === 'right') return `第 ${n} 橫行向右推`;
        return `第 ${n} 橫行向左推`;
      },
      // 4 New Variants
      lblRuleset: '玩法規則',
      rsClassic: '🏰 經典原版',
      rsClassicDesc: '各自搵秘密寶物',
      rsRush: '🌟 搶寶大亂鬥',
      rsRushDesc: '全場搶同一件寶',
      rsCoop: '🤝 親子合作逃出',
      rsCoopDesc: '限時合作返城堡',
      lblModifiers: '特色加料模式（可同時開關）',
      modSpells: '🪄 魔法道具',
      modSpellsDesc: '穿牆／連推／換位',
      modFog: '🔦 黑暗火把',
      modFogDesc: '只照亮周圍 2 格',
      spellsTitle: '🪄 魔法道具（移動階段可用）',
      spellWall: '🧱 穿牆術',
      spellDouble: '🔄 連推兩次',
      spellSwap: '🌀 換位魔法',
      spellSwapPick: '揀一位玩家互換位置：',
      rushTargetTitle: '全場公開搶奪目標',
      coopTargetTitle: '團隊合作目標',
      coopReturnAll: '全隊返城堡起點！',
      coopBanner: (found, goal, left) => `🤝 團隊進度 ${found}/${goal} · 尚餘 ${left} 回合`,
      rushBanner: (goal) => `🌟 搶寶大亂鬥 · 最快 ${goal} 分勝出`,
      coopWinTitle: '🎉 全隊成功逃出迷宮！',
      coopWinDesc: (turns, goal) => `大家合作喺 ${turns} 回合內搵齊 ${goal} 件寶物並安全返到城堡！`,
      coopLoseTitle: '⏰ 時間到！差少少就成功',
      coopLoseDesc: (found, goal) => `團隊已搵到 ${found} / ${goal} 件寶物，一齊再挑戰一次啦！`,
      rushScore: (s, g) => `${s} / ${g} 分`,
      coopHomeOk: '🏰 已返城堡',
      coopHomeWait: '🏃 返緊去',
      mod3D: '🗼 3D 立體高塔',
      mod3DDesc: '高低塔（只可升/降 1 層）',
      spellFly: '🪽 飛翔符咒',
      tilt3D: '📐 3D 視角',
      tilt2D: '🗺️ 平面視角'
    },
    en: {
      appTitle: 'Labyrinth',
      appSubDefault: 'Solo vs AI · Pass & Play · Online',
      btnLight: '☀️ Light',
      btnDark: '🌙 Dark',
      btnSoundOn: '🔊 Sound',
      btnSoundOff: '🔇 Mute',
      btnRules: '📖 Rules',
      btnMenu: 'Menu / Play',
      btnLangToggle: '🌐 中文',
      phaseReady: 'Ready to Play',
      phaseOver: '🏆 Game Over',
      phaseShiftYou: '① Your Turn: Push Maze',
      phaseMoveYou: '② Your Turn: Move Pawn',
      phaseMoving: 'Moving...',
      stripReady: 'Choose a mode to start playing',
      stripWaitShift: 'Waiting for push',
      stripWaitMove: 'Waiting for move',
      stripShift: '① Push Tile',
      stripMove: '② Move Pawn',
      stripOver: 'Finished',
      legendArrow: 'Gold arrows: push maze',
      legendReach: 'Glowing tiles: reachable',
      shortcutHint: 'Shortcut: <kbd>R</kbd> rotate tile',
      targetLabel: 'Current Treasure Goal',
      targetReady: 'Ready to Start',
      targetReadySub: 'Pick a mode to begin!',
      btnHide: '🙈 Hide',
      btnShow: '👁️ Show',
      btnStay: 'Stay Here',
      spareTitle: 'Spare Tile',
      spareSub: 'Rotate freely before pushing',
      btnRotLeft: '↺ Left',
      btnRotRight: 'Right ↻',
      playersTitle: 'Players',
      btnCopySmall: '🔗 Copy Invite Link',
      logTitle: 'Game Log',
      // Setup modal
      setupTitle: 'Labyrinth · Choose Mode',
      setupSub: 'Play solo vs AI, pass & play locally, or host an online room',
      lblMode: 'Game Mode',
      modeOnline: '🌐 Online',
      modeOnlineDesc: 'Host / Join',
      modeSolo: '🤖 Solo AI',
      modeSoloDesc: 'Offline vs AI',
      modePass: '👥 Pass & Play',
      modePassDesc: 'Same device',
      fileWarning: '⚠️ Opened via local file (<code>file://</code>). Online mode requires the deployed Cloudflare URL or local <code>npm run dev</code>. Solo AI & Pass & Play work offline!',
      lblNickname: 'Your Name',
      phNickname: 'e.g. Alex',
      btnCreateRoom: '🏠 Host New Room',
      btnCreatingRoom: 'Creating room...',
      orJoin: '— Or join a friend’s room —',
      phRoomCode: '4-LETTER CODE',
      btnJoinRoom: 'Join Room',
      btnRejoinNow: '🔄 Reconnect',
      lblPlayers: 'Players',
      p2: '2 Players', p3: '3 Players', p4: '4 Players',
      lblAiDiff: 'AI Difficulty',
      diffEasy: '🌱 Easy AI',
      diffSmart: '🧠 Smart AI',
      privacyTitle: 'Pass-Device Privacy Screen',
      privacyDesc: 'Hides your secret treasure card between turns',
      lblCards: 'Treasures per Player',
      cardsQuick: '⚡ Quick (5 Cards)',
      cardsStd: '🏆 Standard (24 Split)',
      btnStartGame: 'Start Game',
      // Lobby modal
      lobbyTitle: '🌐 Online Room Lobby',
      lobbyHostSub: 'You are the Host! Invite friends or add AI bots (2–4 players)',
      lobbyGuestSub: 'Joined room — waiting for Host to start',
      btnLeaveLobby: 'Leave',
      lblRoomCode: 'Room Code',
      btnCopyInvite: '🔗 Copy Invite Link',
      lblLobbyPlayers: 'Players in Room',
      btnAddAi: '+ Add AI',
      btnRemAi: '- Remove AI',
      lblLobbyDiff: 'AI Difficulty (Bots & Disconnect Takeover)',
      btnLobbyStart: '🚀 Start Online Match',
      lobbyGuestWait: '⏳ Waiting for Host to start... (If you disconnect, AI takes over until you reconnect!)',
      // Handoff & Rules & Victory
      handoffSub: 'Next Player’s Turn',
      handoffDesc: 'Hand the device to the next player, then tap below to reveal their secret card.',
      btnHandoffReady: 'I’m Ready — Start Turn',
      rulesTitle: '📖 How to Play Labyrinth',
      rulesHtml: `
        <p><strong>Goal:</strong> Collect all of your secret treasure cards one by one, then be the first adventurer to return to your colored home castle corner!</p>
        <p><strong>Each Turn Has 2 Steps:</strong></p>
        <ol>
          <li><strong>Push the Maze (Required):</strong> Rotate the Spare Tile, then click one of the 12 golden arrows to slide a row or column. The tile pushed off the other side becomes the new Spare Tile.</li>
          <li><strong>Move Your Character:</strong> Walk along any connected open path as far as you like (or stay put). Land on your target treasure to collect it and flip your next card!</li>
        </ol>
        <p><strong>Online Multiplayer Rules:</strong></p>
        <ul>
          <li><strong>Disconnect AI Takeover:</strong> If a player disconnects, Smart AI automatically takes over their turns after 2.5 seconds so the game never stalls.</li>
          <li><strong>Seamless Reconnect:</strong> Reopen the same room link (or click Reconnect) anytime to reclaim your exact seat!</li>
        </ul>`,
      btnRulesOk: 'Got It — Let’s Play!',
      victoryTag: 'Labyrinth Champion',
      btnPlayAgain: 'Play Again',
      btnBackLobby: 'Back to Lobby',
      btnWaitHostLobby: 'Waiting for Host',
      btnReconnectNow: 'Reconnect Now',
      // Dynamic templates
      turnBanner: (t, name, aiTakeover) => `Turn ${t} · ${name}${aiTakeover ? ' (AI Takeover)' : ''}`,
      progressBadge: (cur, tot) => `${cur} / ${tot} Found`,
      cardYourSecret: (name) => `${name} (Your Goal)`,
      cardAiSuffix: ' (AI)',
      secretAiTitle: 'Secret Treasure Card',
      secretAiSub: (name) => `${name} is searching for their treasure...`,
      secretHiddenTitle: 'Card Hidden',
      secretHiddenSub: 'Tap "Show" to peek at your treasure goal',
      targetOnSpare: '💡 This treasure is currently on the Spare Tile!',
      targetOnBoard: 'Look for the glowing floating treasure on the board!',
      returnHomeTitle: (corner) => `Return Home (${corner})`,
      returnHomeSub: 'All treasures found! Return to your castle corner to win!',
      instShift: 'Your turn! Rotate the spare tile, then click a golden arrow to push the maze.',
      instMove: 'Click any glowing tile to hop there, or click Stay Here.',
      instWait: (name) => `Waiting for ${name}'s turn...`,
      instTakeover: (name) => `${name} disconnected — AI is playing their turn...`,
      instWin: (name) => `🏆 ${name} wins!`,
      tagYou: 'You',
      tagHost: 'Host',
      tagTurn: 'Turn',
      tagAiTakeover: 'Offline · AI',
      statusHome: 'Heading Home',
      statusCards: (c, t) => `${c} / ${t} Found`,
      statusReady: '🟢 Ready',
      statusOffline: '⚪ Offline',
      forbiddenTip: 'Blocked: cannot immediately reverse the last push',
      forbiddenToast: 'You cannot immediately push back the last tile!',
      savedRoomLabel: (code) => `Last online room: ${code}`,
      copiedToast: (code) => `Invite link copied (Room ${code})!`,
      victoryTitle: (name) => `${name} Wins!`,
      victoryDesc: (turns, total) => `Completed in ${turns} turns after collecting all ${total} treasures and returning home.`,
      handoffTitle: (name) => `Pass to ${name}`,
      subSolo: (aiCount, smart) => `Solo Mode · vs ${aiCount} ${smart ? 'Smart' : 'Easy'} AI`,
      subPass: (n) => `Pass & Play · ${n} Players`,
      subOnline: (code) => `Online Room · ${code}`,
      arrowLabel: (dir, idx) => {
        const n = idx + 1;
        if (dir === 'down') return `Push Column ${n} Down`;
        if (dir === 'up') return `Push Column ${n} Up`;
        if (dir === 'right') return `Push Row ${n} Right`;
        return `Push Row ${n} Left`;
      },
      // 4 New Variants
      lblRuleset: 'Game Ruleset',
      rsClassic: '🏰 Classic',
      rsClassicDesc: 'Secret treasure hunt',
      rsRush: '🌟 Treasure Rush',
      rsRushDesc: 'Race for 1 shared goal',
      rsCoop: '🤝 Co-op Escape',
      rsCoopDesc: 'Team up vs turn limit',
      lblModifiers: 'Special Modifiers (Optional)',
      modSpells: '🪄 Magic Spells',
      modSpellsDesc: 'Wall Pass / 2x Push / Swap',
      modFog: '🔦 Torchlight Fog',
      modFogDesc: 'Only 2 tiles lit nearby',
      spellsTitle: '🪄 Magic Spells (Use during Move)',
      spellWall: '🧱 Wall Pass',
      spellDouble: '🔄 2x Push',
      spellSwap: '🌀 Swap',
      spellSwapPick: 'Pick a player to swap places with:',
      rushTargetTitle: 'Shared Race Goal',
      coopTargetTitle: 'Shared Team Goal',
      coopReturnAll: 'Everyone Return Home!',
      coopBanner: (found, goal, left) => `🤝 Team ${found}/${goal} · ${left} Rounds Left`,
      rushBanner: (goal) => `🌟 Treasure Rush · First to ${goal} pts wins`,
      coopWinTitle: '🎉 Team Escaped the Labyrinth!',
      coopWinDesc: (turns, goal) => `Awesome teamwork! Found all ${goal} treasures and returned home in ${turns} rounds!`,
      coopLoseTitle: '⏰ Out of Turns — So Close!',
      coopLoseDesc: (found, goal) => `Your team found ${found} / ${goal} treasures. Try again together!`,
      rushScore: (s, g) => `${s} / ${g} pts`,
      coopHomeOk: '🏰 Safe Home',
      coopHomeWait: '🏃 Heading Home',
      mod3D: '🗼 3D Towers',
      mod3DDesc: 'Climb 1 floor at a time',
      spellFly: '🪽 Magic Wings',
      tilt3D: '📐 3D Tilt',
      tilt2D: '🗺️ Flat View'
    }
  };

  let lang = 'zh';
  try {
    const saved = localStorage.getItem('labyrinth_lang');
    if (saved === 'en' || saved === 'zh') lang = saved;
  } catch {}

  return {
    getLang() { return lang; },
    setLang(next) {
      lang = next === 'en' ? 'en' : 'zh';
      try { localStorage.setItem('labyrinth_lang', lang); } catch {}
      document.documentElement.lang = lang === 'en' ? 'en' : 'zh-HK';
      return lang;
    },
    toggleLang() {
      return this.setLang(lang === 'zh' ? 'en' : 'zh');
    },
    t(key, ...args) {
      const val = STRINGS[lang][key] ?? STRINGS.zh[key] ?? key;
      return typeof val === 'function' ? val(...args) : val;
    },
    treasureName(id) {
      return TREASURE_NAMES[lang][id] || TREASURE_NAMES.zh[id] || id;
    },
    cornerName(idx) {
      return CORNER_NAMES[lang][idx] || CORNER_NAMES.zh[idx] || '';
    }
  };
})();
