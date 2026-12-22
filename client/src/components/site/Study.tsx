import { getChapter } from "@/data/chapters";
import type { MCQItem, QAItem, QuestionKind } from "@/data/types";
import { getCorrectOptionLabel, optionLetter } from "@/lib/mcqAnswer";
import { shuffled } from "@/lib/shuffle";
import { cn } from "@/lib/utils";
import { Check, ChevronLeft, ChevronRight, Layers, RotateCcw, Search, Shuffle, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ChapterChip, KindTag } from "./Shell";

export type ChapterFilterValue = number | "all";
export type KindFilterValue = QuestionKind | "all";

function Chip({
  active,
  onClick,
  children,
  accent,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "ar-inline rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all",
        active
          ? "border-ink bg-ink text-paper shadow-sm"
          : "border-rule bg-card text-ink-soft hover:border-ink/40 hover:text-ink",
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        {accent && (
          <span className="h-2 w-2 rounded-full" style={{ background: accent }} aria-hidden />
        )}
        {children}
      </span>
    </button>
  );
}

export function FilterBar({
  chapter,
  onChapter,
  kind,
  onKind,
  search,
  onSearch,
  resultCount,
}: {
  chapter: ChapterFilterValue;
  onChapter: (v: ChapterFilterValue) => void;
  kind?: KindFilterValue;
  onKind?: (v: KindFilterValue) => void;
  search?: string;
  onSearch?: (v: string) => void;
  resultCount: number;
}) {
  return (
    <div className="space-y-3 rounded-lg border border-rule bg-card/70 p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="تصفية حسب الفصل">
        <span className="ar-inline w-full text-xs font-semibold text-ink-soft sm:w-auto sm:pe-2">الفصل:</span>
        <Chip active={chapter === "all"} onClick={() => onChapter("all")}>
          كل الفصول
        </Chip>
        {Array.from({ length: 6 }, (_, i) => i + 1).map(num => (
          <Chip key={num} active={chapter === num} onClick={() => onChapter(num)} accent={getChapter(num)!.color}>
            <span className="font-mono">Ch.{num}</span>
          </Chip>
        ))}
      </div>
      {onKind && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="تصفية حسب نوع المحتوى">
          <span className="ar-inline w-full text-xs font-semibold text-ink-soft sm:w-auto sm:pe-2">النوع:</span>
          <Chip active={kind === "all"} onClick={() => onKind("all")}>
            الكل
          </Chip>
          <Chip active={kind === "short"} onClick={() => onKind("short")}>
            أسئلة مقالية
          </Chip>
          <Chip active={kind === "matching"} onClick={() => onKind("matching")}>
            تعريفات / Matching
          </Chip>
        </div>
      )}
      {onSearch && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={search ?? ""}
            onChange={e => onSearch(e.target.value)}
            placeholder="دوّر على كلمة… (English or عربي)"
            className="en h-10 w-full rounded-md border border-rule bg-card pl-9 pr-3 text-sm outline-none transition-shadow placeholder:text-ink-soft/70 focus:border-ink/40 focus:ring-2 focus:ring-saffron/50"
          />
        </div>
      )}
      <p className="ar-inline text-xs text-ink-soft">
        <span className="font-mono font-semibold text-ink">{resultCount}</span> سؤال ظاهر
      </p>
    </div>
  );
}

