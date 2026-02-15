import { describe, it, expect } from "vitest";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

describe("Supabase Client", () => {
  it("returns null when env vars are not set", () => {
    // In test environment, NEXT_PUBLIC_SUPABASE_URL is not set
    expect(getSupabaseClient()).toBeNull();
  });

  it("reports not configured when env vars are missing", () => {
    expect(isSupabaseConfigured()).toBe(false);
  });
});
