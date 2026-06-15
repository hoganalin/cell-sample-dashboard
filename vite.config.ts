/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // 讓我們可以用 "@/..." 代表 src 目錄（對照你在 React 常設的 "@" 別名）
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  test: {
    globals: true, // 讓 describe/it/expect 不用 import 就能用
    environment: 'jsdom', // 模擬瀏覽器環境（測元件時需要）
  },
})
