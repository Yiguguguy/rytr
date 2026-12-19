import { ChapterBadge, PageFooter, SiteHeader } from "@/components/site/Shell";
import { CHAPTERS } from "@/data/chapters";
import { chapterStats, TOTALS } from "@/data/content";
import { ArrowLeft, ArrowRight, BookOpenText, Layers, ListChecks } from "lucide-react";
import { Link } from "wouter";

function ChapterRow({ num }: { num: number }) {
  const chapter = CHAPTERS.find(c => c.num === num)!;
  const stats = chapterStats(num);
  const quick = [
    { tab: "qa", label: "Q&A", count: stats.qa, icon: BookOpenText },
    { tab: "quiz", label: "Quiz", count: stats.quiz, icon: ListChecks },
    { tab: "cards", label: "Cards", count: stats.qa, icon: Layers },
  ];
  return (
    <li className="group relative">
      <span
        aria-hidden
        className="absolute inset-y-3 left-0 w-1 rounded-full opacity-40 transition-opacity group-hover:opacity-100"
        style={{ background: chapter.color }}
      />
      <div className="flex flex-col gap-4 py-6 pl-5 sm:pl-7 md:flex-row md:items-center md:gap-8">
        <Link href={`/chapter/${num}`} className="flex flex-1 items-start gap-4 sm:gap-6">
          <ChapterBadge chapter={chapter} size="lg" className="mt-1 shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
              <span className="hl">{chapter.en}</span>
            </p>
            <p className="ar-inline mt-1.5 text-[15px] text-ink-soft">{chapter.ar}</p>
            <p className="ar-inline mt-2 text-xs text-ink-soft">
              <span className="font-mono">{stats.short}</span> مقالي · <span className="font-mono">{stats.matching}</span>{" "}
              تعريفات · <span className="font-mono">{stats.quiz}</span> سؤال امتحان
            </p>
          </div>
        </Link>
        <div className="ar-inline flex flex-wrap items-center gap-2 md:shrink-0" dir="rtl">
          {quick.map(q => (
            <Link
              key={q.tab}
              href={`/chapter/${num}?tab=${q.tab}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-card px-3 py-1.5 text-[13px] font-medium text-ink transition-all hover:-translate-y-px hover:border-ink/40 hover:shadow-sm"
            >
              <q.icon className="h-3.5 w-3.5" style={{ color: chapter.color }} />
              {q.label}
              <span className="font-mono text-[11px] text-ink-soft">{q.count}</span>
            </Link>
          ))}
          <Link
            href={`/chapter/${num}`}
            aria-label={`افتح الفصل ${num}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container">
        <section className="grid gap-10 pt-10 sm:pt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft">
              Information Systems · Exam prep desk
            </p>
            <h1 className="ar-inline mt-5 text-[2.1rem] font-bold leading-[1.45] text-ink sm:text-5xl sm:leading-[1.4]">
              خد الفكرة <span className="hl">بالعربي</span>،
              <br className="hidden sm:block" /> وجاوب <span className="hl">بالإنجليزي</span>.
            </h1>
            <p className="en mt-5 max-w-xl font-display text-lg italic leading-relaxed text-ink-soft" lang="en">
              Questions in English. Answers in Arabic.
            </p>
            <div className="ar-inline mt-8 flex flex-wrap gap-3" dir="rtl">
              <Link
                href="/bank"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
              >
                ادخل على بنك الأسئلة <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/flashcards"
                className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-card px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                راجع بالكروت <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="notebook-card relative rotate-[0.6deg] rounded-lg p-6 sm:p-7">
              <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-2deg] bg-saffron/60" aria-hidden />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">The desk</p>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <dt className="ar-inline text-xs text-ink-soft">فصول</dt>
                  <dd className="font-display text-4xl font-semibold text-ink">6</dd>
                </div>
                <div>
                  <dt className="ar-inline text-xs text-ink-soft">سؤال وشرح</dt>
                  <dd className="font-display text-4xl font-semibold text-ink">{TOTALS.qa}</dd>
                </div>
                <div>
                  <dt className="ar-inline text-xs text-ink-soft">اختيار من متعدد</dt>
                  <dd className="font-display text-4xl font-semibold text-ink">{TOTALS.quiz}</dd>
                </div>
              </dl>
              <p className="ar mt-5 border-t border-rule pt-4 text-sm text-ink-soft">
                كل سؤال بالإنجليزي زي الامتحان بالظبط، والإجابة والشرح بالعربي عشان تفهم الفكرة من أول مرة. فيه امتحان
                لكل فصل بيوضح الإجابة الصح بعد ما تختار، وكروت بتتقلب.
              </p>
            </div>
          </aside>
        </section>

        <section className="mt-16 sm:mt-20" aria-labelledby="chapters-heading">
          <div className="flex items-end justify-between border-b-2 border-ink pb-3">
            <h2 id="chapters-heading" className="ar-inline text-2xl font-bold text-ink sm:text-3xl">
              الفصول الستة
            </h2>
            <span className="font-mono text-xs text-ink-soft">01 — 06</span>
          </div>
          <ol className="divide-y divide-rule">
            {CHAPTERS.map(c => (
              <ChapterRow key={c.num} num={c.num} />
            ))}
          </ol>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
