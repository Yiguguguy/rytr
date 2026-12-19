import { describe, expect, it } from "vitest";
import { CHAPTERS } from "./chapters";
import { ALL_MCQ, ALL_QA, chapterStats, MCQ_BY_CHAPTER, QA_BY_CHAPTER } from "./content";
import { matchQuiz, type MatchRow } from "./types";

describe("study content", () => {
  it("has six chapters and every chapter has Q&A and quiz items", () => {
    expect(CHAPTERS).toHaveLength(6);
    for (const c of CHAPTERS) {
      const stats = chapterStats(c.num);
      expect(stats.qa).toBeGreaterThanOrEqual(15);
      expect(stats.quiz).toBeGreaterThanOrEqual(15);
      expect(stats.short + stats.matching).toBe(stats.qa);
    }
  });

  it("gives every MCQ a valid, unique-option answer", () => {
    for (const q of ALL_MCQ) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(0);
    }
  });

  it("has unique ids and Arabic answers for every Q&A item", () => {
    expect(new Set(ALL_QA.map(q => q.id)).size).toBe(ALL_QA.length);
    for (const q of ALL_QA) {
      expect(q.answer.trim().length).toBeGreaterThan(0);
      expect(q.question.trim().length).toBeGreaterThan(0);
      // Arabic answer check: at least one Arabic letter
      expect(/[\u0600-\u06FF]/.test(q.answer + q.explanation)).toBe(true);
    }
  });

  it("rotates matching options so the correct answer moves across positions", () => {
    const rows: MatchRow[] = Array.from({ length: 4 }, (_, i) => [
      `Definition ${i}`,
      `Term ${i}`,
      ["Other A", "Other B", "Other C"],
      "المعنى",
      "الشرح",
    ]);
    const quiz = matchQuiz(9, rows);
    expect(quiz.map(q => q.options[q.answer])).toEqual(["Term 0", "Term 1", "Term 2", "Term 3"]);
    expect(new Set(quiz.map(q => q.answer)).size).toBe(4);
  });

  it("keeps chapter 3 and 4 matching banks complete", () => {
    expect(QA_BY_CHAPTER[3].filter(q => q.kind === "matching")).toHaveLength(44);
    expect(QA_BY_CHAPTER[4].filter(q => q.kind === "matching")).toHaveLength(53);
    expect(MCQ_BY_CHAPTER[4]).toHaveLength(53);
  });
});
