import { describe, it, expect, vi } from "vitest";
import { GET, POST } from "@/app/api/progress/route";
import { NextRequest } from "next/server";

vi.mock("@/lib/supabase-db", () => ({
  isSupabaseConfigured: () => false,
  savePracticeAttempt: vi.fn(),
  getPracticeAttempts: vi.fn(),
}));

function createRequest(url: string, options?: RequestInit) {
  return new NextRequest(new URL(url, "http://localhost:3001"), options);
}

describe("GET /api/progress", () => {
  it("returns 400 when profileId is missing", async () => {
    const response = await GET(createRequest("/api/progress"));
    expect(response.status).toBe(400);
  });

  it("returns empty array for local fallback", async () => {
    const response = await GET(
      createRequest("/api/progress?profileId=test-id")
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual([]);
  });
});

describe("POST /api/progress", () => {
  it("returns 400 for missing required fields", async () => {
    const response = await POST(
      createRequest("/api/progress", {
        method: "POST",
        body: JSON.stringify({ profile_id: "p1" }),
      })
    );
    expect(response.status).toBe(400);
  });

  it("creates a practice attempt (local fallback)", async () => {
    const response = await POST(
      createRequest("/api/progress", {
        method: "POST",
        body: JSON.stringify({
          profile_id: "p1",
          problem_id: "prob1",
          topic_id: "1-1",
          difficulty: "easy",
          user_answer: "42",
          is_correct: true,
        }),
      })
    );
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data).toHaveProperty("id");
    expect(data.profile_id).toBe("p1");
  });
});
