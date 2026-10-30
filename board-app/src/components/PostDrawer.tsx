import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, Send, X } from "lucide-react";
import { PILLAR_COLOR, dayMonth, mediaFor, publishAt, relative, type Post } from "../data";
import { CopyButton, Eyebrow, Sprig, StatusBadge, Tag, cx } from "./ui";

type Tab = "script" | "caption" | "reply" | "publish";

function Media({ p }: { p: Post }) {
  const m = mediaFor(p);
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [p.id]);
  if (m.kind === "video") {
    return <video key={m.urls[0]} src={m.urls[0]} controls playsInline className="aspect-[9/16] w-full rounded-2xl bg-black object-cover" />;
  }
  if (m.kind === "slides") {
    return (
      <div className="relative">
        <img src={m.urls[i]} alt={`سلايد ${i + 1}`} className="aspect-[4/5] w-full rounded-2xl object-cover" />
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
          <button type="button" aria-label="السابق" onClick={() => setI((i - 1 + m.urls.length) % m.urls.length)} className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur"><ChevronRight className="h-4 w-4" /></button>
          <span className="num rounded-full bg-black/50 px-2.5 py-1 text-xs text-white backdrop-blur">{i + 1} / {m.urls.length}</span>
          <button type="button" aria-label="التالي" onClick={() => setI((i + 1) % m.urls.length)} className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white backdrop-blur"><ChevronLeft className="h-4 w-4" /></button>
        </div>
      </div>
    );
  }
  return (
    <div className="grid aspect-[9/16] w-full place-items-center rounded-2xl bg-gradient-to-br from-maroon to-ink text-center text-[#f3ede4]/80">
      <div className="grid justify-items-center gap-3 p-6">
        <Sprig className="h-14 w-14 text-olive/60" />
        <div className="text-sm">لسا ما انعمل الفيديو</div>
        <div className="text-xs opacity-70">قلّ لـClaude: «اكتبلي ريل {p.day} {dayMonth(p.date)}»</div>
      </div>
    </div>
  );
}

function Block({ title, text, copy, mono }: { title: string; text: string; copy?: string; mono?: boolean }) {
  if (!text) return null;
  return (
    <section className="grid gap-2">
      <div className="flex items-center justify-between">
        <Eyebrow>{title}</Eyebrow>
        {copy !== undefined && <CopyButton text={copy || text} />}
      </div>
      <p className={cx("whitespace-pre-line rounded-xl border border-line/70 bg-raised/70 p-4 text-[14px] leading-8", mono && "text-muted")}>{text}</p>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-raised/50 p-3">
      <div className="text-[11px] text-muted">{label}</div>
      <div className="num mt-1 break-words text-sm">{value || "—"}</div>
    </div>
  );
}

