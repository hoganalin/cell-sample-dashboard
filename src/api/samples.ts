import { http } from "./http";
import type { Sample } from "@/types/sample";

// 這一層叫「API service 層」：把所有跟樣本有關的後端呼叫集中在這裡，
// 元件只管呼叫 getSamples()，不用知道網址細節。（對照你在 React 常拆的 api/ 資料夾）

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 3 你的任務：寫 getSamples                              │
// └─────────────────────────────────────────────────────────────┘
//
// 目標：用 http 向 GET /samples 拿全部樣本，回傳 Sample[]。
//
// 提示（對照 React 的 fetch/async）：
//   React:  const res = await fetch('/samples'); const data = await res.json()
//   axios:  const res = await http.get('/samples'); 資料在 res.data
//
//   - http.get 回傳的是 Promise，所以函式要 async
//   - 用泛型告訴 axios 回來的型別：http.get<Sample[]>('/samples')
//     這樣 res.data 就會被 TS 推導成 Sample[]
//   - 最後 return res.data
//
// TODO：完成下面這個函式
export async function getSamples(): Promise<Sample[]> {
  // 你寫這裡：
  // const res = await ...
  // return ...
  const res = await http.get<Sample[]>("/samples");
  return res.data;
}
