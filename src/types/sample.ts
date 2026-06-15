export type SampleStatus = 'pending' | 'analyzing' | 'completed' | 'failed'

export interface Sample {
  id: string
  sampleCode: string
  patientId: string
  cellType: string
  cellCount: number
  purity: number
  status: SampleStatus
  collectedAt: string
}

export type NewSample = Omit<Sample, 'id'>

export const STATUS_META: Record<SampleStatus, { label: string; type: 'info' | 'warning' | 'success' | 'danger' }> = {
  pending: { label: '待處理', type: 'info' },
  analyzing: { label: '分析中', type: 'warning' },
  completed: { label: '已完成', type: 'success' },
  failed: { label: '失敗', type: 'danger' },
}
