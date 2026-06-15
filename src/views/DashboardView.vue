<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { getSamples } from "@/api/samples";
import { STATUS_META, type Sample, type SampleStatus } from "@/types/sample";
import StatCard from "@/components/StatCard.vue";

// 資料載入（這套你已經很熟了，我直接給你，這關專心練 computed）
const samples = ref<Sample[]>([]);
const loading = ref(false);

async function loadSamples() {
  loading.value = true;
  try {
    samples.value = await getSamples();
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
}
onMounted(loadSamples);

// 圖表要用到的固定清單（給 TODO 4 迭代用）
const CELL_TYPES = [
  "循環腫瘤細胞 CTC",
  "胎兒有核紅血球 fNRBC",
  "間質幹細胞 MSC",
];
const STATUSES: SampleStatus[] = [
  "pending",
  "analyzing",
  "completed",
  "failed",
];

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 6 你的任務：4 個 computed 聚合                          │
// └─────────────────────────────────────────────────────────────┘

// TODO 1：total —— 樣本總數
//   提示：computed(() => samples.value.length)
const total = computed(() => samples.value.length);
// TODO 2：statusCounts —— 各狀態各有幾筆，回傳一個物件
//   目標格式：{ pending: 數, analyzing: 數, completed: 數, failed: 數 }
//   提示（用 filter 算每種狀態的數量）：
//     return {
//       pending:   samples.value.filter((s) => s.status === "pending").length,
//       analyzing: samples.value.filter((s) => s.status === "analyzing").length,
//       completed: ...,
//       failed:    ...,
//     }
const statusCounts = computed<Record<SampleStatus, number>>(() => ({
  pending: samples.value.filter((s) => s.status === "pending").length,
  analyzing: samples.value.filter((s) => s.status === "analyzing").length,
  completed: samples.value.filter((s) => s.status === "completed").length,
  failed: samples.value.filter((s) => s.status === "failed").length,
})); // ← 改成真正的計算

// TODO 3：avgPurity —— 平均純度（取到小數 1 位的字串，例如 "78.3"）
//   提示：
//     if (samples.value.length === 0) return "0.0"   // 防止除以 0
//     const sum = samples.value.reduce((acc, s) => acc + s.purity, 0)
//     return (sum / samples.value.length).toFixed(1)
const avgPurity = computed(() => {
  if (samples.value.length === 0) return "0.0";
  const sum = samples.value.reduce((acc, sum) => acc + sum.purity, 0);
  return (sum / samples.value.length).toFixed(1);
});

// TODO 4：cellTypeStats —— 各細胞類型幾筆，給長條圖用
//   目標格式：陣列 [{ type: "循環腫瘤細胞 CTC", count: 5 }, ...]
//   提示（用 CELL_TYPES.map，對每個 type 算數量）：
//     return CELL_TYPES.map((type) => ({
//       type,
//       count: samples.value.filter((s) => s.cellType === type).length,
//     }))
const cellTypeStats = computed<{ type: string; count: number }[]>(() =>
  CELL_TYPES.map((type) => ({
    type,
    count: samples.value.filter((s) => s.cellType === type).length,
  })),
);

// 下面這些是我寫好的小工具，給 template 用，你不用動：
// 算長條圖某一段的寬度百分比（佔總數的比例）
function barWidth(count: number) {
  if (total.value === 0) return "0%";
  return `${(count / total.value) * 100}%`;
}
function statusLabel(s: SampleStatus) {
  return STATUS_META[s].label;
}
</script>

<template>
  <section v-loading="loading">
    <h2>儀表板</h2>

    <!-- 統計卡片列 -->
    <div class="cards">
      <StatCard label="樣本總數" :value="total" color="#1f6feb" />
      <StatCard
        label="已完成"
        :value="statusCounts.completed"
        color="#22c55e"
      />
      <StatCard
        label="分析中"
        :value="statusCounts.analyzing"
        color="#f59e0b"
      />
      <StatCard label="平均純度 (%)" :value="avgPurity" color="#8b5cf6" />
    </div>

    <div class="panels">
      <!-- 各狀態占比（堆疊長條） -->
      <div class="panel">
        <h3>狀態分布</h3>
        <div class="stack">
          <div
            v-for="s in STATUSES"
            :key="s"
            class="seg"
            :class="`seg-${s}`"
            :style="{ width: barWidth(statusCounts[s]) }"
            :title="`${statusLabel(s)}: ${statusCounts[s]}`"
          />
        </div>
        <ul class="legend">
          <li v-for="s in STATUSES" :key="s">
            <span class="dot" :class="`seg-${s}`" />
            {{ statusLabel(s) }}
            <strong>{{ statusCounts[s] }}</strong>
          </li>
        </ul>
      </div>

      <!-- 各細胞類型數量（水平長條圖） -->
      <div class="panel">
        <h3>細胞類型分布</h3>
        <div v-if="cellTypeStats.length === 0" class="empty">尚無資料</div>
        <div v-for="item in cellTypeStats" :key="item.type" class="row">
          <span class="row-label">{{ item.type }}</span>
          <div class="track">
            <div class="fill" :style="{ width: barWidth(item.count) }" />
          </div>
          <span class="row-value">{{ item.count }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2 {
  margin: 0 0 20px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.panel {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  padding: 20px;
}

.panel h3 {
  margin: 0 0 16px;
  font-size: 15px;
}

/* 狀態堆疊長條 */
.stack {
  display: flex;
  height: 28px;
  border-radius: 6px;
  overflow: hidden;
  background: #f1f5f9;
}

.seg {
  height: 100%;
  transition: width 0.4s ease;
}

.seg-pending {
  background: #94a3b8;
}
.seg-analyzing {
  background: #f59e0b;
}
.seg-completed {
  background: #22c55e;
}
.seg-failed {
  background: #ef4444;
}

.legend {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.legend li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #475569;
}

.legend strong {
  color: var(--cy-text);
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  display: inline-block;
}

/* 細胞類型水平長條 */
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.row-label {
  width: 150px;
  font-size: 13px;
  flex-shrink: 0;
}

.track {
  flex: 1;
  height: 18px;
  background: #f1f5f9;
  border-radius: 5px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg, #1f6feb, #60a5fa);
  border-radius: 5px;
  transition: width 0.4s ease;
}

.row-value {
  width: 32px;
  text-align: right;
  font-weight: 600;
  font-size: 14px;
}

.empty {
  color: var(--cy-muted);
  font-size: 13px;
}
</style>
