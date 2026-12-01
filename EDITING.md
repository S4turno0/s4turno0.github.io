# 網站內容修改指南

網站的文字內容都放在 `src/data/` 資料夾，照片放在 `public/images/`。一般改內容**不需要動版面程式**（`src/pages/`、`src/layouts/`、`src/styles/`）。

## 哪個檔案放什麼內容

| 想改的內容 | 檔案 | 主要欄位 |
|---|---|---|
| 姓名、職稱、系所、學校、首頁簡介、專長、研究願景 | `src/data/site.ts` | `profile`、`intro` |
| 聯絡資料（Email、研究室、電話、ORCID、Google Scholar） | `src/data/site.ts` | `contact`（電話、ORCID、Scholar 留空就不會顯示） |
| 學校／系所網站連結 | `src/data/site.ts` | `links` |
| 上方選單 | `src/data/site.ts` | `nav` |
| 學歷、經歷 | `src/data/about.ts` | `education`、`experience` |
| 研究主題卡片、研究主軸、研究方法、博士論文 | `src/data/research.ts` | `themes`、`axes`、`methods`、`dissertation` |
| 期刊論文、會議論文 | `src/data/publications.ts` | `sciPapers`、`conferencePapers` |
| 專利 | `src/data/publications.ts` | `patents` |
| 產學合作計畫、資策會計畫、產學案例、合作夥伴、參訪照片 | `src/data/industry.ts` | `ocuProjects`、`iiiProjects`、`cases`、`partners`、`visits` |
| 得獎、媒體報導、USR／推廣活動 | `src/data/honors.ts` | `listedAwards`、`innotech2018`、`media`、`outreach` |
| 授課課程、指導學生得獎 | `src/data/teaching.ts` | `undergradRows`、`gradRows`、`mentoring` |

首頁的統計數字（SCI 篇數、會議論文篇數、專利件數）會依照 `publications.ts` 裡的筆數**自動計算**；新增一篇論文，數字就會跟著變。「15 年產業實務」寫在 `src/pages/index.astro` 的 `stats`。

## 中英文怎麼寫

每段文字都要同時給中文和英文：

```ts
{ zh: '中文內容', en: 'English text' }
```

例如在 `sciPapers` 裡新增一篇論文，複製一筆現有的資料再修改：

```ts
{
  tag: { zh: 'SCI　Q1', en: 'SCI · Q1' },
  citation: 'Wang, H. Y., ... (2027). 論文標題. 期刊名稱, 卷(期), 頁碼.',
  detail: { zh: '2026 JIF：4.2', en: '2026 JIF: 4.2' },
  href: 'https://doi.org/xxxx',   // 選填
},
```

注意：每一筆後面要有逗號 `,`，引號要成對。

## 照片放在哪裡

照片都放在 `public/images/`，依類別分資料夾：

| 資料夾 | 內容 |
|---|---|
| `portrait/` | 個人照、大頭照 |
| `research/` | 研究圖表、系統展示畫面 |
| `industry/` | 產學案例、活動合照、參訪照片 |
| `awards/` | 獎狀、頒獎照片 |
| `students/` | 指導學生得獎照片 |
| `media/` | 新聞報導截圖 |
| `outreach/` | USR／STEM 推廣活動 |
| `logos/` | 合作單位標誌 |
| `graphics/` | 插圖 |

新增照片的步驟：把檔案放進對應的資料夾（檔名建議用英文小寫和 `-`），再到資料檔加一筆，路徑從 `/images/` 開始寫：

```ts
{ src: '/images/awards/new-award-2027.jpg', alt: { zh: '照片說明', en: 'Caption' } }
```

## 改完之後怎麼上線

1. （選擇性）在電腦上預覽：`npm install` 後執行 `npm run dev`，打開 http://localhost:4321
2. 確認可以建置：`npm run build`
3. 把修改推送（push）到 GitHub 的 `main` 分支，GitHub Actions 會自動部署，約 1～2 分鐘後 https://shon0808.github.io/ 就會更新。

不熟悉這些步驟的話，直接告訴助理「要改哪裡、改成什麼」，助理會幫您修改並上線。
