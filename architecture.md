# Architecture — Information Systems Study Hub

## Overview
Static single-page app (Vite + React 19 + TypeScript + Tailwind 4 + wouter). No server, no database. All study content lives in typed data modules under `client/src/data/` and is bundled at build time.

```
client/src/
  data/chapters.ts      chapter metadata (number, English + Arabic titles, focus areas)
  data/content.ts       aggregated Q&A, MCQs, flashcards
  data/ch1.ts … ch6.ts  per-chapter content (English question, Arabic answer/explanation)
  lib/bidi.ts           lang/dir helpers (English LTR, Arabic RTL)
  components/site/      SiteHeader, ChapterRail, Filters, QuestionCard, QuizRunner, FlashcardDeck
  pages/Home.tsx, Chapter.tsx, Bank.tsx, Flashcards.tsx
```

Routing (wouter):
- `/` home — six chapters + quick links
- `/chapter/:id` chapter workspace with tabs: Q&A bank, MCQ quiz, Flashcards
- `/bank` full question bank with chapter + content-type filters and search
- `/flashcards` all-chapter flashcards with chapter filter

## Design

Candidate styles considered:
1. Study-desk notebook with highlighter marks and paper texture (p≈0.07)
2. Terminal-lab monospace dashboard, dark neon (p≈0.04)
3. Swiss editorial with oversized serif numerals (p≈0.05)

Chosen: **Study-desk notebook with highlighter marks** (option 1).

- **Design Movement**: Mid-century editorial notebooks meets modern web — "annotated lecture notes".
- **Core Principles**: legible reading column first; English and Arabic each keep their own direction; chapter color-coding used everywhere; progress is visible (answered, correct, flipped).
- **Color Philosophy**: Warm paper background (#F6F1E7) lowers screen glare for long study sessions; ink navy (#1D2340) for text; a saffron highlighter (#F4B400) as the signature mark of "what matters for the exam"; deep teal (#0F766E) reserved for correct answers, brick red (#B42318) for wrong ones. Each chapter gets an accent hue (plum, sky, green, coral, violet, amber) shown as a colored index tab.
- **Layout Paradigm**: Notebook page with a left margin rail: on desktop a vertical "index tab" rail lists the six chapters with numbers; content sits in a 68ch reading column offset right of the rail, not centered grids.
- **Signature Elements**: (1) highlighter stroke under key headings and the active nav item; (2) index-tab chapter badges (rounded tab shape with chapter number); (3) margin-note chips ("Exam focus") in handwriting-like italic serif.
- **Interaction Philosophy**: calm and exam-like — answer reveals on demand, quiz shows instant feedback per question with a short Arabic explanation, flashcards flip with a tactile 3D rotation.
- **Animation**: 180–260ms ease-out; flashcard flip rotateY 180deg with perspective 1200px; answer reveal height+opacity; highlighter stroke draws left-to-right on hover; respect prefers-reduced-motion.
- **Typography System**: Display "Fraunces" (serif, optical) for headings and numerals; English body "Inter"; Arabic body "IBM Plex Sans Arabic"; code/numbers "IBM Plex Mono". Arabic always ≥ 1.7 line-height; English question blocks in Inter 600.
- **Brand Essence**: A bilingual Information Systems revision desk for a student who wants English exam wording with Arabic understanding — clear, exam-focused, calm.
- **Brand Voice**: Short, direct, slightly playful in Arabic. Examples: "خد الفكرة بالعربي، وجاوب بالإنجليزي." / "Try it the way the exam asks."
- **Wordmark & Logo**: "IS" monogram in Fraunces on an ink-navy rounded tile with a saffron highlighter stroke underneath; wordmark "Study Hub" set in Fraunces italic beside it.
- **Signature Brand Color**: Highlighter Saffron #F4B400.
