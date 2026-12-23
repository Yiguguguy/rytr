import { MCQList } from "@/components/site/StudyMCQ";
import { PageFooter, SiteHeader } from "@/components/site/Shell";
import { QuizRunner } from "@/components/site/Study";
import { DATA_PREPROCESSING_SECTIONS } from "@/data/preprocessing";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";

export default function DataPreprocessingPage() {
  const [search, setSearch] = useState("");
  const [isQuiz, setIsQuiz] = useState(false);
  const query = search.trim().toLowerCase();
  const visibleSections = useMemo(() => DATA_PREPROCESSING_SECTIONS.map(section => ({
    ...section,
    questions: section.questions.filter(item => !query || [item.question, ...item.options, item.explanation].some(text => text.toLowerCase().includes(query)))
  })).filter(section => section.questions.length > 0), [query]);
  const visibleQuestions = useMemo(() => visibleSections.flatMap(section => section.questions), [visibleSections]);

  return <div className="min-h-screen">
    <SiteHeader />
    <main className="container max-w-5xl pt-8 sm:pt-12">
      <header className="margin-rule pl-5 sm:pl-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Practice PDF · Conceptual exam-style MCQs</p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">Data Preprocessing</h1>
        <p className="ar mt-3 max-w-3xl text-[15px] leading-7 text-ink-soft">تدرّب على أسئلة مفاهيمية بأسلوب امتحاني، مبنية على خطوات وطرق ملف practice_pre.pdf مش على حساب النتائج أو حفظ أرقامها. الأسئلة والاختيارات والإجابة الصحيحة بالإنجليزي، والشرح بالعربي. المجموعة دي مستقلة عن فلاتر الفصول وبنك أسئلة الامتحانات.</p>
      </header>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rule bg-card/70 p-3 sm:p-4">
        <label className="relative min-w-[min(100%,260px)] flex-1">
          <span className="sr-only">ابحث في أسئلة Data Preprocessing</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input type="search" value={search} onChange={event => { setSearch(event.target.value); setIsQuiz(false); }} placeholder="ابحث في الأسئلة… (English or عربي)" className="en h-10 w-full rounded-md border border-rule bg-card pl-9 pr-3 text-sm outline-none transition-shadow placeholder:text-ink-soft/70 focus:border-ink/40 focus:ring-2 focus:ring-saffron/50" />
        </label>
        <div className="ar-inline flex items-center gap-3">
          <span className="text-xs text-ink-soft"><span className="font-mono font-semibold text-ink">{visibleQuestions.length}</span> سؤال ظاهر</span>
          <button type="button" disabled={!visibleQuestions.length} onClick={() => setIsQuiz(value => !value)} className="rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-40">{isQuiz ? "رجوع للأسئلة" : `ابدأ الاختبار (${visibleQuestions.length})`}</button>
        </div>
      </div>

      <section className="mt-6" aria-label="أسئلة Data Preprocessing">
        {isQuiz ? <div className="space-y-4"><button type="button" onClick={() => setIsQuiz(false)} className="ar-inline inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink"><ArrowRight className="h-4 w-4" /> رجوع لبنك الأسئلة</button><QuizRunner key={visibleQuestions.map(item => item.id).join("-")} items={visibleQuestions} /></div>
          : visibleSections.length ? <div className="space-y-10">{visibleSections.map(section => <section key={section.id} aria-labelledby={`${section.id}-title`}><div className="mb-4 border-b border-rule pb-2"><h2 id={`${section.id}-title`} className="font-display text-xl font-semibold text-ink">{section.title}</h2><p className="ar mt-1 text-sm text-ink-soft">{section.titleAr}</p></div><MCQList items={section.questions} showIndex={false} /></section>)}</div>
          : <p className="ar rounded-lg border border-dashed border-rule bg-card/50 p-10 text-center text-ink-soft">مفيش أسئلة مطابقة للبحث ده.</p>}
      </section>
    </main>
    <PageFooter />
  </div>;
}
