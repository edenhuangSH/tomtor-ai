# NotebookLM Prompt — Generate a Complete Business Plan for TomTor AI

> **Instructions:** Upload this document as a source in NotebookLM, then use the prompt at the bottom to generate the business plan.

---

## SOURCE MATERIAL: Company & Product Context

### Company Overview

**Company Name:** TomTor AI
**Industry:** EdTech / AI-Powered Tutoring
**Legal Structure:** TBD (pre-incorporation startup)
**Founded:** 2025
**Location:** Budapest, Hungary / Eindhoven, Netherlands
**Website:** TBD

### Founder

**Tomi (Yihe) Tian** — Founder & CEO

- Born in Budapest, Hungary in 2003 to Chinese immigrant parents
- Second-generation immigrant; grew up in a family that runs their own business alongside his older sister
- Currently a full-time student studying Applied Mathematics at Eindhoven University of Technology (TU/e), Netherlands
- Works as a part-time math tutor outside of his studies
- Motivated by his own experience as an immigrant student navigating two cultures — he wants to ensure that students from all backgrounds can overcome academic challenges with the help of AI
- Core belief: "The best tutoring shouldn't depend on who you can afford to hire."

### Problem Statement

1. **IB Math is hard.** The International Baccalaureate Mathematics curriculum (AA & AI, SL & HL) is rigorous. Many students struggle without external support.
2. **Quality tutoring is expensive and scarce.** Private tutors charge €30–80+/hour in Budapest. International school students, especially those from immigrant or non-affluent families, often can't afford consistent help.
3. **Generic tools miss the mark.** Existing platforms (Khan Academy, Photomath, ChatGPT) are not tailored to the IB syllabus, don't track per-topic progress, and don't adapt to individual student needs.
4. **International school students face unique challenges.** Students at schools like AISB come from diverse cultural and linguistic backgrounds. They need patient, step-by-step explanations — not just answers.

### Solution

**TomTor AI** is an AI-powered math tutoring web app purpose-built for IB students. It offers:

- **Syllabus-aligned topic browser** — Complete IB Math AA & AI (SL + HL) curriculum, organized by unit and filterable by course
- **AI-generated practice problems** — Unlimited problems at 3 difficulty levels (easy, medium, hard) with full step-by-step solutions rendered in proper mathematical notation (LaTeX/KaTeX)
- **Conversational AI tutor** — Students can ask free-form math questions and receive clear, pedagogical explanations that show every step
- **Progress tracking** — Dashboard with problems solved, accuracy rates, topic coverage, and study streaks
- **School-specific personalization** — Branded and customized for specific schools (starting with AISB)

### Target Market

**Beachhead Market:** IB Math students at AISB (American International School of Budapest)
- ~200–300 IB students per year at AISB
- Students across 4 course tracks: AA SL, AA HL, AI SL, AI HL
- Grades 11–12 (IB Diploma years)
- Mix of nationalities; many second-generation immigrants and expat families

**Adjacent Markets (expansion path):**
1. Other international schools in Budapest (SEK, BISB, Britannica)
2. IB schools across Europe (~5,000 IB World Schools globally)
3. Non-IB international curricula (A-Levels, AP)
4. Other STEM subjects beyond math
5. Direct-to-consumer (any IB student worldwide)

### Total Addressable Market (TAM)

- ~1.2 million IB students worldwide (growing ~5% annually)
- Global EdTech market: $340B in 2025, projected $600B+ by 2030
- AI tutoring sub-segment: ~$5B and growing rapidly
- Online math tutoring market: ~$8B globally

### Business Model

**Phase 1 (MVP/Validation):** Free for AISB students — gather usage data, testimonials, and iterate on product

**Phase 2 (Monetization):**
- **Freemium SaaS** — Free tier (limited problems/day, basic chat) + Premium tier (unlimited practice, full AI tutor, progress analytics)
- Pricing: ~€9.99/month or €79.99/year per student
- **School/Institution Licenses** — B2B bulk pricing for schools that want to offer TomTor to all students (~€5–15/student/year)

**Phase 3 (Growth):**
- Teacher dashboard add-on (premium B2B)
- API/white-label for tutoring companies
- Subject expansion (Physics, Chemistry, Economics)

### Revenue Projections (Conservative)

| Year | Users | Conversion | ARPU/yr | Revenue |
|------|-------|------------|---------|---------|
| Year 1 | 200 (AISB) | Free (validation) | €0 | €0 |
| Year 2 | 2,000 (Budapest + early adopters) | 15% paid | €80 | €24,000 |
| Year 3 | 15,000 (European IB schools) | 20% paid | €80 | €240,000 |
| Year 4 | 50,000 (global IB) | 25% paid | €90 | €1,125,000 |
| Year 5 | 150,000 (multi-subject, multi-curriculum) | 25% paid | €100 | €3,750,000 |

### Competitive Landscape

| Competitor | Strengths | Weaknesses vs. TomTor |
|-----------|-----------|----------------------|
| **Khan Academy** | Free, huge library | Not IB-specific, no AI tutor, no personalization |
| **Photomath** | Photo-based solving | Answer-focused (not pedagogy), not curriculum-aligned |
| **ChatGPT / Claude** | Powerful AI | Not structured, no syllabus tracking, no progress, no math rendering |
| **Revision Village** | IB-specific | Expensive ($30+/mo), video-heavy, no AI interactivity |
| **Mathway** | Step-by-step solver | Calculator tool not a tutor, no IB alignment |

