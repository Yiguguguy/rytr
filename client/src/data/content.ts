import { CHAPTERS } from "./chapters";
import { ch1MCQ, ch1QA } from "./ch1";
import { ch2MCQ, ch2QA } from "./ch2";
import { ch3MatchQA, ch3QA, ch3Quiz } from "./ch3";
import { ch4MatchQA, ch4QA, ch4Quiz } from "./ch4";
import { ch5MCQ, ch5QA } from "./ch5";
import { ch6MCQ, ch6QA } from "./ch6";
import type { MCQItem, QAItem } from "./types";

export const QA_BY_CHAPTER: Record<number, QAItem[]> = {
  1: [...ch1QA],
  2: [...ch2QA],
  3: [...ch3QA, ...ch3MatchQA],
  4: [...ch4QA, ...ch4MatchQA],
  5: [...ch5QA],
  6: [...ch6QA],
};

export const MCQ_BY_CHAPTER: Record<number, MCQItem[]> = {
  1: [...ch1MCQ],
  2: [...ch2MCQ],
  3: [...ch3Quiz],
  4: [...ch4Quiz],
  5: [...ch5MCQ],
  6: [...ch6MCQ],
};

export const ALL_QA: QAItem[] = CHAPTERS.flatMap(c => QA_BY_CHAPTER[c.num]);
export const ALL_MCQ: MCQItem[] = CHAPTERS.flatMap(c => MCQ_BY_CHAPTER[c.num]);

export interface ChapterStats {
  qa: number;
  short: number;
  matching: number;
  quiz: number;
}

export function chapterStats(num: number): ChapterStats {
  const qa = QA_BY_CHAPTER[num] ?? [];
  return {
    qa: qa.length,
    short: qa.filter(q => q.kind === "short").length,
    matching: qa.filter(q => q.kind === "matching").length,
    quiz: (MCQ_BY_CHAPTER[num] ?? []).length,
  };
}

export const TOTALS = {
  qa: ALL_QA.length,
  quiz: ALL_MCQ.length,
};
