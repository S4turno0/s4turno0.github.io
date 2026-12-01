# 王孝裕博士個人學術網站

國立雲林科技大學電機工程系助理教授王孝裕（Dr. Hsiao-Yu Wang / Shon Wang）的靜態個人網站。繁體中文為主，頁首可切換英文。內容來自簡報整理稿，不另補簡報沒有的事實。

## 本地預覽

需要 Node.js 22 以上。

```bash
npm install
npm run dev
```

開發伺服器預設是 <http://localhost:4321>。正式靜態檔：

```bash
npm run build
npm run preview
```

建置結果在 `dist/`。

## 改內容

文字與名單都在 `src/data/`，改完重新建置即可。簡報整理稿在 `source/content.md` 與 `source/slides.md`，網站不直接提供這兩個檔。

| 檔案 | 內容 |
| --- | --- |
| `src/data/site.ts` | 姓名、職稱、聯絡方式 |
| `src/data/about.ts` | 學歷、經歷 |
| `src/data/research.ts` | 研究領域、方法、博士論文 |
| `src/data/industry.ts` | 研究計畫、產學案例、訪視照片 |
| `src/data/publications.ts` | 5 篇 SCI、5 篇會議論文、6 件專利 |
| `src/data/teaching.ts` | 可開課程、學生指導 |
| `src/data/honors.ts` | 獲獎、媒體、偏鄉科技教育 |

每段中英文字是一組 `{ zh, en }`。圖片放在 `public/images/`，路徑寫成 `/images/...`。圖說沿用 `public/images/README.md`。

### 聯絡方式

在 `src/data/site.ts` 的 `contact`：

- `email`：`shon0808@yuntech.edu.tw`
- `office`：雲科大工程二館 EL231
- `phone`、`orcid`、`googleScholar` 目前是空字串。空字串不會出現在聯絡頁。填上電話、ORCID 網址或 Google Scholar 網址後就會顯示。

職稱為「國立雲林科技大學電機工程系 助理教授」。

### 半導體 30 萬計畫只列一次

簡報把「114年半導體製程設備品質關聯分析預測研究計畫／工研院／30萬」連續寫了兩次。`src/data/industry.ts` 裡 `ocuProjects` 上方的註解標明可能是重複貼上，網站只列一次。若確認是兩件不同計畫，再把第二筆加回去。

### 刻意沒放上網站的簡報內容

- 「Why me?」、Ready to Research / Teach / Connect
- 與彰師大互補、彰師大 AI 創能基地
- 3–5 年國科會計畫藍圖
- “Commitment to NYUST Mechanical Engineering” 標語
- 把「智慧健康照護」當成研究主軸

2018 台灣創新技術博覽會銀牌與 2020／2021 台灣技術交易發明展分開列出。教學頁寫明是可開課程，不是正式課表。人像原圖 483×528，頁面上保持小尺寸。

`public/images/logos/logo-cover-mark.png` 機構不明，沒有用在頁面上。

## 部署

### Vercel

匯入此專案，框架選 Astro，輸出目錄 `dist`。不需要改 `base`。

### GitHub Pages

若網站在 `https://<user>.github.io/<repo>/`，請在 `astro.config.mjs` 加上：

```js
export default defineConfig({
  site: 'https://<user>.github.io',
  base: '/<repo>/',
  trailingSlash: 'always',
});
```

使用者網站（`https://<user>.github.io/`）則不要設 `base`。建置 `dist/` 後，把該目錄發布到 Pages。


## 內容修改

請參考 [EDITING.md](./EDITING.md)。
