/**
 * API Client — thin wrappers around fetch() to call our API routes.
 *
 * When Supabase is configured, the API routes read from the database.
 * When it's not, they return local/mock data.
 * Components can use these helpers instead of importing mock data directly.
 */

import type { ExamPaper, ExamDiscussion, Tutor, PracticeAttempt } from "@/types";

const BASE = "";

// ─── Exams ──────────────────────────────────────────────────────

export async function fetchExams(): Promise<ExamPaper[]> {
  const res = await fetch(`${BASE}/api/exams`);
  if (!res.ok) throw new Error("Failed to fetch exams");
  return res.json();
}

export async function fetchExam(examId: string): Promise<ExamPaper | null> {
  const res = await fetch(`${BASE}/api/exams/${examId}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to fetch exam");
  return res.json();
}

// ─── Discussions ────────────────────────────────────────────────

export async function fetchDiscussions(examId: string): Promise<ExamDiscussion[]> {
  const res = await fetch(`${BASE}/api/discussions?examId=${examId}`);
  if (!res.ok) throw new Error("Failed to fetch discussions");
  return res.json();
}

export async function postDiscussion(body: {
  exam_id: string;
  question_number: number;
  author_name: string;
  author_avatar: string;
  author_role: "student" | "tutor";
  content: string;
  parent_id?: string;
}): Promise<unknown> {
  const res = await fetch(`${BASE}/api/discussions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to post discussion");
  return res.json();
}

// ─── Tutors ─────────────────────────────────────────────────────

export async function fetchTutors(): Promise<Tutor[]> {
  const res = await fetch(`${BASE}/api/tutors`);
  if (!res.ok) throw new Error("Failed to fetch tutors");
  return res.json();
}

// ─── Progress ───────────────────────────────────────────────────

export async function fetchProgress(profileId: string): Promise<PracticeAttempt[]> {
  const res = await fetch(`${BASE}/api/progress?profileId=${profileId}`);
  if (!res.ok) throw new Error("Failed to fetch progress");
  return res.json();
}

export async function postAttempt(body: {
  profile_id: string;
  problem_id: string;
  topic_id: string;
  difficulty: string;
  user_answer: string;
  is_correct: boolean;
}): Promise<unknown> {
  const res = await fetch(`${BASE}/api/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to save attempt");
  return res.json();
}
