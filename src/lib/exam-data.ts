import { ExamPaper, ExamDiscussion } from "@/types";

export const sampleExam: ExamPaper = {
  id: "aa-hl-p2-tz1-2024",
  title: "Mathematics: Analysis and Approaches Paper 2 — TZ1 HL",
  course: "AA_HL",
  paper: 2,
  timezone: "TZ1",
  year: 2024,
  pdfUrl: "/exams/Mathematics_analysis_and_approaches_paper_2__TZ1_HL.pdf",
  totalMarks: 110,
  duration: "2 hours",
  sections: [
    {
      name: "Section A",
      questions: [
        {
          number: 1,
          topic: "Functions & Graphs",
          subtopic: "Composite and inverse functions",
          marks: 6,
          difficulty: "easy",
          description:
            "Involves finding composite functions and their inverses. Requires understanding of domain restrictions.",
          keyConceptsTested: [
            "Composite functions",
            "Inverse functions",
            "Domain & range",
          ],
        },
        {
          number: 2,
          topic: "Sequences & Series",
          subtopic: "Arithmetic and geometric series",
          marks: 6,
          difficulty: "easy",
          description:
            "Arithmetic series sum calculation and application to a real-world context.",
          keyConceptsTested: [
            "Arithmetic series formula",
            "Sum notation",
            "Real-world application",
          ],
        },
        {
          number: 3,
          topic: "Trigonometric Functions",
          subtopic: "Trigonometric equations and identities",
          marks: 7,
          difficulty: "medium",
          description:
            "Solving trigonometric equations using double angle formulas and identities within a specified domain.",
          keyConceptsTested: [
            "Double angle formulas",
            "Solving trig equations",
            "Domain restrictions",
          ],
        },
        {
          number: 4,
          topic: "Statistics & Probability",
          subtopic: "Normal distribution",
          marks: 6,
          difficulty: "easy",
          description:
            "Normal distribution calculations including finding probabilities and inverse normal values.",
          keyConceptsTested: [
            "Normal distribution",
            "Z-scores",
            "Inverse normal",
          ],
        },
        {
          number: 5,
          topic: "Differentiation",
          subtopic: "Applications of differentiation",
          marks: 7,
          difficulty: "medium",
          description:
            "Finding maximum/minimum values using differentiation, including optimization with constraints.",
          keyConceptsTested: [
            "First derivative test",
            "Optimization",
            "Second derivative test",
          ],
        },
        {
          number: 6,
          topic: "Vectors",
          subtopic: "Lines and planes in 3D",
          marks: 8,
          difficulty: "medium",
          description:
            "Vector equations of lines, finding intersection points, and calculating angles between lines.",
          keyConceptsTested: [
            "Vector equations",
            "Scalar product",
            "Angle between vectors",
          ],
        },
        {
          number: 7,
          topic: "Integration",
          subtopic: "Definite integrals and area",
          marks: 7,
          difficulty: "medium",
          description:
            "Evaluating definite integrals to find areas between curves, including regions above and below the x-axis.",
          keyConceptsTested: [
            "Definite integrals",
            "Area between curves",
            "Absolute value of integrals",
          ],
        },
        {
          number: 8,
          topic: "Probability Distributions",
          subtopic: "Binomial and conditional probability",
          marks: 8,
          difficulty: "medium",
          description:
            "Multi-step probability problem involving binomial distribution and conditional probability.",
          keyConceptsTested: [
            "Binomial distribution",
            "Conditional probability",
            "Tree diagrams",
          ],
        },
        {
          number: 9,
          topic: "Complex Numbers",
          subtopic: "Polar form and De Moivre's theorem",
          marks: 7,
          difficulty: "hard",
          description:
            "Converting complex numbers to polar form, applying De Moivre's theorem, and finding roots.",
          keyConceptsTested: [
            "Modulus-argument form",
            "De Moivre's theorem",
            "Roots of complex numbers",
          ],
        },
      ],
    },
    {
      name: "Section B",
      questions: [
        {
          number: 10,
          topic: "Functions & Calculus",
          subtopic: "Curve sketching and analysis",
          marks: 16,
          difficulty: "hard",
          description:
            "Multi-part question combining function analysis with calculus. Includes finding asymptotes, points of inflection, and sketching curves.",
          keyConceptsTested: [
            "Asymptotes",
            "Points of inflection",
            "Curve sketching",
            "Integration",
            "Chain rule",
          ],
        },
        {
          number: 11,
          topic: "Trigonometry & Calculus",
          subtopic: "Trigonometric modeling and integration",
          marks: 17,
          difficulty: "hard",
          description:
            "Real-world application involving trigonometric functions. Requires modelling, differentiation, and integration of trigonometric expressions.",
          keyConceptsTested: [
            "Trig modelling",
            "Differentiation of trig functions",
            "Integration techniques",
            "Related rates",
            "Optimization",
          ],
        },
        {
          number: 12,
          topic: "Proof & Series",
          subtopic: "Mathematical induction and Maclaurin series",
          marks: 15,
          difficulty: "hard",
          description:
            "Proof by mathematical induction, working with sequences defined by recurrence relations, and Maclaurin series expansion.",
          keyConceptsTested: [
            "Mathematical induction",
            "Recurrence relations",
            "Maclaurin series",
            "Convergence",
          ],
        },
      ],
    },
  ],
  aiAnalysis: {
    overallDifficulty: "hard",
    difficultyBreakdown: { easy: 18, medium: 37, hard: 55 },
    topicDistribution: [
      { topic: "Calculus (Differentiation & Integration)", percentage: 28, marks: 31 },
      { topic: "Functions & Graphs", percentage: 20, marks: 22 },
      { topic: "Trigonometry", percentage: 18, marks: 20 },
      { topic: "Statistics & Probability", percentage: 13, marks: 14 },
      { topic: "Vectors & 3D Geometry", percentage: 7, marks: 8 },
      { topic: "Complex Numbers", percentage: 6, marks: 7 },
      { topic: "Sequences, Series & Proof", percentage: 8, marks: 8 },
    ],
    keyInsights: [
      "Heavy emphasis on calculus — nearly 30% of total marks. Ensure strong command of differentiation rules (chain, product, quotient) and integration techniques.",
      "Section B questions are multi-part and interconnected. Partial credit is available, so attempt every part even if stuck on earlier parts.",
      "Trigonometric identities appear in both pure trig questions and calculus applications — double angle and compound angle formulas are essential.",
      "Complex numbers question (Q9) requires fluency with polar form and De Moivre's theorem — a common HL differentiator.",
      "Real-world modeling appears in multiple questions — practice interpreting mathematical results in context.",
    ],
    studyRecommendations: [
      "Prioritize calculus review: practice chain rule with trigonometric functions, integration by parts, and optimization problems",
      "Master all trigonometric identities — they unlock marks across multiple questions",
      "Practice Section B-style extended problems to build stamina for multi-step reasoning",
      "Review complex numbers in polar form — converting between forms quickly is key",
      "Work through past papers under timed conditions to improve time management",
      "Focus on showing all working — IB markers award method marks even if the final answer is wrong",
    ],
    commonMistakes: [
      "Forgetting to check domain restrictions when solving trigonometric equations",
      "Not including the constant of integration (+C) for indefinite integrals",
      "Errors in sign when applying the quotient rule or chain rule",
      "Confusing the conditions for convergence of geometric series",
      "Not converting angles to radians when using calculus with trigonometric functions",
      "Losing marks by not writing intermediate steps in proof by induction",
    ],
    timeManagementTips: [
      "Spend ~60 minutes on Section A (9 questions) and ~60 minutes on Section B (3 questions)",
      "In Section A, aim for 6-7 minutes per question. If stuck after 8 minutes, move on",
      "In Section B, read all parts first — later parts sometimes hint at how to solve earlier ones",
      "Leave 5 minutes at the end to check your calculator answers and review key steps",
      "For proof by induction (Q12), write the structure first: base case → inductive hypothesis → inductive step → conclusion",
    ],
  },
};

