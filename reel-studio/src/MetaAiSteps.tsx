// Still (1080×1350) sent by ManyChat for the keyword «إعلان»: the 3 steps + the enhancement list redrawn from Salah's
// real Ads Manager screenshots. Render: npx remotion still MetaAiSteps out/meta-steps.png
import React from "react";
import { AbsoluteFill } from "remotion";
import { B } from "./brand";
import { FONTS } from "./novafonts";

const F = FONTS.alexandria;
const UI = "Segoe UI, Tahoma, Arial, sans-serif";
const ROWS: [string, boolean, boolean][] = [
  ["التحسينات النصية", false, true],
  ["مواءمة تنسيق الصور المتعددة", true, false],
  ["إضافة التفاصيل إلى تخطيط الإعلان", false, false],
  ["تحسينات الفيديو", false, true],
  ["التعليقات الملائمة", true, false],
  ["تحسين الدعوة لاتخاذ إجراء", true, false],
  ["إضافة تأثيرات الفيديو", true, false],
  ["عرض أبرز العناصر", false, false],
];
const STEPS = ["افتح الإعلان نفسه بمدير الإعلانات", "«تحسين المحتوى باستخدام تصميم Advantage+» ← تعديل", "طفّي التحسينات اللي ما بدّك ياها"];

export const MetaAiSteps: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 20%, #4a1717 0%, #1c1519 50%, #10141C 85%)", direction: "rtl", padding: "70px 70px 0" }}>
    <div style={{ fontFamily: F.family, fontWeight: 900, fontSize: 30, letterSpacing: 14, color: "rgba(255,255,255,0.5)", textAlign: "center", direction: "ltr" }}>NOVA LABS</div>
    <div style={{ marginTop: 26, fontFamily: F.family, fontWeight: 900, fontSize: 62, color: B.white, textAlign: "center", lineHeight: 1.25 }}>شو ميتا مشغّلة <span style={{ color: B.gold }}>بإعلانك؟</span></div>
    <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 16 }}>
      {STEPS.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 66, height: 66, borderRadius: 33, background: B.gold, color: "#10141C", fontFamily: F.family, fontWeight: 900, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 36, color: B.white }}>{s}</div>
        </div>
      ))}
    </div>
    <div style={{ marginTop: 34, borderRadius: 28, overflow: "hidden", background: "#fff", boxShadow: "0 30px 70px rgba(0,0,0,0.6)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 30px", background: "#f0f2f5" }}>
        <div style={{ fontFamily: UI, fontSize: 30, fontWeight: 800, color: "#1c2b33" }}>معاينة متقدمة</div>
        <div style={{ fontFamily: UI, fontSize: 26, fontWeight: 700, color: "#0a59c9", background: "#dbe9ff", borderRadius: 12, padding: "6px 16px", direction: "ltr" }}>✦ Advantage+ تصميم</div>
      </div>
      {ROWS.map(([name, on, ai]) => (
        <div key={name} style={{ display: "flex", alignItems: "center", gap: 20, padding: "11px 30px", borderTop: "1px solid #e4e6eb" }}>
          <div style={{ width: 76, height: 42, borderRadius: 21, background: on ? "#0866FF" : "#1c2b33", position: "relative", flexShrink: 0 }}>
            <div style={{ position: "absolute", top: 5, left: on ? 39 : 5, width: 32, height: 32, borderRadius: 16, background: "#fff" }} />
          </div>
          <div style={{ fontFamily: UI, fontSize: 32, fontWeight: 600, color: "#1c2b33" }}>{name}</div>
          {ai ? <div style={{ fontFamily: UI, fontSize: 22, fontWeight: 700, color: "#6b3fd4", background: "#efe9fd", borderRadius: 10, padding: "3px 10px", direction: "ltr" }}>✦ Meta AI</div> : null}
        </div>
      ))}
    </div>
    <div style={{ marginTop: 22, fontFamily: UI, fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,0.7)", textAlign: "center" }}>مثال من إعلاني: 4 من 8 شغّالين · تعديل إعلان شغّال بيرجّعه للمراجعة</div>
    <div style={{ marginTop: 14, fontFamily: F.family, fontWeight: 900, fontSize: 34, color: B.gold, textAlign: "center", direction: "ltr" }}>@salahhammal1</div>
  </AbsoluteFill>
);
