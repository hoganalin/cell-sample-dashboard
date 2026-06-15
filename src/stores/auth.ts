import { defineStore } from "pinia";
import { ref, computed } from "vue";

// Pinia 的「setup store」寫法：跟你在元件裡寫 <script setup> 一樣，
// 用 ref 當 state、computed 當衍生狀態、function 當 action，最後 return 出去。
//
// defineStore 的第一個參數 'auth' 是這個 store 的唯一 id。
export const useAuthStore = defineStore("auth", () => {
  // ───────────────────────────────────────────────────────────
  // 課 2B 你的任務（下面有 4 個 TODO）
  // ───────────────────────────────────────────────────────────

  // TODO 1：建立 state
  //   token：登入後的權杖字串。初始值從 localStorage 讀，沒有就空字串。
  //   （localStorage 讓重新整理後仍保持登入；我已先幫你寫好這行當範例）
  const token = ref(localStorage.getItem("token") ?? "");
  //   username：登入者名稱，初始空字串。請你照上面 token 的樣子，自己寫一行：
  //   const username = ref(...)
  const username = ref("");

  // TODO 2：建立 getter（衍生狀態）
  //   isLoggedIn：當 token 有值時為 true。用 computed。
  //   提示：!!token.value 會把字串轉成布林（空字串→false，有字→true）
  //   const isLoggedIn = computed(() => ...)
  const isLoggedIn = computed(() => {
    return !!token.value;
  });

  // TODO 3：建立 login action
  //   參數：name: string
  //   行為：
  //     1. 產生一個假 token（demo 用），例如 `demo-token-${name}`
  //     2. token.value = 那個假 token
  //     3. username.value = name
  //     4. 把 token 和 username 寫進 localStorage（localStorage.setItem('token', token.value) 等）
  function login(name: string) {
    token.value = `demo-token-${name}`;
    username.value = name;
    localStorage.setItem("token", token.value);
    localStorage.setItem("username", username.value);
  }

  // TODO 4：建立 logout action
  //   行為：把 token / username 清成空字串，並 localStorage.removeItem('token') / ('username')
  //   function logout() { ... }
  function logout() {
    token.value = "";
    username.value = "";
    localStorage.removeItem("token");
    localStorage.removeItem("username");
  }

  // TODO 5：把需要對外公開的東西 return 出去
  //   return { token, username, isLoggedIn, login, logout }
  return { token, username, isLoggedIn, login, logout };
});
