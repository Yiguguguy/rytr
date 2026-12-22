import { ChapterBadge, ChapterRail, PageFooter, SiteHeader, TAB_LABEL, type ChapterTab } from "@/components/site/Shell";
import { FilterBar, MCQList, MCQFlashcardDeck, type ChapterFilterValue } from "@/components/site/StudyMCQ";
import { QuizRunner } from "@/components/site/Study";
import { getChapter } from "@/data/chapters";
import { chapterStats, MCQ_BY_CHAPTER } from "@/data/content";
import NotFound from "@/pages/NotFound";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "wouter";

const TABS: ChapterTab[] = ["bank", "quiz", "cards"];
export default function ChapterPage() {
  const params = useParams<{ id: string }>();
  const num = Number(params.id);
  const chapter = getChapter(num);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const bank = MCQ_BY_CHAPTER[num] ?? [];
  const filtered = useMemo(() => { const query = search.trim().toLowerCase(); return bank.filter(item => !query || [item.question, ...item.options, item.explanation, item.arAnswer ?? ""].some(text => text.toLowerCase().includes(query))); }, [bank, search]);
  if (!chapter) return <NotFound />;
  const stats = chapterStats(num);
  const rawTab = searchParams.get("tab") as ChapterTab | null;
  const tab: ChapterTab = rawTab && TABS.includes(rawTab) ? rawTab : "bank";
  const setTab = (nextTab: ChapterTab) => setSearchParams(previous => { const next = new URLSearchParams(previous); next.set("tab", nextTab); return next; }, { replace: true });
  return <div className="min-h-screen"><SiteHeader /><main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12"><aside className="lg:pt-1"><ChapterRail current={num} /></aside><div className="min-w-0">
    <header className="margin-rule pl-5 sm:pl-7"><div className="flex items-start gap-4 sm:gap-5"><ChapterBadge chapter={chapter} size="lg" /><div><p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: chapter.color }}>Chapter {num}</p><h1 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-[2rem]">{chapter.en}</h1><p className="ar-inline mt-1 text-lg text-ink-soft">{chapter.ar}</p></div></div>
      <div className="ar mt-5"><p className="ar-inline mb-2 text-xs font-bold uppercase tracking-wider text-ink-soft">أهم محاور الفصل</p><ul className="flex flex-wrap gap-2" dir="rtl">{chapter.focus.map(item => <li key={item} className="ar-inline rounded-full border border-dashed px-3 py-1 text-[13px]" style={{ borderColor: `${chapter.color}66`, color: chapter.color, background: `${chapter.color}0d` }}>{item}</li>)}</ul></div>
      <p className="ar mt-4 text-sm text-ink-soft">{stats.questions} سؤال MCQ · {stats.exam} سؤال من أوراق الامتحانات</p>
    </header>
    <div role="tablist" className="mt-10 flex gap-1 border-b border-rule" aria-label="نوع المراجعة">{TABS.map(item => { const active = tab === item; const count = item === "quiz" ? stats.questions : item === "cards" ? stats.questions : filtered.length; return <button key={item} role="tab" aria-selected={active} onClick={() => setTab(item)} className={cn("ar-inline relative -mb-px rounded-t-lg border border-b-0 px-3.5 py-2.5 text-sm font-semibold transition-colors sm:px-5", active ? "border-rule bg-card text-ink" : "border-transparent bg-transparent text-ink-soft hover:bg-card/60 hover:text-ink")}>{active && <span aria-hidden className="absolute inset-x-2 top-0 h-[3px] rounded-b-full" style={{ background: chapter.color }} />}{TAB_LABEL[item].ar}<span className="ms-1.5 font-mono text-[11px] font-normal text-ink-soft">{count}</span></button>; })}</div>
    <section className="pt-6" role="tabpanel">{tab === "bank" && <div className="space-y-5"><FilterBar chapter={num as ChapterFilterValue} onChapter={() => undefined} search={search} onSearch={setSearch} resultCount={filtered.length} /><MCQList items={filtered} /></div>}{tab === "quiz" && <div className="space-y-4"><p className="ar text-sm text-ink-soft">اختار إجابة من A أو B أو C أو D؛ بعد اختيارك هتظهر الإجابة الصحيحة بنصها والشرح بالعربي.</p><QuizRunner key={`quiz-${num}`} items={bank} /></div>}{tab === "cards" && <div className="space-y-4"><p className="ar text-sm text-ink-soft">الكارت بيعرض سؤال الاختيار من متعدد بالإنجليزي، وبعد التقليب هتلاقي حرف ونص الإجابة الصحيحة مع الشرح بالعربي.</p><div className="max-w-2xl"><MCQFlashcardDeck key={`cards-${num}`} items={bank} /></div></div>}</section>
    <Link href={`/exam`} className="ar-inline mt-8 inline-block text-sm font-semibold text-ink underline decoration-saffron decoration-2 underline-offset-4">راجع أهم أسئلة الامتحانات</Link>
  </div></main><PageFooter /></div>;
}