export function QuestionCard({ item, index }: { item: QAItem; index: number }) {
  const [open, setOpen] = useState(false);
  const chapter = getChapter(item.chapter)!;
  return (
    <article className="notebook-card rounded-lg p-4 sm:p-5">
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="pt-1 font-mono text-xs font-semibold text-ink-soft">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <ChapterChip num={item.chapter} />
            <KindTag kind={item.kind} />
          </div>
          <p className="en text-[15px] font-semibold leading-relaxed text-ink sm:text-base" lang="en">
            {item.question}
          </p>
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className="ar-inline mt-3 text-sm font-semibold text-ink underline decoration-saffron decoration-[3px] underline-offset-4 hover:decoration-ink"
          >
            {open ? "اخفي الإجابة" : "اعرض الإجابة والشرح"}
          </button>
          {open && (
            <div
              key="answer"
              className="reveal ar mt-3 rounded-md border border-rule bg-paper/70 p-4 text-[15px]"
              style={{ borderRight: `4px solid ${chapter.color}` }}
            >
              <p>
                <span className="font-bold text-teal">الإجابة: </span>
                {item.answer}
              </p>
              <p className="mt-2 text-ink-soft">
                <span className="font-bold text-ink">الشرح: </span>
                {item.explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function QuestionList({ items, emptyText }: { items: QAItem[]; emptyText?: string }) {
  if (items.length === 0) {
    return (
      <div className="ar rounded-lg border border-dashed border-rule bg-card/50 p-10 text-center text-ink-soft">
        {emptyText ?? "مفيش أسئلة بالفلتر ده."}
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <QuestionCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}

export function QuizRunner({ items }: { items: MCQItem[] }) {
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  const order = useMemo(() => shuffled(items, seed), [items, seed]);
  const [pos, setPos] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});

  useEffect(() => {
    setPos(0);
    setPicks({});
  }, [seed, items]);

  if (order.length === 0) {
    return <p className="ar rounded-lg border border-dashed border-rule p-8 text-center text-ink-soft">مفيش أسئلة امتحان هنا لسه.</p>;
  }

  const answeredCount = Object.keys(picks).length;
  const correctCount = order.filter(q => picks[q.id] === q.answer).length;
  const finished = pos >= order.length;

  const restart = () => setSeed(Math.floor(Math.random() * 1e9));

  if (finished) {
    const pct = Math.round((correctCount / order.length) * 100);
    const wrong = order.filter(q => picks[q.id] !== undefined && picks[q.id] !== q.answer);
    return (
      <div className="space-y-6">
        <div className="notebook-card reveal rounded-xl p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">Result</p>
          <div className="mt-2 flex flex-wrap items-end gap-4">
            <p className="font-display text-6xl font-semibold text-ink">
              {correctCount}
              <span className="text-3xl text-ink-soft">/{order.length}</span>
            </p>
            <p className="ar-inline pb-2 text-lg font-semibold" style={{ color: pct >= 70 ? "var(--teal)" : "var(--brick)" }}>
              {pct}% · {pct >= 70 ? "جامد جداً، كمل كده" : "راجع الشغل كمان مرة"}
            </p>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-paper-deep">
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: pct >= 70 ? "var(--teal)" : "var(--brick)" }} />
          </div>
          <button
            type="button"
            onClick={restart}
            className="ar-inline mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:bg-ink/90"
          >
            <RotateCcw className="h-4 w-4" /> أعد الامتحان بترتيب جديد
          </button>
        </div>
        {wrong.length > 0 && (
          <div className="space-y-4">
            <h3 className="ar text-lg font-bold">الأخطاء (راجعها)</h3>
            {wrong.map(q => (
              <div key={q.id} className="notebook-card rounded-lg p-4 sm:p-5">
                <p className="en font-semibold leading-relaxed" lang="en">
                  {q.question}
                </p>
                <div className="ar mt-3 space-y-1.5 text-[15px]">
                  <p className="text-brick">
                    <span className="font-bold">إجابتك: </span>
                    {optionLetter(picks[q.id])}. {q.options[picks[q.id]]}
                  </p>
                  <p className="text-teal">
                    <span className="font-bold">الصح: </span>
                    {getCorrectOptionLabel(q)}
                  </p>
                  <p className="text-ink-soft">
                    <span className="font-bold text-ink">الشرح: </span>
                    {q.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const q = order[pos];
  const picked = picks[q.id];
  const answered = picked !== undefined;

  return (
    <div className="notebook-card rounded-xl">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-6">
        <div className="ar-inline text-sm font-semibold text-ink-soft">
          سؤال <span className="font-mono text-ink">{pos + 1}</span> من <span className="font-mono">{order.length}</span>
        </div>
        <div className="ar-inline flex items-center gap-3 text-sm">
          <span className="text-teal">
            صح <span className="font-mono font-semibold">{correctCount}</span>
          </span>
          <span className="text-brick">
            غلط <span className="font-mono font-semibold">{answeredCount - correctCount}</span>
          </span>
        </div>
      </div>
      <div className="h-1 bg-paper-deep">
        <div
          className="h-full bg-saffron transition-all duration-300"
          style={{ width: `${(answeredCount / order.length) * 100}%` }}
        />
      </div>
      <div className="p-4 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <ChapterChip num={q.chapter} />
        </div>
        <p className="en text-base font-semibold leading-relaxed sm:text-lg" lang="en">
          {q.question}
        </p>
        <div className="mt-5 grid gap-2.5" role="radiogroup">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.answer;
            const isPicked = i === picked;
            return (
              <button
                key={opt + i}
                type="button"
                role="radio"
                aria-checked={isPicked}
                disabled={answered}
                onClick={() => setPicks(p => ({ ...p, [q.id]: i }))}
                className={cn(
                  "en group flex items-start gap-3 rounded-lg border px-4 py-3 text-left text-[15px] leading-relaxed transition-all",
                  !answered && "border-rule bg-card hover:-translate-y-px hover:border-ink/40 hover:shadow-sm",
                  answered && isCorrect && "border-teal bg-teal/10 text-ink",
                  answered && isPicked && !isCorrect && "border-brick bg-brick/10 text-ink",
                  answered && !isCorrect && !isPicked && "border-rule bg-card/50 text-ink-soft/80",
                )}
                lang="en"
              >
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-xs font-semibold",
                    answered && isCorrect && "bg-teal text-white",
                    answered && isPicked && !isCorrect && "bg-brick text-white",
                    (!answered || (!isCorrect && !isPicked)) && "bg-paper-deep text-ink",
                  )}
                >
                  {answered && isCorrect ? <Check className="h-3.5 w-3.5" /> : answered && isPicked ? <X className="h-3.5 w-3.5" /> : optionLetter(i)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="reveal mt-5 rounded-lg border border-rule bg-paper/70 p-4">
            <p className="ar-inline text-sm font-bold" style={{ color: picked === q.answer ? "var(--teal)" : "var(--brick)" }}>
              {picked === q.answer ? "إجابة صح، برافو." : "غلط. الإجابة الصح متعلّمة بالأخضر."}
            </p>
            <div className="ar mt-2 text-[15px]">
              <span className="font-bold text-teal">الإجابة الصح:</span>
              <span className="en mt-1 block rounded-md bg-teal/5 px-3 py-2 font-medium" lang="en">
                {getCorrectOptionLabel(q)}
              </span>
            </div>
            <p className="ar mt-1.5 text-[15px] text-ink-soft">
              <span className="font-bold text-ink">الشرح: </span>
              {q.explanation}
            </p>
            <button
              type="button"
              onClick={() => setPos(p => p + 1)}
              className="ar-inline mt-4 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:bg-ink/90"
            >
              {pos + 1 === order.length ? "اعرض النتيجة" : "السؤال اللي بعده"}
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FlashcardDeck({ items }: { items: QAItem[] }) {
  const [seed, setSeed] = useState(0);
  const order = useMemo(() => shuffled(items, seed || undefined), [items, seed]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setPos(0);
    setFlipped(false);
  }, [seed, items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped(f => !f);
      } else if (e.key === "ArrowRight") {
        setFlipped(false);
        setPos(p => Math.min(p + 1, order.length - 1));
      } else if (e.key === "ArrowLeft") {
        setFlipped(false);
        setPos(p => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [order.length]);

  if (order.length === 0) {
    return <p className="ar rounded-lg border border-dashed border-rule p-8 text-center text-ink-soft">مفيش كروت هنا لسه.</p>;
  }

  const card = order[pos];
  const chapter = getChapter(card.chapter)!;

  const go = (d: number) => {
    setFlipped(false);
    setPos(p => Math.max(0, Math.min(p + d, order.length - 1)));
  };

  return (
    <div className="space-y-4">
      <div className="ar-inline flex items-center justify-between text-sm text-ink-soft">
        <span>
          كارت <span className="font-mono font-semibold text-ink">{pos + 1}</span> من{" "}
          <span className="font-mono">{order.length}</span>
        </span>
        <button
          type="button"
          onClick={() => setSeed(s => s + 1 || 0)}
          className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-2.5 py-1.5 hover:border-ink/40"
        >
          <Shuffle className="h-3.5 w-3.5" /> اخلط
        </button>
      </div>

      <div className="flip-scene">
        <button
          type="button"
          onClick={() => setFlipped(f => !f)}
          className="block w-full text-left"
          aria-label={flipped ? "اقلب الكارت للسؤال" : "اقلب الكارت للإجابة"}
        >
          <div className={cn("flip-inner min-h-[320px] sm:min-h-[360px]", flipped && "is-flipped")}>
            {/* front: English question */}
            <div
              className="flip-face flip-front notebook-card flex min-h-[320px] flex-col rounded-xl p-6 sm:min-h-[360px] sm:p-8"
              style={{ borderTop: `5px solid ${chapter.color}` }}
            >
              <div className="flex items-center justify-between">
                <ChapterChip num={card.chapter} />
                <KindTag kind={card.kind} />
              </div>
              <div className="flex flex-1 flex-col justify-center py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Question</p>
                <p className="en mt-3 text-lg font-semibold leading-relaxed sm:text-xl" lang="en">
                  {card.question}
                </p>
              </div>
              <p className="ar-inline flex items-center gap-1.5 text-xs text-ink-soft">
                <Layers className="h-3.5 w-3.5" /> اضغط على الكارت عشان تشوف الإجابة (أو Space)
              </p>
            </div>
            {/* back: Arabic answer */}
            <div
              className="flip-back notebook-card flex min-h-[320px] flex-col rounded-xl p-6 sm:min-h-[360px] sm:p-8"
              style={{ borderTop: `5px solid var(--saffron)` }}
            >
              <div className="flex items-center justify-between">
                <ChapterChip num={card.chapter} />
                <span className="ar-inline text-xs font-semibold text-ink-soft">الإجابة والشرح</span>
              </div>
              <div className="ar flex flex-1 flex-col justify-center py-4 text-[16px]">
                <p>
                  <span className="font-bold text-teal">الإجابة: </span>
                  {card.answer}
                </p>
                <p className="mt-3 text-ink-soft">
                  <span className="font-bold text-ink">الشرح: </span>
                  {card.explanation}
                </p>
              </div>
              <p className="ar-inline text-xs text-ink-soft">اضغط تاني عشان ترجع للسؤال</p>
            </div>
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={pos === 0}
          className="ar-inline inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-3.5 py-2 text-sm font-medium hover:border-ink/40 disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" /> السابق
        </button>
        <button
          type="button"
          onClick={() => setFlipped(f => !f)}
          className="ar-inline rounded-md bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-ink/90 lg:hidden"
        >
          {flipped ? "شوف السؤال" : "اعرض الإجابة"}
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={pos === order.length - 1}
          className="ar-inline inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-3.5 py-2 text-sm font-medium hover:border-ink/40 disabled:opacity-40"
        >
          التالي <ChevronLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
