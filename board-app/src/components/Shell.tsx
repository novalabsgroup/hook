import type { ReactNode } from "react";
import { AudioLines, CalendarDays, Columns3, Film, LayoutDashboard, Moon, Search, Sun } from "lucide-react";
import { cx, Sprig } from "./ui";

export type View = "overview" | "calendar" | "board" | "library" | "voice";

const NAV: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "نظرة عامة", icon: LayoutDashboard },
  { id: "calendar", label: "التقويم", icon: CalendarDays },
  { id: "board", label: "مراحل الإنتاج", icon: Columns3 },
  { id: "library", label: "المكتبة", icon: Film },
  { id: "voice", label: "استوديو الصوت", icon: AudioLines },
];

export function Sidebar({ view, onView }: { view: View; onView: (v: View) => void }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l border-line/70 bg-panel/60 px-4 py-6 backdrop-blur lg:flex">
      <div className="flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-maroon text-olive shadow-soft">
          <Sprig className="h-6 w-6" />
        </div>
        <div className="leading-tight">
          <div className="font-display text-lg">Nova Studio</div>
          <div className="text-[11px] text-muted" dir="ltr">@salahhammal1</div>
        </div>
      </div>

      <nav className="mt-10 grid gap-1">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onView(id)}
            className={cx(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent",
              view === id ? "bg-fg/[0.07] text-fg" : "text-muted hover:bg-fg/[0.04] hover:text-fg",
            )}
          >
            <Icon className={cx("h-[18px] w-[18px]", view === id && "text-accent")} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-line/70 bg-raised/60 p-4">
        <div className="text-[11px] text-muted">الاتصالات</div>
        <ul className="mt-2 grid gap-1.5 text-xs">
          {[["Metricool", "جدولة النشر"], ["ElevenLabs", "صوت خالد"], ["Higgsfield", "الصور"], ["ManyChat", "الرد الآلي"]].map(([name, what]) => (
            <li key={name} className="flex items-center justify-between">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-olive" />{name}</span>
              <span className="text-muted">{what}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export function MobileNav({ view, onView }: { view: View; onView: (v: View) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-panel/95 backdrop-blur lg:hidden">
      {NAV.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" onClick={() => onView(id)} className={cx("flex flex-col items-center gap-1 py-2.5 text-[11px]", view === id ? "text-accent" : "text-muted")}>
          <Icon className="h-5 w-5" />
          {label}
        </button>
      ))}
    </nav>
  );
}

export function Topbar({ title, subtitle, query, onQuery, dark, onTheme, right }: {
  title: string;
  subtitle: string;
  query: string;
  onQuery: (q: string) => void;
  dark: boolean;
  onTheme: () => void;
  right?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        {right}
        <label className="relative">
          <span className="sr-only">بحث بالمنشورات</span>
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="دوّر بهوك، كابشن، أو كلمة رد آلي"
            className="w-64 max-w-[60vw] rounded-xl border border-line bg-panel py-2 pr-9 pl-3 text-sm placeholder:text-muted/70 focus:border-accent/60 focus:outline-none"
          />
        </label>
        <button
          type="button"
          onClick={onTheme}
          aria-label={dark ? "الوضع الفاتح" : "الوضع الغامق"}
          className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel text-muted hover:text-fg"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
