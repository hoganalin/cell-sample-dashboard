<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, ElMessageBox } from "element-plus";
import { getSamples, createSample, deleteSample } from "@/api/samples";
import {
  STATUS_META,
  type Sample,
  type SampleStatus,
  type NewSample,
} from "@/types/sample";
import { filterSamples } from "@/utils/sampleFilters";
import SampleFormDialog from "@/components/SampleFormDialog.vue";

defineOptions({ name: "SamplesView" });

const router = useRouter();

const samples = ref<Sample[]>([]);
const loading = ref(false);
const keyword = ref("");
const statusFilter = ref<SampleStatus | "">("");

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

const filteredSamples = computed<Sample[]>(() =>
  filterSamples(samples.value, keyword.value, statusFilter.value),
);

function goDetail(row: Sample) {
  router.push({ name: "sample-detail", params: { id: row.id } });
}

function statusMeta(status: SampleStatus) {
  return STATUS_META[status];
}

const dialogVisible = ref(false);

function openCreate() {
  dialogVisible.value = true;
}

async function handleSubmit(payload: NewSample) {
  try {
    await createSample(payload);
    ElMessage.success("新增成功");
    await loadSamples();
  } catch (error) {
    console.error(error);
    ElMessage.error("新增失敗");
  }
}

async function handleDelete(row: Sample) {
  try {
    await ElMessageBox.confirm(`確定刪除樣本 ${row.sampleCode}？`, "刪除確認", {
      type: "warning",
      confirmButtonText: "刪除",
      cancelButtonText: "取消",
    });
  } catch {
    return;
  }
  try {
    await deleteSample(row.id);
    ElMessage.success("已刪除");
    await loadSamples();
  } catch (error) {
    console.error(error);
    ElMessage.error("刪除失敗");
  }
}
</script>

<template>
  <section class="samples">
    <div class="head">
      <h2>樣本列表</h2>
      <span class="count">共 {{ filteredSamples.length }} 筆</span>
    </div>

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
      <el-button type="primary" class="add-btn" @click="openCreate"
        >＋ 新增樣本</el-button
      >
    </div>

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
      <el-table-column label="操作" width="90" align="center">
        <template #default="{ row }">
          <el-button
            type="danger"
            size="small"
            link
            @click.stop="handleDelete(row)"
          >
            刪除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <SampleFormDialog v-model="dialogVisible" @submit="handleSubmit" />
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

.add-btn {
  margin-left: auto;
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
