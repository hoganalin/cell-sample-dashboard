<script setup lang="ts">
import { ref, computed } from "vue";
import { ElMessage } from "element-plus";
import type { NewSample } from "@/types/sample";

const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  submit: [payload: NewSample];
}>();

const visible = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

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

function handleConfirm() {
  if (form.value.sampleCode === "" || form.value.patientId === "") {
    ElMessage.warning("請填寫樣本編號與病患代號");
    return;
  }
  emit("submit", { ...form.value });
  visible.value = false;
  resetForm();
}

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
