import { describe, it, expect, vi } from "vitest";
import { GET } from "@/app/api/tutors/route";

vi.mock("@/lib/supabase-db", () => ({
  isSupabaseConfigured: () => false,
  getAllTutors: vi.fn(),
}));

describe("GET /api/tutors", () => {
  it("returns tutor list from local data", async () => {
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThanOrEqual(5);
    expect(data[0]).toHaveProperty("id");
    expect(data[0]).toHaveProperty("name");
    expect(data[0]).toHaveProperty("specialties");
    expect(data[0]).toHaveProperty("rating");
  });
});
