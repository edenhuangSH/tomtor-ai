/**
 * Supabase Database Service Layer
 *
 * Provides typed CRUD operations for all TomTor AI entities.
 * Falls back gracefully to local/mock data when Supabase is not configured.
 */

import { getSupabaseClient, isSupabaseConfigured } from "./supabase";
import type {
  ExamPaper,
  ExamDiscussion,
  PracticeAttempt,
  ChatMessage,
  Tutor,
  StudentProfile,
  IBCourse,
} from "@/types";

// ─── Helpers ────────────────────────────────────────────────────

function client() {
  const c = getSupabaseClient();
  if (!c) throw new Error("Supabase is not configured");
  return c;
}

// ─── Profiles ───────────────────────────────────────────────────

export async function upsertProfile(profile: {
  id?: string;
  name: string;
  email?: string;
  avatar?: string;
  role?: "student" | "tutor";
  course?: string;
}) {
  const { data, error } = await client()
    .from("profiles")
    .upsert(profile)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getProfileById(id: string) {
  const { data, error } = await client()
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

// ─── Tutors ─────────────────────────────────────────────────────

export async function getAllTutors(): Promise<Tutor[]> {
  const { data, error } = await client()
    .from("tutors")
    .select("*, profiles(*)")
    .order("rating", { ascending: false });
  if (error) throw error;

  return (data ?? []).map((row: Record<string, unknown>) => {
    const profiles = row.profiles as Record<string, unknown> | null;
    return {
      id: row.id as string,
      name: (profiles?.name as string) ?? "",
      avatar: (profiles?.avatar as string) ?? "👨‍🏫",
      bio: row.bio as string,
      specialties: row.specialties as Tutor["specialties"],
      courses: row.courses as IBCourse[],
      rating: Number(row.rating),
      reviewCount: row.review_count as number,
      yearsExperience: row.years_experience as number,
      availability: row.availability as Tutor["availability"],
      hourlyRate: Number(row.hourly_rate),
      languages: row.languages as string[],
      badges: row.badges as string[],
      responseTime: row.response_time as string,
    };
  });
}

export async function getTutorById(id: string): Promise<Tutor | null> {
  const { data, error } = await client()
    .from("tutors")
    .select("*, profiles(*)")
    .eq("id", id)
    .single();
  if (error) return null;

  const row = data as Record<string, unknown>;
  const profiles = row.profiles as Record<string, unknown> | null;
  return {
    id: row.id as string,
    name: (profiles?.name as string) ?? "",
    avatar: (profiles?.avatar as string) ?? "👨‍🏫",
    bio: row.bio as string,
    specialties: row.specialties as Tutor["specialties"],
    courses: row.courses as IBCourse[],
    rating: Number(row.rating),
    reviewCount: row.review_count as number,
    yearsExperience: row.years_experience as number,
    availability: row.availability as Tutor["availability"],
    hourlyRate: Number(row.hourly_rate),
    languages: row.languages as string[],
    badges: row.badges as string[],
    responseTime: row.response_time as string,
  };
}

export async function upsertTutor(tutor: {
  profile_id: string;
  bio: string;
  specialties: string[];
  courses: string[];
  rating?: number;
  review_count?: number;
  years_experience?: number;
  availability?: "available" | "busy" | "offline";
  hourly_rate?: number;
  languages?: string[];
  badges?: string[];
  response_time?: string;
}) {
  const { data, error } = await client()
    .from("tutors")
    .upsert(tutor)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ─── Student Profiles ───────────────────────────────────────────

export async function getStudentProfile(profileId: string): Promise<StudentProfile | null> {
  const { data, error } = await client()
    .from("student_profiles")
    .select("*, profiles(*)")
    .eq("profile_id", profileId)
    .single();
  if (error) return null;

  const row = data as Record<string, unknown>;
  const profiles = row.profiles as Record<string, unknown> | null;
  return {
    id: row.id as string,
    name: (profiles?.name as string) ?? "",
    avatar: (profiles?.avatar as string) ?? "🧑‍🎓",
    course: (profiles?.course as string) as IBCourse,
    weakTopics: row.weak_topics as string[],
    strongTopics: row.strong_topics as string[],
    preferredLanguages: row.preferred_languages as string[],
    studyGoal: row.study_goal as string,
  };
}

export async function upsertStudentProfile(profile: {
  profile_id: string;
  weak_topics?: string[];
  strong_topics?: string[];
  preferred_languages?: string[];
  study_goal?: string;
}) {
  const { data, error } = await client()
    .from("student_profiles")
    .upsert(profile)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ─── Exam Papers ────────────────────────────────────────────────

export async function getAllExamPapers(): Promise<ExamPaper[]> {
  const { data, error } = await client()
    .from("exam_papers")
    .select("*")
    .order("year", { ascending: false });
  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    course: row.course as IBCourse,
    paper: row.paper,
    timezone: row.timezone,
    year: row.year,
    pdfUrl: row.pdf_url,
    totalMarks: row.total_marks,
    duration: row.duration,
    sections: row.sections as unknown as ExamPaper["sections"],
    aiAnalysis: row.ai_analysis as unknown as ExamPaper["aiAnalysis"],
  }));
}

export async function getExamPaperById(id: string): Promise<ExamPaper | null> {
  const { data, error } = await client()
    .from("exam_papers")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;

  return {
    id: data.id,
    title: data.title,
    course: data.course as IBCourse,
    paper: data.paper,
    timezone: data.timezone,
    year: data.year,
    pdfUrl: data.pdf_url,
    totalMarks: data.total_marks,
    duration: data.duration,
    sections: data.sections as unknown as ExamPaper["sections"],
    aiAnalysis: data.ai_analysis as unknown as ExamPaper["aiAnalysis"],
  };
}

// ─── Exam Discussions ───────────────────────────────────────────

export async function getDiscussionsForExam(examId: string): Promise<ExamDiscussion[]> {
  const { data, error } = await client()
    .from("exam_discussions")
    .select("*")
    .eq("exam_id", examId)
    .is("parent_id", null)
    .order("created_at", { ascending: false });
  if (error) throw error;

  // Fetch replies separately
  const parentIds = (data ?? []).map((d) => d.id);
  const repliesMap: Record<string, ExamDiscussion[]> = {};

  if (parentIds.length > 0) {
    const { data: replies } = await client()
      .from("exam_discussions")
      .select("*")
      .in("parent_id", parentIds)
      .order("created_at", { ascending: true });

    for (const reply of replies ?? []) {
      const pid = reply.parent_id!;
      if (!repliesMap[pid]) repliesMap[pid] = [];
      repliesMap[pid].push(mapDiscussion(reply, []));
    }
  }

  return (data ?? []).map((row) => mapDiscussion(row, repliesMap[row.id] ?? []));
}

function mapDiscussion(
  row: {
    id: string;
    exam_id: string;
    question_number: number;
    author_name: string;
    author_avatar: string;
    author_role: string;
    content: string;
    likes: number;
    created_at: string;
  },
  replies: ExamDiscussion[]
): ExamDiscussion {
  return {
    id: row.id,
    examId: row.exam_id,
    questionNumber: row.question_number,
    author: {
      name: row.author_name,
      avatar: row.author_avatar,
      role: row.author_role as "student" | "tutor",
    },
    content: row.content,
    timestamp: new Date(row.created_at).getTime(),
    likes: row.likes,
    replies,
  };
}

export async function createDiscussion(discussion: {
  exam_id: string;
  question_number: number;
  author_name: string;
  author_avatar?: string;
  author_role?: "student" | "tutor";
  content: string;
  parent_id?: string;
}) {
  const { data, error } = await client()
    .from("exam_discussions")
    .insert(discussion)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function likeDiscussion(id: string) {
  const { data: current } = await client()
    .from("exam_discussions")
    .select("likes")
    .eq("id", id)
    .single();

  const { data, error } = await client()
    .from("exam_discussions")
    .update({ likes: (current?.likes ?? 0) + 1 })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ─── Practice Attempts ──────────────────────────────────────────

export async function savePracticeAttempt(attempt: {
  profile_id: string;
  problem_id: string;
  topic_id: string;
  difficulty: string;
  user_answer: string;
  is_correct: boolean;
}) {
  const { data, error } = await client()
    .from("practice_attempts")
    .insert(attempt)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getPracticeAttempts(profileId: string): Promise<PracticeAttempt[]> {
  const { data, error } = await client()
    .from("practice_attempts")
    .select("*")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false });
  if (error) throw error;

  return (data ?? []).map((row) => ({
    problemId: row.problem_id,
    topicId: row.topic_id,
    difficulty: row.difficulty as PracticeAttempt["difficulty"],
    userAnswer: row.user_answer,
    isCorrect: row.is_correct,
    timestamp: new Date(row.created_at).getTime(),
  }));
}

// ─── Chat Messages ──────────────────────────────────────────────

export async function saveChatMessage(message: {
  profile_id: string;
  role: "user" | "assistant";
  content: string;
}) {
  const { data, error } = await client()
    .from("chat_messages")
    .insert(message)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getChatMessages(
  profileId: string,
  limit = 50
): Promise<ChatMessage[]> {
  const { data, error } = await client()
    .from("chat_messages")
    .select("*")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: true })
    .limit(limit);
  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    role: row.role as ChatMessage["role"],
    content: row.content,
    timestamp: new Date(row.created_at).getTime(),
  }));
}

export async function clearChatMessages(profileId: string) {
  const { error } = await client()
    .from("chat_messages")
    .delete()
    .eq("profile_id", profileId);
  if (error) throw error;
}

// ─── Re-export config check ────────────────────────────────────
export { isSupabaseConfigured };
