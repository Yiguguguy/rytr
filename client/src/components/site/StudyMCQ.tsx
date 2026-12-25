import { CHAPTERS, getChapter } from "@/data/chapters";
import type { MCQItem } from "@/data/types";
import { getCorrectOptionLabel, optionLetter } from "@/lib/mcqAnswer";
import { shuffled } from "@/lib/shuffle";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Layers, Search, Shuffle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ChapterChip } from "./Shell";

export type ChapterFilterValue = number | "all";

export function FilterBar({
  chapter,
  onChapter,
  search,
  onSearch,
  resultCount,
}: {
  chapter: ChapterFilterValue;
  onChapter: (value: ChapterFilterValue) => void;
  search?: string;
  onSearch?: (value: string) => void;
  resultCount: number;
}) {
  return (
    <div className="space-y-3 rounded-lg border border-rule bg-card/70 p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="تصفية حسب الفصل">
        <span className="ar-inline w-full text-xs font-semibold text-ink-soft sm:w-auto sm:pe-2">الفصل:</span>
        <button type="button" aria-pressed={chapter === "all"} onClick={() => onChapter("all")} className={filterChip(chapter === "all")}>كل الفصول</button>
        {CHAPTERS.map(item => (
          <button key={item.num} type="button" aria-pressed={chapter === item.num} onClick={() => onChapter(item.num)} className={filterChip(chapter === item.num)}>
            <span className="font-mono">Ch.{item.num}</span>
          </button>
        ))}
      </div>
      {onSearch && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input type="search" value={search ?? ""} onChange={event => onSearch(event.target.value)} placeholder="دوّر على سؤال أو كلمة… (English or عربي)" className="en h-10 w-full rounded-md border border-rule bg-card pl-9 pr-3 text-sm outline-none transition-shadow placeholder:text-ink-soft/70 focus:border-ink/40 focus:ring-2 focus:ring-saffron/50" />
        </div>
      )}
      <p className="ar-inline text-xs text-ink-soft"><span className="font-mono font-semibold text-ink">{resultCount}</span> سؤال ظاهر</p>
    </div>
  );
}

function filterChip(active: boolean) {
  return cn("ar-inline rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all", active ? "border-ink bg-ink text-paper shadow-sm" : "border-rule bg-card text-ink-soft hover:border-ink/40 hover:text-ink");
}

