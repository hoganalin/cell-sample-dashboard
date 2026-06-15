import axios from 'axios'

// 建立一個 axios 實例（對照你在 React 專案常做的 axios.create）。
// 把 baseURL 集中設定，之後呼叫 API 只要寫相對路徑 '/samples' 即可。
export const http = axios.create({
  baseURL: 'http://localhost:3001', // json-server 假後端
  timeout: 8000,
})

// 「請求攔截器」：每一個送出的請求，自動夾帶 Authorization header。
// 這就是真實專案裡「登入後自動帶 token」的做法，面試會問。
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 「回應攔截器」：集中處理錯誤（這裡先簡單把錯誤往外丟，之後可加 401 自動登出等）。
http.interceptors.response.use(
  (response) => response,
  (error) => {
    // 真實專案這裡常做：401 → 導回登入頁、顯示全域錯誤通知…
    return Promise.reject(error)
  },
)
