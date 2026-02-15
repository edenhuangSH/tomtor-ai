import { describe, it, expect } from "vitest";
import {
  sampleExam,
  examPapers,
  sampleDiscussions,
  getExamById,
  getDiscussionsForExam,
} from "@/lib/exam-data";

describe("Exam Data", () => {
  it("has at least one exam paper", () => {
    expect(examPapers.length).toBeGreaterThanOrEqual(1);
  });

  it("sample exam has valid structure", () => {
    expect(sampleExam.id).toBeTruthy();
    expect(sampleExam.title).toBeTruthy();
    expect(sampleExam.course).toBe("AA_HL");
    expect(sampleExam.paper).toBe(2);
    expect(sampleExam.timezone).toBe("TZ1");
    expect(sampleExam.totalMarks).toBe(110);
    expect(sampleExam.duration).toBe("2 hours");
  });

  it("sample exam has sections with questions", () => {
    expect(sampleExam.sections.length).toBeGreaterThanOrEqual(2);

    for (const section of sampleExam.sections) {
      expect(section.name).toBeTruthy();
      expect(section.questions.length).toBeGreaterThan(0);

      for (const q of section.questions) {
        expect(q.number).toBeGreaterThan(0);
        expect(q.topic).toBeTruthy();
        expect(q.marks).toBeGreaterThan(0);
        expect(["easy", "medium", "hard"]).toContain(q.difficulty);
        expect(q.keyConceptsTested.length).toBeGreaterThan(0);
      }
    }
  });

  it("total marks from questions matches exam total", () => {
    const calculatedTotal = sampleExam.sections.reduce(
      (sum, s) => sum + s.questions.reduce((qs, q) => qs + q.marks, 0),
      0
    );
    expect(calculatedTotal).toBe(sampleExam.totalMarks);
  });

  it("AI analysis has valid structure", () => {
    const analysis = sampleExam.aiAnalysis;
    expect(analysis.overallDifficulty).toBe("hard");
    expect(analysis.difficultyBreakdown).toHaveProperty("easy");
    expect(analysis.difficultyBreakdown).toHaveProperty("medium");
    expect(analysis.difficultyBreakdown).toHaveProperty("hard");

    // Topic distribution should cover all marks
    expect(analysis.topicDistribution.length).toBeGreaterThan(0);
    expect(analysis.keyInsights.length).toBeGreaterThan(0);
    expect(analysis.studyRecommendations.length).toBeGreaterThan(0);
    expect(analysis.commonMistakes.length).toBeGreaterThan(0);
    expect(analysis.timeManagementTips.length).toBeGreaterThan(0);
  });

  it("difficulty breakdown marks sum to approximately total marks", () => {
    const breakdown = sampleExam.aiAnalysis.difficultyBreakdown;
    const sum = breakdown.easy + breakdown.medium + breakdown.hard;
    expect(sum).toBe(sampleExam.totalMarks);
  });
});

describe("getExamById", () => {
  it("finds an existing exam", () => {
    const exam = getExamById("aa-hl-p2-tz1-2024");
    expect(exam).toBeDefined();
    expect(exam?.title).toContain("Analysis and Approaches");
  });

  it("returns undefined for non-existent exam", () => {
    expect(getExamById("non-existent")).toBeUndefined();
  });
});

describe("Exam Discussions", () => {
  it("has sample discussions", () => {
    expect(sampleDiscussions.length).toBeGreaterThan(0);
  });

  it("discussions have valid structure", () => {
    for (const disc of sampleDiscussions) {
      expect(disc.id).toBeTruthy();
      expect(disc.examId).toBeTruthy();
      expect(disc.questionNumber).toBeGreaterThan(0);
      expect(disc.author.name).toBeTruthy();
      expect(["student", "tutor"]).toContain(disc.author.role);
      expect(disc.content).toBeTruthy();
      expect(disc.likes).toBeGreaterThanOrEqual(0);
    }
  });

  it("getDiscussionsForExam returns correct discussions", () => {
    const discussions = getDiscussionsForExam("aa-hl-p2-tz1-2024");
    expect(discussions.length).toBeGreaterThan(0);
    for (const d of discussions) {
      expect(d.examId).toBe("aa-hl-p2-tz1-2024");
    }
  });

  it("returns empty for non-existent exam", () => {
    expect(getDiscussionsForExam("non-existent")).toEqual([]);
  });
});
