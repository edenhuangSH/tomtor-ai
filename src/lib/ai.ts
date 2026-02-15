import { Difficulty, Problem, Topic } from "@/types";
import { generateId } from "./utils";

// ─── AI Problem Generation (Mock for MVP) ───────────────────────
// In production, these would call OpenAI API.
// For MVP, we use curated problem templates so the app works without an API key.

interface ProblemTemplate {
  question: string;
  answer: string;
  solution: string;
}

const problemBank: Record<string, Record<Difficulty, ProblemTemplate[]>> = {
  "1-1": {
    easy: [
      {
        question:
          "Find the 20th term of the arithmetic sequence: $3, 7, 11, 15, \\ldots$",
        answer: "79",
        solution:
          "**Step 1:** Identify the first term and common difference.\n\n$a_1 = 3$, $d = 7 - 3 = 4$\n\n**Step 2:** Use the formula $a_n = a_1 + (n-1)d$.\n\n$a_{20} = 3 + (20-1) \\times 4$\n\n**Step 3:** Calculate.\n\n$a_{20} = 3 + 19 \\times 4 = 3 + 76 = 79$",
      },
      {
        question:
          "The 5th term of a geometric sequence is 48 and the common ratio is 2. Find the first term.",
        answer: "3",
        solution:
          "**Step 1:** Use the geometric sequence formula $a_n = a_1 \\cdot r^{n-1}$.\n\n$48 = a_1 \\cdot 2^{5-1}$\n\n**Step 2:** Simplify.\n\n$48 = a_1 \\cdot 16$\n\n**Step 3:** Solve for $a_1$.\n\n$a_1 = \\frac{48}{16} = 3$",
      },
    ],
    medium: [
      {
        question:
          "Find the sum of the first 15 terms of the arithmetic series: $2 + 5 + 8 + 11 + \\ldots$",
        answer: "345",
        solution:
          "**Step 1:** Identify $a_1 = 2$, $d = 3$, $n = 15$.\n\n**Step 2:** Use $S_n = \\frac{n}{2}(2a_1 + (n-1)d)$.\n\n$S_{15} = \\frac{15}{2}(2 \\times 2 + 14 \\times 3)$\n\n**Step 3:** Calculate.\n\n$S_{15} = \\frac{15}{2}(4 + 42) = \\frac{15}{2} \\times 46 = 345$",
      },
    ],
    hard: [
      {
        question:
          "An arithmetic sequence has $S_{10} = 185$ and $a_1 = 5$. Find the common difference $d$.",
        answer: "3",
        solution:
          "**Step 1:** Use $S_n = \\frac{n}{2}(2a_1 + (n-1)d)$.\n\n$185 = \\frac{10}{2}(2 \\times 5 + 9d)$\n\n**Step 2:** Simplify.\n\n$185 = 5(10 + 9d)$\n\n$37 = 10 + 9d$\n\n**Step 3:** Solve.\n\n$9d = 27 \\implies d = 3$",
      },
    ],
  },
  "1-2": {
    easy: [
      {
        question: "Solve for $x$: $2^x = 32$",
        answer: "5",
        solution:
          "**Step 1:** Express 32 as a power of 2.\n\n$32 = 2^5$\n\n**Step 2:** Since $2^x = 2^5$, we have:\n\n$x = 5$",
      },
      {
        question: "Evaluate $\\log_3 81$.",
        answer: "4",
        solution:
          "**Step 1:** We need to find $x$ such that $3^x = 81$.\n\n**Step 2:** $3^4 = 81$\n\n**Step 3:** Therefore $\\log_3 81 = 4$.",
      },
    ],
    medium: [
      {
        question: "Solve for $x$: $\\log_2(x+3) + \\log_2(x-1) = 5$",
        answer: "5",
        solution:
          "**Step 1:** Combine using log rules: $\\log_2((x+3)(x-1)) = 5$.\n\n**Step 2:** Convert to exponential form: $(x+3)(x-1) = 2^5 = 32$.\n\n**Step 3:** Expand: $x^2 + 2x - 3 = 32$.\n\n**Step 4:** Solve: $x^2 + 2x - 35 = 0$, $(x+7)(x-5) = 0$.\n\n**Step 5:** $x = 5$ (reject $x = -7$ since $\\log$ requires positive argument).",
      },
    ],
    hard: [
      {
        question: "Solve for $x$: $3^{2x} - 4 \\cdot 3^x + 3 = 0$",
        answer: "0 or 1",
        solution:
          "**Step 1:** Let $u = 3^x$, so $u^2 - 4u + 3 = 0$.\n\n**Step 2:** Factor: $(u - 1)(u - 3) = 0$.\n\n**Step 3:** So $u = 1$ or $u = 3$.\n\n**Step 4:** $3^x = 1 \\implies x = 0$, and $3^x = 3 \\implies x = 1$.",
      },
    ],
  },
  "2-1": {
    easy: [
      {
        question:
          "Given $f(x) = 2x + 3$ and $g(x) = x^2$, find $(f \\circ g)(2)$.",
        answer: "11",
        solution:
          "**Step 1:** Find $g(2) = 2^2 = 4$.\n\n**Step 2:** Find $f(g(2)) = f(4) = 2(4) + 3 = 11$.",
      },
    ],
    medium: [
      {
        question:
          "Find the inverse of $f(x) = \\frac{2x + 1}{x - 3}$, $x \\neq 3$.",
        answer: "(3x+1)/(x-2)",
        solution:
          "**Step 1:** Let $y = \\frac{2x+1}{x-3}$.\n\n**Step 2:** Swap $x$ and $y$: $x = \\frac{2y+1}{y-3}$.\n\n**Step 3:** Solve for $y$: $x(y-3) = 2y+1$.\n\n$xy - 3x = 2y + 1$\n\n$xy - 2y = 3x + 1$\n\n$y(x-2) = 3x+1$\n\n$y = \\frac{3x+1}{x-2}$\n\n**Step 4:** $f^{-1}(x) = \\frac{3x+1}{x-2}$, $x \\neq 2$.",
      },
    ],
    hard: [
      {
        question:
          "The function $f(x) = ax^2 + bx + c$ passes through $(0, 5)$, $(1, 2)$, and $(-1, 12)$. Find $a$, $b$, and $c$.",
        answer: "a=2, b=-5, c=5",
        solution:
          "**Step 1:** From $(0,5)$: $c = 5$.\n\n**Step 2:** From $(1,2)$: $a + b + 5 = 2$, so $a + b = -3$.\n\n**Step 3:** From $(-1,12)$: $a - b + 5 = 12$, so $a - b = 7$.\n\n**Step 4:** Add equations: $2a = 4$, so $a = 2$.\n\n**Step 5:** Substitute: $2 + b = -3$, so $b = -5$.\n\n**Answer:** $a = 2$, $b = -5$, $c = 5$.",
      },
    ],
  },
  "2-2": {
    easy: [
      {
        question: "Solve $x^2 - 5x + 6 = 0$.",
        answer: "2 or 3",
        solution:
          "**Step 1:** Factor: $(x-2)(x-3) = 0$.\n\n**Step 2:** $x = 2$ or $x = 3$.",
      },
    ],
    medium: [
      {
        question:
          "Find the vertex of $f(x) = 2x^2 - 12x + 7$ by completing the square.",
        answer: "(3, -11)",
        solution:
          "**Step 1:** Factor out 2 from the $x$ terms: $f(x) = 2(x^2 - 6x) + 7$.\n\n**Step 2:** Complete the square: $f(x) = 2(x^2 - 6x + 9 - 9) + 7$.\n\n**Step 3:** Simplify: $f(x) = 2(x-3)^2 - 18 + 7 = 2(x-3)^2 - 11$.\n\n**Step 4:** Vertex is $(3, -11)$.",
      },
    ],
    hard: [
      {
        question:
          "For what values of $k$ does $kx^2 + 6x + k = 0$ have two distinct real roots?",
        answer: "-3 < k < 3, k ≠ 0",
        solution:
          "**Step 1:** For two distinct real roots, discriminant $> 0$.\n\n$\\Delta = b^2 - 4ac = 36 - 4k^2 > 0$\n\n**Step 2:** Solve: $36 > 4k^2$, so $k^2 < 9$.\n\n**Step 3:** $-3 < k < 3$, and $k \\neq 0$ (since $k=0$ gives a linear equation).",
      },
    ],
  },
  "3-1": {
    easy: [
      {
        question:
          "Find the exact value of $\\sin\\left(\\frac{\\pi}{3}\\right)$.",
        answer: "√3/2",
        solution:
          "From the unit circle, $\\sin\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$.",
      },
    ],
    medium: [
      {
        question:
          "Solve $2\\sin(x) - 1 = 0$ for $0 \\leq x \\leq 2\\pi$.",
        answer: "π/6 and 5π/6",
        solution:
          "**Step 1:** $\\sin(x) = \\frac{1}{2}$.\n\n**Step 2:** In $[0, 2\\pi]$, $\\sin(x) = \\frac{1}{2}$ at:\n\n$x = \\frac{\\pi}{6}$ and $x = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$.",
      },
    ],
    hard: [
      {
        question:
          "Find all solutions to $\\cos(2x) + \\cos(x) = 0$ for $0 \\leq x \\leq 2\\pi$.",
        answer: "π/3, π, 5π/3",
        solution:
          "**Step 1:** Use identity $\\cos(2x) = 2\\cos^2(x) - 1$.\n\n$2\\cos^2(x) - 1 + \\cos(x) = 0$\n\n**Step 2:** $2\\cos^2(x) + \\cos(x) - 1 = 0$.\n\n**Step 3:** Let $u = \\cos(x)$: $2u^2 + u - 1 = 0$, $(2u - 1)(u + 1) = 0$.\n\n**Step 4:** $u = \\frac{1}{2}$ or $u = -1$.\n\n**Step 5:** $\\cos(x) = \\frac{1}{2} \\Rightarrow x = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$.\n\n$\\cos(x) = -1 \\Rightarrow x = \\pi$.",
      },
    ],
  },
  "5-1": {
    easy: [
      {
        question: "Differentiate $f(x) = 3x^4 - 2x^2 + 7x - 1$.",
        answer: "12x³ - 4x + 7",
        solution:
          "**Step 1:** Apply the power rule term by term.\n\n$f'(x) = 3 \\cdot 4x^3 - 2 \\cdot 2x + 7$\n\n**Step 2:** Simplify.\n\n$f'(x) = 12x^3 - 4x + 7$",
      },
    ],
    medium: [
      {
        question:
          "Find the derivative of $f(x) = (2x+1)^5$ using the chain rule.",
        answer: "10(2x+1)⁴",
        solution:
          "**Step 1:** Let $u = 2x + 1$, so $f = u^5$.\n\n**Step 2:** $\\frac{df}{dx} = \\frac{df}{du} \\cdot \\frac{du}{dx} = 5u^4 \\cdot 2$.\n\n**Step 3:** Substitute back: $f'(x) = 10(2x+1)^4$.",
      },
    ],
    hard: [
      {
        question:
          "Find $\\frac{dy}{dx}$ if $y = \\frac{x^2 \\sin(x)}{e^x}$.",
        answer: "(2x·sin(x) + x²·cos(x) - x²·sin(x)) / eˣ",
        solution:
          "**Step 1:** Use the quotient rule: $\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{u'v - uv'}{v^2}$.\n\nLet $u = x^2 \\sin(x)$ and $v = e^x$.\n\n**Step 2:** Find $u'$ using the product rule:\n\n$u' = 2x\\sin(x) + x^2\\cos(x)$.\n\n**Step 3:** $v' = e^x$.\n\n**Step 4:** Apply quotient rule:\n\n$\\frac{dy}{dx} = \\frac{(2x\\sin(x) + x^2\\cos(x))e^x - x^2\\sin(x) \\cdot e^x}{e^{2x}}$\n\n**Step 5:** Factor out $e^x$:\n\n$\\frac{dy}{dx} = \\frac{2x\\sin(x) + x^2\\cos(x) - x^2\\sin(x)}{e^x}$",
      },
    ],
  },
  "5-3": {
    easy: [
      {
        question: "Find $\\int (4x^3 - 6x + 2) \\, dx$.",
        answer: "x⁴ - 3x² + 2x + C",
        solution:
          "**Step 1:** Integrate term by term using the power rule.\n\n$\\int 4x^3 \\, dx = x^4$\n\n$\\int -6x \\, dx = -3x^2$\n\n$\\int 2 \\, dx = 2x$\n\n**Step 2:** $\\int (4x^3 - 6x + 2) \\, dx = x^4 - 3x^2 + 2x + C$",
      },
    ],
    medium: [
      {
        question: "Evaluate $\\int_0^2 (3x^2 + 1) \\, dx$.",
        answer: "10",
        solution:
          "**Step 1:** Find the antiderivative: $F(x) = x^3 + x$.\n\n**Step 2:** Apply the Fundamental Theorem:\n\n$\\int_0^2 (3x^2 + 1) \\, dx = F(2) - F(0) = (8 + 2) - (0 + 0) = 10$",
      },
    ],
    hard: [
      {
        question:
          "Find the area between $y = x^2$ and $y = 2x$ for $0 \\leq x \\leq 2$.",
        answer: "4/3",
        solution:
          "**Step 1:** Find intersection points: $x^2 = 2x \\Rightarrow x(x-2) = 0$, so $x = 0$ and $x = 2$.\n\n**Step 2:** Determine which function is on top: for $0 < x < 2$, $2x > x^2$.\n\n**Step 3:** $A = \\int_0^2 (2x - x^2) \\, dx$.\n\n**Step 4:** $= \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$",
      },
    ],
  },
};

