# إعلان «تشيكي ويكي» — بروستد (2/12، فكرة صلاح)
إعلان أكل سينمائي لوجبة البروستد، بدون صوت معلّق: موسيقى + أصوات حقيقية (قرمشة، أزيز، بطاطا، صوص). النهاية = كرت «إعلان من تصميم NOVA LABS» (بدون سعر، طلب صلاح).
**الفيديو:** `video/reel-chikiwiki/reel-chikiwiki.mp4` (18.7 ث، 1080×1920، −13.5 LUFS، peak −1.3). المونتاج `reel-studio/src/ReelChikiWiki.tsx` (composition `ReelChikiWiki`).
**الشعار:** ملف الزبون نفسه (`brand/clients/chiki-wiki/logo-original.png`) على بلاطة بيضا بالكود — راس الجاجة أبيض على أبيض، فما بينفع بدون أرضية بيضا. ما انولّد بالذكاء.

| الوقت | اللقطة | الكليب (من الثانية) | الكتابة | الصوت |
|---|---|---|---|---|
| 0–2.4 | الهوك: فخدة طايرة عالكاميرا | k1-fly (0.4) | «قرمشة…» ← «بتنسمع!» | riser + bass-hit + قرمشة |
| 2.4–5.1 | القطع بتنزل عاللوح | k2-fall (0.3) | — | whoosh + land-thud ×2 |
| 5.1–7.8 | الإيدين بيفتحوا القطعة | k3-crunch (0) | «مقرمشة من برّا» ← «وطريّة من جوّا» | قرمشة قوية + أزيز + flash |
| 7.8–9.9 | البطاطا بتشتّي بالعلبة | k4-fries (0.2) | «بطاطا ذهبية» | fries-fall |
| 9.9–12.4 | صوص الثوم عم ينقط | k5-sauce (1.0) | «وصوص الثوم» | sauce-drip |
| 12.4–15.4 | الهيرو + أشعة ضو | k0-hero (1.2) | شعار تشيكي ويكي | bass-hit + ding |
| 15.4–18.6 | كرت نوفا فوق الهيرو مغبّش | k0-hero blur | إعلان من تصميم / NOVA LABS / بدّك إعلان متله لمشروعك؟ / @salahhammal1 | music-bed |

**Higgsfield:**
- صور البداية gpt_image_2_6 high 9:16، بـ `brand/elements/chikiwiki/`:
  - f0 هيرو 1k: e2746345 (1.25 رصيد).
  - f1–f5 بدقة 2k، والهيرو مرجع إلهن: c2cc90e0، 82879971، 4183697a، 6096da78، 01a02d0f (2 رصيد لكل وحدة).
- كليبات Kling 3.0 Pro (5 ث، صامتة، 8.75 لكل كليب): k0 f242f764، k1 fcab4c9f، k2 8f88314d، k3 7358ffeb، k4 c247f3f6، k5 57d3bbfb.
- **المجموع 63.75 رصيد. الرصيد بعدها 73.9.**

**الأصوات الجديدة** (ElevenLabs sfx، بـ `audio/sfx/` و`public/sfx/`): crunch، sizzle، fries-fall، sauce-drip، land-thud، food-beat. ملاحظة: food-beat بيخلص فعلياً عند ~14.5 ث، فحطّينا music-bed تحت النهاية.

**قواعد اتعلّمناها:**
- gpt_image_2_6 بيقبل `resolution: "2k"` (بيطلع 1520×2688) بـ 2 رصيد بدل 1.25. الدقة الأعلى بتعطي Kling تفاصيل أوضح للقشرة.
- Marketing Studio = قوالب بتطلع إعلان من صورة وحدة (10 ث ≈ 60 رصيد)، والمشاهد والنص الإنكليزي بيختارهن هو. لإعلان بقصة محددة، طريقتنا (صورة بداية لكل لقطة + Kling + مونتاج بالكود) أدق وأرخص.

## v2 (2/12) — Salah: «ما في أصوات القرمشة وأصوات حقيقية للبروستد… والشعار شيله»
- Logo removed (no client logo anywhere).
- 10 new real food SFX (ElevenLabs, influence 0.75, peak-normalised to −1 dB) → `audio/sfx/food/` + `reel-studio/public/sfx/food/`: bite1, bite2 (ASMR bites), tear1, tear2 (crust tearing by hand), fryer1, fryer2 (hot oil), land1 (crispy pieces hitting the slate), crackle1 (crust crackle bed), fries1, sauce1.
- Sync: oil sizzle under the flying drumstick + bite on «قرمشة» and on «بتنسمع!»; crackling impacts on each landing; crust tear right on the crunch cut (crumbs fly in the first second); fries rain; sauce; fryer sizzle on the hero.
- Beat ducked under the food (0.3 hook → 0.17 food → 0.19 hero), end bed 0.24; mix glued with a light compressor before loudnorm.
- Measured: share of crunch energy (>2.5 kHz) per scene 1–4 % → 7–18 %; scenes within ~3 dB; −14.8 LUFS, peak −1.1.
- → `video/reel-chikiwiki/reel-chikiwiki-v2.mp4` (18.6 s). 0 Higgsfield credits.

## Instagram (2/12)
✅ **Scheduled Wed 2/12 19:00 Asia/Riyadh** — Metricool id 451189287, uuid -5639180583551482650, AI label on, cover 1.5 s. Video = v2 (no logo). Caption names no brand (client status unanswered) and presents it as a Nova-made ad:
> قرمشة… بتنسمع! 🔊🍗 / إعلان بروستد كامل من تصميم نوفا لابز: كل لقطة، كل حركة، وكل صوت قرمشة. / بدّك إعلان لمطعمك بيخلّي الناس تجوع من أول ثانية؟ ابعتلي رسالة بالخاص 👇 / #إعلانات #تصميم_إعلانات #مطاعم #بروستد #تسويق_المطاعم #إعلان_مطعم #foodads #novalabs
First comment: «شغّلت الصوت؟ 🔊 قلّي بالتعليقات: أي لقطة جوّعتك أكتر؟ 🍗🍟». No ManyChat keyword («إعلان» is already the Meta-reel keyword) — DMs answered by Salah.
