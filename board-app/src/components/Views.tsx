import { Play } from "lucide-react";
import { PILLAR_COLOR, PIPELINE, STATUS, dayMonth, mediaFor, type Post } from "../data";
import { Thumb } from "./Overview";
import { Card, StatusBadge, Tag, cx } from "./ui";

const WEEKDAYS = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

// ---------- calendar: Saturday-first weeks covering the plan ----------
export function CalendarView({ items, onOpen }: { items: Post[]; onOpen: (id: string) => void }) {
  if (!items.length) return <Empty />;
  const byDate = new Map(items.map((p) => [p.date, p]));
  const first = new Date(`${items[0].date}T00:00:00Z`);
  const start = new Date(first);
  start.setUTCDate(first.getUTCDate() - ((first.getUTCDay() + 1) % 7)); // back to Saturday
  const last = new Date(`${items[items.length - 1].date}T00:00:00Z`);
  const days: Date[] = [];
  for (const d = new Date(start); d <= last || days.length % 7; d.setUTCDate(d.getUTCDate() + 1)) days.push(new Date(d));
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <div className="min-w-[860px]">
          <div className="grid grid-cols-7 border-b border-line/70 bg-raised/40">
            {WEEKDAYS.map((d) => <div key={d} className="px-3 py-2.5 text-xs text-muted">{d}</div>)}
          </div>
          <div className="grid grid-cols-7">
            {days.map((d) => {
              const iso = d.toISOString().slice(0, 10);
              const p = byDate.get(iso);
              const off = d.getUTCDay() === 5 || d.getUTCDay() === 1; // Friday & Monday: no posts in the plan
              return (
                <div key={iso} className={cx("min-h-[132px] border-b border-l border-line/50 p-2", off && "bg-fg/[0.015]")}>
                  <div className={cx("num mb-1.5 flex h-6 w-6 items-center justify-center rounded-full text-xs", iso === todayIso ? "bg-accent text-bg" : "text-muted")}>{d.getUTCDate()}</div>
                  {p && (
                    <button
                      type="button"
                      onClick={() => onOpen(p.id)}
                      className="group w-full rounded-xl border border-line/70 bg-raised p-2 text-right transition hover:-translate-y-0.5 hover:shadow-soft"
                      style={{ borderInlineStartColor: PILLAR_COLOR[p.pillar] ?? undefined, borderInlineStartWidth: 3 }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <StatusBadge status={p.status} />
                        <span className="num text-[10px] text-muted">{p.time}</span>
                      </div>
                      <div className="mt-1.5 line-clamp-3 text-[12px] leading-snug">{p.hook}</div>
                      <div className="mt-1.5 text-[10px] text-muted">{p.type} · {p.pillar}</div>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 border-t border-line/70 px-4 py-3 text-xs text-muted">
        {Object.entries(PILLAR_COLOR).map(([name, c]) => (
          <span key={name} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />{name}</span>
        ))}
      </div>
    </Card>
  );
}

// ---------- production board ----------
export function BoardView({ items, onOpen }: { items: Post[]; onOpen: (id: string) => void }) {
  return (
    <div className="overflow-x-auto pb-2 scrollbar-thin">
      <div className="grid min-w-[1000px] grid-cols-5 gap-4">
        {PIPELINE.map((s) => {
          const col = items.filter((p) => p.status === s);
          return (
            <div key={s} className="rounded-2xl border border-line/60 bg-panel/60 p-3">
              <div className="flex items-center justify-between px-1 pb-3">
                <StatusBadge status={s} size="md" />
                <span className="num text-xs text-muted">{col.length}</span>
              </div>
              <div className="grid gap-2.5">
                {col.map((p) => (
                  <button key={p.id} type="button" onClick={() => onOpen(p.id)} className="rounded-xl border border-line/70 bg-raised p-3 text-right shadow-soft transition hover:-translate-y-0.5 hover:border-accent/40">
                    <div className="num text-[11px] text-muted">{p.day} {dayMonth(p.date)}</div>
                    <div className="mt-1 line-clamp-3 text-[13px] font-medium leading-snug">{p.hook}</div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Tag>{p.type}</Tag>
                      <Tag>{p.pillar}</Tag>
                      {p.ar_keyword && <Tag>رد آلي</Tag>}
                    </div>
                  </button>
                ))}
                {!col.length && <div className="rounded-xl border border-dashed border-line p-4 text-center text-xs text-muted">فاضي</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- media library ----------
export function LibraryView({ items, onOpen }: { items: Post[]; onOpen: (id: string) => void }) {
  const withMedia = items.filter((p) => mediaFor(p).kind !== "none");
  if (!withMedia.length) return <Empty text="ما في فيديوهات جاهزة بهالفلتر" />;
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {withMedia.map((p) => (
        <button key={p.id} type="button" onClick={() => onOpen(p.id)} className="group text-right">
          <div className="relative">
            <Thumb p={p} className="aspect-[9/16] w-full shadow-soft ring-1 ring-line/60 transition group-hover:-translate-y-1 group-hover:shadow-lift" />
            <span className="absolute inset-0 m-auto grid h-12 w-12 place-items-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
              <Play className="h-5 w-5" />
            </span>
            <span className="absolute right-2 top-2"><StatusBadge status={p.status} /></span>
          </div>
          <div className="mt-2 line-clamp-2 text-sm font-medium">{p.hook}</div>
          <div className="num mt-0.5 text-xs text-muted">{p.day} {dayMonth(p.date)} · {p.duration}</div>
        </button>
      ))}
    </div>
  );
}

function Empty({ text = "ما في نتائج" }: { text?: string }) {
  return <Card className="p-10 text-center text-sm text-muted">{text}</Card>;
}

export const statusLabel = (s: keyof typeof STATUS) => STATUS[s].label;
