import { describe, it, expect, vi } from "vitest";
import { GET } from "@/app/api/exams/route";

// Mock supabase-db to always fall back to local data
vi.mock("@/lib/supabase-db", () => ({
  isSupabaseConfigured: () => false,
  getAllExamPapers: vi.fn(),
}));

describe("GET /api/exams", () => {
  it("returns exam papers from local data when Supabase is not configured", async () => {
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(1);
    expect(data[0]).toHaveProperty("id");
    expect(data[0]).toHaveProperty("title");
    expect(data[0]).toHaveProperty("course");
  });
});
