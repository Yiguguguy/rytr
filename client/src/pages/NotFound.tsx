import { SiteHeader } from "@/components/site/Shell";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link } from "wouter";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/404`;

export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container py-20">
        <div className="margin-rule max-w-xl pl-6">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-ink-soft">404</p>
          <h1 className="ar-inline mt-3 text-3xl font-bold text-ink">الصفحة دي مش موجودة</h1>
          <p className="ar mt-3 text-ink-soft">يمكن الرابط اتغير أو غلط. ارجع للرئيسية وكمّل مذاكرة.</p>
          <Link
            href="/"
            className="ar-inline mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:bg-ink/90"
          >
            الرئيسية <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
