import type { Sample, SampleStatus } from '@/types/sample'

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
