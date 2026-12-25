# Architecture — Information Systems Study Hub

## Overview

Static single-page app (Vite + React 19 + TypeScript + Tailwind 4 + wouter). No server or database. All study content lives in typed data modules under `client/src/data/` and is bundled at build time. The active chapter catalog is 1, 2, 3, 5, and 6; Chapter 4 and its question data are not loaded by the application.

```
client/src/
  data/chapters.ts      metadata for active chapters 1, 2, 3, 5, and 6
  data/content.ts       aggregated chapter MCQs, exam MCQs, and totals
  data/ch1.ts … ch3.ts, ch5.ts, ch6.ts   chapter source material and MCQs
  data/shortMcq.ts      MCQs converted from review questions
  data/exam.ts          exam-file MCQs with source labels
  data/examNotebook.ts  NotebookLM True/False and Complete-to-MCQ inventory with cited source labels
  lib/bidi.ts           language/direction helpers (English LTR, Arabic RTL)
  components/site/      header, chapter rail, filters, MCQ card, chapter quiz, exam runner, flashcards
  lib/examQuiz.ts       in-session scoring for exam attempts
  pages/Home.tsx, Chapter.tsx, Bank.tsx, Flashcards.tsx, ExamQuestions.tsx
```

Routing (wouter):
- `/` home — five active chapters plus quick links
- `/chapter/:id` chapter workspace with MCQ bank, MCQ quiz, and MCQ flashcards
- `/bank` full MCQ bank with active-chapter filters and search
- `/flashcards` all-chapter MCQ flashcards with chapter filter
- `/exam` NotebookLM extraction grouped by True/False and Complete-to-MCQ, alongside the existing MCQ archive; source-tagged where available, with the original Complete stem retained and filters/practice attempts available

The exam archive models the extracted True/False items with two options and direct True/False answer labels. Complete items carry both `examFormat: "complete"` and `originalStem`; exact question matches merge their source references, while differently worded questions remain separate. Source references may point to combined exam collections, worksheets, or question banks and must not be presented as a count of distinct exam papers unless the source establishes that.

## Design

Candidate styles considered:
1. Study-desk notebook with highlighter marks and paper texture (p≈0.07)
2. Terminal-lab monospace dashboard, dark neon (p≈0.04)
3. Swiss editorial with oversized serif numerals (p≈0.05)

Chosen: **Study-desk notebook with highlighter marks** (option 1).

- **Design Movement**: Mid-century editorial notebooks meets modern web — "annotated lecture notes".
- **Core Principles**: legible reading column first; English and Arabic each keep their own direction; chapter color-coding used everywhere; progress is visible (answered, correct, flipped).
- **Color Philosophy**: Warm paper background (#F6F1E7) lowers screen glare for long study sessions; ink navy (#1D2340) for text; a saffron highlighter (#F4B400) as the signature mark of "what matters for the exam"; deep teal (#0F766E) reserved for correct answers, brick red (#B42318) for wrong ones. Each active chapter gets a color accent.
- **Layout Paradigm**: Notebook page with a left margin rail listing only active chapters; content sits in a readable column offset from the rail.
- **Signature Elements**: (1) highlighter stroke under key headings and the active nav item; (2) index-tab chapter badges; (3) source and exam-focus chips.
- **Interaction Philosophy**: calm and exam-like — answer reveals on demand, quiz shows instant feedback with an Arabic explanation, flashcards flip with a tactile 3D rotation.
- **Animation**: 180–260ms ease-out; flashcard flip rotateY 180deg with perspective 1200px; answer reveal height+opacity; highlighter stroke draws left-to-right on hover; respect prefers-reduced-motion.
- **Typography System**: Display "Fraunces" (serif, optical) for headings and numerals; English body "Inter"; Arabic body "IBM Plex Sans Arabic"; code/numbers "IBM Plex Mono". Arabic always ≥ 1.7 line-height; English question blocks in Inter 600.
- **Brand Essence**: A bilingual Information Systems revision desk for a student who wants English exam MCQs with Arabic understanding — clear, exam-focused, calm.
- **Brand Voice**: Short, direct, slightly playful in Arabic. Examples: "خد الفكرة بالعربي، وجاوب بالإنجليزي." / "Try it the way the exam asks."
- **Wordmark & Logo**: "IS" monogram in Fraunces on an ink-navy rounded tile with a saffron highlighter stroke underneath; wordmark "Study Hub" set in Fraunces italic beside it.
- **Signature Brand Color**: Highlighter Saffron #F4B400.

## Supplemental Data Preprocessing practice
- `client/src/data/preprocessing.ts` contains 20 exam-style conceptual MCQs in five groups covering the workflows in `practice_pre.pdf`; questions do not ask for computed or memorized numeric outputs.
- `client/src/pages/DataPreprocessing.tsx` serves `/data-preprocessing`, with search, answer-reveal cards, and an optional quiz for visible questions.
- The route is linked from Home and desktop navigation. Its items use `chapter: 0` as a non-chapter sentinel; chapter filters and active chapter catalog remain unchanged.
- `client/src/data/preprocessing.test.ts` checks the five groups, 20-question count, unique IDs, English options, valid answer indexes, absence of numeric question/option values, and Arabic explanations.
