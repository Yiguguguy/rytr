import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { FilterBar, MCQFlashcardDeck, type ChapterFilterValue } from "@/components/site/StudyMCQ";
import { CHAPTERS } from "@/data/chapters";
import { ALL_MCQ, MCQ_BY_CHAPTER } from "@/data/content";
import { useMemo, useState } from "react";
import { useSearch } from "wouter";

export default function FlashcardsPage() {
  const params = new URLSearchParams(useSearch());
  const initial = Number(params.get("chapter"));
  const [chapter, setChapter] = useState<ChapterFilterValue>(CHAPTERS.some(item => item.num === initial) ? initial : "all");
  const items = useMemo(() => chapter === "all" ? ALL_MCQ : MCQ_BY_CHAPTER[chapter] ?? [], [chapter]);
  return <div className="min-h-screen"><SiteHeader /><main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12"><aside className="lg:pt-1"><ChapterRail current={chapter === "all" ? undefined : chapter} /></aside><div className="min-w-0"><header className="margin-rule pl-5 sm:pl-7"><p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">MCQ flashcards</p><h1 className="ar-inline mt-2 text-3xl font-bold text-ink sm:text-4xl">راجِع <span className="hl">بالكروت</span></h1><p className="ar mt-2 max-w-2xl text-[15px] leading-7 text-ink-soft">اقرأ السؤال والاختيارات بالإنجليزي، وحاول تجاوب، بعدين اقلب الكارت عشان تشوف حرف ونص الإجابة الصحيحة بالإنجليزي والشرح بالعربي.</p></header><div className="mt-8"><FilterBar chapter={chapter} onChapter={setChapter} resultCount={items.length} /></div><div className="mt-6 max-w-2xl"><MCQFlashcardDeck key={`deck-${chapter}`} items={items} /></div></div></main><PageFooter /></div>;
}
