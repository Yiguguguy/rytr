import { describe, expect, it } from "vitest";
import { CHAPTERS } from "./chapters";
import { ALL_MCQ, chapterStats, EXAM_CHAPTERS, MCQ_BY_CHAPTER } from "./content";
import { matchQuiz, type MatchRow } from "./types";
import { getCorrectOptionLabel } from "@/lib/mcqAnswer";

describe("study content", () => {
  it("includes only the requested active chapters and gives each an MCQ bank", () => {
    expect(CHAPTERS.map(chapter => chapter.num)).toEqual([1, 2, 3, 5, 6]);
    expect(Object.keys(MCQ_BY_CHAPTER).map(Number).sort((a, b) => a - b)).toEqual([1, 2, 3, 5, 6]);
    for (const chapter of CHAPTERS) {
      expect(chapterStats(chapter.num).questions).toBeGreaterThanOrEqual(15);
      expect(MCQ_BY_CHAPTER[chapter.num].every(item => item.chapter === chapter.num)).toBe(true);
    }
    expect(MCQ_BY_CHAPTER[4]).toBeUndefined();
  });

  it("gives every MCQ a valid, unique-option answer", () => {
    for (const q of ALL_MCQ) {
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(0);
      expect(/[\u0600-\u06FF]/.test(q.explanation)).toBe(true);
    }
  });

  it("can display every bank and exam answer as its expected answer label", () => {
    const allQuestions = [...ALL_MCQ, ...Object.values(EXAM_CHAPTERS).flat()];
    for (const question of allQuestions) {
      const expected = question.examFormat === "true-false"
        ? question.options[question.answer]
        : `${String.fromCharCode(65 + question.answer)}. ${question.options[question.answer]}`;
      expect(getCorrectOptionLabel(question)).toBe(expected);
    }
  });

  it("keeps exam questions in the requested chapters with cited sources and valid answer formats", () => {
    for (const [chapter, questions] of Object.entries(EXAM_CHAPTERS)) {
      expect(["1", "2", "3", "5", "6"]).toContain(chapter);
      for (const item of questions) {
        expect(item.chapter).toBe(Number(chapter));
        if (item.examFormat === "true-false") expect(item.options).toEqual(["True", "False"]);
        else expect(item.options.length).toBeGreaterThanOrEqual(3);
        expect(item.examSources?.length).toBeGreaterThan(0);
      }
    }
    expect(EXAM_CHAPTERS[4]).toBeUndefined();
  });

  it("preserves the earlier True/False and Complete inventory while appending the current source batch", () => {
    const extracted = Object.values(EXAM_CHAPTERS).flat().filter(item => item.examFormat);
    const trueFalse = extracted.filter(item => item.examFormat === "true-false");
    const complete = extracted.filter(item => item.examFormat === "complete");
    expect(trueFalse).toHaveLength(33);
    expect(complete).toHaveLength(18);
    expect(complete.every(item => item.options.length === 4 && item.originalStem?.trim())).toBe(true);
    expect(extracted.every(item => [1, 2, 3, 5, 6].includes(item.chapter) && item.examSources?.length)).toBe(true);
  });

  it("includes the verified Form 2 image MCQs and merges citations into matching existing questions", () => {
    const photoQuestions = Object.values(EXAM_CHAPTERS).flat().filter(item =>
      item.examSources?.some(source => source.includes("Final Exam Form 2")),
    );
    expect(photoQuestions).toHaveLength(25);
    expect(new Set(photoQuestions.map(item => item.chapter))).toEqual(new Set([1, 2, 3]));
    expect(photoQuestions.every(item => item.options.length > 2)).toBe(true);
    expect(photoQuestions.every(item => item.examSources?.some(source => source.includes("WhatsApp Image 2026-12-20")))).toBe(true);
    expect(photoQuestions.some(item => item.question.startsWith("_____ Feedback in an information system"))).toBe(true);
    expect(photoQuestions.some(item => item.examSources?.some(source => source.includes("Page 4, Q55")))).toBe(true);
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

});
