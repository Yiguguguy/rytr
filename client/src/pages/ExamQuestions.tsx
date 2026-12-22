import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { ExamQuiz } from "@/components/site/ExamQuiz";
import { FilterBar, type ChapterFilterValue, MCQList } from "@/components/site/StudyMCQ";
import { CHAPTERS } from "@/data/chapters";
import { EXAM_CHAPTERS } from "@/data/content";
import type { MCQItem } from "@/data/types";
import { useMemo, useState } from "react";
import { Link } from "wouter";

export default function ExamQuestionsPage() {
  const [chapter, setChapter] = useState<ChapterFilterValue>("all");
  const [search, setSearch] = useState("");
  const [quizItems, setQuizItems] = useState<MCQItem[] | null>(null);
  const filtered = useMemo(() => {
    const selectedChapters = chapter === "all" ? CHAPTERS.map(item => item.num) : [chapter];
    const query = search.trim().toLowerCase();
    return selectedChapters.flatMap(num => EXAM_CHAPTERS[num] ?? []).filter(item => {
      if (!query) return true;
      return [item.question, ...item.options, item.explanation, ...(item.examSources ?? [])].some(text => text.toLowerCase().includes(query));
    });
  }, [chapter, search]);
  const noExamChapter = CHAPTERS.filter(item => (EXAM_CHAPTERS[item.num] ?? []).length === 0);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12">
        <aside className="lg:pt-1"><ChapterRail /></aside>
        <div className="min-w-0">
          <header className="margin-rule pl-5 sm:pl-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">NotebookLM · Exam archive</p>
            <h1 className="ar-inline mt-2 text-3xl font-bold leading-relaxed text-ink sm:text-4xl">أهم أسئلة الفصول الواردة في الامتحان</h1>
            <p className="ar mt-2 max-w-3xl text-[15px] leading-8 text-ink-soft">أسئلة اختيار من متعدد مأخوذة من ملفات الامتحانات الموجودة في NotebookLM، مع مصدر السؤال ونص الاختيار الصحيح بالإنجليزي وشرحه بالعربي. في وضع الحل، الإجابات بتظهر بعد تسليم الامتحان. استبعدت الفصل الرابع، وما ضفتش أسئلة امتحان لفصل مش ظاهر في الأوراق.</p>
          </header>
          {!quizItems && <>
            <div className="ar mt-6 rounded-lg border border-saffron/50 bg-saffron/10 p-4 text-sm leading-7 text-ink">
              <strong>تنبيه عن التغطية:</strong> {noExamChapter.length ? <>لم يظهر سؤال MCQ موثّق من أوراق الامتحان الحالية لـ{noExamChapter.map(item => ` الفصل ${item.num}`).join("،")}. تقدر تراجع أسئلة الفصل من <Link className="underline decoration-saffron decoration-2 underline-offset-4" href="/bank">بنك الأسئلة العام</Link>.</> : "كل الفصول المعروضة لها أسئلة مستخرجة من ملفات الامتحانات."}
            </div>
            <div className="sticky top-16 z-20 -mx-1 bg-paper/95 px-1 py-4 backdrop-blur sm:mx-0">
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
