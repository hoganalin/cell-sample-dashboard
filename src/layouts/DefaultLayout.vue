<script setup lang="ts">
// 登入後的共用版面：頂部導覽列 + 內層頁面出口。
// 導覽列的「登出」與使用者名稱會在里程碑 2 接上 auth store。
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <div class="brand">
        <span class="logo">🔬</span>
        <span>CytoAurora 樣本分析</span>
      </div>
      <nav class="nav">
        <RouterLink to="/" class="nav-link">儀表板</RouterLink>
        <RouterLink to="/samples" class="nav-link">樣本列表</RouterLink>
      </nav>
    </header>

    <main class="content">
      <!-- keep-alive 只快取「樣本列表」(SamplesView)：返回時保留篩選條件與捲動位置。
           刻意「不」快取詳情頁——詳情頁每次都該抓最新資料，且避免快取的 watcher 在背景
           以 undefined 的 id 亂打 API（keep-alive + watch 的經典雷）。
           :include 用元件名稱比對，名稱由各 view 的 defineOptions({ name }) 指定。 -->
      <RouterView v-slot="{ Component }">
        <keep-alive :include="['SamplesView']">
          <component :is="Component" />
        </keep-alive>
      </RouterView>
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 17px;
}

.logo {
  font-size: 20px;
}

.nav {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 8px 14px;
  border-radius: 8px;
  color: var(--cy-muted);
  font-weight: 500;
}

.nav-link:hover {
  background: var(--cy-bg);
  color: var(--cy-text);
}

.nav-link.router-link-exact-active {
  color: var(--cy-primary);
  background: #eaf2ff;
}

.content {
  flex: 1;
  padding: 24px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}
</style>