export const examPapers: ExamPaper[] = [sampleExam];

// ─── Sample Discussion Data ─────────────────────────────────────
export const sampleDiscussions: ExamDiscussion[] = [
  {
    id: "disc-1",
    examId: "aa-hl-p2-tz1-2024",
    questionNumber: 3,
    author: { name: "Ms. Chen", avatar: "👩‍🏫", role: "tutor" },
    content:
      "For Q3, remember to use the double angle identity cos(2x) = 2cos²(x) - 1 to reduce the equation. Many students try to solve it directly without simplifying first — that's where errors creep in. Also, don't forget to check all solutions within the given domain!",
    timestamp: Date.now() - 3600000 * 24 * 2,
    likes: 12,
    replies: [
      {
        id: "disc-1-r1",
        examId: "aa-hl-p2-tz1-2024",
        questionNumber: 3,
        author: { name: "Alex K.", avatar: "🧑‍🎓", role: "student" },
        content:
          "Thanks! I kept getting stuck because I was trying to expand everything. The substitution approach is much cleaner.",
        timestamp: Date.now() - 3600000 * 24 * 1.5,
        likes: 3,
        replies: [],
      },
    ],
  },
  {
    id: "disc-2",
    examId: "aa-hl-p2-tz1-2024",
    questionNumber: 10,
    author: { name: "Dr. Patel", avatar: "👨‍🏫", role: "tutor" },
    content:
      "Q10 is the classic Section B function analysis question. My approach:\n\n1. Start by finding the domain and any asymptotes\n2. Use f'(x) for increasing/decreasing intervals and local extrema\n3. Use f''(x) for concavity and inflection points\n4. Sketch using all this information\n\nDon't rush the sketch — it's worth significant marks!",
    timestamp: Date.now() - 3600000 * 24 * 3,
    likes: 18,
    replies: [
      {
        id: "disc-2-r1",
        examId: "aa-hl-p2-tz1-2024",
        questionNumber: 10,
        author: { name: "Sophie M.", avatar: "👩‍🎓", role: "student" },
        content:
          "Is it okay to use a GDC to check the shape of the curve after sketching it by hand?",
        timestamp: Date.now() - 3600000 * 24 * 2.5,
        likes: 5,
        replies: [
          {
            id: "disc-2-r1-r1",
            examId: "aa-hl-p2-tz1-2024",
            questionNumber: 10,
            author: { name: "Dr. Patel", avatar: "👨‍🏫", role: "tutor" },
            content:
              "Absolutely! Paper 2 allows calculator use. I recommend sketching analytically first for method marks, then verifying with your GDC. Just make sure to show all mathematical working — the GDC result alone won't get you full marks.",
            timestamp: Date.now() - 3600000 * 24 * 2,
            likes: 8,
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: "disc-3",
    examId: "aa-hl-p2-tz1-2024",
    questionNumber: 9,
    author: { name: "Sarah L.", avatar: "👩‍🎓", role: "student" },
    content:
      "Can someone explain the approach for finding the cube roots of a complex number in Q9? I always mess up the arguments.",
    timestamp: Date.now() - 3600000 * 24 * 1,
    likes: 7,
    replies: [
      {
        id: "disc-3-r1",
        examId: "aa-hl-p2-tz1-2024",
        questionNumber: 9,
        author: { name: "Mr. Torres", avatar: "👨‍🏫", role: "tutor" },
        content:
          "Great question! For the nth roots of z = r·e^(iθ):\n\n1. The modulus of each root is r^(1/n)\n2. The arguments are (θ + 2kπ)/n for k = 0, 1, ..., n-1\n\nSo for cube roots, you get 3 roots equally spaced at 120° (2π/3) apart on the Argand diagram. Draw the diagram — it helps enormously!",
        timestamp: Date.now() - 3600000 * 20,
        likes: 14,
        replies: [],
      },
    ],
  },
  {
    id: "disc-4",
    examId: "aa-hl-p2-tz1-2024",
    questionNumber: 12,
    author: { name: "Mr. Torres", avatar: "👨‍🏫", role: "tutor" },
    content:
      "Proof by induction (Q12) is one of the most commonly poorly-answered questions on HL papers. Here's the golden structure:\n\n**Base case:** Show P(1) is true\n**Inductive hypothesis:** Assume P(k) is true\n**Inductive step:** Prove P(k+1) using the hypothesis\n**Conclusion:** State that by mathematical induction, P(n) is true for all n ∈ ℤ⁺\n\nMissing any of these four parts costs marks. Write them as explicit headings!",
    timestamp: Date.now() - 3600000 * 48,
    likes: 22,
    replies: [],
  },
  {
    id: "disc-5",
    examId: "aa-hl-p2-tz1-2024",
    questionNumber: 5,
    author: { name: "Jamie R.", avatar: "🧑‍🎓", role: "student" },
    content:
      "For the optimization question, I find it helpful to draw a diagram first and label all variables. It makes setting up the constraint equation much easier. Anyone else have tips?",
    timestamp: Date.now() - 3600000 * 12,
    likes: 9,
    replies: [
      {
        id: "disc-5-r1",
        examId: "aa-hl-p2-tz1-2024",
        questionNumber: 5,
        author: { name: "Ms. Chen", avatar: "👩‍🏫", role: "tutor" },
        content:
          "Excellent strategy, Jamie! I'd add: always verify it's a maximum (or minimum) using the second derivative test. Many students find the stationary point but forget to confirm its nature — that's easy marks lost.",
        timestamp: Date.now() - 3600000 * 10,
        likes: 6,
        replies: [],
      },
    ],
  },
];

export function getExamById(id: string): ExamPaper | undefined {
  return examPapers.find((e) => e.id === id);
}

export function getDiscussionsForExam(examId: string): ExamDiscussion[] {
  return sampleDiscussions.filter((d) => d.examId === examId);
}
