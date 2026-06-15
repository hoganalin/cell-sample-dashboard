<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { getSample, updateSample } from "@/api/samples";
import type { NewSample } from "@/types/sample";

const router = useRouter();

// useRoute()：拿到「目前路由」的資訊，裡面有網址參數 params。
// 對照 React Router 的 useParams()。
const route = useRoute();

// 表單資料（統一用 ref，跟新增對話框一致）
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

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 5 你的任務（3 段）                                      │
// └─────────────────────────────────────────────────────────────┘

// TODO 1：loadSample —— 依目前網址的 id 抓那一筆，填進 form
//   取得 id：const id = String(route.params.id)
//     （route.params.id 型別是 string | string[]，用 String() 轉成乾淨的字串）
//   步驟：
//     1. loading.value = true
//     2. try：const data = await getSample(id)；再把欄位填進 form.value
//        最簡單：form.value = data   （data 是 Sample，比 NewSample 多一個 id，
//        多帶 id 不影響，TS 若抱怨可寫 form.value = { ...data }）
//     3. catch：console.error + ElMessage.error('讀取失敗')
//     4. finally：loading.value = false
async function loadSample() {
  // 你寫這裡：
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

// TODO 2：進頁時載入 + 監看 id 變化重新載入
//   a. onMounted(loadSample)   ← 第一次進頁載入
//   b. watch(() => route.params.id, loadSample)
//      watch 對照 React：useEffect(() => { loadSample() }, [id])
//      意思是「當 route.params.id 改變時，自動再跑一次 loadSample」。
//      （為什麼需要？例如從 /samples/3 直接點到 /samples/5 時，
//        元件不會重建，只有 id 變，要靠 watch 才會重新抓資料。）
//
// 你寫這裡（兩行）：
onMounted(loadSample);
watch(() => route.params.id, loadSample); //當route.params.id改變時，自動再跑一次loadSample

// TODO 3：handleSave —— 按儲存時，把 form 用 PUT 更新回後端
//   const id = String(route.params.id)
//   步驟：
//     1. saving.value = true
//     2. try：await updateSample(id, { ...form.value })；ElMessage.success('已儲存')
//     3. catch：console.error + ElMessage.error('儲存失敗')
//     4. finally：saving.value = false
async function handleSave() {
  // 你寫這裡：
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

// 返回列表（這個我幫你寫好）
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
