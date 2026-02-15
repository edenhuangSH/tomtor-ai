-- ╔═══════════════════════════════════════════════════════════════╗
-- ║  TomTor AI — Supabase Database Schema                       ║
-- ║  Run this in the Supabase SQL Editor to set up all tables.  ║
-- ╚═══════════════════════════════════════════════════════════════╝

-- ─── Custom Enums ────────────────────────────────────────────────
CREATE TYPE user_role AS ENUM ('student', 'tutor');
CREATE TYPE availability_status AS ENUM ('available', 'busy', 'offline');
CREATE TYPE difficulty_level AS ENUM ('easy', 'medium', 'hard');

-- ─── Profiles ────────────────────────────────────────────────────
-- Core user profile (shared by both students and tutors)
CREATE TABLE profiles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT UNIQUE,
  avatar      TEXT NOT NULL DEFAULT '🧑‍🎓',
  role        user_role NOT NULL DEFAULT 'student',
  course      TEXT,  -- e.g. 'AA_HL', 'AI_SL'
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Tutor Profiles ─────────────────────────────────────────────
CREATE TABLE tutors (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id        UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  bio               TEXT NOT NULL DEFAULT '',
  specialties       TEXT[] NOT NULL DEFAULT '{}',
  courses           TEXT[] NOT NULL DEFAULT '{}',
  rating            NUMERIC(2,1) NOT NULL DEFAULT 0.0,
  review_count      INTEGER NOT NULL DEFAULT 0,
  years_experience  INTEGER NOT NULL DEFAULT 0,
  availability      availability_status NOT NULL DEFAULT 'offline',
  hourly_rate       NUMERIC(6,2) NOT NULL DEFAULT 0.00,
  languages         TEXT[] NOT NULL DEFAULT '{English}',
  badges            TEXT[] NOT NULL DEFAULT '{}',
  response_time     TEXT NOT NULL DEFAULT '< 1 hour',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(profile_id)
);

-- ─── Student Profiles ───────────────────────────────────────────
CREATE TABLE student_profiles (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id            UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  weak_topics           TEXT[] NOT NULL DEFAULT '{}',
  strong_topics         TEXT[] NOT NULL DEFAULT '{}',
  preferred_languages   TEXT[] NOT NULL DEFAULT '{English}',
  study_goal            TEXT NOT NULL DEFAULT '',
  created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(profile_id)
);

