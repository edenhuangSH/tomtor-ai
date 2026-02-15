import { describe, it, expect } from "vitest";
import { matchTutors, tutors, getDefaultStudentProfile } from "@/lib/tutor-data";
import type { StudentProfile, IBCourse } from "@/types";

describe("Tutor Matching Algorithm", () => {
  it("filters out tutors that don't teach the student's course", () => {
    const student: StudentProfile = {
      id: "s1",
      name: "Test",
      avatar: "🧑‍🎓",
      course: "AI_SL",
      weakTopics: [],
      strongTopics: [],
      preferredLanguages: ["English"],
      studyGoal: "Pass",
    };

    const matches = matchTutors(student);
    // Every matched tutor should teach AI_SL
    for (const m of matches) {
      expect(m.tutor.courses).toContain("AI_SL");
    }
  });

  it("returns matches sorted by score (descending)", () => {
    const student = getDefaultStudentProfile("AA_HL", "Alice");
    const matches = matchTutors(student);

    for (let i = 1; i < matches.length; i++) {
      expect(matches[i - 1].matchScore).toBeGreaterThanOrEqual(matches[i].matchScore);
    }
  });

  it("gives higher scores to tutors with specialty overlap", () => {
    const studentWithWeakCalc: StudentProfile = {
      id: "s1",
      name: "Test",
      avatar: "🧑‍🎓",
      course: "AA_HL",
      weakTopics: ["Integration", "Differentiation", "Further Calculus"],
      strongTopics: [],
      preferredLanguages: ["English"],
      studyGoal: "Score 7",
    };

    const matches = matchTutors(studentWithWeakCalc);

    // Find a calculus specialist
    const calculusTutor = matches.find((m) =>
      m.tutor.specialties.includes("Calculus")
    );
    // Find a tutor without calculus
    const nonCalculusTutor = matches.find(
      (m) => !m.tutor.specialties.includes("Calculus")
    );

    if (calculusTutor && nonCalculusTutor) {
      expect(calculusTutor.matchScore).toBeGreaterThan(nonCalculusTutor.matchScore);
    }
  });

  it("provides match reasons", () => {
    const student = getDefaultStudentProfile("AA_HL", "Bob");
    const matches = matchTutors(student);

    expect(matches.length).toBeGreaterThan(0);
    for (const m of matches) {
      expect(m.matchReasons.length).toBeGreaterThan(0);
      // At least one reason should mention the course
      expect(m.matchReasons.some((r) => r.includes("AA HL") || r.includes("Teaches"))).toBe(true);
    }
  });

  it("gives availability bonus", () => {
    const student: StudentProfile = {
      id: "s1",
      name: "Test",
      avatar: "🧑‍🎓",
      course: "AA_HL",
      weakTopics: [],
      strongTopics: [],
      preferredLanguages: ["English"],
      studyGoal: "Pass",
    };

    const matches = matchTutors(student);
    const available = matches.filter((m) => m.tutor.availability === "available");
    const offline = matches.filter((m) => m.tutor.availability === "offline");

    if (available.length > 0 && offline.length > 0) {
      // On average, available tutors should score higher
      const avgAvailable = available.reduce((s, m) => s + m.matchScore, 0) / available.length;
      const avgOffline = offline.reduce((s, m) => s + m.matchScore, 0) / offline.length;
      expect(avgAvailable).toBeGreaterThan(avgOffline);
    }
  });

  it("caps score at 100", () => {
    const student = getDefaultStudentProfile("AA_HL", "Max");
    const matches = matchTutors(student);
    for (const m of matches) {
      expect(m.matchScore).toBeLessThanOrEqual(100);
    }
  });

  it("handles language matching", () => {
    const student: StudentProfile = {
      id: "s1",
      name: "Test",
      avatar: "🧑‍🎓",
      course: "AA_HL",
      weakTopics: [],
      strongTopics: [],
      preferredLanguages: ["English", "Hindi"],
      studyGoal: "Pass",
    };

    const matches = matchTutors(student);
    const hindiSpeakers = matches.filter((m) =>
      m.tutor.languages.includes("Hindi")
    );

    // Hindi-speaking tutors should have language in their reasons
    for (const m of hindiSpeakers) {
      expect(m.matchReasons.some((r) => r.includes("Hindi") || r.includes("Speaks"))).toBe(true);
    }
  });
});

describe("Tutor Data", () => {
  it("has at least 5 tutors", () => {
    expect(tutors.length).toBeGreaterThanOrEqual(5);
  });

  it("all tutors have required fields", () => {
    for (const tutor of tutors) {
      expect(tutor.id).toBeTruthy();
      expect(tutor.name).toBeTruthy();
      expect(tutor.bio).toBeTruthy();
      expect(tutor.specialties.length).toBeGreaterThan(0);
      expect(tutor.courses.length).toBeGreaterThan(0);
      expect(tutor.rating).toBeGreaterThanOrEqual(1);
      expect(tutor.rating).toBeLessThanOrEqual(5);
      expect(tutor.yearsExperience).toBeGreaterThan(0);
      expect(["available", "busy", "offline"]).toContain(tutor.availability);
      expect(tutor.hourlyRate).toBeGreaterThan(0);
    }
  });

  it("all tutor IDs are unique", () => {
    const ids = tutors.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("getDefaultStudentProfile", () => {
  it("creates a profile for each course", () => {
    const courses: IBCourse[] = ["AA_SL", "AA_HL", "AI_SL", "AI_HL"];
    for (const course of courses) {
      const profile = getDefaultStudentProfile(course, "Test");
      expect(profile.course).toBe(course);
      expect(profile.name).toBe("Test");
      expect(profile.weakTopics.length).toBeGreaterThan(0);
    }
  });
});
