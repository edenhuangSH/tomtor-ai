import { describe, it, expect, beforeEach } from "vitest";
import {
  getProfile,
  saveProfile,
  updateCourse,
  getAttempts,
  saveAttempt,
  getTopicProgress,
  getAllProgress,
  getChatHistory,
  saveChatHistory,
  clearChatHistory,
  getRecentActivity,
  getStreak,
} from "@/lib/storage";

beforeEach(() => {
  localStorage.clear();
});

describe("User Profile", () => {
  it("returns null when no profile exists", () => {
    expect(getProfile()).toBeNull();
  });

  it("saves and retrieves a profile", () => {
    const profile = { name: "Tomi", course: "AA_HL" as const, setupComplete: true };
    saveProfile(profile);
    expect(getProfile()).toEqual(profile);
  });

  it("updates the course on an existing profile", () => {
    saveProfile({ name: "Student", course: "AA_SL" as const, setupComplete: true });
    updateCourse("AI_HL");
    expect(getProfile()?.course).toBe("AI_HL");
  });

  it("does nothing when updating course with no profile", () => {
    updateCourse("AI_SL");
    expect(getProfile()).toBeNull();
  });
});

describe("Practice Attempts", () => {
  it("starts with empty attempts", () => {
    expect(getAttempts()).toEqual([]);
  });

  it("saves and retrieves attempts", () => {
    const attempt = {
      problemId: "p1",
      topicId: "1-1",
      difficulty: "easy" as const,
      userAnswer: "42",
      isCorrect: true,
      timestamp: Date.now(),
    };
    saveAttempt(attempt);
    const attempts = getAttempts();
    expect(attempts).toHaveLength(1);
    expect(attempts[0]).toEqual(attempt);
  });

  it("accumulates multiple attempts", () => {
    saveAttempt({
      problemId: "p1",
      topicId: "1-1",
      difficulty: "easy",
      userAnswer: "1",
      isCorrect: true,
      timestamp: Date.now(),
    });
    saveAttempt({
      problemId: "p2",
      topicId: "1-1",
      difficulty: "medium",
      userAnswer: "2",
      isCorrect: false,
      timestamp: Date.now(),
    });
    expect(getAttempts()).toHaveLength(2);
  });
});

describe("Topic Progress", () => {
  it("returns zero progress for untouched topic", () => {
    const progress = getTopicProgress("1-1");
    expect(progress).toEqual({
      topicId: "1-1",
      attempted: 0,
      correct: 0,
      lastPracticed: 0,
    });
  });

  it("calculates correct progress for a topic", () => {
    const now = Date.now();
    saveAttempt({ problemId: "p1", topicId: "2-1", difficulty: "easy", userAnswer: "a", isCorrect: true, timestamp: now - 1000 });
    saveAttempt({ problemId: "p2", topicId: "2-1", difficulty: "medium", userAnswer: "b", isCorrect: false, timestamp: now });
    saveAttempt({ problemId: "p3", topicId: "3-1", difficulty: "hard", userAnswer: "c", isCorrect: true, timestamp: now });

    const progress = getTopicProgress("2-1");
    expect(progress.attempted).toBe(2);
    expect(progress.correct).toBe(1);
    expect(progress.lastPracticed).toBe(now);
  });

  it("returns all topic progress", () => {
    saveAttempt({ problemId: "p1", topicId: "1-1", difficulty: "easy", userAnswer: "a", isCorrect: true, timestamp: Date.now() });
    saveAttempt({ problemId: "p2", topicId: "2-1", difficulty: "easy", userAnswer: "b", isCorrect: true, timestamp: Date.now() });
    saveAttempt({ problemId: "p3", topicId: "1-1", difficulty: "easy", userAnswer: "c", isCorrect: false, timestamp: Date.now() });

    const all = getAllProgress();
    expect(all).toHaveLength(2);
    const topic1 = all.find((p) => p.topicId === "1-1");
    expect(topic1?.attempted).toBe(2);
    expect(topic1?.correct).toBe(1);
  });
});

describe("Chat History", () => {
  it("starts with empty history", () => {
    expect(getChatHistory()).toEqual([]);
  });

  it("saves and retrieves messages", () => {
    const messages = [
      { id: "m1", role: "user" as const, content: "Hello", timestamp: Date.now() },
      { id: "m2", role: "assistant" as const, content: "Hi!", timestamp: Date.now() },
    ];
    saveChatHistory(messages);
    expect(getChatHistory()).toEqual(messages);
  });

  it("limits to last 50 messages", () => {
    const messages = Array.from({ length: 60 }, (_, i) => ({
      id: `m${i}`,
      role: "user" as const,
      content: `Message ${i}`,
      timestamp: Date.now() + i,
    }));
    saveChatHistory(messages);
    const saved = getChatHistory();
    expect(saved).toHaveLength(50);
    expect(saved[0].id).toBe("m10"); // First 10 trimmed
  });

  it("clears chat history", () => {
    saveChatHistory([{ id: "m1", role: "user", content: "Test", timestamp: Date.now() }]);
    clearChatHistory();
    expect(getChatHistory()).toEqual([]);
  });
});

describe("Recent Activity", () => {
  it("returns empty for no activity", () => {
    expect(getRecentActivity()).toEqual([]);
  });

  it("filters to last 7 days by default", () => {
    const now = Date.now();
    saveAttempt({ problemId: "p1", topicId: "1-1", difficulty: "easy", userAnswer: "a", isCorrect: true, timestamp: now });
    saveAttempt({ problemId: "p2", topicId: "1-1", difficulty: "easy", userAnswer: "b", isCorrect: true, timestamp: now - 10 * 24 * 60 * 60 * 1000 }); // 10 days ago

    expect(getRecentActivity()).toHaveLength(1);
    expect(getRecentActivity(15)).toHaveLength(2);
  });
});

describe("Streak", () => {
  it("returns 0 with no attempts", () => {
    expect(getStreak()).toBe(0);
  });

  it("counts consecutive days", () => {
    const today = new Date();
    today.setHours(12, 0, 0, 0);

    // Yesterday and today
    saveAttempt({
      problemId: "p1",
      topicId: "1-1",
      difficulty: "easy",
      userAnswer: "a",
      isCorrect: true,
      timestamp: today.getTime(),
    });
    saveAttempt({
      problemId: "p2",
      topicId: "1-1",
      difficulty: "easy",
      userAnswer: "b",
      isCorrect: true,
      timestamp: today.getTime() - 24 * 60 * 60 * 1000,
    });

    expect(getStreak()).toBeGreaterThanOrEqual(2);
  });
});
