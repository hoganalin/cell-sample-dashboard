# 細胞樣本分析儀表板 · CytoAurora Sample Dashboard

一個模擬生醫實驗室「稀有細胞擷取分析系統」前端的單頁應用 (SPA)：管理細胞樣本、檢視分析數據、登入權限控管。以 **Vue 3 + TypeScript** 打造，串接 RESTful API 完成樣本的增刪查改與數據視覺化。

> 本專案為作品集示範用，後端以 [json-server](https://github.com/typicode/json-server) 模擬，登入為前端示範流程。

---

## 📸 畫面預覽

| 登入 | 儀表板 | 樣本列表 |
|---|---|---|
| ![登入](docs/screenshots/login.png) | ![儀表板](docs/screenshots/dashboard.png) | ![樣本列表](docs/screenshots/samples.png) |

---

## 🚀 快速開始

需要 Node.js 18+。

```bash
npm install

# 終端機 1：啟動假後端 API（http://localhost:3001）
npm run mock

# 終端機 2：啟動前端開發伺服器（http://localhost:5173）
npm run dev
```

其他指令：

```bash
npm run build   # 型別檢查 + 打包
npm run test    # 執行單元測試 (Vitest)
```

登入頁輸入任意帳號密碼即可進入（示範用）。

---

## 🛠 技術棧

| 類別 | 技術 |
|---|---|
| 框架 | Vue 3（`<script setup>` Composition API） |
| 語言 | TypeScript（全程型別） |
| 建置工具 | Vite |
| 狀態管理 | Pinia |
| 路由 | Vue Router（路由守衛 + 懶載入） |
| HTTP | Axios（攔截器自動帶 token） |
| UI 元件庫 | Element Plus |
| 測試 | Vitest |
| 假後端 | json-server |

---

## ✨ 功能

- **登入 / 權限**：表單驗證、Pinia 管理登入狀態、token 持久化、路由守衛保護內頁。
- **樣本列表**：表格呈現、關鍵字搜尋（編號 / 病患代號，大小寫不敏感）、狀態篩選。
- **CRUD**：對話框新增、確認框刪除、詳情頁編輯（POST / DELETE / PUT）。
- **儀表板**：以 `computed` 聚合統計（總數、各狀態、平均純度、細胞類型分布），純 CSS 圖表呈現。

---

## 🗂 專案結構

```
src/
  api/           # API service 層（http 實例 + 攔截器、樣本 CRUD）
  stores/        # Pinia（auth 登入狀態）
  router/        # 路由表 + 守衛
  views/         # 頁面（登入 / 儀表板 / 列表 / 詳情）
  components/    # 可重用元件（對話框、統計卡片）
  layouts/       # 共用版面（含 keep-alive 出口）
  utils/         # 純函式（篩選邏輯，含單元測試）
  types/         # TypeScript 型別定義
```

設計原則：**API 與畫面分層**（元件不直接碰網址）、**邏輯抽成純函式**（好測試、好重用）。

---

## ⚡ 效能優化

- **路由懶載入 (Lazy loading)**：每個頁面以 `() => import(...)` 動態載入，首屏只下載必要程式碼。
- **`<keep-alive>`**：快取列表頁元件，從詳情返回時保留篩選條件與捲動位置，免重抓。
- **可延伸**：資料量大時，列表可改用 Element Plus 的虛擬滾動 `el-table-v2`（Virtual Scroll）；Element Plus 亦可改為按需匯入進一步縮小打包體積。

---

## 🔒 資安考量

前端資安意識（對應職缺加分項）：

- **XSS 防範**：本專案一律使用 Vue 的文字插值 `{{ }}`，Vue 預設會將內容轉義，不會把使用者輸入當 HTML 執行。**刻意避免使用 `v-html`**；若必須渲染 HTML，會先以 DOMPurify 等工具消毒，杜絕注入腳本。
- **Token 存放權衡**：示範使用 `localStorage` 保存 token（換頁/重整不需重登）。實務上需權衡：
  - `localStorage`：方便，但可被 XSS 讀取。
  - `httpOnly` Cookie：JS 讀不到（防 XSS 竊取），但需後端配合並防範 CSRF。
  - 正式產品建議採 `httpOnly` Cookie + CSRF token，或縮短 token 效期搭配 refresh token。
- **集中式請求處理**：透過 Axios 攔截器統一附加授權標頭，回應攔截器可集中處理 401（自動登出）等，避免授權邏輯散落各處。

---

## ✅ 測試

篩選邏輯抽為純函式 `utils/sampleFilters.ts`，以 Vitest 撰寫單元測試，涵蓋：依狀態篩選、關鍵字搜尋、大小寫不敏感、空條件回傳全部。

```bash
npm run test
```
