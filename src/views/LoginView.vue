<script setup lang="ts">
// 里程碑 2 會在這裡寫登入邏輯（v-model 表單 + auth store）。
// 目前先放靜態畫面，確認路由與樣式正常。
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h1>CytoAurora 樣本分析</h1>
      <p class="placeholder">（里程碑 2：登入表單將在這裡實作）</p>
    </div>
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
  text-align: center;
}

.login-card h1 {
  font-size: 20px;
  margin: 0 0 8px;
}

.placeholder {
  color: var(--cy-muted);
  font-size: 13px;
}
</style>