-- ─── Exam Papers ────────────────────────────────────────────────
CREATE TABLE exam_papers (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  course       TEXT NOT NULL,
  paper        INTEGER NOT NULL,
  timezone     TEXT NOT NULL,
  year         INTEGER NOT NULL,
  pdf_url      TEXT NOT NULL,
  total_marks  INTEGER NOT NULL,
  duration     TEXT NOT NULL DEFAULT '2 hours',
  sections     JSONB NOT NULL DEFAULT '[]',
  ai_analysis  JSONB NOT NULL DEFAULT '{}',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Exam Discussions ───────────────────────────────────────────
CREATE TABLE exam_discussions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id         UUID NOT NULL REFERENCES exam_papers(id) ON DELETE CASCADE,
  question_number INTEGER NOT NULL,
  author_name     TEXT NOT NULL,
  author_avatar   TEXT NOT NULL DEFAULT '🧑‍🎓',
  author_role     user_role NOT NULL DEFAULT 'student',
  content         TEXT NOT NULL,
  parent_id       UUID REFERENCES exam_discussions(id) ON DELETE CASCADE,
  likes           INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Practice Attempts ──────────────────────────────────────────
CREATE TABLE practice_attempts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  problem_id  TEXT NOT NULL,
  topic_id    TEXT NOT NULL,
  difficulty  difficulty_level NOT NULL DEFAULT 'medium',
  user_answer TEXT NOT NULL,
  is_correct  BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Chat Messages ──────────────────────────────────────────────
CREATE TABLE chat_messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role        TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content     TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Indexes ────────────────────────────────────────────────────
CREATE INDEX idx_tutors_profile ON tutors(profile_id);
CREATE INDEX idx_tutors_availability ON tutors(availability);
CREATE INDEX idx_student_profiles_profile ON student_profiles(profile_id);
CREATE INDEX idx_exam_discussions_exam ON exam_discussions(exam_id);
CREATE INDEX idx_exam_discussions_parent ON exam_discussions(parent_id);
CREATE INDEX idx_practice_attempts_profile ON practice_attempts(profile_id);
CREATE INDEX idx_practice_attempts_topic ON practice_attempts(topic_id);
CREATE INDEX idx_chat_messages_profile ON chat_messages(profile_id);

-- ─── Updated‐at trigger ────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER tutors_updated_at
  BEFORE UPDATE ON tutors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER student_profiles_updated_at
  BEFORE UPDATE ON student_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── Row Level Security (RLS) ──────────────────────────────────
-- Enable RLS on all tables (policies can be added per project need)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE practice_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Public read access for exams and tutors (no auth required for MVP)
CREATE POLICY "Public read exam_papers" ON exam_papers FOR SELECT USING (true);
CREATE POLICY "Public read tutors" ON tutors FOR SELECT USING (true);
CREATE POLICY "Public read profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Public read discussions" ON exam_discussions FOR SELECT USING (true);

-- Allow inserts for discussions (MVP: no auth)
CREATE POLICY "Public insert discussions" ON exam_discussions FOR INSERT WITH CHECK (true);

-- Allow all operations for practice attempts and chat (MVP: no auth)
CREATE POLICY "Public all practice_attempts" ON practice_attempts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public all chat_messages" ON chat_messages FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public all student_profiles" ON student_profiles FOR ALL USING (true) WITH CHECK (true);

-- ─── Seed: Sample Exam ──────────────────────────────────────────
INSERT INTO exam_papers (id, title, course, paper, timezone, year, pdf_url, total_marks, duration, sections, ai_analysis)
VALUES (
  'aa-hl-p2-tz1-2024',
  'Mathematics: Analysis and Approaches Paper 2 — TZ1 HL',
  'AA_HL',
  2,
  'TZ1',
  2024,
  '/exams/Mathematics_analysis_and_approaches_paper_2__TZ1_HL.pdf',
  110,
  '2 hours',
  '[
    {
      "name": "Section A",
      "questions": [
        {"number":1,"topic":"Functions & Graphs","subtopic":"Composite and inverse functions","marks":6,"difficulty":"easy","description":"Involves finding composite functions and their inverses.","keyConceptsTested":["Composite functions","Inverse functions","Domain & range"]},
        {"number":2,"topic":"Sequences & Series","subtopic":"Arithmetic and geometric series","marks":6,"difficulty":"easy","description":"Arithmetic series sum calculation and application.","keyConceptsTested":["Arithmetic series formula","Sum notation","Real-world application"]},
        {"number":3,"topic":"Trigonometric Functions","subtopic":"Trigonometric equations and identities","marks":7,"difficulty":"medium","description":"Solving trig equations using double angle formulas.","keyConceptsTested":["Double angle formulas","Solving trig equations","Domain restrictions"]},
        {"number":4,"topic":"Statistics & Probability","subtopic":"Normal distribution","marks":6,"difficulty":"easy","description":"Normal distribution calculations.","keyConceptsTested":["Normal distribution","Z-scores","Inverse normal"]},
        {"number":5,"topic":"Differentiation","subtopic":"Applications of differentiation","marks":7,"difficulty":"medium","description":"Finding max/min using differentiation.","keyConceptsTested":["First derivative test","Optimization","Second derivative test"]},
        {"number":6,"topic":"Vectors","subtopic":"Lines and planes in 3D","marks":8,"difficulty":"medium","description":"Vector equations of lines and intersection.","keyConceptsTested":["Vector equations","Scalar product","Angle between vectors"]},
        {"number":7,"topic":"Integration","subtopic":"Definite integrals and area","marks":7,"difficulty":"medium","description":"Evaluating definite integrals for areas.","keyConceptsTested":["Definite integrals","Area between curves","Absolute value of integrals"]},
        {"number":8,"topic":"Probability Distributions","subtopic":"Binomial and conditional probability","marks":8,"difficulty":"medium","description":"Multi-step probability problem.","keyConceptsTested":["Binomial distribution","Conditional probability","Tree diagrams"]},
        {"number":9,"topic":"Complex Numbers","subtopic":"Polar form and De Moivre theorem","marks":7,"difficulty":"hard","description":"Complex numbers in polar form with De Moivre.","keyConceptsTested":["Modulus-argument form","De Moivre theorem","Roots of complex numbers"]}
      ]
    },
    {
      "name": "Section B",
      "questions": [
        {"number":10,"topic":"Functions & Calculus","subtopic":"Curve sketching and analysis","marks":16,"difficulty":"hard","description":"Multi-part function analysis with calculus.","keyConceptsTested":["Asymptotes","Points of inflection","Curve sketching","Integration","Chain rule"]},
        {"number":11,"topic":"Trigonometry & Calculus","subtopic":"Trigonometric modeling and integration","marks":17,"difficulty":"hard","description":"Real-world trig modelling problem.","keyConceptsTested":["Trig modelling","Differentiation of trig functions","Integration techniques","Related rates","Optimization"]},
        {"number":12,"topic":"Proof & Series","subtopic":"Mathematical induction and Maclaurin series","marks":15,"difficulty":"hard","description":"Proof by induction and Maclaurin series.","keyConceptsTested":["Mathematical induction","Recurrence relations","Maclaurin series","Convergence"]}
      ]
    }
  ]'::jsonb,
  '{
    "overallDifficulty": "hard",
    "difficultyBreakdown": {"easy":18,"medium":37,"hard":55},
    "topicDistribution": [
      {"topic":"Calculus","percentage":28,"marks":31},
      {"topic":"Functions & Graphs","percentage":20,"marks":22},
      {"topic":"Trigonometry","percentage":18,"marks":20},
      {"topic":"Statistics & Probability","percentage":13,"marks":14},
      {"topic":"Vectors","percentage":7,"marks":8},
      {"topic":"Complex Numbers","percentage":6,"marks":7},
      {"topic":"Sequences & Proof","percentage":8,"marks":8}
    ],
    "keyInsights": [
      "Heavy emphasis on calculus — nearly 30% of total marks.",
      "Section B questions are multi-part and interconnected.",
      "Trigonometric identities appear in both pure trig and calculus.",
      "Complex numbers question requires fluency with polar form."
    ],
    "studyRecommendations": [
      "Prioritize calculus review.",
      "Master all trigonometric identities.",
      "Practice Section B extended problems.",
      "Review complex numbers in polar form."
    ],
    "commonMistakes": [
      "Forgetting domain restrictions in trig equations.",
      "Missing constant of integration.",
      "Sign errors in quotient/chain rule."
    ],
    "timeManagementTips": [
      "~60 min Section A, ~60 min Section B.",
      "6-7 min per Section A question.",
      "Read all Section B parts first."
    ]
  }'::jsonb
);
