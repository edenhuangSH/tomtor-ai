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

// ─── Exam Types ─────────────────────────────────────────────────
export interface ExamPaper {
  id: string;
  title: string;
  course: IBCourse;
  paper: number; // Paper 1, 2, or 3
  timezone: string; // TZ1 or TZ2
  year: number;
  pdfUrl: string;
  totalMarks: number;
  duration: string; // e.g. "2 hours"
  sections: ExamSection[];
  aiAnalysis: ExamAnalysis;
}

export interface ExamSection {
  name: string;
  questions: ExamQuestion[];
}

export interface ExamQuestion {
  number: number;
  topic: string;
  subtopic: string;
  marks: number;
  difficulty: Difficulty;
  description: string;
  keyConceptsTested: string[];
}

export interface ExamAnalysis {
  overallDifficulty: Difficulty;
  difficultyBreakdown: { easy: number; medium: number; hard: number };
  topicDistribution: { topic: string; percentage: number; marks: number }[];
  keyInsights: string[];
  studyRecommendations: string[];
  commonMistakes: string[];
  timeManagementTips: string[];
}

// ─── Tutor & Student Types ──────────────────────────────────────
export type TutorSpecialty =
  | "Algebra"
  | "Functions"
  | "Trigonometry"
  | "Statistics"
  | "Calculus"
  | "Vectors"
  | "Complex Numbers"
  | "Proof";

export interface Tutor {
  id: string;
  name: string;
  avatar: string; // emoji or initials
  bio: string;
  specialties: TutorSpecialty[];
  courses: IBCourse[];
  rating: number; // 1-5
  reviewCount: number;
  yearsExperience: number;
  availability: "available" | "busy" | "offline";
  hourlyRate: number; // in USD
  languages: string[];
  badges: string[];
  responseTime: string; // e.g. "< 1 hour"
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  course: IBCourse;
  weakTopics: string[];
  strongTopics: string[];
  preferredLanguages: string[];
  studyGoal: string;
}

export interface TutorMatch {
  tutor: Tutor;
  matchScore: number; // 0-100
  matchReasons: string[];
}

// ─── Discussion Types ───────────────────────────────────────────
export interface ExamDiscussion {
  id: string;
  examId: string;
  questionNumber: number;
  author: { name: string; avatar: string; role: "student" | "tutor" };
  content: string;
  timestamp: number;
  likes: number;
  replies: ExamDiscussion[];
}
