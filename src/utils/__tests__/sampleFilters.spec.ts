import { describe, it, expect } from "vitest";
import { filterSamples } from "@/utils/sampleFilters";
import type { Sample } from "@/types/sample";

const samples: Sample[] = [
  {
    id: "1",
    sampleCode: "CY-2026-0001",
    patientId: "P-A031",
    cellType: "循環腫瘤細胞 CTC",
    cellCount: 142,
    purity: 91.5,
    status: "completed",
    collectedAt: "2026-05-02",
  },
  {
    id: "2",
    sampleCode: "CY-2026-0002",
    patientId: "P-B012",
    cellType: "間質幹細胞 MSC",
    cellCount: 23,
    purity: 64,
    status: "analyzing",
    collectedAt: "2026-05-05",
  },
  {
    id: "3",
    sampleCode: "CY-2026-0003",
    patientId: "P-A044",
    cellType: "循環腫瘤細胞 CTC",
    cellCount: 5,
    purity: 33.1,
    status: "completed",
    collectedAt: "2026-05-08",
  },
];

describe("filterSamples", () => {
  it("依狀態篩選：只回傳 completed 的樣本", () => {
    const result = filterSamples(samples, "", "completed");
    expect(result).toHaveLength(2);
    expect(result.every((s) => s.status === "completed")).toBe(true);
  });

  it("關鍵字與狀態都空時，回傳全部樣本", () => {
    const result = filterSamples(samples, "", "");
    expect(result).toHaveLength(3);
  });

  it("用樣本編號搜尋，回傳對應的那一筆", () => {
    const result = filterSamples(samples, "CY-2026-0002", "");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  it("搜尋不分大小寫：小寫 p-a 也能比對到 P-Axxx", () => {
    const result = filterSamples(samples, "p-a", "");
    expect(result).toHaveLength(2);
  });
});
