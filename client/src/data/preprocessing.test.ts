import { describe, expect, it } from "vitest";
import { DATA_PREPROCESSING_QUESTIONS, DATA_PREPROCESSING_SECTIONS } from "./preprocessing";

describe("Data Preprocessing practice MCQs", () => {
  it("contains four questions for each of the five PDF problems", () => {
    expect(DATA_PREPROCESSING_SECTIONS).toHaveLength(5);
    expect(DATA_PREPROCESSING_SECTIONS.map(section => section.questions)).toEqual(
      Array.from({ length: 5 }, () => expect.arrayContaining([expect.objectContaining({ id: expect.any(String) })]))
    );
    expect(DATA_PREPROCESSING_SECTIONS.map(section => section.questions.length)).toEqual([4, 4, 4, 4, 4]);
    expect(DATA_PREPROCESSING_QUESTIONS).toHaveLength(20);
  });

  it("has unique IDs, four options, valid answer indexes, and Arabic explanations", () => {
    const ids = DATA_PREPROCESSING_QUESTIONS.map(item => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of DATA_PREPROCESSING_QUESTIONS) {
      expect(item.options).toHaveLength(4);
      expect(item.answer).toBeGreaterThanOrEqual(0);
      expect(item.answer).toBeLessThan(item.options.length);
      expect(item.explanation).toMatch(/[\u0600-\u06FF]/);
      expect(item.chapter).toBe(0);
    }
  });
});
