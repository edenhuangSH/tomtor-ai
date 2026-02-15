import { describe, it, expect } from "vitest";
import { COURSE_LABELS, COURSE_SHORT_LABELS } from "@/types";
import type { IBCourse, Difficulty, Topic, Tutor, StudentProfile, ExamPaper } from "@/types";

describe("Course Labels", () => {
  it("has labels for all 4 courses", () => {
    const courses: IBCourse[] = ["AA_SL", "AA_HL", "AI_SL", "AI_HL"];
    for (const course of courses) {
      expect(COURSE_LABELS[course]).toBeTruthy();
      expect(COURSE_SHORT_LABELS[course]).toBeTruthy();
    }
  });

  it("short labels are shorter than full labels", () => {
    const courses: IBCourse[] = ["AA_SL", "AA_HL", "AI_SL", "AI_HL"];
    for (const course of courses) {
      expect(COURSE_SHORT_LABELS[course].length).toBeLessThan(
        COURSE_LABELS[course].length
      );
    }
  });
});

describe("Type Contracts", () => {
  it("Difficulty type accepts valid values", () => {
    const valid: Difficulty[] = ["easy", "medium", "hard"];
    expect(valid).toHaveLength(3);
  });

  it("Topic type has expected shape", () => {
    const topic: Topic = {
      id: "test",
      name: "Test Topic",
      unit: 1,
      unitName: "Test Unit",
      description: "A test",
      courses: ["AA_SL"],
      subtopics: ["sub1"],
    };
    expect(topic.id).toBe("test");
    expect(topic.courses).toContain("AA_SL");
  });

  it("Tutor type has expected shape", () => {
    const tutor: Tutor = {
      id: "t1",
      name: "Test Tutor",
      avatar: "👨‍🏫",
      bio: "Bio",
      specialties: ["Calculus"],
      courses: ["AA_HL"],
      rating: 4.5,
      reviewCount: 10,
      yearsExperience: 5,
      availability: "available",
      hourlyRate: 40,
      languages: ["English"],
      badges: ["Badge"],
      responseTime: "< 1 hour",
    };
    expect(tutor.rating).toBeGreaterThanOrEqual(0);
    expect(tutor.rating).toBeLessThanOrEqual(5);
  });

  it("StudentProfile type has expected shape", () => {
    const student: StudentProfile = {
      id: "s1",
      name: "Student",
      avatar: "🧑‍🎓",
      course: "AA_HL",
      weakTopics: ["Calculus"],
      strongTopics: ["Algebra"],
      preferredLanguages: ["English"],
      studyGoal: "Score 7",
    };
    expect(student.course).toBe("AA_HL");
  });

  it("ExamPaper type has expected shape", () => {
    const exam: ExamPaper = {
      id: "e1",
      title: "Test Exam",
      course: "AA_HL",
      paper: 2,
      timezone: "TZ1",
      year: 2024,
      pdfUrl: "/test.pdf",
      totalMarks: 100,
      duration: "2 hours",
      sections: [],
      aiAnalysis: {
        overallDifficulty: "medium",
        difficultyBreakdown: { easy: 30, medium: 40, hard: 30 },
        topicDistribution: [],
        keyInsights: [],
        studyRecommendations: [],
        commonMistakes: [],
        timeManagementTips: [],
      },
    };
    expect(exam.totalMarks).toBe(100);
  });
});
