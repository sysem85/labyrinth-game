# 變幻迷宮 Labyrinth — 單人 / 本機 / Cloudflare 多人連線版

經典 Ravensburger 桌遊《變幻迷宮》（*Labyrinth*）網頁版，支援 **單人對戰 AI**、**本機多人（Pass & Play）** 及 **即時多人連線模式**（採用 Cloudflare Workers + Durable Objects WebSockets）。

## 功能特色

- **🌐 多人連線模式（Cloudflare Durable Objects）**
  - **開房（Host）與加入（Join）**：房主開房自動產生 4 位房號及一鍵複製邀請連結（`?room=XXXX`），房主可自由加電腦 AI 填滿 2–4 人座位及揀選局數／難度。
  - **斷線自動 AI 接管**：玩家中途斷線或關閉網頁後，房間會即時顯示「斷線·AI代管」，2.5 秒後由進階 AI 自動代打佢嘅回合，唔會卡住成場遊戲。
  - **無縫重連收回控制權**：斷線玩家只需重新打開同一條房號連結（或按「立即重連」），就會自動認返原本座位並即時收回控制權（支援換裝置手動接管斷線座位）。
  - **伺服器防偷睇**：每個玩家只會收到自己嘅秘密目標寶物卡，無法偷睇對手目標。
- **🤖 單人離線模式 / 👥 本機多人模式**
  - 直接雙擊打開 `public/index.html` 即可完全離線遊玩。

## 部署上 Cloudflare Workers（支援免費方案）

本專案使用 SQLite-backed Durable Objects + Workers Static Assets，**Cloudflare Workers 免費方案即可直接部署**：

### 方法 A：本地指令一鍵部署
```bash
npm install
npx wrangler login
npm run deploy
```

### 方法 B：喺 Cloudflare Dashboard 連接 GitHub 自動部署
1. 打開 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Workers** → **Import a repository**。
2. 揀 `sysem85/labyrinth-game`，Build command 留空，Deploy command 填 `npx wrangler deploy`。
3. 按 **Save and Deploy** 即可上線並取得 `https://labyrinth-game.<your-subdomain>.workers.dev` 公開網址！

## 本地測試多人連線

```bash
npm install
npm run dev
```
打開瀏覽器兩個分頁連到 `http://localhost:8787`，一個開房、另一個用邀請連結加入即可實測連線、斷線 AI 接管同重連！
