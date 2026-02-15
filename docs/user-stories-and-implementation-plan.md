# TomTor AI — User Stories & Implementation Plan

## Product Vision

**TomTor AI** is a personalized math tutoring web app for IB students at AISB (American International School Budapest). It provides AI-powered practice problems, step-by-step solutions, and an interactive chat tutor — all organized around the IB Mathematics curriculum.

---

## Target Users

| Persona | Description |
|---------|-------------|
| **AISB IB Student** | Grade 11–12 student taking IB Math AA or AI (SL/HL) at the American International School of Budapest |
| **Teacher (future)** | AISB math teacher who may assign practice sets (post-MVP) |

---

## User Stories (MVP)

### Epic 1: Topic Discovery
| # | Story | Priority |
|---|-------|----------|
| 1.1 | As a student, I want to browse IB Math topics organized by the syllabus so I can find what I need to study. | P0 |
| 1.2 | As a student, I want to filter topics by my course (AA SL, AA HL, AI SL, AI HL) so I only see relevant material. | P0 |
| 1.3 | As a student, I want to see my completion status on each topic so I know what I've already practiced. | P1 |

### Epic 2: Practice Problems
| # | Story | Priority |
|---|-------|----------|
| 2.1 | As a student, I want to practice problems for a specific topic so I can prepare for exams. | P0 |
| 2.2 | As a student, I want to see a step-by-step solution after attempting a problem so I can learn from my mistakes. | P0 |
| 2.3 | As a student, I want to choose the difficulty level (easy / medium / hard) so I can challenge myself progressively. | P1 |
| 2.4 | As a student, I want the app to generate new problems on demand so I never run out of practice. | P0 |

### Epic 3: AI Tutor Chat
| # | Story | Priority |
|---|-------|----------|
| 3.1 | As a student, I want to ask the AI tutor a math question and get a clear explanation so I can understand concepts I'm stuck on. | P0 |
| 3.2 | As a student, I want the tutor to show work step-by-step rather than just the answer so I can follow the reasoning. | P0 |
| 3.3 | As a student, I want the tutor to use LaTeX-rendered math notation so formulas are easy to read. | P0 |

### Epic 4: Progress Tracking
| # | Story | Priority |
|---|-------|----------|
| 4.1 | As a student, I want to see a dashboard of my recent activity so I can track my study habits. | P1 |
| 4.2 | As a student, I want to see how many problems I've attempted and gotten correct per topic. | P1 |

### Epic 5: Personalization (AISB)
| # | Story | Priority |
|---|-------|----------|
| 5.1 | As an AISB student, I want the app to feel familiar with school-relevant branding and messaging. | P0 |
| 5.2 | As a student, I want to select my IB course on first launch so the app is tailored to me. | P0 |

---

## Technical Architecture (MVP)

### Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| AI Backend | OpenAI API (GPT-4o) |
| Math Rendering | KaTeX |
| State / Storage | Local Storage (MVP) → Supabase (post-MVP) |
| Deployment | Vercel |

### Project Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with nav
│   ├── page.tsx            # Landing / Dashboard
│   ├── topics/
│   │   └── page.tsx        # Topic browser
│   ├── practice/
│   │   └── [topicId]/
│   │       └── page.tsx    # Practice session
│   └── chat/
│       └── page.tsx        # AI tutor chat
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Header, Sidebar, Nav
│   ├── topics/             # Topic cards, filters
│   ├── practice/           # Problem display, solution reveal
│   └── chat/               # Chat messages, input
├── lib/
│   ├── topics-data.ts      # IB Math syllabus data
│   ├── ai.ts               # OpenAI API helpers
│   ├── storage.ts          # Local storage helpers
│   └── utils.ts            # General utilities
└── types/
    └── index.ts            # TypeScript interfaces
```

---

## Implementation Plan

### Phase 1: Foundation (Steps 1–2)
1. **Project Setup** — Initialize Next.js 14 with TypeScript, Tailwind CSS, shadcn/ui, KaTeX
2. **Layout & Navigation** — App shell with sidebar nav, AISB-customized header, responsive design, course selector

### Phase 2: Core Features (Steps 3–5)
3. **Topic Browser** — Render IB Math syllabus as browsable cards, filterable by course; include topic metadata
4. **Practice Engine** — AI-generated problems per topic with difficulty selector, answer input, step-by-step solution reveal
5. **AI Tutor Chat** — Conversational interface with streaming responses, LaTeX rendering, context-aware math help

### Phase 3: Polish (Steps 6–7)
6. **Progress Dashboard** — Activity feed, per-topic stats, streak tracking (local storage)
7. **UX Polish** — Loading states, error handling, mobile responsiveness, onboarding flow

---

## MVP Scope Boundaries

### In Scope
- IB Math AA & AI syllabus (SL + HL) topic structure
- AI-generated practice problems with solutions
- Free-form AI tutor chat
- Local progress tracking
- AISB-branded UI

### Out of Scope (Post-MVP)
- User authentication / accounts
- Teacher dashboard
- Spaced repetition algorithms
- Collaborative features
- Payment / subscription
- Offline mode
