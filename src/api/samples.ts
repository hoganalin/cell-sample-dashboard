import { http } from "./http";
import type { Sample, NewSample } from "@/types/sample";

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

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 4 你的任務：新增、刪除                                  │
// └─────────────────────────────────────────────────────────────┘

// TODO A：createSample —— 新增一筆樣本（POST /samples）
//   參數：payload 是 NewSample（沒有 id，id 由 json-server 自動產生）
//   提示：
//     React fetch:  fetch('/samples', { method:'POST', body: JSON.stringify(payload) })
//     axios:        http.post('/samples', payload)   ← 第二個參數就是 body，會自動轉 JSON
//   步驟：
//     1. const res = await http.post<Sample>('/samples', payload)
//     2. return res.data   ← 回傳的是後端建立好（含新 id）的那筆
export async function createSample(payload: NewSample): Promise<Sample> {
  // 你寫這裡：
  const res = await http.post<Sample>("/samples", payload);
  return res.data;
}

// TODO B：deleteSample —— 刪除一筆樣本（DELETE /samples/:id）
//   參數：id: string
//   提示：
//     axios:  http.delete(`/samples/${id}`)
//   這支不用回傳值，但記得 await
export async function deleteSample(id: string): Promise<void> {
  await http.delete(`/samples/${id}`);
}

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 5 你的任務：讀單筆、更新                                │
// └─────────────────────────────────────────────────────────────┘

// TODO E：getSample —— 讀一筆樣本（GET /samples/:id）
//   跟 getSamples 幾乎一樣，差別：
//     - 網址多了 /${id}
//     - 泛型是單一筆 <Sample>（不是陣列 <Sample[]>）
//   步驟：const res = await http.get<Sample>(`/samples/${id}`); return res.data
export async function getSample(id: string): Promise<Sample> {
  // 你寫這裡：
  const res = await http.get<Sample>(`/samples/${id}`);
  return res.data;
}

// TODO F：updateSample —— 更新一筆（PUT /samples/:id）
//   跟 createSample 很像，差別：用 http.put、網址帶 id
//   提示：const res = await http.put<Sample>(`/samples/${id}`, payload); return res.data
export async function updateSample(
  id: string,
  payload: NewSample,
): Promise<Sample> {
  const res = await http.put<Sample>(`/samples/${id}`, payload);
  return res.data;
}
