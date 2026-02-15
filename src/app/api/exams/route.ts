import { NextResponse } from "next/server";
import { isSupabaseConfigured, getAllExamPapers } from "@/lib/supabase-db";
import { examPapers } from "@/lib/exam-data";

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const papers = await getAllExamPapers();
      return NextResponse.json(papers);
    }
    // Fallback to local data
    return NextResponse.json(examPapers);
  } catch (error) {
    console.error("Error fetching exams:", error);
    return NextResponse.json(examPapers);
  }
}
