import { describe, it, expect, vi } from "vitest";
import { GET } from "@/app/api/discussions/route";
import { NextRequest } from "next/server";

vi.mock("@/lib/supabase-db", () => ({
  isSupabaseConfigured: () => false,
  getDiscussionsForExam: vi.fn(),
  createDiscussion: vi.fn(),
  likeDiscussion: vi.fn(),
}));

function createRequest(url: string) {
  return new NextRequest(new URL(url, "http://localhost:3001"));
}

describe("GET /api/discussions", () => {
  it("returns 400 when examId is missing", async () => {
    const response = await GET(createRequest("/api/discussions"));
    expect(response.status).toBe(400);
  });

  it("returns discussions for a valid examId", async () => {
    const response = await GET(
      createRequest("/api/discussions?examId=aa-hl-p2-tz1-2024")
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it("returns empty array for non-existent exam", async () => {
    const response = await GET(
      createRequest("/api/discussions?examId=non-existent")
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual([]);
  });
});
