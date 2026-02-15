// ─── Course Types ────────────────────────────────────────────────
export type IBCourse = "AA_SL" | "AA_HL" | "AI_SL" | "AI_HL";

export const COURSE_LABELS: Record<IBCourse, string> = {
  AA_SL: "Analysis & Approaches SL",
  AA_HL: "Analysis & Approaches HL",
  AI_SL: "Applications & Interpretation SL",
  AI_HL: "Applications & Interpretation HL",
};

export const COURSE_SHORT_LABELS: Record<IBCourse, string> = {
  AA_SL: "AA SL",
  AA_HL: "AA HL",
  AI_SL: "AI SL",
  AI_HL: "AI HL",
};

// ─── Topic Types ─────────────────────────────────────────────────
export interface Topic {
  id: string;
  name: string;
  unit: number;
  unitName: string;
  description: string;
  courses: IBCourse[];
  subtopics: string[];
}

// ─── Practice Types ──────────────────────────────────────────────
export type Difficulty = "easy" | "medium" | "hard";

export interface Problem {
  id: string;
  topicId: string;
  difficulty: Difficulty;
  question: string;
  answer: string;
  solution: string; // step-by-step, may contain LaTeX
}

export interface PracticeAttempt {
  problemId: string;
  topicId: string;
  difficulty: Difficulty;
  userAnswer: string;
  isCorrect: boolean;
  timestamp: number;
}

// ─── Chat Types ──────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

// ─── Progress Types ──────────────────────────────────────────────
export interface TopicProgress {
  topicId: string;
  attempted: number;
  correct: number;
  lastPracticed: number;
}

export interface UserProfile {
  course: IBCourse;
  name: string;
  setupComplete: boolean;
}
