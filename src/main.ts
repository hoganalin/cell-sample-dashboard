import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhTw from 'element-plus/es/locale/lang/zh-tw'

import App from './App.vue'
import router from './router'
import './styles/main.css'

// createApp 建立 Vue 應用實例（對照 React 的 createRoot(...).render(<App/>)）
const app = createApp(App)

// 安裝外掛：Pinia（狀態管理）、Router（路由）、Element Plus（UI 庫）
app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhTw })

app.mount('#app')
