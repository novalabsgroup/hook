import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, Clock, Coins, Film, Sparkles } from "lucide-react";
import { PIPELINE, STATUS, dayMonth, mediaFor, posts, publishAt, relative, type Post } from "../data";
import { Card, Eyebrow, Sprig, StatusBadge, Tag, cx } from "./ui";

function Thumb({ p, className }: { p: Post; className?: string }) {
  const m = mediaFor(p);
  return (
    <div className={cx("relative overflow-hidden rounded-xl bg-gradient-to-br from-maroon to-ink", className)}>
      {m.kind === "video" && <video src={`${m.urls[0]}#t=2`} muted playsInline preload="metadata" className="h-full w-full object-cover" />}
      {m.kind === "slides" && <img src={m.urls[0]} alt="" className="h-full w-full object-cover" />}
      {m.kind === "none" && <Sprig className="absolute inset-0 m-auto h-1/2 w-1/2 text-olive/40" />}
    </div>
  );
}

export function Overview({ onOpen }: { onOpen: (id: string) => void }) {
  const now = new Date();
  const upcoming = posts.filter((p) => p.status === "scheduled").sort((a, b) => +publishAt(a) - +publishAt(b));
  const next = upcoming[0];
  const count = (s: string) => posts.filter((p) => p.status === s).length;
  const produced = posts.filter((p) => ["scheduled", "published", "review", "ready"].includes(p.status)).length;
  const credits = posts.reduce((s, p) => s + (Number(p.credits) || 0), 0);
  const todos = posts.filter((p) => p.ar_status);
  const weeks = [1, 2, 3, 4].map((w) => {
    const items = posts.filter((p) => p.week === w);
    return { w, items, done: items.filter((p) => ["scheduled", "published"].includes(p.status)).length };
  });

  const kpis = [
    { label: "مجدول على Metricool", value: count("scheduled") + count("published"), of: posts.length, icon: Clock, tone: "text-olive" },
    { label: "انتاج جاهز", value: produced, of: posts.length, icon: Film, tone: "text-gold" },
    { label: "أفكار بانتظار سكريبت", value: count("idea"), of: posts.length, icon: Sparkles, tone: "text-mauve" },
    { label: "كريدت Higgsfield مصروف", value: credits, of: null, icon: Coins, tone: "text-sky-400" },
  ];

  return (
    <div className="grid gap-6">
      {next && (
        <motion.button
          type="button"
          onClick={() => onOpen(next.id)}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-l from-maroon via-[#3d1211] to-ink p-6 text-right text-[#f3ede4] shadow-lift md:p-8"
        >
          <Sprig className="pointer-events-none absolute -left-6 -top-6 h-40 w-40 text-olive/15" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#f3ede4]/70">
                <span className="rounded-full bg-olive/20 px-2 py-0.5 text-olive">المنشور الجاي</span>
                <span className="num">{next.day} {dayMonth(next.date)} · {next.time}</span>
              </div>
              <div className="mt-3 font-display text-2xl leading-snug md:text-3xl">{next.hook}</div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#f3ede4]/80">
                <span className="num rounded-lg bg-white/10 px-2.5 py-1">ينزل {relative(publishAt(next), now)}</span>
                <span>{next.type} · {next.pillar}</span>
                <span className="inline-flex items-center gap-1 text-gold opacity-0 transition group-hover:opacity-100">افتح التفاصيل <ArrowLeft className="h-4 w-4" /></span>
              </div>
            </div>
            <Thumb p={next} className="hidden aspect-[9/16] w-28 ring-1 ring-white/10 md:block" />
          </div>
        </motion.button>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(({ label, value, of, icon: Icon, tone }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
            <Card className="p-4 md:p-5">
              <div className="flex items-center justify-between">
                <Eyebrow>{label}</Eyebrow>
                <Icon className={cx("h-4 w-4", tone)} />
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="num font-display text-4xl">{value}</span>
                {of !== null && <span className="num text-sm text-muted">/ {of}</span>}
              </div>
              {of !== null && (
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-fg/[0.07]">
                  <div className={cx("h-full rounded-full", tone.replace("text-", "bg-"))} style={{ width: `${(value / of) * 100}%` }} />
                </div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">الجدول الجاي</h2>
            <span className="text-xs text-muted">{upcoming.length} منشورات مجدولة</span>
          </div>
          <ol className="mt-4 grid gap-1">
            {upcoming.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => onOpen(p.id)} className="flex w-full items-center gap-4 rounded-xl p-2 text-right transition hover:bg-fg/[0.04]">
                  <Thumb p={p} className="aspect-[9/16] w-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{p.hook}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                      <span className="num">{p.day} {dayMonth(p.date)} · {p.time}</span>
                      <Tag>{p.type}</Tag>
                      {p.ar_keyword && <Tag>رد آلي</Tag>}
                    </div>
                  </div>
                  <span className="num shrink-0 text-xs text-muted">{relative(publishAt(p), now)}</span>
                </button>
              </li>
            ))}
          </ol>
        </Card>

        <div className="grid content-start gap-6">
          <Card className="p-5 md:p-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-gold" />
              <h2 className="text-base font-semibold">مطلوب منك</h2>
            </div>
            <ul className="mt-4 grid gap-3">
              {todos.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => onOpen(p.id)} className="w-full rounded-xl border border-gold/25 bg-gold/[0.06] p-3 text-right transition hover:border-gold/50">
                    <div className="text-sm">فعّل رد ManyChat لكلمة <b className="font-semibold text-gold">«{p.ar_keyword}»</b></div>
                    <div className="num mt-1 text-xs text-muted">{p.ar_status} · {p.day} {dayMonth(p.date)}</div>
                  </button>
                </li>
              ))}
              <li className="rounded-xl border border-line p-3 text-sm">
                اختار مشروع حقيقي من تعليقات ريل الإطلاق للحلقة الأولى
                <div className="mt-1 text-xs text-muted">قبل الأربعاء 11 نوفمبر</div>
              </li>
            </ul>
          </Card>

          <Card className="p-5 md:p-6">
            <h2 className="text-base font-semibold">تقدّم الأسابيع</h2>
            <div className="mt-4 grid gap-4">
              {weeks.map(({ w, items, done }) => (
                <div key={w}>
                  <div className="flex items-center justify-between text-xs">
                    <span>الأسبوع {w} <span className="num text-muted">· {dayMonth(items[0].date)} – {dayMonth(items[items.length - 1].date)}</span></span>
                    <span className="num text-muted">{done}/{items.length}</span>
                  </div>
                  <div className="mt-2 flex gap-1">
                    {items.map((p) => (
                      <span key={p.id} title={`${p.day}: ${STATUS[p.status].label}`} className={cx("h-2 flex-1 rounded-full", STATUS[p.status].dot, p.status === "idea" && "opacity-25")} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {PIPELINE.map((s) => <StatusBadge key={s} status={s} />)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export { Thumb };
