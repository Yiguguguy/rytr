import type { MCQItem } from "@/data/types";

/** Return the conventional letter for an option index (A–Z, then a numeric fallback). */
export function optionLetter(index: number): string {
  return index >= 0 && index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
}

/** Format the correct MCQ choice as, for example, "A. Administration". */
export function getCorrectOptionLabel(item: MCQItem): string {
  const option = item.options[item.answer] ?? "";
  if (item.examFormat === "true-false") return option;
  return `${optionLetter(item.answer)}. ${option}`.trimEnd();
}
