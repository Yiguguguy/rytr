import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { FilterBar, MCQList, type ChapterFilterValue } from "@/components/site/StudyMCQ";
import { CHAPTERS } from "@/data/chapters";
import { ALL_MCQ } from "@/data/content";
import { useMemo, useState } from "react";
import { useSearch } from "wouter";

export default function BankPage() {
  const searchParams = new URLSearchParams(useSearch());
  const initial = Number(searchParams.get("chapter"));
  const [chapter, setChapter] = useState<ChapterFilterValue>(CHAPTERS.some(item => item.num === initial) ? initial : "all");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return ALL_MCQ.filter(item => (chapter === "all" || item.chapter === chapter) && (!term || [item.question, ...item.options, item.explanation, item.arAnswer ?? ""].some(text => text.toLowerCase().includes(term))));
  }, [chapter, query]);
  return <div className="min-h-screen"><SiteHeader /><main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12"><aside className="lg:pt-1"><ChapterRail current={chapter === "all" ? undefined : chapter} /></aside><div className="min-w-0"><header className="margin-rule pl-5 sm:pl-7"><p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">MCQ bank</p><h1 className="ar-inline mt-2 text-3xl font-bold text-ink sm:text-4xl">بنك <span className="hl">الأسئلة</span> كله</h1><p className="ar mt-2 max-w-2xl text-[15px] leading-7 text-ink-soft">الأسئلة والاختيارات بالإنجليزي. عند كشف الإجابة هتظهر بالحرف ونص الاختيار بالإنجليزي، ومعاها الشرح بالعربي. اختار فصل أو دوّر على كلمة.</p></header><div className="sticky top-16 z-20 -mx-1 bg-paper/95 px-1 py-4 backdrop-blur sm:mx-0"><FilterBar chapter={chapter} onChapter={setChapter} search={query} onSearch={setQuery} resultCount={filtered.length} /></div><MCQList items={filtered} emptyText="مفيش أسئلة مطابقة للفلتر ده. جرّب كلمة تانية أو غير الفصل." /></div></main><PageFooter /></div>;
}
