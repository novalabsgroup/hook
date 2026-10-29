# تشغيل المشروع على الحاسوب التاني (GitHub)

## الفكرة
- **ملفات المشروع** ← على GitHub (Repo خاص). بتشتغل هون ← `push`، وبتروح عالبيت ← `pull` وبتكمّل
- **ذاكرة Claude** ← ملف `CLAUDE.md` جوّا المشروع، فيه كل القرارات ووين وقفنا
- **الحسابات** (Higgsfield، Metricool، Social Media Skills) ← مربوطة بحساب Claude تبعك
- **مفتاح ElevenLabs** ← ملف `.env` **ما بينرفع** على GitHub لأسباب أمان، فبتعمله مرة وحدة على كل جهاز

## مرة وحدة على الحاسوب التاني
1. نزّل **Git for Windows** من git-scm.com و**Python 3.12** من python.org (علّم ✅ على Add to PATH)
2. افتح Terminal بالمكان اللي بدك فيه المشروع (مثلاً سطح المكتب) واكتب:
   ```
   git clone https://github.com/novalabsgroup/hook.git hook
   cd hook
   python -m pip install -r requirements.txt
   ```
   أول مرة رح يفتحلك المتصفح لتسجّل دخول على GitHub
3. اعمل ملف اسمه `.env` بمجلد `hook` وحط فيه:
   ```
   ELEVENLABS_API_KEY=المفتاح_تبعك
   ```
4. افتح تطبيق Claude ← Code ← اختار مجلد `hook`
5. إذا Higgsfield أو Metricool ما ظهروا، اربطهم من الـConnectors بنفس الحساب

## كل يوم
| الوقت | قلّ لـClaude |
|-------|--------------|
| **أول ما تفتح** | "نزّل آخر التحديثات وكمّل من وين وقفنا" |
| **قبل ما تطلع** | "ارفع الشغل على GitHub" |

⚠️ **إذا نسيت ترفع الشغل من مكان، ما رح تلاقيه بالمكان التاني.** هي القاعدة الوحيدة المهمة.
