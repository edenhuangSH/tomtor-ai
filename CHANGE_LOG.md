# CHANGE_LOG

## [0.5.0] - 2026-02-15

### 🌐 Internationalization (i18n) — English + Simplified Chinese
- **Language system** (`src/lib/i18n/`) — Complete i18n infrastructure:
  - `en.ts` — Full English translation dictionary (330+ keys across 12 namespaces)
  - `zh.ts` — Full Simplified Chinese (简体中文) translation dictionary
  - `context.tsx` — React context provider with `useTranslation` hook, `tpl()` template helper
  - `index.ts` — Clean re-exports for `LanguageProvider`, `useTranslation`, `tpl`, `Locale`, `Translations`
- **Language switcher** in Sidebar — Globe icon toggle between English ↔ 简体中文, persisted to `localStorage`
- **LanguageProvider** wraps entire app in `layout.tsx`; updates `document.documentElement.lang`
- **All pages fully translated** — Dashboard, Topics, Practice, Practice Session, Chat, Exams, Exam Detail, Network, About
  - Namespaced keys: `common`, `nav`, `dashboard`, `onboarding`, `topics`, `practice`, `chat`, `exams`, `network`, `about`, `language`
  - Template interpolation for dynamic values: `{name}`, `{streak}`, `{count}`, `{course}`, `{n}`, etc.
  - Chat quick prompts translated (chain rule, quadratic equations, binomial theorem, etc.)
  - Roadmap phase items, founder bio, and all About page content translated
- **Sidebar navigation labels** driven by `t.nav.*` keys instead of hardcoded strings
- **Type-safe translations** using `DeepStringify<T>` recursive utility type — preserves object structure while widening string literals for cross-locale compatibility

---

## [0.4.0] - 2026-02-15

### 🗄️ Supabase Backend
- **Supabase client** (`src/lib/supabase.ts`) — Singleton client with auto-detection of environment variables; gracefully returns `null` when not configured
- **Database schema** (`supabase/schema.sql`) — Full PostgreSQL schema with:
  - `profiles` — Core user table (students & tutors) with `user_role` enum
  - `tutors` — Tutor-specific data (specialties, rating, availability, hourly rate, etc.)
  - `student_profiles` — Student-specific data (weak topics, strong topics, study goals)
  - `exam_papers` — Exam metadata with JSONB for sections and AI analysis
  - `exam_discussions` — Threaded discussions with `parent_id` for nested replies
  - `practice_attempts` — Per-student practice tracking
  - `chat_messages` — AI tutor chat persistence
  - Custom enums: `user_role`, `availability_status`, `difficulty_level`
  - Row Level Security (RLS) enabled with public-read policies for MVP
  - `updated_at` auto-trigger for timestamp management
  - Seed data for the sample AA HL Paper 2 exam
- **Service layer** (`src/lib/supabase-db.ts`) — Typed CRUD operations for all entities with manual type transformations
- **Database types** (`src/types/supabase.ts`) — Full TypeScript interfaces for all tables (Row, Insert, Update)
- **API routes** with Supabase → local-data fallback:
  - `GET /api/exams` — List all exam papers
  - `GET /api/exams/[examId]` — Get exam by ID
  - `GET /api/tutors` — List all tutors
  - `GET|POST|PATCH /api/discussions` — CRUD for exam discussions
  - `GET|POST /api/progress` — Practice attempt tracking
- **API client** (`src/lib/api-client.ts`) — Frontend fetch wrappers for all API routes
- **Environment template** (`.env.local.example`) — Supabase URL, anon key, and OpenAI key placeholders

### 🧪 Test Suite & Coverage
- **Testing framework**: Vitest + @testing-library/react + jsdom
- **Test setup** (`src/__tests__/setup.ts`) — localStorage mock, jest-dom matchers
- **76 tests across 11 test files**, all passing:
  - `utils.test.ts` (8 tests) — `cn()` class merging, `generateId()` uniqueness
  - `storage.test.ts` (18 tests) — Profile CRUD, practice attempts, topic progress, chat history (limit/clear), recent activity, streak calculation
  - `tutor-matching.test.ts` (11 tests) — Course filtering, score sorting, specialty overlap, language matching, availability bonus, score cap, match reasons
  - `exam-data.test.ts` (12 tests) — Exam structure validation, mark totals, AI analysis, discussions, lookup functions
  - `topics-data.test.ts` (9 tests) — Topic coverage, unit grouping, ID uniqueness, color config
  - `supabase.test.ts` (2 tests) — Client null when unconfigured, config detection
  - `types/index.test.ts` (7 tests) — Course labels, type shape contracts
  - `api/exams.test.ts` (1 test) — Exam API fallback to local data
  - `api/tutors.test.ts` (1 test) — Tutor API fallback to local data
  - `api/discussions.test.ts` (3 tests) — Missing param validation, discussion fetching, empty results
  - `api/progress.test.ts` (4 tests) — Validation, GET fallback, POST creation
