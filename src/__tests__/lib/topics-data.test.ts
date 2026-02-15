import { describe, it, expect } from "vitest";
import { topics, getTopicsByUnit, getTopicById, UNIT_COLORS } from "@/lib/topics-data";

describe("Topics Data", () => {
  it("has at least 15 topics", () => {
    expect(topics.length).toBeGreaterThanOrEqual(15);
  });

  it("all topics have required fields", () => {
    for (const topic of topics) {
      expect(topic.id).toBeTruthy();
      expect(topic.name).toBeTruthy();
      expect(topic.unit).toBeGreaterThanOrEqual(1);
      expect(topic.unit).toBeLessThanOrEqual(5);
      expect(topic.unitName).toBeTruthy();
      expect(topic.description).toBeTruthy();
      expect(topic.courses.length).toBeGreaterThan(0);
      expect(topic.subtopics.length).toBeGreaterThan(0);
    }
  });

  it("all topic IDs are unique", () => {
    const ids = topics.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("covers all 5 IB units", () => {
    const units = new Set(topics.map((t) => t.unit));
    expect(units.size).toBe(5);
    for (let u = 1; u <= 5; u++) {
      expect(units.has(u)).toBe(true);
    }
  });
});

describe("getTopicsByUnit", () => {
  it("groups topics by their unit number", () => {
    const byUnit = getTopicsByUnit();
    expect(byUnit.size).toBe(5);

    // Each unit should have at least 2 topics
    for (const [, unitTopics] of byUnit) {
      expect(unitTopics.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("unit topics have the correct unit number", () => {
    const byUnit = getTopicsByUnit();
    for (const [unit, unitTopics] of byUnit) {
      for (const topic of unitTopics) {
        expect(topic.unit).toBe(unit);
      }
    }
  });
});

describe("getTopicById", () => {
  it("finds existing topics", () => {
    const topic = getTopicById("1-1");
    expect(topic).toBeDefined();
    expect(topic?.name).toBe("Sequences & Series");
  });

  it("returns undefined for non-existent topic", () => {
    expect(getTopicById("99-99")).toBeUndefined();
  });
});

describe("UNIT_COLORS", () => {
  it("has colors for all 5 units", () => {
    for (let u = 1; u <= 5; u++) {
      expect(UNIT_COLORS[u]).toBeDefined();
      expect(UNIT_COLORS[u].bg).toBeTruthy();
      expect(UNIT_COLORS[u].text).toBeTruthy();
      expect(UNIT_COLORS[u].border).toBeTruthy();
      expect(UNIT_COLORS[u].accent).toBeTruthy();
    }
  });
});
