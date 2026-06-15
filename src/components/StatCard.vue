<script setup lang="ts">
// 純展示元件：父層透過 props 把「標題、數值、強調色」傳進來。
// 對照 React：就是一個吃 props 的 presentational component。
defineProps<{
  label: string
  value: string | number
  color?: string
}>()
</script>

<template>
  <div class="stat-card">
    <div class="bar" :style="{ background: color ?? 'var(--cy-primary)' }" />
    <div class="body">
      <div class="value">{{ value }}</div>
      <div class="label">{{ label }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.bar {
  width: 6px;
  flex-shrink: 0;
}

.body {
  padding: 18px 20px;
}

.value {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
}

.label {
  margin-top: 6px;
  font-size: 13px;
  color: var(--cy-muted);
}
</style>
