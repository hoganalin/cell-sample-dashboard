<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { getSample, updateSample } from "@/api/samples";
import type { NewSample } from "@/types/sample";

const router = useRouter();

const route = useRoute();

const form = ref<NewSample>({
  sampleCode: "",
  patientId: "",
  cellType: "循環腫瘤細胞 CTC",
  cellCount: 0,
  purity: 0,
  status: "pending",
  collectedAt: "",
});
const loading = ref(false);
const saving = ref(false);

async function loadSample() {
  const id = String(route.params.id);
  loading.value = true;
  try {
    const data = await getSample(id);
    form.value = data;
  } catch (error) {
    console.error(error);
    ElMessage.error("讀取失敗");
  } finally {
    loading.value = false;
  }
}

onMounted(loadSample);
watch(() => route.params.id, loadSample);

async function handleSave() {
  const id = String(route.params.id);
  saving.value = true;
  try {
    await updateSample(id, { ...form.value });
    ElMessage.success("已儲存");
  } catch (error) {
    console.error(error);
    ElMessage.error("儲存失敗");
  } finally {
    saving.value = false;
  }
}

function goBack() {
  router.push({ name: "samples" });
}
</script>

<template>
  <section class="detail" v-loading="loading">
    <div class="head">
      <el-button text @click="goBack">← 返回列表</el-button>
      <h2>樣本詳情 · {{ form.sampleCode || "—" }}</h2>
    </div>

    <el-card class="card">
      <el-form :model="form" label-width="100px" label-position="right">
        <el-form-item label="樣本編號">
          <el-input v-model="form.sampleCode" />
        </el-form-item>
        <el-form-item label="病患代號">
          <el-input v-model="form.patientId" />
        </el-form-item>
        <el-form-item label="細胞類型">
          <el-select v-model="form.cellType" style="width: 100%">
            <el-option label="循環腫瘤細胞 CTC" value="循環腫瘤細胞 CTC" />
            <el-option
              label="胎兒有核紅血球 fNRBC"
              value="胎兒有核紅血球 fNRBC"
            />
            <el-option label="間質幹細胞 MSC" value="間質幹細胞 MSC" />
          </el-select>
        </el-form-item>
        <el-form-item label="細胞數">
          <el-input-number v-model="form.cellCount" :min="0" :step="1" />
        </el-form-item>
        <el-form-item label="純度 (%)">
          <el-input-number
            v-model="form.purity"
            :min="0"
            :max="100"
            :precision="1"
            :step="0.1"
          />
        </el-form-item>
        <el-form-item label="狀態">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="待處理" value="pending" />
            <el-option label="分析中" value="analyzing" />
            <el-option label="已完成" value="completed" />
            <el-option label="失敗" value="failed" />
          </el-select>
        </el-form-item>
        <el-form-item label="採集日期">
          <el-date-picker
            v-model="form.collectedAt"
            type="date"
            placeholder="選擇日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" :loading="saving" @click="handleSave"
            >儲存變更</el-button
          >
          <el-button @click="goBack">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.head h2 {
  margin: 0;
  font-size: 20px;
}

.card {
  max-width: 640px;
  border-radius: 12px;
}
</style>
