import { NextResponse } from "next/server";
import { isSupabaseConfigured, getAllTutors } from "@/lib/supabase-db";
import { tutors } from "@/lib/tutor-data";

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const dbTutors = await getAllTutors();
      return NextResponse.json(dbTutors);
    }
    return NextResponse.json(tutors);
  } catch (error) {
    console.error("Error fetching tutors:", error);
    return NextResponse.json(tutors);
  }
}
