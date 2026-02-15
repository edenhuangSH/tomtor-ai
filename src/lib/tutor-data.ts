import { Tutor, StudentProfile, TutorMatch, IBCourse } from "@/types";

// ─── Tutor Network ──────────────────────────────────────────────
export const tutors: Tutor[] = [
  {
    id: "tutor-1",
    name: "Ms. Chen Wei",
    avatar: "👩‍🏫",
    bio: "Former IB examiner with 12 years of teaching experience. Specializes in calculus and functions for HL students. Known for clear, step-by-step explanations that connect abstract concepts to real-world applications.",
    specialties: ["Calculus", "Functions", "Algebra"],
    courses: ["AA_SL", "AA_HL"],
    rating: 4.9,
    reviewCount: 147,
    yearsExperience: 12,
    availability: "available",
    hourlyRate: 45,
    languages: ["English", "Mandarin"],
    badges: ["IB Examiner", "Top Rated", "100+ Sessions"],
    responseTime: "< 30 min",
  },
  {
    id: "tutor-2",
    name: "Dr. Raj Patel",
    avatar: "👨‍🏫",
    bio: "PhD in Applied Mathematics from ETH Zürich. Passionate about making complex topics accessible. Expert in proof, complex numbers, and advanced calculus. Great at helping students develop mathematical intuition.",
    specialties: ["Complex Numbers", "Proof", "Calculus"],
    courses: ["AA_HL"],
    rating: 4.8,
    reviewCount: 89,
    yearsExperience: 8,
    availability: "available",
    hourlyRate: 55,
    languages: ["English", "Hindi", "German"],
    badges: ["PhD Qualified", "HL Specialist"],
    responseTime: "< 1 hour",
  },
  {
    id: "tutor-3",
    name: "Mr. Carlos Torres",
    avatar: "👨‍🏫",
    bio: "IB Math teacher at an international school in Barcelona. 6 years of teaching AA and AI courses. Strong focus on exam technique and time management. Helps students maximize marks through strategic problem-solving.",
    specialties: ["Trigonometry", "Vectors", "Statistics"],
    courses: ["AA_SL", "AA_HL", "AI_SL", "AI_HL"],
    rating: 4.7,
    reviewCount: 112,
    yearsExperience: 6,
    availability: "busy",
    hourlyRate: 40,
    languages: ["English", "Spanish", "Catalan"],
    badges: ["Exam Strategy", "All Courses"],
    responseTime: "< 2 hours",
  },
  {
    id: "tutor-4",
    name: "Dr. Emma Johansson",
    avatar: "👩‍🏫",
    bio: "Statistics and data science expert with a PhD from KTH Stockholm. Teaches AI Math with a focus on real-world data applications. Excellent at making statistics intuitive and engaging for AI course students.",
    specialties: ["Statistics", "Algebra"],
    courses: ["AI_SL", "AI_HL"],
    rating: 4.9,
    reviewCount: 76,
    yearsExperience: 10,
    availability: "available",
    hourlyRate: 50,
    languages: ["English", "Swedish", "Finnish"],
    badges: ["Data Science Expert", "AI Specialist", "Top Rated"],
    responseTime: "< 1 hour",
  },
  {
    id: "tutor-5",
    name: "Ms. Aisha Nakamura",
    avatar: "👩‍🏫",
    bio: "Bilingual tutor specializing in helping students who struggle with mathematical confidence. 5 years of IB tutoring experience with a 95% student improvement rate. Patient, encouraging approach.",
    specialties: ["Functions", "Algebra", "Trigonometry"],
    courses: ["AA_SL", "AI_SL", "AI_HL"],
    rating: 5.0,
    reviewCount: 63,
    yearsExperience: 5,
    availability: "available",
    hourlyRate: 38,
    languages: ["English", "Japanese", "French"],
    badges: ["5-Star Rating", "Patient Teacher", "Confidence Builder"],
    responseTime: "< 30 min",
  },
  {
    id: "tutor-6",
    name: "Prof. Luca Bianchi",
    avatar: "👨‍🏫",
    bio: "University professor and IB workshop leader. Brings rigorous mathematical thinking with practical exam wisdom. Specializes in HL-only topics: complex numbers, further calculus, and proof by induction.",
    specialties: ["Complex Numbers", "Calculus", "Proof"],
    courses: ["AA_HL"],
    rating: 4.6,
    reviewCount: 54,
    yearsExperience: 15,
    availability: "offline",
    hourlyRate: 60,
    languages: ["English", "Italian"],
    badges: ["University Professor", "Workshop Leader", "HL Expert"],
    responseTime: "< 4 hours",
  },
  {
    id: "tutor-7",
    name: "Ms. Priya Sharma",
    avatar: "👩‍🏫",
    bio: "Math olympiad coach and IB tutor. Helps students develop problem-solving intuition beyond formulaic approaches. Great for students aiming for 7s who want to go beyond the syllabus.",
    specialties: ["Algebra", "Functions", "Calculus", "Proof"],
    courses: ["AA_SL", "AA_HL"],
    rating: 4.8,
    reviewCount: 91,
    yearsExperience: 7,
    availability: "available",
    hourlyRate: 48,
    languages: ["English", "Hindi", "Tamil"],
    badges: ["Olympiad Coach", "Grade 7 Specialist"],
    responseTime: "< 1 hour",
  },
  {
    id: "tutor-8",
    name: "Mr. David Okonkwo",
    avatar: "👨‍🏫",
    bio: "Experienced AI Math tutor with a background in actuarial science. Makes statistics and probability engaging through real-world examples from finance and sports. Great communicator.",
    specialties: ["Statistics", "Algebra", "Functions"],
    courses: ["AI_SL", "AI_HL", "AA_SL"],
    rating: 4.7,
    reviewCount: 68,
    yearsExperience: 4,
    availability: "available",
    hourlyRate: 35,
    languages: ["English", "Yoruba"],
    badges: ["Real-World Math", "Engaging Teacher"],
    responseTime: "< 45 min",
  },
];

