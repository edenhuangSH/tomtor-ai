import { Topic } from "@/types";

export const topics: Topic[] = [
  // ─── Unit 1: Number & Algebra ──────────────────────────────────
  {
    id: "1-1",
    name: "Sequences & Series",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Arithmetic and geometric sequences, series, sigma notation, and applications.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Arithmetic sequences",
      "Geometric sequences",
      "Sigma notation",
      "Sum formulas",
      "Applications to finance",
    ],
  },
  {
    id: "1-2",
    name: "Exponents & Logarithms",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Laws of exponents, logarithmic identities, and solving exponential/log equations.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Laws of exponents",
      "Logarithmic rules",
      "Change of base",
      "Solving exponential equations",
      "Natural logarithm",
    ],
  },
  {
    id: "1-3",
    name: "Binomial Theorem",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Binomial expansion, Pascal's triangle, and finding specific terms.",
    courses: ["AA_SL", "AA_HL"],
    subtopics: [
      "Binomial coefficients",
      "Pascal's triangle",
      "General term",
      "Applications",
    ],
  },
  {
    id: "1-4",
    name: "Counting Principles",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Permutations, combinations, and the fundamental counting principle.",
    courses: ["AA_HL", "AI_HL"],
    subtopics: [
      "Permutations",
      "Combinations",
      "Fundamental counting principle",
    ],
  },
  {
    id: "1-5",
    name: "Complex Numbers",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Complex number operations, Argand diagrams, polar form, and De Moivre's theorem.",
    courses: ["AA_HL"],
    subtopics: [
      "Cartesian form",
      "Argand diagram",
      "Modulus-argument form",
      "De Moivre's theorem",
      "Roots of complex numbers",
    ],
  },
  {
    id: "1-6",
    name: "Proof by Induction",
    unit: 1,
    unitName: "Number & Algebra",
    description:
      "Mathematical induction for sequences, series, divisibility, and inequalities.",
    courses: ["AA_HL"],
    subtopics: [
      "Principle of mathematical induction",
      "Proving series formulas",
      "Divisibility proofs",
    ],
  },

  // ─── Unit 2: Functions ─────────────────────────────────────────
  {
    id: "2-1",
    name: "Functions & Graphs",
    unit: 2,
    unitName: "Functions",
    description:
      "Domain, range, composite and inverse functions, and graph transformations.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Domain and range",
      "Function notation",
      "Composite functions",
      "Inverse functions",
      "Graph transformations",
    ],
  },
  {
    id: "2-2",
    name: "Linear & Quadratic Functions",
    unit: 2,
    unitName: "Functions",
    description:
      "Properties of linear and quadratic functions, factoring, completing the square, discriminant.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Linear models",
      "Quadratic factoring",
      "Completing the square",
      "Discriminant",
      "Quadratic formula",
    ],
  },
  {
    id: "2-3",
    name: "Polynomial Functions",
    unit: 2,
    unitName: "Functions",
    description:
      "Factor and remainder theorems, rational functions, and partial fractions.",
    courses: ["AA_HL"],
    subtopics: [
      "Factor theorem",
      "Remainder theorem",
      "Rational functions",
      "Partial fractions",
    ],
  },
  {
    id: "2-4",
    name: "Exponential & Log Functions",
    unit: 2,
    unitName: "Functions",
    description:
      "Graphs and properties of exponential and logarithmic functions.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Exponential growth/decay",
      "Logarithmic graphs",
      "Transformations",
      "Modelling with exponentials",
    ],
  },

  // ─── Unit 3: Geometry & Trigonometry ───────────────────────────
  {
    id: "3-1",
    name: "Trigonometric Functions",
    unit: 3,
    unitName: "Geometry & Trigonometry",
    description:
      "Unit circle, trig ratios, graphs of sin/cos/tan, and identities.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Unit circle",
      "Sine, cosine, tangent",
      "Trig graphs",
      "Amplitude and period",
      "Pythagorean identity",
    ],
  },
  {
    id: "3-2",
    name: "Sine & Cosine Rules",
    unit: 3,
    unitName: "Geometry & Trigonometry",
    description:
      "Non-right triangle trigonometry using sine rule, cosine rule, and area formula.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Sine rule",
      "Cosine rule",
      "Area of triangle (½absinC)",
      "Ambiguous case",
    ],
  },
  {
    id: "3-3",
    name: "Trigonometric Identities",
    unit: 3,
    unitName: "Geometry & Trigonometry",
    description:
      "Compound angle, double angle identities, and solving trig equations.",
    courses: ["AA_SL", "AA_HL"],
    subtopics: [
      "Compound angle formulas",
      "Double angle formulas",
      "Solving trig equations",
      "Inverse trig functions",
    ],
  },
  {
    id: "3-4",
    name: "Vectors",
    unit: 3,
    unitName: "Geometry & Trigonometry",
    description:
      "Vector operations, scalar product, equations of lines, and angle between vectors.",
    courses: ["AA_SL", "AA_HL", "AI_HL"],
    subtopics: [
      "Vector addition",
      "Scalar multiplication",
      "Dot product",
      "Vector equations of lines",
      "Angle between vectors",
    ],
  },
  {
    id: "3-5",
    name: "3D Geometry",
    unit: 3,
    unitName: "Geometry & Trigonometry",
    description:
      "Lines and planes in 3D, cross product, and distance calculations.",
    courses: ["AA_HL"],
    subtopics: [
      "Cross product",
      "Equations of planes",
      "Intersection of lines and planes",
      "Distance from point to plane",
    ],
  },

  // ─── Unit 4: Statistics & Probability ──────────────────────────
  {
    id: "4-1",
    name: "Descriptive Statistics",
    unit: 4,
    unitName: "Statistics & Probability",
    description:
      "Measures of central tendency, dispersion, and data representation.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Mean, median, mode",
      "Standard deviation",
      "Quartiles and IQR",
      "Box plots",
      "Cumulative frequency",
    ],
  },
  {
    id: "4-2",
    name: "Probability",
    unit: 4,
    unitName: "Statistics & Probability",
    description:
      "Probability rules, conditional probability, tree diagrams, and Venn diagrams.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Probability rules",
      "Combined events",
      "Conditional probability",
      "Tree diagrams",
      "Venn diagrams",
    ],
  },
  {
    id: "4-3",
    name: "Probability Distributions",
    unit: 4,
    unitName: "Statistics & Probability",
    description:
      "Binomial and normal distributions, their properties, and applications.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Binomial distribution",
      "Normal distribution",
      "Standardization (z-scores)",
      "Inverse normal",
    ],
  },
  {
    id: "4-4",
    name: "Statistical Tests",
    unit: 4,
    unitName: "Statistics & Probability",
    description:
      "Hypothesis testing, chi-squared tests, t-tests, and correlation.",
    courses: ["AI_SL", "AI_HL", "AA_HL"],
    subtopics: [
      "Chi-squared test",
      "t-test",
      "Correlation coefficient",
      "Regression",
      "Hypothesis testing",
    ],
  },

  // ─── Unit 5: Calculus ──────────────────────────────────────────
  {
    id: "5-1",
    name: "Differentiation",
    unit: 5,
    unitName: "Calculus",
    description:
      "First principles, power rule, chain rule, product/quotient rules, and applications.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "First principles",
      "Power rule",
      "Chain rule",
      "Product rule",
      "Quotient rule",
      "Tangent and normal lines",
    ],
  },
  {
    id: "5-2",
    name: "Applications of Differentiation",
    unit: 5,
    unitName: "Calculus",
    description:
      "Optimization, related rates, curve sketching, and kinematics.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Maxima and minima",
      "Optimization problems",
      "Related rates",
      "Curve sketching",
      "Kinematics",
    ],
  },
  {
    id: "5-3",
    name: "Integration",
    unit: 5,
    unitName: "Calculus",
    description:
      "Antiderivatives, definite integrals, area under curves, and techniques of integration.",
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    subtopics: [
      "Antiderivatives",
      "Definite integrals",
      "Area under a curve",
      "Area between curves",
      "Integration by substitution",
    ],
  },
  {
    id: "5-4",
    name: "Further Calculus",
    unit: 5,
    unitName: "Calculus",
    description:
      "Integration by parts, volumes of revolution, differential equations, and Maclaurin series.",
    courses: ["AA_HL"],
    subtopics: [
      "Integration by parts",
      "Volumes of revolution",
      "First-order differential equations",
      "Maclaurin series",
      "L'Hôpital's rule",
    ],
  },
];

// Group topics by unit
export function getTopicsByUnit(): Map<number, Topic[]> {
  const map = new Map<number, Topic[]>();
  for (const topic of topics) {
    if (!map.has(topic.unit)) {
      map.set(topic.unit, []);
    }
    map.get(topic.unit)!.push(topic);
  }
  return map;
}

// Get topic by ID
export function getTopicById(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}

// Unit colors for visual distinction
export const UNIT_COLORS: Record<number, { bg: string; text: string; border: string; accent: string }> = {
  1: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", accent: "bg-blue-600" },
  2: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", accent: "bg-emerald-600" },
  3: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", accent: "bg-amber-600" },
  4: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200", accent: "bg-purple-600" },
  5: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", accent: "bg-rose-600" },
};
