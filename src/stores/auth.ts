import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") ?? "");
  const username = ref("");

  const isLoggedIn = computed(() => {
    return !!token.value;
  });

  function login(name: string) {
    token.value = `demo-token-${name}`;
    username.value = name;
    localStorage.setItem("token", token.value);
    localStorage.setItem("username", username.value);
  }

  function logout() {
    token.value = "";
    username.value = "";
    localStorage.removeItem("token");
    localStorage.removeItem("username");
  }

  return { token, username, isLoggedIn, login, logout };
});
