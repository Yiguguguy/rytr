import { ChapterBadge, ChapterRail, PageFooter, SiteHeader, TAB_LABEL, type ChapterTab } from "@/components/site/Shell";
import {
  FilterBar,
  FlashcardDeck,
  QuestionList,
  QuizRunner,
  type KindFilterValue,
} from "@/components/site/Study";
import { getChapter } from "@/data/chapters";
import { chapterStats, MCQ_BY_CHAPTER, QA_BY_CHAPTER } from "@/data/content";
import NotFound from "@/pages/NotFound";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "wouter";

const TABS: ChapterTab[] = ["qa", "quiz", "cards"];

export default function ChapterPage() {
  const params = useParams<{ id: string }>();
  const num = Number(params.id);
  const chapter = getChapter(num);
  const [searchParams, setSearchParams] = useSearchParams();

  const [kind, setKind] = useState<KindFilterValue>("all");
  const [q, setQ] = useState("");

  const qa = QA_BY_CHAPTER[num] ?? [];
  const quiz = MCQ_BY_CHAPTER[num] ?? [];

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return qa.filter(item => {
      if (kind !== "all" && item.kind !== kind) return false;
      if (!needle) return true;
      return (
        item.question.toLowerCase().includes(needle) ||
        item.answer.toLowerCase().includes(needle) ||
        item.explanation.toLowerCase().includes(needle)
      );
    });
  }, [qa, kind, q]);

  if (!chapter) return <NotFound />;

  const stats = chapterStats(num);
  const rawTab = searchParams.get("tab") as ChapterTab | null;
  const tab: ChapterTab = rawTab && TABS.includes(rawTab) ? rawTab : "qa";
  const setTab = (t: ChapterTab) => {
    setSearchParams(
      prev => {
        const next = new URLSearchParams(prev);
        next.set("tab", t);
        return next;
      },
      { replace: true },
    );
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12">
        <aside className="lg:pt-1">
          <ChapterRail current={num} />
        </aside>

        <div className="min-w-0">
          <header className="margin-rule pl-5 sm:pl-7">
            <div className="flex items-start gap-4 sm:gap-5">
              <ChapterBadge chapter={chapter} size="lg" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: chapter.color }}>
                  Chapter {num}
                </p>
                <h1 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-[2rem]">{chapter.en}</h1>
                <p className="ar-inline mt-1 text-lg text-ink-soft">{chapter.ar}</p>
              </div>
            </div>
            <div className="ar mt-5">
              <p className="ar-inline mb-2 text-xs font-bold uppercase tracking-wider text-ink-soft">أهم حاجات في الامتحان</p>
              <ul className="flex flex-wrap gap-2" dir="rtl">
                {chapter.focus.map(f => (
                  <li
                    key={f}
                    className="ar-inline rounded-full border border-dashed px-3 py-1 text-[13px]"
                    style={{ borderColor: `${chapter.color}66`, color: chapter.color, background: `${chapter.color}0d` }}
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* index tabs */}
          <div role="tablist" className="mt-10 flex gap-1 border-b border-rule" aria-label="نوع المحتوى">
            {TABS.map(t => {
              const active = tab === t;
              const count = t === "quiz" ? stats.quiz : stats.qa;
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t)}
                  className={cn(
                    "ar-inline relative -mb-px rounded-t-lg border border-b-0 px-3.5 py-2.5 text-sm font-semibold transition-colors sm:px-5",
                    active
                      ? "border-rule bg-card text-ink"
                      : "border-transparent bg-transparent text-ink-soft hover:bg-card/60 hover:text-ink",
                  )}
                >
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-2 top-0 h-[3px] rounded-b-full"
                      style={{ background: chapter.color }}
                    />
                  )}
                  {TAB_LABEL[t].ar}
                  <span className="ms-1.5 font-mono text-[11px] font-normal text-ink-soft">{count}</span>
                </button>
              );
            })}
          </div>

          <section className="pt-6" role="tabpanel">
            {tab === "qa" && (
              <div className="space-y-5">
                <FilterBar
                  chapter={num}
                  onChapter={() => undefined}
                  kind={kind}
                  onKind={setKind}
                  search={q}
                  onSearch={setQ}
                  resultCount={filtered.length}
                />
                <QuestionList items={filtered} />
              </div>
            )}
            {tab === "quiz" && (
              <div className="space-y-4">
                <p className="ar text-sm text-ink-soft">
                  اختار إجابة من A أو B أو C أو D، وهتلاقي الإجابة الصح متعلمة بالأخضر وشرحها بالعربي على طول.
                </p>
                <QuizRunner key={`quiz-${num}`} items={quiz} />
              </div>
            )}
            {tab === "cards" && (
              <div className="space-y-4">
                <p className="ar text-sm text-ink-soft">الكارت بيعرض السؤال بالإنجليزي الأول، ولو ضغطت عليه بيتقلب ويظهرلك الإجابة والشرح بالعربي.</p>
                <FlashcardDeck key={`cards-${num}`} items={qa} />
              </div>
            )}
          </section>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
