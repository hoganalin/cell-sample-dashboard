<script setup lang="ts">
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
