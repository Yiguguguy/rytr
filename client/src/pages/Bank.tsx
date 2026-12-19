import { ChapterRail, PageFooter, SiteHeader } from "@/components/site/Shell";
import { FilterBar, QuestionList, type ChapterFilterValue, type KindFilterValue } from "@/components/site/Study";
import { ALL_QA } from "@/data/content";
import { useMemo, useState } from "react";
import { useSearch } from "wouter";

export default function BankPage() {
  const search = useSearch();
  const initialChapter = Number(new URLSearchParams(search).get("chapter"));
  const [chapter, setChapter] = useState<ChapterFilterValue>(
    initialChapter >= 1 && initialChapter <= 6 ? initialChapter : "all",
  );
  const [kind, setKind] = useState<KindFilterValue>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ALL_QA.filter(item => {
      if (chapter !== "all" && item.chapter !== chapter) return false;
      if (kind !== "all" && item.kind !== kind) return false;
      if (!needle) return true;
      return (
        item.question.toLowerCase().includes(needle) ||
        item.answer.toLowerCase().includes(needle) ||
        item.explanation.toLowerCase().includes(needle)
      );
    });
  }, [chapter, kind, q]);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container grid gap-10 pt-8 lg:grid-cols-[210px_1fr] lg:gap-14 lg:pt-12">
        <aside className="lg:pt-1">
          <ChapterRail current={chapter === "all" ? undefined : chapter} />
        </aside>
        <div className="min-w-0">
          <header className="margin-rule pl-5 sm:pl-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Question bank</p>
            <h1 className="ar-inline mt-2 text-3xl font-bold text-ink sm:text-4xl">
              بنك <span className="hl">الأسئلة</span> كله
            </h1>
            <p className="ar mt-2 max-w-2xl text-[15px] text-ink-soft">
              كل أسئلة الفصول الستة في مكان واحد: السؤال بالإنجليزي، والإجابة والشرح بالعربي. اختار الفصل أو نوع السؤال
              أو دوّر بكلمة.
            </p>
          </header>

          <div className="sticky top-16 z-20 -mx-1 bg-paper/95 px-1 py-4 backdrop-blur sm:mx-0">
            <FilterBar
              chapter={chapter}
              onChapter={setChapter}
              kind={kind}
              onKind={setKind}
              search={q}
              onSearch={setQ}
              resultCount={filtered.length}
            />
          </div>

          <QuestionList items={filtered} emptyText="مفيش أسئلة مطابقة للفلتر ده. جرّب كلمة تانية أو غير الفصل." />
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
