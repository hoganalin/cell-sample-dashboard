import { describe, it, expect } from "vitest";
import { filterSamples } from "@/utils/sampleFilters";
import type { Sample } from "@/types/sample";

// 測試用假資料（3 筆，剛好涵蓋不同狀態與類型）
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

// describe = 把相關的測試包成一組；它的字串是這組測試的名字
describe("filterSamples", () => {
  // ── 這個我寫好當範本：依狀態篩選 ──────────────────────────────
  // it('描述這個案例', () => { ...用 expect 斷言... })
  it("依狀態篩選：只回傳 completed 的樣本", () => {
    const result = filterSamples(samples, "", "completed");
    expect(result).toHaveLength(2); // 預期剛好 2 筆
    expect(result.every((s) => s.status === "completed")).toBe(true); // 每筆都是 completed
  });

  // ┌─────────────────────────────────────────────────────────────┐
  // │ 換你寫：照上面的格式，補完下面 3 個測試                        │
  // └─────────────────────────────────────────────────────────────┘

  // TODO 1：關鍵字空、狀態空 → 應回傳全部（3 筆）
  //   提示：const result = filterSamples(samples, '', '')
  //         expect(result).toHaveLength(3)
  it("關鍵字與狀態都空時，回傳全部樣本", () => {
    const result = filterSamples(samples, "", "");
    expect(result).toHaveLength(3);
  });

  // TODO 2：用樣本編號關鍵字 'CY-2026-0002' → 應只回傳 1 筆，且 id 是 '2'
  //   提示：filterSamples(samples, 'CY-2026-0002', '')
  //         expect(result).toHaveLength(1)
  //         expect(result[0].id).toBe('2')
  it("用樣本編號搜尋，回傳對應的那一筆", () => {
    // 你寫這裡：
    const result = filterSamples(samples, "CY-2026-0002", "");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("2");
  });

  // TODO 3：用「小寫」病患代號 'p-a' 搜尋 → 應回傳 2 筆（P-A031、P-A044）
  //   這個案例專門驗證「大小寫不敏感」這個重點
  //   提示：filterSamples(samples, 'p-a', '')
  //         expect(result).toHaveLength(2)
  it("搜尋不分大小寫：小寫 p-a 也能比對到 P-Axxx", () => {
    // 你寫這裡：
    const result = filterSamples(samples, "p-a", "");
    expect(result).toHaveLength(2);
  });
});
