import { describe, expect, it } from "vitest";
import { DATA_PREPROCESSING_QUESTIONS, DATA_PREPROCESSING_SECTIONS } from "./preprocessing";

describe("Data Preprocessing practice MCQs", () => {
  it("contains four conceptual questions for each of the five PDF problems", () => {
    expect(DATA_PREPROCESSING_SECTIONS).toHaveLength(5);
    expect(DATA_PREPROCESSING_SECTIONS.map(section => section.questions.length)).toEqual([4, 4, 4, 4, 4]);
    expect(DATA_PREPROCESSING_QUESTIONS).toHaveLength(20);
  });

  it("has unique IDs, four English options, valid English answers, and Arabic explanations", () => {
    const ids = DATA_PREPROCESSING_QUESTIONS.map(item => item.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const item of DATA_PREPROCESSING_QUESTIONS) {
      expect(item.options).toHaveLength(4);
      expect(item.answer).toBeGreaterThanOrEqual(0);
      expect(item.answer).toBeLessThan(item.options.length);
      expect(item.options[item.answer]).toMatch(/[A-Za-z]/);
      expect(item.explanation).toMatch(/[\u0600-\u06FF]/);
      expect(item.chapter).toBe(0);
    }
  });

  it("keeps question stems and options in English without numeric answer values", () => {
    for (const item of DATA_PREPROCESSING_QUESTIONS) {
      for (const text of [item.question, ...item.options]) {
        expect(text).not.toMatch(/[\u0600-\u06FF]/);
        expect(text).not.toMatch(/\d/);
      }
    }
  });
});
