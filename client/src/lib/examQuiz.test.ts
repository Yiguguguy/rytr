import { describe, expect, it } from "vitest";
import type { MCQItem } from "@/data/types";
import { getExamScore } from "./examQuiz";

const questions: MCQItem[] = [
  { id: "q1", chapter: 1, question: "Question 1?", options: ["A", "B", "C"], answer: 1, explanation: "شرح" },
  { id: "q2", chapter: 2, question: "Question 2?", options: ["A", "B", "C"], answer: 0, explanation: "شرح" },
  { id: "q3", chapter: 3, question: "Question 3?", options: ["A", "B", "C"], answer: 2, explanation: "شرح" },
];

describe("exam scoring", () => {
  it("counts correct, incorrect, and unanswered questions", () => {
    expect(getExamScore(questions, { q1: 1, q2: 2 })).toEqual({ total: 3, answered: 2, correct: 1, unanswered: 1 });
  });

  it("returns a zero score for an empty exam", () => {
    expect(getExamScore([], {})).toEqual({ total: 0, answered: 0, correct: 0, unanswered: 0 });
  });
});