export function MCQCard({ item, index, showIndex = true }: { item: MCQItem; index: number; showIndex?: boolean }) {
  const [open, setOpen] = useState(false);
  const chapter = getChapter(item.chapter);
  return (
    <article className="notebook-card rounded-lg p-4 sm:p-5">
      <div className="flex items-start gap-3 sm:gap-4">
        {showIndex && <span className="pt-1 font-mono text-xs font-semibold text-ink-soft">{String(index + 1).padStart(2, "0")}</span>}
        <div className="min-w-0 flex-1">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <ChapterChip num={item.chapter} />
            {item.examFormat === "true-false" && <span className="rounded-full border border-teal/40 bg-teal/5 px-2 py-0.5 text-[10px] font-semibold text-teal">True / False</span>}
            {item.examFormat === "complete" && <span className="rounded-full border border-saffron/50 bg-saffron/10 px-2 py-0.5 text-[10px] font-semibold text-ink">Complete → MCQ</span>}
            {item.examFormat && <span className="ar-inline rounded-full border border-rule bg-card px-2 py-0.5 text-[10px] text-ink-soft">إحالات المصادر: <span className="font-mono">{item.examSources?.length ?? 0}</span></span>}
            {item.examSources?.map(source => <span key={source} className="rounded-full border border-saffron/50 bg-saffron/10 px-2 py-0.5 font-mono text-[10px] text-ink-soft">{source}</span>)}
          </div>
          {item.originalStem && <div className="mb-3 rounded-md border border-rule bg-paper/60 p-3"><p className="ar-inline text-[11px] font-semibold text-ink-soft">Original COMPLETE stem</p><p className="en mt-1 text-sm leading-relaxed text-ink" lang="en">{item.originalStem}</p></div>}
          {item.originalStem && <p className="ar-inline mb-1 text-[11px] font-semibold text-ink-soft">Converted MCQ</p>}
          <p className="en text-[15px] font-semibold leading-relaxed text-ink sm:text-base" lang="en">{item.question}</p>
          <ol className="mt-3 grid gap-2" aria-label="Answer options">
            {item.options.map((option, optionIndex) => (
              <li key={`${item.id}-${optionIndex}`} className="en flex gap-2 rounded-md border border-rule bg-card/60 px-3 py-2 text-sm leading-relaxed" lang="en">
                {item.examFormat !== "true-false" && <span className="font-mono font-semibold text-ink-soft">{optionLetter(optionIndex)}.</span>}<span>{option}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} className="ar-inline mt-3 text-sm font-semibold text-ink underline decoration-saffron decoration-[3px] underline-offset-4 hover:decoration-ink">
            {open ? "اخفي الإجابة والشرح" : "اعرض الإجابة والشرح"}
          </button>
          {open && (
            <div className="reveal ar mt-3 rounded-md border border-rule bg-paper/70 p-4 text-[15px]" style={{ borderRight: `4px solid ${chapter?.color ?? "var(--saffron)"}` }}>
              <p><span className="font-bold text-teal">الإجابة الصحيحة: </span><span className="en font-semibold text-ink" lang="en">{getCorrectOptionLabel(item)}</span></p>
              {item.arAnswer && <p className="mt-2 text-ink-soft"><span className="font-bold text-ink">بالعربي: </span>{item.arAnswer}</p>}
              <p className="mt-2 text-ink-soft"><span className="font-bold text-ink">الشرح: </span>{item.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function MCQList({ items, emptyText, showIndex = true }: { items: MCQItem[]; emptyText?: string; showIndex?: boolean }) {
  if (items.length === 0) return <div className="ar rounded-lg border border-dashed border-rule bg-card/50 p-10 text-center text-ink-soft">{emptyText ?? "مفيش أسئلة مطابقة."}</div>;
  return <div className="space-y-4">{items.map((item, index) => <MCQCard key={item.id} item={item} index={index} showIndex={showIndex} />)}</div>;
}

export function MCQFlashcardDeck({ items }: { items: MCQItem[] }) {
  const [seed, setSeed] = useState(0);
  const order = useMemo(() => shuffled(items, seed || undefined), [items, seed]);
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  useEffect(() => { setPosition(0); setFlipped(false); }, [seed, items]);
  if (!order.length) return <p className="ar rounded-lg border border-dashed border-rule p-8 text-center text-ink-soft">مفيش كروت هنا لسه.</p>;

  const item = order[position];
  const go = (step: number) => { setFlipped(false); setPosition(value => Math.max(0, Math.min(value + step, order.length - 1))); };
  return (
    <div className="space-y-4">
      <div className="ar-inline flex items-center justify-between text-sm text-ink-soft">
        <span>كارت <span className="font-mono font-semibold text-ink">{position + 1}</span> من <span className="font-mono">{order.length}</span></span>
        <button type="button" onClick={() => setSeed(value => value + 1)} className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-2.5 py-1.5 hover:border-ink/40"><Shuffle className="h-3.5 w-3.5" /> اخلط</button>
      </div>
      <button type="button" onClick={() => setFlipped(value => !value)} aria-label={flipped ? "اقلب الكارت للسؤال" : "اقلب الكارت للإجابة"} className="notebook-card block min-h-[360px] w-full rounded-xl p-6 text-left sm:p-8" style={{ borderTop: `5px solid ${flipped ? "var(--saffron)" : getChapter(item.chapter)?.color ?? "var(--saffron)"}` }}>
        {!flipped ? (
          <div className="flex min-h-[300px] flex-col">
            <div className="flex items-center justify-between"><ChapterChip num={item.chapter} /><span className="font-mono text-[11px] text-ink-soft">Question</span></div>
            <p className="en mt-6 text-lg font-semibold leading-relaxed sm:text-xl" lang="en">{item.question}</p>
            <ol className="mt-4 grid gap-2">{item.options.map((option, index) => <li key={index} className="en flex gap-2 rounded border border-rule px-3 py-2 text-sm" lang="en">{item.examFormat !== "true-false" && <span className="font-mono text-ink-soft">{optionLetter(index)}.</span>}{option}</li>)}</ol>
            <p className="ar-inline mt-auto flex items-center gap-1.5 pt-6 text-xs text-ink-soft"><Layers className="h-3.5 w-3.5" /> اضغط عشان تشوف الإجابة الصحيحة والشرح</p>
          </div>
        ) : (
          <div className="ar flex min-h-[300px] flex-col justify-center text-[16px]">
            <ChapterChip num={item.chapter} />
            <p className="mt-6"><span className="font-bold text-teal">الإجابة الصحيحة: </span><span className="en font-semibold text-ink" lang="en">{getCorrectOptionLabel(item)}</span></p>
            {item.arAnswer && <p className="mt-3 text-ink-soft"><span className="font-bold text-ink">بالعربي: </span>{item.arAnswer}</p>}
            <p className="mt-3 text-ink-soft"><span className="font-bold text-ink">الشرح: </span>{item.explanation}</p>
            {item.examSources?.length ? <p className="mt-4 font-mono text-xs text-ink-soft">Source: {item.examSources.join(" · ")}</p> : null}
          </div>
        )}
      </button>
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(-1)} disabled={position === 0} className="ar-inline inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-3.5 py-2 text-sm font-medium hover:border-ink/40 disabled:opacity-40"><ChevronRight className="h-4 w-4" /> السابق</button>
        <button type="button" onClick={() => setFlipped(value => !value)} className="ar-inline rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper">{flipped ? "شوف السؤال" : "اعرض الإجابة"}</button>
        <button type="button" onClick={() => go(1)} disabled={position === order.length - 1} className="ar-inline inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-3.5 py-2 text-sm font-medium hover:border-ink/40 disabled:opacity-40">التالي <ChevronLeft className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
