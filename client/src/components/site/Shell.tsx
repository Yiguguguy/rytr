import { getChapter, type Chapter } from "@/data/chapters";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "wouter";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/icon.png"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 rounded-lg shadow-[0_2px_0_#f4b400]"
      />
      <span className="leading-none">
        <span className="block font-display text-[1.15rem] font-semibold italic tracking-tight text-ink">
          Study Hub
        </span>
        <span className="ar-inline mt-0.5 block text-[11px] font-medium text-ink-soft">نظم المعلومات</span>
      </span>
    </span>
  );
}

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/bank", label: "بنك الأسئلة" },
  { href: "/flashcards", label: "الكروت" },
];

function isActive(location: string, href: string) {
  if (href === "/") return location === "/";
  return location === href || location.startsWith(href + "/");
}

export function SiteHeader() {
  const [location] = useLocation();
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Study Hub — الرئيسية">
          <Logo />
        </Link>
        <nav className="ar-inline flex items-center gap-1 text-sm font-medium sm:gap-2">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2.5 py-1.5 transition-colors sm:px-3",
                isActive(location, item.href) ? "text-ink" : "text-ink-soft hover:text-ink",
              )}
            >
              <span className="hl">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function ChapterBadge({
  chapter,
  size = "md",
  className,
}: {
  chapter: Chapter;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-7 min-w-7 px-1 text-[11px]",
    md: "h-10 min-w-10 px-1.5 text-sm",
    lg: "h-14 min-w-14 px-2 text-xl",
  } as const;
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex items-center justify-center rounded-md border-2 font-mono font-semibold",
        sizes[size],
        className,
      )}
      style={{ borderColor: chapter.color, color: chapter.color, background: `${chapter.color}12` }}
    >
      {String(chapter.num).padStart(2, "0")}
      <span className="absolute inset-x-1 -bottom-[3px] h-[3px] rounded-full bg-saffron" />
    </span>
  );
}

export function KindTag({ kind }: { kind: "short" | "matching" }) {
  return (
    <span
      className={cn(
        "ar-inline rounded-full border px-2 py-0.5 text-[11px] font-medium",
        kind === "short"
          ? "border-teal/30 bg-teal/10 text-teal"
          : "border-chart-5/30 bg-chart-5/10 text-chart-5",
      )}
    >
      {kind === "short" ? "سؤال مقالي" : "تعريف / Matching"}
    </span>
  );
}

export function ChapterChip({ num }: { num: number }) {
  const chapter = getChapter(num);
  if (!chapter) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
      <span className="h-2 w-2 rounded-full" style={{ background: chapter.color }} />
      <span className="font-mono">Ch.{num}</span>
    </span>
  );
}

export function ChapterRail({ current }: { current?: number }) {
  return (
    <nav aria-label="الفصول" className="hidden lg:block">
      <p className="ar-inline mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
        Chapters
      </p>
      <ol className="space-y-1.5">
        {Array.from({ length: 6 }, (_, i) => i + 1).map(num => {
          const chapter = getChapter(num)!;
          const active = current === num;
          return (
            <li key={num}>
              <Link
                href={`/chapter/${num}`}
                className={cn(
                  "group flex items-center gap-3 rounded-md py-1.5 pl-1 pr-2 transition-colors",
                  active ? "bg-card shadow-[inset_0_0_0_1px_var(--rule)]" : "hover:bg-card/60",
                )}
                style={active ? { boxShadow: `inset 3px 0 0 ${chapter.color}` } : undefined}
              >
                <ChapterBadge chapter={chapter} size="sm" />
                <span className="ar-inline text-[13px] leading-snug text-ink-soft group-hover:text-ink">
                  {chapter.shortAr}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 border-t border-rule pt-4">
        <Link href="/bank" className="ar-inline text-[13px] text-ink-soft hover:text-ink">
          <span className="hl">بنك الأسئلة كله</span>
        </Link>
        <br />
        <Link href="/flashcards" className="ar-inline mt-1 inline-block text-[13px] text-ink-soft hover:text-ink">
          <span className="hl">كل الكروت</span>
        </Link>
      </div>
    </nav>
  );
}

export function PageFooter() {
  return (
    <footer className="mt-20 border-t border-rule">
      <div className="container flex flex-col gap-2 py-8 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p className="ar-inline">الأسئلة بالإنجليزي زي الامتحان، والإجابات والشرح بالعربي.</p>
        <p className="font-mono">Information Systems · Chapters 1–6</p>
      </div>
    </footer>
  );
}

export type ChapterTab = "qa" | "quiz" | "cards";

export const TAB_LABEL: Record<ChapterTab, { ar: string; en: string }> = {
  qa: { ar: "بنك الأسئلة", en: "Q&A Bank" },
  quiz: { ar: "الامتحان", en: "Quiz" },
  cards: { ar: "الكروت", en: "Flashcards" },
};
