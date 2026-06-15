<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();

// ┌─────────────────────────────────────────────────────────────┐
// │ 課 2A：你的任務（對照你熟悉的 React）                          │
// └─────────────────────────────────────────────────────────────┘
//
// React 你會這樣寫：
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError]       = useState('')
//   const [loading, setLoading]   = useState(false)
//
// Vue 3 的對照寫法是用 ref()。ref 包住一個值，之後用 .value 讀寫。
// 在 <template> 裡用不用加 .value（Vue 會自動拆封），只有在 <script> 裡要加 .value。
//
// TODO 1：用 ref 建立四個反應式變數（型別用 <string> / <boolean>）
//   const username = ref('')        ← 對照 useState('')
//   const password = ref('')
//   const error = ref('')
//   const loading = ref(false)
const username = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);
const auth = useAuthStore();
// TODO 2：寫 handleLogin（表單送出時呼叫）
//   規則：
//   1. 先把 error 清空（error.value = ''）
//   2. 如果 username 或 password 是空字串 → 設定 error.value = '請輸入帳號與密碼' 然後 return
//   3. 否則：loading.value = true，假裝呼叫 API（這堂課先不接後端），
//      然後 router.push('/') 導到儀表板
//   提示：讀值要寫 username.value，不是 username
//
function handleLogin() {
  error.value = "";
  if (username.value === "" || password.value === "") {
    error.value = "請輸入帳號與密碼";
    return;
  }
  loading.value = true;
  auth.login(username.value);
  router.push("/");
}
</script>

<template>
  <div class="login-page">
    <form class="login-card" @submit.prevent="handleLogin">
      <div class="logo">🔬</div>
      <h1>CytoAurora</h1>
      <p class="subtitle">細胞樣本分析系統</p>

      <label class="field">
        <span>帳號</span>
        <!-- v-model 把 input 的值和 username 雙向綁定（= React 的 value + onChange 二合一） -->
        <input
          v-model="username"
          type="text"
          placeholder="輸入帳號"
          autocomplete="username"
        />
      </label>

      <label class="field">
        <span>密碼</span>
        <input
          v-model="password"
          type="password"
          placeholder="輸入密碼"
          autocomplete="current-password"
        />
      </label>

      <!-- v-if：條件渲染（= React 的 {error && <p>...</p>}），error 有值才顯示 -->
      <p v-if="error" class="error">{{ error }}</p>

      <!-- :disabled 是屬性綁定（= React 的 disabled={loading}） -->
      <button type="submit" class="submit" :disabled="loading">
        {{ loading ? "登入中…" : "登入" }}
      </button>

      <p class="hint">提示：本專案為 demo，輸入任意帳密即可登入</p>
    </form>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #1f6feb 0%, #0b3d91 100%);
}

.login-card {
  width: 360px;
  padding: 40px 32px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: center;
}

.logo {
  font-size: 40px;
}

.login-card h1 {
  font-size: 24px;
  margin: 4px 0 0;
  letter-spacing: 1px;
}

.subtitle {
  color: var(--cy-muted);
  margin: 0 0 20px;
  font-size: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-bottom: 14px;
  text-align: left;
}

.field span {
  font-size: 13px;
  font-weight: 600;
  color: #4b5563;
}

.field input {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid #d1d5db;
  border-radius: 9px;
  font-size: 14px;
  transition: border-color 0.15s;
}

.field input:focus {
  outline: none;
  border-color: var(--cy-primary);
  box-shadow: 0 0 0 3px rgba(31, 111, 235, 0.15);
}

.error {
  color: #dc2626;
  font-size: 13px;
  margin: 0 0 12px;
}

.submit {
  margin-top: 6px;
  padding: 12px;
  border: none;
  border-radius: 9px;
  background: var(--cy-primary);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}

.submit:hover {
  opacity: 0.9;
}

.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.hint {
  margin: 16px 0 0;
  font-size: 12px;
  color: var(--cy-muted);
}
</style>
