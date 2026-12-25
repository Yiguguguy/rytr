export type QuestionKind = "short" | "matching";

/** Q&A bank item: English question, Arabic answer + explanation. */
export interface QAItem {
  id: string;
  chapter: number;
  kind: QuestionKind;
  question: string;
  answer: string;
  explanation: string;
}

/** English question/options with an Arabic answer and explanation. */
export interface MCQItem {
  id: string;
  chapter: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  arAnswer?: string;
  examSources?: string[];
  examFormat?: "true-false" | "complete";
  originalStem?: string;
}

/** [question, answer, explanation] */
export type QARow = [string, string, string];

/** [question, options, correctIndex, explanation] */
export type MCQRow = [string, string[], number, string];

/** [definition, correctTerm, distractors, arabicMeaning, arabicExplanation] */
export type MatchRow = [string, string, string[], string, string];

export function qaList(chapter: number, kind: QuestionKind, rows: QARow[]): QAItem[] {
  return rows.map(([question, answer, explanation], i) => ({
    id: `c${chapter}-${kind}-${i + 1}`,
    chapter,
    kind,
    question,
    answer,
    explanation,
  }));
}

export function mcqList(chapter: number, rows: MCQRow[], collection = "mcq"): MCQItem[] {
  return rows.map(([question, options, answer, explanation], i) => ({
    id: `c${chapter}-${collection}-${i + 1}`,
    chapter,
    question,
    options,
    answer,
    explanation,
  }));
}

function rotate<T>(arr: T[], k: number): T[] {
  const n = arr.length;
  const shift = ((k % n) + n) % n;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

/** Turn definition/matching questions into the chapter Q&A bank. */
export function matchList(chapter: number, rows: MatchRow[]): QAItem[] {
  return rows.map(([def, term, , arMeaning, arExplanation], i) => ({
    id: `c${chapter}-match-${i + 1}`,
    chapter,
    kind: "matching",
    question: def,
    answer: `${term}: ${arMeaning}`,
    explanation: arExplanation,
  }));
}

/** Turn definition/matching questions into multiple-choice quiz items. */
export function matchQuiz(chapter: number, rows: MatchRow[]): MCQItem[] {
  return rows.map(([def, term, distractors, , arExplanation], i) => {
    const options = rotate([term, ...distractors], i);
    return {
      id: `c${chapter}-mquiz-${i + 1}`,
      chapter,
      question: `Which term matches this definition? "${def}"`,
      options,
      answer: options.indexOf(term),
      explanation: arExplanation,
    };
  });
}
