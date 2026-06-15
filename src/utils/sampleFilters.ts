import type { Sample, SampleStatus } from '@/types/sample'

// 純函式：給定樣本陣列 + 關鍵字 + 狀態，回傳篩選後的陣列。
// 「純」的意思是：相同輸入永遠得到相同輸出、不碰外部狀態。
// 這種函式最好測——直接餵資料、檢查回傳值即可，不用掛載元件。
export function filterSamples(
  samples: Sample[],
  keyword: string,
  status: SampleStatus | '',
): Sample[] {
  const kw = keyword.trim().toLowerCase()
  return samples.filter((s) => {
    const matchKeyword =
      s.sampleCode.toLowerCase().includes(kw) ||
      s.patientId.toLowerCase().includes(kw)
    const matchStatus = status === '' || s.status === status
    return matchKeyword && matchStatus
  })
}
