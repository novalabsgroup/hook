"""Build content/posts.json — the data behind the Nova content board (Claude dashboard).

Calendar rows come from 02-calendar-30-days.md; produced posts get their real
hook, script, caption, auto-reply and publishing details from DETAILS below.
Re-run after the calendar or a post changes, then re-upload the file to the board.

  python tools/build_board_data.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TAG = re.compile(r"\[[a-z ]+\]\s*")

PILLARS = {"🩺": "تشريح", "✨": "قبل وبعد", "🎯": "السلسلة", "🎬": "كواليس", "💰": "عرض"}
FORMATS = {"🤖": "موشن جرافيك", "💻": "موقع حقيقي + موشن", "🖼️": "كاروسيل", "🎥": "موشن جرافيك"}
STATUS = [("📅", "scheduled"), ("🎬", "review"), ("🎨", "ready"), ("📝", "script"), ("⬜", "idea")]
DAYS = {"سبت": "السبت", "أحد": "الأحد", "ثلاثاء": "الثلاثاء", "أربعاء": "الأربعاء", "خميس": "الخميس"}


def script(name):
    p = ROOT / "scripts" / name
    return "\n".join(TAG.sub("", l).strip() for l in p.read_text(encoding="utf-8").splitlines() if l.strip())


DETAILS = {
    "2026-10-31": {
        "id": "reel-01", "hook": "زبونك فات ع محلّك… لفّ لفّة وطلع",
        "script": script("reel-01-final-captions.txt"),
        "caption": "زبونك فات ع محلّك… لفّ لفّة وطلع 👀\nتمن ثواني بس، وما رح يرجع.\n\nمو السعر ولا البضاعة… المشكلة بـ3 شغلات:\n1️⃣ الواجهة\n2️⃣ الإضاءة\n3️⃣ الهوية\n\nأي وحدة موجودة بمحلّك؟ اكتبلي رقمها 👇\nكل سبت بشرّح مشروع… وإذا بدك مشروعك يكون الجاي، تابعني.",
        "hashtags": "#تسويق #براندينج #هوية_بصرية #مشاريع_صغيرة #تسويق_رقمي #اسطنبول #branding #nova_labs",
        "first_comment": "شو أكتر شي بيلفت نظرك لما تفوت على محل؟ 👇",
        "cta": "تابعني",
        "duration": "31 ث", "cover": "4.0 ث (ساعة التوقيت + «زبونك فات وطلع»)", "ai_label": "نعم", "metricool_id": "411107160",
        "file": "video/reel-01/reel-01-v2.mp4", "credits": "13.5",
    },
    "2026-11-01": {
        "id": "reel-02", "hook": "شايف هاد؟ مو فيلم… هاد موقع مطعم من تصميمنا",
        "script": script("reel-02-captions.txt"),
        "caption": "هاد مو فيلم… هاد موقع مطعم من تصميم نوفا 🍕🔥\nصممناه كنموذج لنوريكم شو ممكن يعمل موقع مطعم لما يكون تجربة، مو منيو.\nالمنيو الـPDF ما بيبيع، التجربة هي اللي بتبيع.\nلو زبونك فات على موقعك هلأ… رح يجوع ولا رح يسكّر؟ 👇\n\nاكتب \"موقع\" بالتعليقات وببعتلك التفاصيل",
        "hashtags": "#تصميم_مواقع #مطاعم #تسويق_المطاعم #براندينج #مشاريع_صغيرة #webdesign #restaurantwebsite #nova_labs",
        "first_comment": "كل موقع منعمله بنوفا بيبلش من سؤال واحد: شو بدك الزبون يحس أول ما يفوت؟ 👀",
        "cta": "اكتب «موقع» بالتعليقات",
        "ar_keyword": "موقع، مواقع، website",
        "ar_reply": "بعتلك التفاصيل بالخاص 📩",
        "ar_dm": "أهلين 👋 شكراً لاهتمامك!\nهاد الموقع نموذج صممناه بـNova Labs لنوري شو ممكن يعمل موقع مطعم لما يكون تجربة مو منيو.\nمنصمم لمطعمك موقع بنفس المستوى: هوية، تصوير، وتجربة بتخلي الزبون يجوع ويجي 🍕\nاحكيلي شوي عن مطعمك (الاسم والمدينة) وببعتلك أفكار وعرض سعر.",
        "ar_status": "لازم تفعّله بـManyChat قبل الأحد 10:00",
        "duration": "31 ث", "cover": "1.6 ث («هاد مو فيلم» + الموبايل)", "ai_label": "نعم", "metricool_id": "411107192",
        "file": "video/reel-02/reel-02.mp4", "credits": "3",
        "notes": "الموقع نموذج (كونسبت) من نوفا، مو عميل: milano-mauve.vercel.app",
    },
    "2026-11-03": {
        "id": "carousel-03", "hook": "5 أسباب الناس بتشوف إعلانك… وما بتشتري",
        "script": "1. الصورة رخيصة\n2. ما في عرض واضح\n3. ما في سبب يشتري هلأ\n4. الصفحة بتطفّش\n5. ما في ثقة\nالسلايد الأخير: احفظ هالبوست قبل إعلانك الجاي",
        "caption": "عم تدفع ع الإعلانات والناس بتشوف… بس ما حدا عم يشتري؟ 👀\nغالباً المشكلة وحدة من هالـ5 👈 اسحب\n\n1️⃣ الصورة رخيصة\n2️⃣ ما في عرض واضح\n3️⃣ ما في سبب يشتري هلأ\n4️⃣ الصفحة بعد الإعلان بتطفّش\n5️⃣ ما في ثقة\n\nأي رقم عندك؟ اكتبلي بالتعليقات 👇\nواحفظ البوست قبل إعلانك الجاي 📌",
        "hashtags": "#إعلانات_ممولة #تسويق_رقمي #مشاريع_صغيرة #براندينج #اعلانات_انستغرام #تسويق #metaads #nova_labs",
        "first_comment": "إذا بدك نراجع إعلانك ونقلك وين المشكلة، ابعتلي رسالة 📩",
        "cta": "احفظ البوست",
        "duration": "7 سلايدات", "cover": "السلايد 1", "ai_label": "لا", "metricool_id": "411158420",
        "file": "video/carousel-03/slide-1..7.png", "credits": "0",
    },
    "2026-11-04": {
        "id": "reel-04", "hook": "شو رأيك نعمل لمشروعك هويّة كاملة… ببلاش؟",
        "script": script("reel-04-captions.txt"),
        "caption": "مشروعك هو الجاي؟ 🎁\nكل أسبوع بختار مشروع واحد من التعليقات ومنعمله هوية كاملة مجاناً:\nلوغو، ألوان، خطوط، وكيف رح تطلع ع اليافطة والكيس والبوست.\n\nالشروط:\n✅ مشروع حقيقي\n✅ متابع للحساب\n\nوكل أربعاء منفرجيكم الشغل قبل وبعد.\nاكتب اسم مشروعك ونوعه بالتعليقات 👇\nأول حلقة الأربعاء الجاي (11 نوفمبر) 🎬",
        "hashtags": "#هوية_بصرية #براندينج #تصميم_لوغو #مشاريع_صغيرة #مشروعك_هو_الجاي #branding #logodesign #nova_labs",
        "first_comment": "اكتبلي: اسم المشروع + نوعه + المدينة 👇 ومنختار من التعليقات",
        "cta": "اكتب اسم مشروعك ونوعه",
        "ar_keyword": "أي تعليق على هالريل",
        "ar_reply": "وصل مشروعك ✅ منعلن المشروع المختار الأربعاء الجاي",
        "ar_dm": "أهلين 👋 سجّلنا مشروعك بسلسلة «مشروعك هو الجاي» 🎁\nلنختار بسرعة، ابعتلي هون:\n1. اسم المشروع ونوعه\n2. المدينة\n3. صورة للمحل أو للوغو الحالي إذا في\nكل أسبوع منختار مشروع واحد ومنعمله هوية كاملة مجاناً.",
        "ar_status": "مقترح، لازم تفعّله بـManyChat قبل الأربعاء 10:00",
        "duration": "31 ث", "cover": "2.0 ث («هوية ببلاش»)", "ai_label": "نعم", "metricool_id": "411188242",
        "file": "video/reel-04/reel-04.mp4", "credits": "0",
        "notes": "وعد علني: هوية كاملة مجاناً لمشروع حقيقي كل أسبوع، أول حلقة 11/11",
    },
    "2026-11-05": {
        "id": "reel-05", "hook": "صرفت ألف دولار ع الإعلانات… وما بعت ولا قطعة؟",
        "script": script("reel-05-captions.txt"),
        "caption": "صرفت ع الإعلانات… وما بعت شي؟ 💸\nالإعلان مو المشكلة. الإعلان بس بيوصّل الرسالة.\nإذا الرسالة ضعيفة، عم تدفع لتوصّل شي ما بيقنع.\n\nصورة عادية + كلام عام + ما في سبب يشتري هلأ = مصاري ع الفاضي.\n\nشو أكتر شي عم يوقفك بإعلاناتك؟ 👇",
        "hashtags": "#إعلانات_ممولة #تسويق_رقمي #اعلانات_انستغرام #مشاريع_صغيرة #محتوى #metaads #marketing #nova_labs",
        "first_comment": "بوست الثلاثاء فيه الـ5 أسباب بالتفصيل، روح شوفه واحفظه 📌",
        "cta": "تابعني",
        "duration": "36 ث", "cover": "1.5 ث («1000$ ولا مبيعة»)", "ai_label": "نعم", "metricool_id": "411170247",
        "file": "video/reel-05/reel-05.mp4", "credits": "4.5",
    },
}

FIELDS = ["id", "n", "week", "date", "day", "time", "type", "format", "pillar", "status", "hook", "idea",
          "cta", "script", "caption", "hashtags", "first_comment", "ar_keyword", "ar_reply", "ar_dm", "ar_status",
          "duration", "cover", "ai_label", "metricool_id", "file", "credits", "notes"]


def main():
    rows = []
    cal = (ROOT / "02-calendar-30-days.md").read_text(encoding="utf-8").splitlines()
    for line in cal:
        m = re.match(r"^\| (سبت|أحد|ثلاثاء|أربعاء|خميس) (\d+)/(\d+) \|", line)
        if not m:
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        _, pillar, fmt, hook, idea, cta, st = cells[:7]
        date = f"2026-{int(m[3]):02d}-{int(m[2]):02d}"
        status = next((code for mark, code in STATUS if mark in st), "idea")
        n = len(rows) + 1
        row = {k: "" for k in FIELDS}
        row.update({
            "id": f"post-{n:02d}", "n": n, "week": (n - 1) // 5 + 1, "date": date, "day": DAYS[m[1]],
            "time": "10:00" if status == "scheduled" else "", "type": "كاروسيل" if "🖼" in fmt else "ريل",
            "format": FORMATS.get(fmt, ""), "pillar": PILLARS.get(pillar, ""), "status": status,
            "hook": hook.strip("*\"").replace('"', ""), "idea": idea, "cta": cta.strip('"'),
        })
        row.update(DETAILS.get(date, {}))
        rows.append(row)
    out = ROOT / "content" / "posts.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved {out} ({len(rows)} posts)")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
