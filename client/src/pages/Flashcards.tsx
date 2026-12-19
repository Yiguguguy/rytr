import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { FilterBar, FlashcardDeck, type ChapterFilterValue } from "@/components/site/Study";
import { QA_BY_CHAPTER, ALL_QA } from "@/data/content";
import { useMemo, useState } from "react";
import { useSearch } from "wouter";

export default function FlashcardsPage() {
  const search = useSearch();
  const initialChapter = Number(new URLSearchParams(search).get("chapter"));
  const [chapter, setChapter] = useState<ChapterFilterValue>(
    initialChapter >= 1 && initialChapter <= 6 ? initialChapter : "all",
  );
  const items = useMemo(() => (chapter === "all" ? ALL_QA : QA_BY_CHAPTER[chapter] ?? []), [chapter]);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12">
        <aside className="lg:pt-1">
          <ChapterRail current={chapter === "all" ? undefined : chapter} />
        </aside>
        <div className="min-w-0">
          <header className="margin-rule pl-5 sm:pl-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Flashcards</p>
            <h1 className="ar-inline mt-2 text-3xl font-bold text-ink sm:text-4xl">
              راجْع <span className="hl">بالكروت</span>
            </h1>
            <p className="ar mt-2 max-w-2xl text-[15px] text-ink-soft">
              اقرا السؤال بالإنجليزي وحاول تجاوبه في دماغك، بعدين اضغط على الكارت عشان يتقلب ويظهرلك الإجابة والشرح بالعربي.
            </p>
          </header>

          <div className="mt-8">
            <FilterBar chapter={chapter} onChapter={setChapter} resultCount={items.length} />
          </div>

          <div className="mt-6 max-w-2xl">
            <FlashcardDeck key={`deck-${chapter}`} items={items} />
          </div>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
