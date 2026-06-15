<script setup lang="ts">
import { ref, computed } from "vue";
import { ElMessage } from "element-plus";
import type { NewSample } from "@/types/sample";

// ── props / emits：這是父子元件溝通的兩條管道 ─────────────────
// props（父 → 子）：父層用 v-model 傳「對話框開不開」進來
// emits（子 → 父）：子層用 emit 把「使用者填好的資料」往上送

const props = defineProps<{
  modelValue: boolean; // 對話框是否顯示（搭配父層 v-model）
}>();

// 這個 defineEmits 我先幫你宣告好，等等你會在 handleConfirm 裡「呼叫」emit。
// 兩個事件：
//   update:modelValue → 通知父層改變開關狀態（關閉對話框用）
//   submit            → 把使用者填好的新樣本資料送回父層
const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: NewSample];
}>();

// el-dialog 的 v-model 需要可讀可寫，這裡用 computed 的 get/set 做一個代理：
// 讀 → 回傳父層傳進來的 props.modelValue
// 寫 → emit 出去讓父層更新（子元件不能直接改 props，這是 Vue 的單向資料流規則）
const visible = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

// 表單資料：統一用 ref（團隊慣例，避免 reactive 解構/重賦值掉反應性的雷）。
// 用一個 ref 包整包表單物件，script 裡存取要加 .value，template 會自動拆封。
const form = ref<NewSample>({
  sampleCode: "",
  patientId: "",
  cellType: "循環腫瘤細胞 CTC",
  cellCount: 0,
  purity: 0,
  status: "pending",
  collectedAt: "",
});

function resetForm() {
  form.value.sampleCode = "";
  form.value.patientId = "";
  form.value.cellType = "循環腫瘤細胞 CTC";
  form.value.cellCount = 0;
  form.value.purity = 0;
  form.value.status = "pending";
  form.value.collectedAt = "";
}

// ┌─────────────────────────────────────────────────────────────┐
// │ 里程碑 4 你的任務：完成 handleConfirm                          │
// └─────────────────────────────────────────────────────────────┘
//
// 這是「子元件把資料送回父元件」的關鍵。對照 React：
//   React：父層把 onSubmit 當 prop 傳下來，子層呼叫 props.onSubmit(data)
//   Vue：  子層直接 emit('submit', data)，父層用 @submit="..." 接
//
// 請完成下面步驟：
//   1. 簡單驗證：若 form.sampleCode 或 form.patientId 是空字串
//      → ElMessage.warning('請填寫樣本編號與病患代號') 然後 return
//   2. 把資料送回父層：emit('submit', { ...form })
//      （用 { ...form } 複製一份，避免父層拿到的是同一個 reactive 物件）
//   3. 關閉對話框：visible.value = false
//   4. resetForm()  ← 清空表單，下次打開是乾淨的
function handleConfirm() {
  // 你寫這裡：
  if (form.value.sampleCode === "" || form.value.patientId === "") {
    ElMessage.warning("請填寫樣本編號與病患代號");
    return;
  }
  emit("submit", { ...form.value });
  visible.value = false;
  resetForm();
}

// 取消：關閉並清空（這個我幫你寫好了，給你當 emit 用法的參考）
function handleCancel() {
  visible.value = false;
  resetForm();
}
</script>

<template>
  <el-dialog
    v-model="visible"
    title="新增樣本"
    width="480px"
    @closed="resetForm"
  >
    <el-form :model="form" label-width="90px" label-position="right">
      <el-form-item label="樣本編號">
        <el-input v-model="form.sampleCode" placeholder="例如 CY-2026-0013" />
      </el-form-item>
      <el-form-item label="病患代號">
        <el-input v-model="form.patientId" placeholder="例如 P-G001" />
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
    </el-form>

    <template #footer>
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="handleConfirm">確認新增</el-button>
    </template>
  </el-dialog>
</template>