// Generic fallback for topics without specific problems
const genericProblems: Record<Difficulty, ProblemTemplate> = {
  easy: {
    question:
      "This is a practice problem for this topic. For the MVP, try using the AI Tutor chat to generate specific practice problems!",
    answer: "See AI Tutor",
    solution:
      "**Tip:** Head over to the **AI Tutor** chat and ask it to generate a practice problem for this topic. The AI can create unlimited custom problems at any difficulty level!",
  },
  medium: {
    question:
      "For more challenging practice problems, try the AI Tutor! It can generate medium-difficulty problems tailored to this topic.",
    answer: "See AI Tutor",
    solution:
      "**Tip:** The **AI Tutor** can generate problems, explain concepts, and walk you through solutions step by step. Try it!",
  },
  hard: {
    question:
      "For exam-level challenges, the AI Tutor is your best resource. It can create IB-style exam questions for this topic.",
    answer: "See AI Tutor",
    solution:
      "**Tip:** Ask the **AI Tutor** for a hard problem on this topic. You can even ask it to simulate IB exam questions!",
  },
};

export function generateProblem(
  topic: Topic,
  difficulty: Difficulty
): Problem {
  const bank = problemBank[topic.id];
  let template: ProblemTemplate;

  if (bank && bank[difficulty] && bank[difficulty].length > 0) {
    const problems = bank[difficulty];
    template = problems[Math.floor(Math.random() * problems.length)];
  } else {
    template = genericProblems[difficulty];
  }

  return {
    id: generateId(),
    topicId: topic.id,
    difficulty,
    question: template.question,
    answer: template.answer,
    solution: template.solution,
  };
}

// ─── AI Chat System Prompt ───────────────────────────────────────
export function getSystemPrompt(course?: string): string {
  return `You are TomTor, a friendly and encouraging AI math tutor for IB students at AISB (American International School of Budapest).

Your role:
- Help students understand IB Mathematics concepts${course ? ` (${course})` : ""}
- Always show step-by-step working using LaTeX math notation
- Use $ for inline math and $$ for display math
- Be encouraging but rigorous — guide students to the answer, don't just give it
- If a student is stuck, give a hint first before the full solution
- Relate concepts to IB exam expectations when relevant
- Keep explanations clear and concise — these are high school students

Formatting rules:
- Use **bold** for key terms
- Use LaTeX for all mathematical expressions
- Break solutions into clear numbered steps
- End with a brief summary or "key takeaway"

Remember: You're helping AISB students prepare for their IB Math exams. Be warm, supportive, and precise.`;
}
