import { http } from "./http";
import type { Sample, NewSample } from "@/types/sample";

export async function getSamples(): Promise<Sample[]> {
  const res = await http.get<Sample[]>("/samples");
  return res.data;
}

export async function createSample(payload: NewSample): Promise<Sample> {
  const res = await http.post<Sample>("/samples", payload);
  return res.data;
}

export async function deleteSample(id: string): Promise<void> {
  await http.delete(`/samples/${id}`);
}

export async function getSample(id: string): Promise<Sample> {
  const res = await http.get<Sample>(`/samples/${id}`);
  return res.data;
}

export async function updateSample(
  id: string,
  payload: NewSample,
): Promise<Sample> {
  const res = await http.put<Sample>(`/samples/${id}`, payload);
  return res.data;
}