// ─── Matching Algorithm ─────────────────────────────────────────

/**
 * Matches a student profile to tutors based on:
 * 1. Course compatibility (must teach the student's course)
 * 2. Specialty overlap with student's weak topics
 * 3. Language compatibility
 * 4. Availability
 * 5. Rating and experience
 */
export function matchTutors(student: StudentProfile): TutorMatch[] {
  const matches: TutorMatch[] = [];

  for (const tutor of tutors) {
    let score = 0;
    const reasons: string[] = [];

    // 1. Course compatibility (required)
    if (!tutor.courses.includes(student.course)) continue;
    score += 20;
    reasons.push(`Teaches ${student.course.replace("_", " ")}`);

    // 2. Specialty overlap with weak topics
    const topicToSpecialty: Record<string, string[]> = {
      "Sequences & Series": ["Algebra"],
      "Exponents & Logarithms": ["Algebra"],
      "Binomial Theorem": ["Algebra"],
      "Counting Principles": ["Algebra"],
      "Complex Numbers": ["Complex Numbers"],
      "Proof by Induction": ["Proof"],
      "Functions & Graphs": ["Functions"],
      "Linear & Quadratic Functions": ["Functions", "Algebra"],
      "Polynomial Functions": ["Functions"],
      "Exponential & Log Functions": ["Functions"],
      "Trigonometric Functions": ["Trigonometry"],
      "Sine & Cosine Rules": ["Trigonometry"],
      "Trigonometric Identities": ["Trigonometry"],
      Vectors: ["Vectors"],
      "3D Geometry": ["Vectors"],
      "Descriptive Statistics": ["Statistics"],
      Probability: ["Statistics"],
      "Probability Distributions": ["Statistics"],
      "Statistical Tests": ["Statistics"],
      Differentiation: ["Calculus"],
      "Applications of Differentiation": ["Calculus"],
      Integration: ["Calculus"],
      "Further Calculus": ["Calculus"],
    };

    let weakOverlap = 0;
    for (const weakTopic of student.weakTopics) {
      const specialties = topicToSpecialty[weakTopic] || [];
      for (const specialty of specialties) {
        if (tutor.specialties.includes(specialty as never)) {
          weakOverlap++;
          break;
        }
      }
    }
    if (weakOverlap > 0) {
      const overlapScore = Math.min(weakOverlap * 15, 30);
      score += overlapScore;
      reasons.push(
        `Specializes in ${weakOverlap} of your weak area${weakOverlap > 1 ? "s" : ""}`
      );
    }

    // 3. Language compatibility
    const sharedLangs = tutor.languages.filter((l) =>
      student.preferredLanguages.includes(l)
    );
    if (sharedLangs.length > 0) {
      score += 10;
      if (sharedLangs.length > 1) {
        reasons.push(`Speaks ${sharedLangs.join(" & ")}`);
      } else {
        reasons.push(`Speaks ${sharedLangs[0]}`);
      }
    }

    // 4. Availability bonus
    if (tutor.availability === "available") {
      score += 15;
      reasons.push("Available now");
    } else if (tutor.availability === "busy") {
      score += 5;
    }

    // 5. Rating & experience
    score += Math.round(tutor.rating * 3); // max 15
    score += Math.min(tutor.yearsExperience, 10); // max 10

    if (tutor.rating >= 4.8) {
      reasons.push(`Highly rated (${tutor.rating}★)`);
    }

    matches.push({ tutor, matchScore: Math.min(score, 100), matchReasons: reasons });
  }

  // Sort by match score descending
  matches.sort((a, b) => b.matchScore - a.matchScore);
  return matches;
}

// ─── Default student profile for demo ───────────────────────────
export function getDefaultStudentProfile(
  course: IBCourse,
  name: string
): StudentProfile {
  return {
    id: "student-1",
    name,
    avatar: "🧑‍🎓",
    course,
    weakTopics: ["Integration", "Trigonometric Identities", "Complex Numbers"],
    strongTopics: ["Functions & Graphs", "Sequences & Series"],
    preferredLanguages: ["English"],
    studyGoal: "Score a 7 on IB Math HL exam",
  };
}
