import { useEffect, useMemo, useState } from "react";
import { posts, type Status } from "./data";
import { Overview } from "./components/Overview";
import { PostDrawer } from "./components/PostDrawer";
import { MobileNav, Sidebar, Topbar, type View } from "./components/Shell";
import { BoardView, CalendarView, LibraryView } from "./components/Views";
import { ToastProvider, cx } from "./components/ui";
import { VoiceStudio } from "./voice/VoiceStudio";

const TITLES: Record<View, [string, string]> = {
  overview: ["نظرة عامة", "وين وصلنا بخطة الـ30 يوم، وشو الجاي، وشو مطلوب منك"],
  calendar: ["التقويم", "كل منشور بيومه، ملوّن حسب الركيزة"],
  board: ["مراحل الإنتاج", "من الفكرة لحد النشر"],
  library: ["المكتبة", "الفيديوهات والكاروسيلات الجاهزة"],
  voice: ["استوديو الصوت", "عدّل صوتك بإيدك: شغّل وطفّي كل طبقة، اسمع النتيجة فوراً، وصدّر لما يعجبك"],
};

const readPref = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
};

export default function App() {
  const [view, setView] = useState<View>(() => readPref("nova.view", "overview"));
  const [dark, setDark] = useState<boolean>(() => readPref("nova.dark", true));
  const [query, setQuery] = useState("");
  const [week, setWeek] = useState<number | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("nova.dark", JSON.stringify(dark)); } catch { /* private mode */ }
  }, [dark]);
  useEffect(() => {
    try { localStorage.setItem("nova.view", JSON.stringify(view)); } catch { /* private mode */ }
  }, [view]);

  const items = useMemo(() => {
    const q = query.trim();
    return posts.filter((p) =>
      (week === "all" || p.week === week) &&
      (!q || [p.hook, p.caption, p.idea, p.ar_keyword, p.script].some((f) => f.includes(q))),
    );
  }, [query, week]);

  const open = posts.find((p) => p.id === openId) ?? null;
  const [title, subtitle] = TITLES[view];
  const counts = (s: Status) => posts.filter((p) => p.status === s).length;

  const weekFilter = view !== "overview" && view !== "voice" && (
    <div className="flex rounded-xl border border-line bg-panel p-1 text-xs">
      {(["all", 1, 2, 3, 4] as const).map((w) => (
        <button key={w} type="button" onClick={() => setWeek(w)} className={cx("rounded-lg px-3 py-1.5 transition", week === w ? "bg-raised text-fg shadow-soft" : "text-muted hover:text-fg")}>
          {w === "all" ? "الكل" : `أسبوع ${w}`}
        </button>
      ))}
    </div>
  );

  return (
    <ToastProvider>
      <div className="grain flex min-h-screen">
        <Sidebar view={view} onView={setView} />
        <main className="relative z-[1] min-w-0 flex-1 px-4 pb-24 pt-8 sm:px-6 lg:px-10 lg:pb-12">
          <div className="mx-auto grid max-w-[1400px] gap-8">
            <Topbar title={title} subtitle={subtitle} query={query} onQuery={setQuery} dark={dark} onTheme={() => setDark(!dark)} right={weekFilter} />
            {view === "overview" && <Overview onOpen={setOpenId} />}
            {view === "calendar" && <CalendarView items={items} onOpen={setOpenId} />}
            {view === "board" && <BoardView items={items} onOpen={setOpenId} />}
            {view === "library" && <LibraryView items={items} onOpen={setOpenId} />}
            {view === "voice" && <VoiceStudio />}
            <footer className="num text-center text-xs text-muted">
              {posts.length} منشور بالخطة · {counts("scheduled")} مجدول · البيانات من content/posts.json
            </footer>
          </div>
        </main>
        <MobileNav view={view} onView={setView} />
        <PostDrawer post={open} onClose={() => setOpenId(null)} />
      </div>
    </ToastProvider>
  );
}
