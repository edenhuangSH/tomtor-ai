import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, getExamPaperById } from "@/lib/supabase-db";
import { getExamById } from "@/lib/exam-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ examId: string }> }
) {
  const { examId } = await params;

  try {
    if (isSupabaseConfigured()) {
      const paper = await getExamPaperById(examId);
      if (!paper) {
        return NextResponse.json({ error: "Exam not found" }, { status: 404 });
      }
      return NextResponse.json(paper);
    }
    // Fallback to local data
    const paper = getExamById(examId);
    if (!paper) {
      return NextResponse.json({ error: "Exam not found" }, { status: 404 });
    }
    return NextResponse.json(paper);
  } catch (error) {
    console.error("Error fetching exam:", error);
    const paper = getExamById(examId);
    return paper
      ? NextResponse.json(paper)
      : NextResponse.json({ error: "Exam not found" }, { status: 404 });
  }
}
