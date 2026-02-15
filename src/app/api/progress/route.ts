import { NextRequest, NextResponse } from "next/server";
import {
  isSupabaseConfigured,
  savePracticeAttempt,
  getPracticeAttempts,
} from "@/lib/supabase-db";

export async function GET(request: NextRequest) {
  const profileId = request.nextUrl.searchParams.get("profileId");
  if (!profileId) {
    return NextResponse.json({ error: "profileId is required" }, { status: 400 });
  }

  try {
    if (isSupabaseConfigured()) {
      const attempts = await getPracticeAttempts(profileId);
      return NextResponse.json(attempts);
    }
    // Local storage is handled client-side, just return empty
    return NextResponse.json([]);
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json([]);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { profile_id, problem_id, topic_id, difficulty, user_answer, is_correct } = body;

    if (!profile_id || !problem_id || !topic_id) {
      return NextResponse.json(
        { error: "profile_id, problem_id, and topic_id are required" },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      const attempt = await savePracticeAttempt({
        profile_id,
        problem_id,
        topic_id,
        difficulty: difficulty ?? "medium",
        user_answer: user_answer ?? "",
        is_correct: is_correct ?? false,
      });
      return NextResponse.json(attempt, { status: 201 });
    }

    // Fallback: return mock
    return NextResponse.json(
      { id: `local-${Date.now()}`, ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving attempt:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