- **Coverage report** (v8 provider):
  - Core lib modules: **100%** coverage (`utils.ts`, `exam-data.ts`, `topics-data.ts`, `tutor-data.ts`)
  - Storage module: **96%** line coverage
  - Supabase config: **80%** line coverage
  - API routes: **42–62%** coverage (Supabase paths mocked)
- **npm scripts**: `test`, `test:watch`, `test:coverage`

### 📦 Dependencies Added
- `@supabase/supabase-js` — Supabase JavaScript client
- `vitest`, `@vitest/coverage-v8` — Test runner & coverage
- `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` — Component testing
- `jsdom` — Browser environment for tests
- `@vitejs/plugin-react` — React support for Vitest

---

## [0.3.1] - 2026-02-15

### 📝 Business Plan Prompt Update
- **Restructured BP generation prompt** — Business plan now opens with founder story & problem (investor-ready narrative arc)
- **Updated source material** with all new features:
  - Practice Exam module (PDF viewer, AI analysis, per-question breakdowns, community discussions)
  - AI-powered Tutor Network (matching algorithm, tutor profiles, search & filters)
  - Supabase backend integration
  - Automated test suite with coverage
- **Expanded problem statement** — Added tutor-matching difficulty and fragmented exam prep as pain points
- **Updated solution section** — Full descriptions of all 6 product modules
- **New competitive moat** — Integrated ecosystem differentiator
- **Updated business model** — Added tutor network commission revenue stream
- **New KPIs** — Tutor match acceptance rate, exam module engagement
- **Revised prompt structure** — 16 sections starting with Founder Story & Problem, added Traction & Milestones section, stronger emphasis on personal narrative and authentic tone

---

## [0.3.0] - 2026-02-15

### 📄 About / Project Documentation Page
- **About page** (`/about`) — Full project documentation with:
  - **Hero section** with product tagline and category badges
  - **Mission statement** highlighting educational equity
  - **Founder story** — Tomi (Yihe) Tian's journey as a second-generation Chinese immigrant in Budapest, Applied Math student at TU/e, and part-time IB Math tutor; includes personal quote and mini-stats
  - **Product features** — 6 feature cards linking to each module (Topics, Practice, AI Tutor, Dashboard, Exams, Tutor Network)
  - **Why TomTor AI** — 6 differentiator cards (IB-first design, AI + curriculum, price accessibility, multicultural, founder-market fit, pedagogy over answers)
  - **Technology stack** overview
  - **Roadmap** — 4-phase growth plan from AISB beachhead to global scale, with status indicators
  - **Values** — Accessibility, Patience, Cultural Sensitivity, Empowerment
  - **Call-to-action** footer with links to start learning
- Added **About** to sidebar navigation

---

## [0.2.0] - 2026-02-15

### 🎓 Practice Exam Module
- **Exam listing page** (`/exams`) — Browse available IB exam papers with difficulty badges and topic distribution previews
- **Exam detail page** (`/exams/[examId]`) with four tabs:
  - **Overview** — Embedded PDF viewer/download, quick stats (total marks, difficulty breakdown)
  - **AI Analysis** — Topic distribution bar charts, key insights, study recommendations, common mistakes, time management tips
  - **Questions** — Expandable question list with topic mapping, marks, difficulty, and key concepts tested per question
  - **Discussion** — Threaded community discussions where tutors and students interact (with nested replies, likes, and role badges)
- **Sample exam**: Mathematics Analysis & Approaches Paper 2 TZ1 HL (PDF available for view/download)

### 👥 Tutor & Student Network
- **Tutor Network page** (`/network`) with two view modes:
  - **Your Matches** — AI-powered tutor matching based on student's course, weak topics, language preferences, and availability
  - **Browse All** — Full tutor directory with search, specialty filters, and availability filters
- **Tutor profiles** with: bio, specialties, courses taught, rating, years of experience, hourly rate, languages, badges, availability status, and response time
- **Matching algorithm** scores tutors (0–100%) based on:
  - Course compatibility (required filter)
  - Specialty overlap with student's weak areas
  - Language compatibility
  - Tutor availability
  - Rating and experience
- **8 sample tutors** with diverse specialties, languages, and experience levels

### 🧭 Navigation & Dashboard Updates
- Added **Exams** and **Tutors** to the sidebar navigation
- Added **Practice Exams** and **Tutor Network** quick-action cards on the Dashboard

### 📦 Data & Types
- New types: `ExamPaper`, `ExamSection`, `ExamQuestion`, `ExamAnalysis`, `Tutor`, `StudentProfile`, `TutorMatch`, `ExamDiscussion`
- New data modules: `exam-data.ts`, `tutor-data.ts`
- PDF exam file served from `/public/exams/`

---

## [0.1.0] - 2026-02-15

### Initial MVP
- Dashboard with onboarding flow, stats cards, and quick actions
- Topic browser with IB Math syllabus (AA SL/HL, AI SL/HL)
- Practice engine with curated problems, difficulty selector, and step-by-step solutions
- AI Tutor chat with OpenAI integration (GPT-4o-mini) and mock responses fallback
- Progress tracking via local storage (attempts, streaks, accuracy)
- Math rendering with KaTeX via react-markdown
- Responsive sidebar navigation
- AISB-branded UI with custom color theme
