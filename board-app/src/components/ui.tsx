import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import clsx from "clsx";
import { STATUS, type Status } from "../data";

export const cx = clsx;

export function StatusBadge({ status, size = "sm" }: { status: Status; size?: "sm" | "md" }) {
  const s = STATUS[status];
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full ring-1 font-medium", s.tone, size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs")}>
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-md bg-fg/[0.06] px-2 py-0.5 text-[11px] text-muted">{children}</span>;
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("rounded-2xl border border-line/70 bg-panel shadow-soft", className)}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="text-[11px] font-medium tracking-wide text-muted">{children}</div>;
}

// ---------- toast + copy ----------
const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg((cur) => (cur === m ? null : cur)), 1800);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-fg px-4 py-2 text-sm text-bg shadow-lift"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </ToastCtx.Provider>
  );
}

export function CopyButton({ text, label = "نسخ" }: { text: string; label?: string }) {
  const toast = useToast();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      toast("انتسخ ✓");
      window.setTimeout(() => setDone(false), 1500);
    } catch {
      toast("ما زبط النسخ، حدّد النص يدوياً");
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      disabled={!text}
      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-xs text-fg/80 transition hover:border-accent/60 hover:text-fg disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      {done ? <Check className="h-3.5 w-3.5 text-olive" /> : <Copy className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
}

/** Olive sprig from the brand ornaments. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M6 94 Q 40 62 92 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[[26, 72, -50], [36, 60, 30], [50, 50, -45], [60, 38, 35], [74, 28, -35], [84, 18, 30]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="12" ry="4.5" fill="currentColor" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  );
}
