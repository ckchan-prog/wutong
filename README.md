# 梧桐

「鳳凰非梧桐不棲」——這是整個 **梧桐 monorepo**。

根目錄是梧桐網站首頁（App Store 風格），用來把各個程式一格格擺出來。真正的產品放在 `apps/`，之後共用的程式放在 `packages/`。

```
wutong/
├── index.html          # 梧桐首頁（入口）
├── apps.json           # 首頁上出現哪些 App
├── apps/               # 各個獨立 App
│   └── kids-racer/
├── packages/           # 之後共用的套件
└── assets/icons/       # App 圖標
```

## 開始使用

不要直接用 `file://` 打開 `index.html`（瀏覽器會擋 `fetch`，`apps.json` 載不入）。用本機靜態伺服器：

```bash
python3 -m http.server 5173
```

或在已安裝 Node 之後：

```bash
npm run dev
```

然後打開 `http://localhost:5173/`。

## 部署到 Cloudflare Workers

整個梧桐網站（首頁 + `apps/` 裡的各個 App）由一個 Worker 提供：`wutong`。

```bash
npx wrangler login
npm run deploy
```

上線後會在 `https://wutong.ckchan.workers.dev/`。

## 點樣加新 App

1. 在 `apps/` 新建資料夾（詳見 [`apps/README.md`](./apps/README.md)）
2. 在根目錄 `apps.json` 加一筆：

```json
{
  "id": "my-app",
  "name": "我的程式",
  "description": "一句簡介（會自動截短）",
  "href": "./apps/my-app/",
  "tag": "工具",
  "icon": "./assets/icons/my-app.png"
}
```

- **id**：唯一識別（方便日後擴充排序／搜尋）
- **name**：顯示名稱
- **description**：簡介
- **href**：連結（相對路徑或 https 外部連結）
- **tag**：右上角小標籤（可留空）
- **icon**：圖標圖片路徑（可留空，會使用 fallback 葉形）
- **lucideIcon**：也可填 Lucide 圖標名稱，例如 `"car"`

## 圖標建議

- 建議尺寸：**256×256** 或以上（正方形）
- 格式：PNG / WebP
- 放置位置：`assets/icons/`

## 切換顯示

右上角有「切換：圖標 / 列表」，會記住你的選擇（使用瀏覽器 localStorage）。
