import { CHAPTERS } from "./chapters";
import { ch1MCQ } from "./ch1";
import { ch2MCQ } from "./ch2";
import { ch3Quiz } from "./ch3";
import { ch5MCQ } from "./ch5";
import { ch6MCQ } from "./ch6";
import { EXAM_BY_CHAPTER } from "./exam";
import { SHORT_MCQ_BY_CHAPTER } from "./shortMcq";
import type { MCQItem } from "./types";

const EXISTING_MCQ: Record<number, MCQItem[]> = {
  1: ch1MCQ,
  2: ch2MCQ,
  3: ch3Quiz,
  5: ch5MCQ,
  6: ch6MCQ,
};

function uniqueMcqs(items: MCQItem[]): MCQItem[] {
  const seen = new Set<string>();
  return items.filter(item => {
    if (item.options.length < 3) return false;
    const key = item.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const EXAM_CHAPTERS = Object.fromEntries(
  CHAPTERS.map(chapter => [chapter.num, EXAM_BY_CHAPTER[chapter.num] ?? []]),
) as Record<number, MCQItem[]>;

export const MCQ_BY_CHAPTER: Record<number, MCQItem[]> = Object.fromEntries(
  CHAPTERS.map(chapter => [
    chapter.num,
    uniqueMcqs([
      ...(EXISTING_MCQ[chapter.num] ?? []),
      ...(SHORT_MCQ_BY_CHAPTER[chapter.num] ?? []),
      ...(EXAM_CHAPTERS[chapter.num] ?? []),
    ]),
  ]),
) as Record<number, MCQItem[]>;

export const ALL_MCQ: MCQItem[] = CHAPTERS.flatMap(chapter => MCQ_BY_CHAPTER[chapter.num]);

export interface ChapterStats {
  questions: number;
  exam: number;
}

export function chapterStats(num: number): ChapterStats {
  return {
    questions: MCQ_BY_CHAPTER[num]?.length ?? 0,
    exam: EXAM_CHAPTERS[num]?.length ?? 0,
  };
}

export const TOTALS = {
  questions: ALL_MCQ.length,
  exam: Object.values(EXAM_CHAPTERS).reduce((total, questions) => total + questions.length, 0),
  chapters: CHAPTERS.length,
};
