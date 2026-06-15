<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getSamples } from "@/api/samples";
import { STATUS_META, type Sample, type SampleStatus } from "@/types/sample";

const router = useRouter();

// ── 這些 ref 我先幫你宣告好（你已經很熟 ref 了）──────────────
const samples = ref<Sample[]>([]); // 從 API 拿到的全部樣本
const loading = ref(false); // 載入中狀態，給表格的 v-loading 用
const keyword = ref(""); // 搜尋關鍵字（綁定上方輸入框）
const statusFilter = ref<SampleStatus | "">(""); // 狀態篩選（空字串=全部）

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 3 你的任務（兩個 TODO）                                 │
// └─────────────────────────────────────────────────────────────┘

// TODO 1：用 onMounted 在頁面載入時抓資料
//   對照 React：useEffect(() => { ... }, [])  ← 空陣列＝只在掛載時跑一次
//   Vue：onMounted(() => { ... })
//   步驟：
//     1. loading.value = true
//     2. samples.value = await getSamples()   ← 呼叫你剛寫的 API 函式
//     3. 不論成功失敗，最後 loading.value = false（用 try/finally 最漂亮）
//   提示：onMounted 的 callback 可以是 async：onMounted(async () => { ... })
//
onMounted(async () => {
  loading.value = true;
  try {
    samples.value = await getSamples();
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
});

// TODO 2：用 computed 做篩選後的清單
//   對照 React：const filtered = useMemo(() => {...}, [samples, keyword, statusFilter])
//   Vue：const filteredSamples = computed(() => { return ... })
//   規則（兩個條件都要滿足才留下）：
//     a. 關鍵字：sampleCode 或 patientId 其中之一「包含」keyword
//        提示：'CY-001'.toLowerCase().includes(keyword.value.toLowerCase())
//     b. 狀態：statusFilter 是空字串就全留；否則 status 要等於 statusFilter
//   寫法骨架：
//   const filteredSamples = computed(() => {
//     return samples.value.filter((s) => {
//       const matchKeyword = ...
//       const matchStatus = ...
//       return matchKeyword && matchStatus
//     })
//   })
const filteredSamples = computed<Sample[]>(() => {
  const kw = keyword.value.toLowerCase();
  return samples.value.filter((s) => {
    const matchKeyword =
      s.sampleCode.toLowerCase().includes(kw) ||
      s.patientId.toLowerCase().includes(kw);
    const matchStatus =
      statusFilter.value === "" || s.status === statusFilter.value;
    return matchKeyword && matchStatus;
  });
});

// 點某一列 → 進入詳情頁（里程碑 5 會把詳情頁做完，這裡先接好導航）
function goDetail(row: Sample) {
  router.push({ name: "sample-detail", params: { id: row.id } });
}

// Element Plus 表格 slot 給的 row 是 any，這個 helper 把 status 收斂成正確型別後再查表，
// 讓 template 不用直接拿 any 去索引 STATUS_META（避免 strict 模式報錯）。
function statusMeta(status: SampleStatus) {
  return STATUS_META[status];
}
</script>

<template>
  <section class="samples">
    <div class="head">
      <h2>樣本列表</h2>
      <span class="count">共 {{ filteredSamples.length }} 筆</span>
    </div>

    <!-- 工具列：搜尋 + 狀態篩選 -->
    <div class="toolbar">
      <el-input
        v-model="keyword"
        placeholder="搜尋樣本編號 / 病患代號"
        clearable
        style="width: 260px"
      />
      <el-select
        v-model="statusFilter"
        placeholder="全部狀態"
        clearable
        style="width: 160px"
      >
        <el-option label="待處理" value="pending" />
        <el-option label="分析中" value="analyzing" />
        <el-option label="已完成" value="completed" />
        <el-option label="失敗" value="failed" />
      </el-select>
    </div>

    <!-- Element Plus 表格：:data 綁定篩選後的清單，v-loading 綁定載入狀態 -->
    <el-table
      :data="filteredSamples"
      v-loading="loading"
      stripe
      style="width: 100%"
      @row-click="goDetail"
      class="table"
    >
      <el-table-column prop="sampleCode" label="樣本編號" width="150" />
      <el-table-column prop="patientId" label="病患代號" width="110" />
      <el-table-column prop="cellType" label="細胞類型" min-width="160" />
      <el-table-column
        prop="cellCount"
        label="細胞數"
        width="100"
        align="right"
      />
      <el-table-column label="純度" width="100" align="right">
        <template #default="{ row }">{{ row.purity }}%</template>
      </el-table-column>
      <el-table-column label="狀態" width="110">
        <template #default="{ row }">
          <el-tag :type="statusMeta(row.status).type" effect="light">
            {{ statusMeta(row.status).label }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="collectedAt" label="採集日期" width="130" />
    </el-table>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}

.head h2 {
  margin: 0;
}

.count {
  color: var(--cy-muted);
  font-size: 14px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.table {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.table :deep(.el-table__row) {
  cursor: pointer;
}
</style>
