import { NextRequest, NextResponse } from "next/server";
import {
  isSupabaseConfigured,
  getDiscussionsForExam,
  createDiscussion,
  likeDiscussion,
} from "@/lib/supabase-db";
import { getDiscussionsForExam as getLocalDiscussions } from "@/lib/exam-data";

export async function GET(request: NextRequest) {
  const examId = request.nextUrl.searchParams.get("examId");
  if (!examId) {
    return NextResponse.json({ error: "examId is required" }, { status: 400 });
  }

  try {
    if (isSupabaseConfigured()) {
      const discussions = await getDiscussionsForExam(examId);
      return NextResponse.json(discussions);
    }
    return NextResponse.json(getLocalDiscussions(examId));
  } catch (error) {
    console.error("Error fetching discussions:", error);
    return NextResponse.json(getLocalDiscussions(examId));
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { exam_id, question_number, author_name, author_avatar, author_role, content, parent_id } = body;

    if (!exam_id || !content) {
      return NextResponse.json({ error: "exam_id and content are required" }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const discussion = await createDiscussion({
        exam_id,
        question_number: question_number ?? 0,
        author_name: author_name ?? "Anonymous",
        author_avatar: author_avatar ?? "🧑‍🎓",
        author_role: author_role ?? "student",
        content,
        parent_id,
      });
      return NextResponse.json(discussion, { status: 201 });
    }

    // Fallback: return mock response
    return NextResponse.json(
      {
        id: `local-${Date.now()}`,
        exam_id,
        question_number: question_number ?? 0,
        author_name: author_name ?? "Anonymous",
        author_avatar: author_avatar ?? "🧑‍🎓",
        author_role: author_role ?? "student",
        content,
        parent_id: parent_id ?? null,
        likes: 0,
        created_at: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating discussion:", error);
    return NextResponse.json({ error: "Failed to create discussion" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, action } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    if (action === "like" && isSupabaseConfigured()) {
      const updated = await likeDiscussion(id);
      return NextResponse.json(updated);
    }

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Error updating discussion:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