**TomTor's Competitive Moat:**
1. **IB-first design** — Every feature is built around the IB syllabus structure
2. **AI + curriculum integration** — The AI tutor has syllabus-aware context
3. **School-level personalization** — Branded, deployable per-school (B2B wedge)
4. **Founder-market fit** — Tomi is an IB math tutor AND applied math student, living the problem daily
5. **Price accessibility** — Designed to be affordable for international students from all backgrounds

### Go-To-Market Strategy

**Phase 1: AISB Beachhead (Months 1–6)**
- Launch free MVP at AISB through personal tutoring network
- Partner with 2–3 AISB math teachers for feedback and classroom trials
- Target: 50+ active student users, 5+ teacher endorsements
- Collect usage data, NPS scores, testimonials

**Phase 2: Budapest Expansion (Months 6–12)**
- Expand to 3–5 other international schools in Budapest
- Begin freemium model; validate willingness to pay
- Social media presence (TikTok/Instagram math tips for IB students)
- Target: 500+ users, first paying customers

**Phase 3: European IB Network (Year 2)**
- Outbound to IB coordinators at schools in Netherlands, UK, Spain, Germany
- Launch school license program
- Content marketing: IB exam prep blog, YouTube
- Target: 2,000+ users across 20+ schools

### Technology & Product

**Current Stack (MVP):**
- Next.js 16 (React), TypeScript, Tailwind CSS
- OpenAI API (GPT-4o-mini) for AI tutoring
- KaTeX for mathematical notation rendering
- Browser local storage for progress tracking
- Deployed on Vercel

**Planned Technical Roadmap:**
- User authentication & cloud storage (Supabase)
- Spaced repetition algorithms
- Teacher dashboard & analytics
- Diagram/graph rendering
- Mobile app (React Native or PWA)
- Multi-language support

### Team

| Name | Role | Background |
|------|------|-----------|
| Tomi (Yihe) Tian | Founder & CEO | Applied Math student at TU/e, part-time IB math tutor, second-gen immigrant in Budapest |
| (Hiring) | CTO / Technical Co-founder | Full-stack engineer with EdTech or AI experience |
| (Hiring) | Content Lead | IB Math teacher or examiner for curriculum accuracy |

### Funding Needs

**Pre-Seed Round:** €50,000–€100,000

| Use of Funds | Allocation |
|-------------|-----------|
| Product development (engineering) | 40% |
| AI API costs (OpenAI) | 15% |
| Content creation (problem bank) | 15% |
| Marketing & school partnerships | 15% |
| Legal, ops, buffer | 15% |

### Key Metrics (KPIs)

- **Monthly Active Users (MAU)**
- **Problems solved per user per week**
- **Session duration**
- **Topic coverage rate**
- **Free-to-paid conversion rate**
- **School adoption rate (B2B)**
- **Net Promoter Score (NPS)**

### Impact & Mission

TomTor AI exists at the intersection of AI, education, and inclusion. Tomi's personal mission as a second-generation immigrant drives the company's core values:

1. **Accessibility** — Quality math help should be available to every student regardless of financial background
2. **Patience** — AI tutors never get frustrated; every student can learn at their own pace
3. **Cultural sensitivity** — Built for international, multicultural classrooms
4. **Empowerment** — Not replacing teachers, but augmenting them; not giving answers, but building understanding

---

## PROMPT FOR NOTEBOOKLM

Use the following prompt in NotebookLM after uploading this document as a source:

---

**Prompt:**

> Based on the source material provided, generate a **complete, investor-ready Business Plan** for TomTor AI. Structure it with the following sections, and make it professional, compelling, and data-driven:
>
> 1. **Executive Summary** — One-page overview of the company, problem, solution, market, business model, and ask
> 2. **Company Description** — Mission, vision, values, legal structure, and founder story (emphasize Tomi's unique background as a second-generation immigrant and IB math tutor)
> 3. **Problem & Opportunity** — Detailed analysis of the pain points in IB math education, the tutoring gap, and why now is the right time (AI advances, post-COVID ed-tech adoption)
> 4. **Solution & Product** — What TomTor AI does, key features, screenshots/descriptions of the MVP, and the user experience
> 5. **Market Analysis** — TAM/SAM/SOM breakdown, target customer profiles, market trends in EdTech and AI tutoring
> 6. **Competitive Analysis** — Landscape overview, positioning map, and TomTor's unfair advantages
> 7. **Business Model & Pricing** — Revenue model (freemium + B2B school licenses), pricing tiers, unit economics
> 8. **Go-To-Market Strategy** — Phased approach from AISB beachhead to European IB schools to global expansion
> 9. **Marketing & Sales Strategy** — Channels, partnerships, content strategy, growth loops
> 10. **Technology & Product Roadmap** — Current stack, planned features, technical milestones over 24 months
> 11. **Team & Hiring Plan** — Current team, key hires needed, advisory board goals
> 12. **Financial Projections** — 5-year revenue forecast, cost structure, break-even analysis, key assumptions
> 13. **Funding Ask & Use of Funds** — Pre-seed raise amount, allocation breakdown, milestones the funding will unlock
> 14. **Risks & Mitigation** — Key risks (technical, market, regulatory) and how TomTor plans to address them
> 15. **Impact & Social Mission** — How TomTor advances educational equity for international and immigrant students
> 16. **Appendix** — Detailed IB syllabus coverage, user stories, technical architecture
>
> **Tone:** Professional but passionate. This is a young founder with a personal connection to the problem. Balance data and storytelling. Make investors feel both the market opportunity and the mission.
>
> **Length:** 15–25 pages equivalent. Be thorough but concise — no fluff.
