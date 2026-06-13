# 細胞樣本分析儀表板 — 設計文件 (Design Spec)

- 日期：2026-06-13
- 目的：作為應徵「醫華生技 CytoAurora 前端工程師」的作品集專案，同時作為 React 開發者學習 Vue 3 的教學專案。
- 狀態：已與使用者確認，待轉入實作計畫 (writing-plans)。

## 1. 背景與目標

使用者已熟悉 React，但不熟 Vue。目標是用一個**主題對準該公司本業**（稀有細胞擷取分析系統）的專案，一次涵蓋職缺要求的所有核心與加分技能，最大化獲得面試的機率。

成功標準：
1. 涵蓋職缺所有核心技能（Vue3/Composition API、Pinia、Vue Router、Vite、Axios/RESTful）。
2. 涵蓋主要加分項（TypeScript、Element Plus、效能優化、Vitest、資安意識、Git 流程）。
3. 使用者透過此專案實際理解並能口述 Vue 各核心概念（用 React 對照記憶）。
4. 成品可在本機 `npm run dev` 跑起來並 demo，最終推上 GitHub。

## 2. 教學分工模式

- **Claude 負責**：專案 scaffold、所有 HTML 結構、所有 CSS/樣式、json-server 假資料與設定、Element Plus 接線樣板、解釋概念。
- **使用者負責**：Vue 的反應式與邏輯部分 —— `ref`/`reactive`、`computed`、`watch`、Pinia store、Axios 呼叫、事件處理。
- **教學方法**：每段先解釋概念 → 給 React 對照 → 留 TODO 由使用者填寫 → Claude 檢查回饋。
  - 對照表：`useState`→`ref`、`useEffect`→`onMounted`/`watch(Effect)`、`useMemo`→`computed`、Context/Redux→Pinia、props 同名、`onClick`→`@click`、條件渲染→`v-if`、列表→`v-for`。

## 3. 技術棧

| 類別 | 選用 | 對應職缺 |
|---|---|---|
| 框架 | Vue 3 + `<script setup>` Composition API | Vue 框架專精 |
| 語言 | TypeScript | 加分：TS |
| 建置 | Vite | 構建工具 |
| 狀態 | Pinia | 狀態管理 |
| 路由 | Vue Router（守衛 + lazy load） | 路由管理 |
| HTTP | Axios | API 串接 |
| 假後端 | json-server | RESTful CRUD 練習 |
| UI 庫 | Element Plus | 加分：UI 元件庫 |
| 測試 | Vitest（+ Vue Test Utils） | 加分：單元測試 |
| 效能 | 路由 lazy load、`<keep-alive>`、virtual scroll | 加分：效能優化 |
| 資安 | XSS/`v-html` 防範、token 存放討論 | 加分：資安意識 |
| 版控 | Git 分支流程（feature 分支 → 合併） | Git 協作 |

Vue 2 採口頭補充（面試時能說明 Options API 與 Composition API 差異），不另寫程式碼。

## 4. 頁面與路由

| 路由 | 頁面 | 練到的 Vue 重點 |
|---|---|---|
| `/login` | 登入頁 | `v-model` 表單綁定、表單驗證、Pinia 寫入 token |
| `/` | 儀表板（總覽圖表） | `computed` 聚合統計、圖表元件、`onMounted` 抓資料 |
| `/samples` | 樣本列表（表格+篩選+分頁） | `v-for`、篩選 `computed`、CRUD、virtual scroll |
| `/samples/:id` | 樣本詳情（編輯） | 動態路由參數、`watch`、表單編輯送 API |

路由守衛：未登入訪問 `/`、`/samples`、`/samples/:id` → 導回 `/login`。

## 5. 資料模型

```ts
interface Sample {
  id: number
  sampleCode: string      // 樣本編號 e.g. "CY-2026-0042"
  patientId: string       // 病患代號（去識別化）
  cellType: string        // 細胞類型 e.g. "循環腫瘤細胞 CTC"
  cellCount: number       // 細胞計數
  purity: number          // 純度 %（0-100）
  status: 'pending' | 'analyzing' | 'completed' | 'failed'
  collectedAt: string     // 採集日期 (ISO)
}
```

儀表板聚合：各 `status` 數量、各 `cellType` 分布、`purity` 趨勢。

## 6. 專案結構（規劃）

```
src/
  main.ts
  App.vue
  router/index.ts
  stores/
    auth.ts          # 登入狀態 + token
    samples.ts       # 樣本資料 CRUD + 篩選
  api/
    http.ts          # axios 實例（攔截器加 token）
    samples.ts       # 樣本 API 函式
  types/
    sample.ts
  views/
    LoginView.vue
    DashboardView.vue
    SamplesView.vue
    SampleDetailView.vue
  components/
    SampleTable.vue
    SampleFormDialog.vue
    StatCard.vue
    StatusChart.vue
  __tests__/         # Vitest
db.json              # json-server 假資料
```

## 7. 開發里程碑（順序）

1. 環境搭建：Vite + Vue3 + TS + Pinia + Router + Element Plus + json-server 跑起來。
2. 登入流程：表單 + Pinia auth store + 路由守衛。
3. 樣本列表：Axios 抓資料 + Element Plus 表格 + 篩選。
4. CRUD：新增/編輯/刪除樣本（對話框表單）。
5. 詳情頁：動態路由 + 編輯送出。
6. 儀表板：統計 `computed` + 圖表。
7. 加分項：Vitest 測試 + 效能優化（lazy load / keep-alive / virtual scroll）+ 資安說明 + README。
8. Git：全程 feature 分支，整理 commit 後推上 GitHub。

## 8. 範圍界線 (YAGNI)

- 不做真實後端/資料庫（json-server 足夠）。
- 不做真實身份驗證後端（登入為前端模擬 + 假 token）。
- 不做多語系、不做深色模式（除非後續有時間）。
- 圖表庫初期用輕量方案（Element Plus 內或簡易 SVG/Chart 套件），不過度設計。
```