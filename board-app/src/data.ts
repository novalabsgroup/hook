// Content plan data: content/posts.json (built by tools/build_board_data.py). Vite hot-reloads it.
import raw from "../../content/posts.json";

export type Post = {
  id: string;
  n: number;
  week: number;
  date: string;
  day: string;
  time: string;
  type: string;
  format: string;
  pillar: string;
  status: Status;
  hook: string;
  idea: string;
  cta: string;
  script: string;
  caption: string;
  hashtags: string;
  first_comment: string;
  ar_keyword: string;
  ar_reply: string;
  ar_dm: string;
  ar_status: string;
  duration: string;
  cover: string;
  ai_label: string;
  metricool_id: string;
  file: string;
  credits: string;
  notes: string;
};

export type Status = "published" | "scheduled" | "review" | "ready" | "script" | "idea";

export const STATUS: Record<Status, { label: string; tone: string; dot: string }> = {
  published: { label: "منشور", tone: "text-emerald-500 bg-emerald-500/10 ring-emerald-500/25", dot: "bg-emerald-500" },
  scheduled: { label: "مجدول", tone: "text-olive bg-olive/10 ring-olive/30", dot: "bg-olive" },
  review: { label: "للمراجعة", tone: "text-gold bg-gold/10 ring-gold/30", dot: "bg-gold" },
  ready: { label: "جاهز", tone: "text-sky-400 bg-sky-400/10 ring-sky-400/25", dot: "bg-sky-400" },
  script: { label: "سكريبت", tone: "text-mauve bg-mauve/10 ring-mauve/30", dot: "bg-mauve" },
  idea: { label: "فكرة", tone: "text-muted bg-muted/10 ring-muted/20", dot: "bg-muted" },
};

export const PIPELINE: Status[] = ["idea", "script", "review", "scheduled", "published"];

export const PILLAR_COLOR: Record<string, string> = {
  "تشريح": "#B8B441",
  "قبل وبعد": "#D8A528",
  "السلسلة": "#A33A36",
  "كواليس": "#B7AAB1",
  "عرض": "#5FA8D3",
};

/** Publish moment in Riyadh/Istanbul time (UTC+3). */
export const publishAt = (p: Post) => new Date(`${p.date}T${p.time || "10:00"}:00+03:00`);

/** A scheduled post whose time has passed is treated as published. */
export const effectiveStatus = (p: Post, now = new Date()): Status =>
  p.status === "scheduled" && publishAt(p) <= now ? "published" : p.status;

export const posts: Post[] = (raw as Post[]).map((p) => ({ ...p, status: effectiveStatus(p) }));

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ar-EG-u-nu-latn", { timeZone: "UTC", ...opts });
export const dayMonth = (iso: string) => fmt({ day: "numeric", month: "long" }).format(new Date(`${iso}T00:00:00Z`));
export const monthName = (iso: string) => fmt({ month: "long" }).format(new Date(`${iso}T00:00:00Z`));

/** Media served by the dev server under /media/video (see vite.config.ts). */
export const mediaFor = (p: Post): { kind: "video" | "slides" | "none"; urls: string[] } => {
  if (!p.file) return { kind: "none", urls: [] };
  if (p.file.endsWith(".mp4")) return { kind: "video", urls: [`/media/${p.file}`] };
  const m = p.file.match(/^(.*)slide-1\.\.(\d+)\.png$/);
  if (m) return { kind: "slides", urls: Array.from({ length: Number(m[2]) }, (_, i) => `/media/${m[1]}slide-${i + 1}.png`) };
  return { kind: "none", urls: [] };
};

export const relative = (d: Date, now = new Date()) => {
  const mins = Math.round((d.getTime() - now.getTime()) / 60000);
  const abs = Math.abs(mins);
  const unit = abs < 60 ? `${abs} دقيقة` : abs < 60 * 48 ? `${Math.round(abs / 60)} ساعة` : `${Math.round(abs / 1440)} يوم`;
  return mins >= 0 ? `بعد ${unit}` : `من ${unit}`;
};
