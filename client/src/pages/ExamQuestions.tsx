import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { ExamQuiz } from "@/components/site/ExamQuiz";
import { FilterBar, type ChapterFilterValue, MCQList } from "@/components/site/StudyMCQ";
import { CHAPTERS } from "@/data/chapters";
import { EXAM_CHAPTERS } from "@/data/content";
import type { MCQItem } from "@/data/types";
import { useMemo, useState } from "react";
import { Link } from "wouter";

type ExamSection = "extracted" | "true-false" | "complete" | "archive";

export default function ExamQuestionsPage() {
  const [chapter, setChapter] = useState<ChapterFilterValue>("all");
  const [search, setSearch] = useState("");
  const [section, setSection] = useState<ExamSection>("extracted");
  const [quizItems, setQuizItems] = useState<MCQItem[] | null>(null);
  const selectedChapters = chapter === "all" ? CHAPTERS.map(item => item.num) : [chapter];
  const scopedItems = selectedChapters.flatMap(num => EXAM_CHAPTERS[num] ?? []);
  const sectionItems = scopedItems.filter(item => {
    if (section === "extracted") return item.examFormat === "true-false" || item.examFormat === "complete";
    if (section === "archive") return !item.examFormat;
    return item.examFormat === section;
  });
  const sectionCounts = {
    extracted: scopedItems.filter(item => item.examFormat === "true-false" || item.examFormat === "complete").length,
    "true-false": scopedItems.filter(item => item.examFormat === "true-false").length,
    complete: scopedItems.filter(item => item.examFormat === "complete").length,
    archive: scopedItems.filter(item => !item.examFormat).length,
  };
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return sectionItems.filter(item => {
      if (!query) return true;
      return [item.question, item.originalStem ?? "", ...item.options, item.explanation, ...(item.examSources ?? [])].some(text => text.toLowerCase().includes(query));
    });
  }, [sectionItems, search]);
  const noExamChapter = CHAPTERS.filter(item => (EXAM_CHAPTERS[item.num] ?? []).length === 0);
  const sectionTabs: { id: ExamSection; label: string }[] = [
    { id: "extracted", label: "المستخرج من NotebookLM" },
    { id: "true-false", label: "True / False" },
    { id: "complete", label: "Complete → MCQ" },
    { id: "archive", label: "أرشيف MCQ السابق" },
  ];

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12">
        <aside className="lg:pt-1"><ChapterRail /></aside>
        <div className="min-w-0">
          <header className="margin-rule pl-5 sm:pl-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">NotebookLM · Exam archive</p>
            <h1 className="ar-inline mt-2 text-3xl font-bold leading-relaxed text-ink sm:text-4xl">أهم أسئلة الفصول الواردة في الامتحان</h1>
            <p className="ar mt-2 max-w-3xl text-[15px] leading-8 text-ink-soft">الأسئلة الجديدة المستخرجة من NotebookLM متقسمة لقسمين: True/False زي ما وردت، وComplete مع نص الفراغ الأصلي وأربع اختيارات. أسماء الملفات وأرقام الأسئلة بتظهر تحت كل سؤال. بعض الملفات تجميعات أو ملازم، فعدد المصادر مش بالضرورة عدد امتحانات مستقلة. الفصل الرابع مستبعد.</p>
          </header>
          {!quizItems && <>
            <div className="ar mt-6 rounded-lg border border-saffron/50 bg-saffron/10 p-4 text-sm leading-7 text-ink">
              <strong>تنبيه عن التغطية:</strong> {noExamChapter.length ? <>لا توجد أسئلة ظاهرة حاليًا لـ{noExamChapter.map(item => ` الفصل ${item.num}`).join("،")}. تقدر تراجع أسئلة الفصل من <Link className="underline decoration-saffron decoration-2 underline-offset-4" href="/bank">بنك الأسئلة العام</Link>.</> : "كل الفصول النشطة لها أسئلة في الأرشيف، مع توضيح نوع ومصدر الأسئلة المستخرجة."}
            </div>
            <div className="sticky top-16 z-20 -mx-1 bg-paper/95 px-1 py-4 backdrop-blur sm:mx-0">
              <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="تصنيف أسئلة الامتحان">
                {sectionTabs.map(tab => <button key={tab.id} type="button" aria-pressed={section === tab.id} onClick={() => setSection(tab.id)} className={`ar-inline rounded-full border px-3 py-1.5 text-xs font-medium transition ${section === tab.id ? "border-ink bg-ink text-paper" : "border-rule bg-card text-ink-soft hover:border-ink/40 hover:text-ink"}`}>{tab.label} <span className="font-mono">{sectionCounts[tab.id]}</span></button>)}
              </div>
              <FilterBar chapter={chapter} onChapter={setChapter} search={search} onSearch={setSearch} resultCount={filtered.length} />
            </div>
          </>}
          {quizItems ? (
            <ExamQuiz items={quizItems} onExit={() => setQuizItems(null)} />
          ) : (
            <>
              {filtered.length > 0 && <div className="ar mt-2 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-teal/30 bg-teal/5 p-4">
                <p className="text-sm leading-7 text-ink">عايز تختبر نفسك؟ ابدأ حلّ <strong className="font-mono">{filtered.length}</strong> سؤال الظاهرين بعد اختيار الفصل أو البحث.</p>
                <button type="button" onClick={() => setQuizItems(filtered)} className="shrink-0 rounded-md bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95">ابدأ حل الأسئلة</button>
              </div>}
              <MCQList items={filtered} emptyText="مفيش سؤال امتحان مطابق للبحث ده. جرّب كلمة تانية أو فصل مختلف." />
            </>
          )}
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
