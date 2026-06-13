# 細胞樣本分析儀表板 — 實作計畫（教學版）

**Goal:** 從零打造一個 Vue 3 + TS 的細胞樣本分析 SPA，作為應徵醫華生技前端的作品集，並讓已會 React 的使用者學會 Vue。

**Architecture:** Vue 3 `<script setup>` + Pinia + Vue Router + Axios 串接 json-server 假後端，Element Plus 做 UI，Vitest 測試。

**Tech Stack:** Vue 3, TypeScript, Vite, Pinia, Vue Router, Axios, Element Plus, json-server, Vitest

**教學分工：** 🤖=Claude 寫（scaffold/HTML/CSS/樣板）　✍️=你寫（Vue 反應式邏輯，我帶）

---

## 里程碑 1：環境搭建 🤖

- [ ] 用 Vite 建立 Vue3 + TS 專案
- [ ] 安裝 Pinia / Vue Router / Axios / Element Plus / json-server
- [ ] 接好 Pinia、Router、Element Plus 到 `main.ts`
- [ ] 建立 `db.json` 假資料（10+ 筆細胞樣本）
- [ ] 設定 `npm run mock` 跑 json-server、`npm run dev` 跑前端
- [ ] 確認瀏覽器能開、API 能回資料
- [ ] commit

## 里程碑 2：登入流程

- [ ] 🤖 `LoginView.vue` 的 HTML + CSS 樣板，留 Vue TODO
- [ ] ✍️ `ref` 綁定帳密（對照 React `useState`）
- [ ] ✍️ Pinia `auth` store：存 token、`isLoggedIn`（對照 Redux/Context）
- [ ] ✍️ 登入事件處理 + 假驗證 + 導頁
- [ ] 🤖 Router 路由守衛樣板，✍️ 你補判斷邏輯
- [ ] commit

## 里程碑 3：樣本列表（讀取）

- [ ] 🤖 `api/http.ts` axios 實例 + 攔截器樣板
- [ ] ✍️ `api/samples.ts` 的 `getSamples()`（對照 fetch/async）
- [ ] 🤖 `SamplesView.vue` + `SampleTable.vue` 的 Element Plus 表格樣板
- [ ] ✍️ `onMounted` 抓資料填入 `ref`（對照 `useEffect`）
- [ ] ✍️ 篩選框 `v-model` + `computed` 過濾（對照 `useMemo`）
- [ ] commit

## 里程碑 4：CRUD（新增/編輯/刪除）

- [ ] 🤖 `SampleFormDialog.vue` 對話框表單樣板
- [ ] ✍️ 新增樣本：POST + 更新列表
- [ ] ✍️ 刪除樣本：DELETE + 確認框
- [ ] ✍️ Pinia `samples` store 收斂資料與操作
- [ ] commit

## 里程碑 5：詳情頁

- [ ] 🤖 `SampleDetailView.vue` 樣板
- [ ] ✍️ 用 `route.params.id` 抓單筆（對照 useParams）
- [ ] ✍️ `watch` 路由變化重新抓資料
- [ ] ✍️ 編輯送 PUT 更新
- [ ] commit

## 里程碑 6：儀表板

- [ ] 🤖 `DashboardView.vue` + `StatCard.vue` + 圖表元件樣板
- [ ] ✍️ `computed` 聚合各狀態/類型數量
- [ ] ✍️ 圖表資料綁定
- [ ] commit

## 里程碑 7：加分項

- [ ] ✍️🤖 Vitest：幫一個 computed 篩選 + 一個元件寫單元測試
- [ ] 🤖 效能：路由 lazy load、`<keep-alive>`、列表 virtual scroll
- [ ] 🤖 資安：README 說明 XSS/`v-html` 防範、token 存放權衡
- [ ] 🤖 README：專案說明 + 技術對應職缺表 + 截圖
- [ ] commit

## 里程碑 8：上 GitHub

- [ ] 整理 commit、推上 GitHub
- [ ] 確認 README 漂亮、可被面試官瀏覽

---

## React → Vue 對照速查（教學參考）

| React | Vue 3 |
|---|---|
| `useState` | `ref` / `reactive` |
| `useEffect(fn, [])` | `onMounted` |
| `useEffect(fn, [dep])` | `watch(dep, fn)` |
| `useMemo` | `computed` |
| Context / Redux | Pinia |
| `onClick={fn}` | `@click="fn"` |
| `{cond && <X/>}` | `v-if="cond"` |
| `arr.map(...)` | `v-for="x in arr"` |
| `value` + `onChange` | `v-model` |
| `useParams()` | `useRoute().params` |
