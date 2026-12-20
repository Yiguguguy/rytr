import type { MCQItem } from "@/data/types";

export interface ExamScore {
  total: number;
  answered: number;
  correct: number;
  unanswered: number;
}

export function getExamScore(items: MCQItem[], selections: Record<string, number>): ExamScore {
  const answered = items.filter(item => selections[item.id] !== undefined).length;
  const correct = items.filter(item => selections[item.id] === item.answer).length;
  return {
    total: items.length,
    answered,
    correct,
    unanswered: items.length - answered,
  };
}