export function PostDrawer({ post, onClose }: { post: Post | null; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("script");
  useEffect(() => setTab("script"), [post?.id]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "script", label: "النص" },
    { id: "caption", label: "الكابشن" },
    { id: "reply", label: "الرد الآلي" },
    { id: "publish", label: "النشر" },
  ];

  return (
    <AnimatePresence>
      {post && (
        <>
          <motion.div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={post.hook}
            className="fixed inset-y-0 left-0 z-50 flex w-full max-w-[980px] flex-col overflow-hidden border-r border-line bg-bg shadow-lift"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-line/70 px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <StatusBadge status={post.status} size="md" />
                  <span className="num">{post.day} {dayMonth(post.date)}{post.time && ` · ${post.time}`}</span>
                  {post.status === "scheduled" && <span className="num text-olive">ينزل {relative(publishAt(post))}</span>}
                </div>
                <h2 className="mt-2 font-display text-2xl leading-snug">{post.hook}</h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Tag>{post.type}</Tag>
                  <Tag><span className="ml-1 inline-block h-2 w-2 rounded-sm" style={{ background: PILLAR_COLOR[post.pillar] }} />{post.pillar}</Tag>
                  {post.format && <Tag>{post.format}</Tag>}
                  {post.duration && <Tag>{post.duration}</Tag>}
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="سكّر" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line text-muted hover:text-fg">
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="grid min-h-0 flex-1 overflow-y-auto scrollbar-thin md:grid-cols-[300px_1fr]">
              <div className="border-b border-line/70 p-6 md:border-b-0 md:border-l">
                <div className="mx-auto max-w-[260px]"><Media p={post} /></div>
                <div className="mt-5 grid gap-2">
                  <Eyebrow>الفكرة</Eyebrow>
                  <p className="text-sm leading-7 text-fg/85">{post.idea}</p>
                  <Eyebrow>الـCTA</Eyebrow>
                  <p className="text-sm">{post.cta}</p>
                  {post.notes && (
                    <div className="mt-2 rounded-xl border border-gold/25 bg-gold/[0.06] p-3 text-xs leading-6 text-fg/85">{post.notes}</div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div role="tablist" className="flex gap-1 rounded-xl border border-line/70 bg-panel p-1">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      type="button"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={cx("flex-1 rounded-lg py-2 text-sm transition", tab === t.id ? "bg-raised text-fg shadow-soft" : "text-muted hover:text-fg")}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="mt-5 grid gap-5">
                  {tab === "script" && (post.script
                    ? <Block title={post.type === "كاروسيل" ? "نص السلايدات" : "التعليق الصوتي (صوت خالد)"} text={post.script} copy="" />
                    : <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">لسا ما انكتب سكريبت هالمنشور.</p>)}

                  {tab === "caption" && (post.caption ? (
                    <>
                      <Block title="الكابشن" text={post.caption} copy={`${post.caption}\n\n${post.hashtags}`} />
                      <Block title="الهاشتاغات" text={post.hashtags} copy="" mono />
                      <Block title="أول تعليق" text={post.first_comment} copy="" />
                    </>
                  ) : <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">الكابشن بينكتب مع السكريبت.</p>)}

                  {tab === "reply" && (post.ar_keyword ? (
                    <>
                      {post.ar_status && <div className="rounded-xl border border-gold/30 bg-gold/[0.07] px-4 py-3 text-sm text-gold">{post.ar_status}</div>}
                      <section className="grid gap-2">
                        <Eyebrow>الكلمة اللي بتشغّل الرد</Eyebrow>
                        <div className="flex flex-wrap gap-2">
                          {post.ar_keyword.split("،").map((k) => (
                            <span key={k} className="rounded-lg border border-dashed border-accent/50 bg-accent/[0.06] px-3 py-1.5 text-sm font-semibold">{k.trim()}</span>
                          ))}
                        </div>
                      </section>
                      <div className="grid gap-4 rounded-2xl border border-line/70 bg-panel p-4">
                        <div className="flex items-start gap-3">
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fg/[0.07]"><MessageCircle className="h-4 w-4 text-muted" /></div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2"><Eyebrow>الرد العلني على التعليق</Eyebrow><CopyButton text={post.ar_reply} /></div>
                            <p className="mt-1.5 inline-block rounded-2xl rounded-tr-sm bg-raised px-3.5 py-2 text-sm">{post.ar_reply}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-maroon text-olive"><Send className="h-4 w-4" /></div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2"><Eyebrow>رسالة الخاص (DM)</Eyebrow><CopyButton text={post.ar_dm} /></div>
                            <p className="mt-1.5 whitespace-pre-line rounded-2xl rounded-tr-sm bg-maroon/90 px-4 py-3 text-sm leading-7 text-[#f3ede4]">{post.ar_dm}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">ما في رد آلي لهالمنشور، الـCTA {post.cta || "متابعة"}.</p>)}

                  {tab === "publish" && (
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                      <Fact label="التاريخ" value={`${post.day} ${dayMonth(post.date)}`} />
                      <Fact label="الوقت (الرياض/إسطنبول)" value={post.time} />
                      <Fact label="رقم Metricool" value={post.metricool_id} />
                      <Fact label="الغلاف" value={post.cover} />
                      <Fact label="علامة AI" value={post.ai_label} />
                      <Fact label="كريدت Higgsfield" value={post.credits} />
                      <div className="col-span-2 md:col-span-3"><Fact label="الملف" value={post.file} /></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
