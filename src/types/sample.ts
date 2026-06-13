// 一筆細胞樣本的資料形狀（對照你在 React 用的 interface / type）
export type SampleStatus = 'pending' | 'analyzing' | 'completed' | 'failed'

export interface Sample {
  id: string // json-server v1 的 id 是字串
  sampleCode: string // 樣本編號 e.g. "CY-2026-0042"
  patientId: string // 病患代號（去識別化）
  cellType: string // 細胞類型 e.g. "循環腫瘤細胞 CTC"
  cellCount: number // 細胞計數
  purity: number // 純度 %（0-100）
  status: SampleStatus
  collectedAt: string // 採集日期 (YYYY-MM-DD)
}

// 新增樣本時還沒有 id，所以用 Omit 去掉 id
export type NewSample = Omit<Sample, 'id'>

// 狀態對應的中文標籤與顏色（給 Element Plus 的 tag 用）
export const STATUS_META: Record<SampleStatus, { label: string; type: 'info' | 'warning' | 'success' | 'danger' }> = {
  pending: { label: '待處理', type: 'info' },
  analyzing: { label: '分析中', type: 'warning' },
  completed: { label: '已完成', type: 'success' },
  failed: { label: '失敗', type: 'danger' },
}
