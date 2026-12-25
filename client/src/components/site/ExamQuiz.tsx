import type { MCQItem } from "@/data/types";
import { getExamScore } from "@/lib/examQuiz";
import { getCorrectOptionLabel, optionLetter } from "@/lib/mcqAnswer";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useMemo, useState } from "react";

type SelectionMap = Record<string, number>;

export function ExamQuiz({ items, onExit }: { items: MCQItem[]; onExit: () => void }) {
  const [selections, setSelections] = useState<SelectionMap>({});
  const [position, setPosition] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const score = useMemo(() => getExamScore(items, selections), [items, selections]);
  const current = items[position];

  if (!current) return null;

  const selected = selections[current.id];
  const progress = Math.round(((position + 1) / items.length) * 100);
  const choose = (optionIndex: number) => {
    if (!submitted) setSelections(previous => ({ ...previous, [current.id]: optionIndex }));
  };

  return (
    <section className="space-y-4" aria-label="حل أسئلة الامتحان">
      <div className="notebook-card space-y-4 rounded-lg p-4 sm:p-5">
        <div className="ar-inline flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            <p className="font-semibold text-ink">وضع حلّ الامتحان</p>
            <p className="mt-1 text-ink-soft">السؤال <span className="font-mono font-semibold text-ink">{position + 1}</span> من <span className="font-mono">{items.length}</span> · أجبت عن <span className="font-mono">{score.answered}</span></p>
          </div>
          <button type="button" onClick={onExit} className="rounded-md border border-rule bg-card px-3 py-2 text-xs font-semibold text-ink-soft transition hover:border-ink/40 hover:text-ink">الرجوع للأسئلة</button>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-rule" role="progressbar" aria-valuenow={position + 1} aria-valuemin={1} aria-valuemax={items.length} aria-label="التقدم في الأسئلة">
          <div className="h-full rounded-full bg-saffron transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="ar text-xs leading-6 text-ink-soft">اختار إجابة لكل سؤال، وبعد ما تخلص اضغط «إنهاء وتصحيح» عشان تشوف النتيجة ونص الإجابة الصحيحة مع الشرح بالعربي.</p>
      </div>

      {submitted && (
        <div className="ar rounded-lg border border-teal/40 bg-teal/5 p-4 sm:p-5" role="status" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-bold text-teal">خلصت الامتحان</p>
              <p className="mt-1 text-sm leading-7 text-ink">إجابتك الصحيحة: <strong className="font-mono text-lg">{score.correct} / {score.total}</strong> ({score.total ? Math.round((score.correct / score.total) * 100) : 0}٪). {score.unanswered ? `فيه ${score.unanswered} سؤال من غير إجابة.` : "جاوبت على كل الأسئلة."}</p>
            </div>
            <button type="button" onClick={() => { setSelections({}); setPosition(0); setSubmitted(false); }} className="inline-flex items-center gap-2 rounded-md border border-rule bg-card px-3 py-2 text-sm font-semibold text-ink transition hover:border-ink/40"><RotateCcw className="h-4 w-4" /> ابدأ من جديد</button>
          </div>
        </div>
      )}

      <article className="notebook-card rounded-lg p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {current.examFormat && <span className="ar-inline rounded-full border border-rule bg-card px-2 py-0.5 text-[10px] text-ink-soft">إحالات المصادر: <span className="font-mono">{current.examSources?.length ?? 0}</span></span>}
          {current.examSources?.map(source => <span key={source} className="rounded-full border border-saffron/50 bg-saffron/10 px-2 py-0.5 font-mono text-[10px] text-ink-soft">{source}</span>)}
        </div>
        {current.originalStem && <div className="mb-3 rounded-md border border-rule bg-paper/60 p-3"><p className="ar-inline text-[11px] font-semibold text-ink-soft">Original COMPLETE stem</p><p className="en mt-1 text-sm leading-relaxed text-ink" lang="en">{current.originalStem}</p></div>}
        {current.originalStem && <p className="ar-inline mb-1 text-[11px] font-semibold text-ink-soft">Converted MCQ</p>}
        <h2 className="en text-base font-semibold leading-relaxed text-ink sm:text-lg" lang="en">{current.question}</h2>
        <fieldset className="mt-4 grid gap-2" disabled={submitted}>
          <legend className="sr-only">Choose one answer</legend>
          {current.options.map((option, optionIndex) => {
            const isSelected = selected === optionIndex;
            const isCorrect = current.answer === optionIndex;
            const style = submitted
              ? isCorrect
                ? "border-teal bg-teal/10 text-ink"
                : isSelected
                  ? "border-red-400 bg-red-50 text-ink"
                  : "border-rule bg-card/60 text-ink-soft"
              : isSelected
                ? "border-ink bg-saffron/10 text-ink ring-1 ring-saffron/40"
                : "border-rule bg-card/60 text-ink hover:border-ink/40";
            return (
              <button
                key={`${current.id}-${optionIndex}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => choose(optionIndex)}
                className={`en flex w-full items-start gap-3 rounded-md border px-3 py-3 text-left text-sm leading-relaxed transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:px-4 ${style}`}
                lang="en"
              >
                <span className="flex min-w-6 items-center gap-1 font-mono font-semibold text-ink-soft">
                  {submitted && isCorrect ? <CheckCircle2 className="h-4 w-4 text-teal" /> : submitted && isSelected ? <XCircle className="h-4 w-4 text-red-600" /> : current.examFormat === "true-false" ? null : <span>{optionLetter(optionIndex)}.</span>}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </fieldset>

        {submitted && (
          <div className="reveal ar mt-4 rounded-md border border-rule bg-paper/70 p-4 text-[15px] leading-7" role="status">
            <p><span className="font-bold text-teal">الإجابة الصحيحة: </span><span className="en font-semibold text-ink" lang="en">{getCorrectOptionLabel(current)}</span></p>
            {!((current.explanation ?? "").trim()) ? null : <p className="mt-2"><span className="font-bold text-ink">الشرح: </span>{current.explanation}</p>}
          </div>
        )}
      </article>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => setPosition(value => Math.max(0, value - 1))} disabled={position === 0} className="ar-inline inline-flex items-center gap-2 rounded-md border border-rule bg-card px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40"><ArrowRight className="h-4 w-4" /> السابق</button>
        <p className="ar text-xs text-ink-soft">{submitted ? "راجع إجابتك والشرح لكل سؤال" : selected === undefined ? "لسه ما اخترتش إجابة للسؤال ده" : "تم اختيار إجابة"}</p>
        {position < items.length - 1 ? (
          <button type="button" onClick={() => setPosition(value => Math.min(items.length - 1, value + 1))} className="ar-inline inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink/90">التالي <ArrowLeft className="h-4 w-4" /></button>
        ) : submitted ? (
          <button type="button" onClick={onExit} className="ar-inline rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink/90">إنهاء المراجعة</button>
        ) : (
          <button type="button" onClick={() => setSubmitted(true)} className="ar-inline rounded-md bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95">إنهاء وتصحيح</button>
        )}
      </div>
    </section>
  );
}
