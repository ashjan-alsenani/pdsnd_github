# برومبت بناء تطبيق «BACK FROM LEAVE» — المواصفات الكاملة بالتفصيل

> انسخ هذا الملف كاملًا وأعطه للذكاء الاصطناعي. مكتوب كتعليمات مباشرة له.
> النصوص اللي داخل `علامات الكود` لازم تنكتب حرفيًا كما هي (أسماء، أرقام، نصوص واجهة، ألوان).

---

## 0. المهمة باختصار

ابنِ تطبيق ويب تفاعلي كامل (مو عرض تقديمي ومو مقترح مكتوب) اسمه **BACK FROM LEAVE**، وهو «مساعد ذكاء اصطناعي للعودة للعمل بعد الإجازة» داخل منصة اسمها **ChatConnect**. هذا مفهوم (Concept) مقدّم لمسابقة الابتكار الداخلية في Ooredoo بعنوان **«Make It Smarter»**.

القصة: موظفة اسمها **سارة المنصوري (Sara Al-Mansoori)** ترجع من إجازة 14 يوم وتلقى **387 إيميل غير مقروء**. تضغط زر، والمساعد (بشكل محاكاة) يقرأ كل شي ويطلع لها إن **8 بس تحتاج تدخلها**، ويبني لها لوحة تحكم فيها: صندوق وارد مرتّب، خطة يوم، ردود جاهزة، تجهيز اجتماعات، اعتمادات، مستندات، متابعات، مساعد محادثة، وحاسبة وقت موفَّر. وفيه «فيديو حملة» داخلي يشتغل تلقائي 30 ثانية.

### قواعد إلزامية (ممنوع كسرها)
1. **كل البيانات خيالية** ومكتوب بوضوح إنها «Concept demonstration · fictional data». لا تدّعي أي ربط حقيقي مع ChatConnect أو Outlook أو أي نظام.
2. **ممنوع الإرسال التلقائي، ممنوع الاعتماد التلقائي، ممنوع حذف أي إيميل.** كل إجراء خارجي يتأكد منه المستخدم بنفسه، والتطبيق لا يرسل شي فعليًا أبدًا.
3. **ثنائي اللغة كامل**: إنجليزي (افتراضي) وعربي مع اتجاه RTL كامل. زر تبديل اللغة موجود في كل شاشة.
4. **دعم تقليل الحركة** (`prefers-reduced-motion`): لو مفعّل، كل الأنيميشن تقفز للنتيجة النهائية مباشرة.
5. **صفر أخطاء في الـ Console.**
6. **الأرقام لازم تكون مضبوطة ومتسقة في كل مكان** (تفاصيلها تحت).
7. يشتغل كملف HTML واحد مستقل (self-contained) بدون أي framework، وبدون سيرفر.

---

## 1. التقنية وهيكل الملفات

- **HTML + CSS + JavaScript عادي (Vanilla)**. بدون React وبدون مكتبات.
- الخطوط من Google Fonts:
  `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap`
  - الإنجليزي: `Figtree` ثم `IBM Plex Sans Arabic` ثم `system-ui`.
  - العربي (`html[lang=ar]`): `IBM Plex Sans Arabic` أولًا ثم `Figtree`.
- الكود مقسّم 4 أجزاء في مجلد `src/` ويُدمج بسكربت `build.sh` في ملف واحد `index.html`:
  1. `src/1-head.html` — doctype، الـ head، الميتا، كل الـ CSS، وهيكل الـ body.
  2. `src/2-data.js` — كل البيانات الخيالية، وتُصدَّر كـ `window.BFL`.
  3. `src/3-app.js` — القاموس (i18n)، الحالة، الشاشات، اللوحة، النوافذ، الأحداث. يكشف `window.BFLAPP`.
  4. `src/4-camp.js` — فيديو الحملة 30 ثانية. يكشف `window.CAMP={open,close,seek,rebuild}`.
- `build.sh`:
  ```sh
  #!/bin/sh
  cd "$(dirname "$0")"
  { cat src/1-head.html; echo '<script>'; cat src/2-data.js src/3-app.js src/4-camp.js; echo '</script>'; echo '</body></html>'; } > index.html
  echo "built index.html ($(wc -c < index.html) bytes)"
  ```
- كل ملف JS ملفوف في بلوك `{ ... }` عشان ما تتسرب المتغيرات.
- الحجم النهائي تقريبًا 234 كيلوبايت.

### الـ head
- `<html lang="en" dir="ltr">`، `meta charset utf-8`، `viewport width=device-width, initial-scale=1`، `<title>Back From Leave</title>`.
- `preconnect` لـ fonts.googleapis.com و fonts.gstatic.com.
- `<noscript>`: «Back From Leave is an interactive demo and needs JavaScript.»

### هيكل الـ body
```html
<div id="app">
  <section id="s-intro"  class="screen on" aria-label="Welcome back"></section>
  <section id="s-chat"   class="screen"    aria-label="AI assistant"></section>
  <section id="s-relief" class="screen"    aria-label="Your catch-up"></section>
  <section id="s-dash"   class="screen"    aria-label="Dashboard"></section>
</div>
<div id="camp" hidden></div>
<div id="modal" hidden role="dialog" aria-modal="true"><div class="mbox" id="mbox"></div></div>
<div id="toast" aria-live="polite"></div>
```
- الشاشة الظاهرة عليها `.on`. **مهم:** لما تنتقل لشاشة، امسح `innerHTML` للشاشات المخفية (عشان ما تتكرر العناصر وما تخرب الاختبارات والـ selectors).

---

## 2. الهوية البصرية (Design tokens)

متغيرات CSS على `:root` مع `color-scheme: light dark` و `light-dark()` (فيه وضع داكن تلقائي):

| المتغير | فاتح | داكن |
|---|---|---|
| `--bg` | `#F6F7F9` | `#0E0E11` |
| `--card` | `#FFFFFF` | `#18181C` |
| `--card2` | `#FAFAFB` | `#1F1F24` |
| `--ink` (النص) | `#18181B` | `#F4F4F5` |
| `--mut` (نص ثانوي) | `#5F5F67` | `#A1A1AA` |
| `--line` (حدود) | `#E4E4E7` | `#2C2C33` |
| `--red` | `#ED1C24` | `#ED1C24` |
| `--redd` | `#C8141B` | `#FF4A50` |
| `--rs` (خلفية حمراء فاتحة) | `#FDECEC` | `#34161A` |
| `--green` | `#16A34A` | |
| `--gd` | `#15803D` | `#4ADE80` |
| `--gs` | `#E8F6EE` | `#0F2C1B` |
| `--amber` | `#F59E0B` | |
| `--ad` | `#B45309` | `#FBBF24` |
| `--as` | `#FEF4DC` | `#33260B` |
| `--blue` | `#2563EB` | `#60A5FA` |
| `--bs` | `#EAF0FE` | `#132042` |

- ظل الكروت: `--sh: 0 1px 2px rgba(24,24,27,.05), 0 8px 24px -12px rgba(24,24,27,.12)`
- ظل كبير: `--sh2: 0 20px 60px -20px rgba(24,24,27,.35)`
- زوايا الكروت: `--r: 16px`
- ألوان البراند المطلوبة: أحمر `#ED1C24`، أبيض، فحمي `#18181B`، خلفية `#F6F7F9`، أخضر `#16A34A`، كهرماني `#F59E0B`، رمادي `#71717A`.
- الجسم: `font: 16px/1.55`، `-webkit-font-smoothing: antialiased`، `overflow-x: clip`.
- العناوين: `line-height 1.12`، `letter-spacing -.01em`.
- `*{box-sizing:border-box;min-width:0}`
- حلقة التركيز: `outline: 3px solid color-mix(in srgb, var(--red) 55%, transparent); outline-offset: 2px`.
- `.screen{min-height:100vh; min-height:100dvh}` (عشان الخلفية تغطي للآخر).

### المكونات الأساسية
- **`.btn`**: inline-flex، gap 8px، **min-height 44px** (لمس مريح)، padding 10px 18px، radius 12px، border بلون `--line`، خلفية `--card`، وزن 600، حجم 15px. عند الضغط `scale(.97)`.
  - `.btn.p` (أساسي): خلفية حمراء، نص أبيض، ظل `0 8px 20px -8px rgba(237,28,36,.6)`، hover `#d5141c`.
  - `.btn.g` (شفاف)، `.btn.sm` (36px، 14px، radius 10)، `.btn.ok` (أخضر فاتح)، `[disabled]` شفافية 0.5.
- **`.chip`**: كبسولة 99px، 13px وزن 600. ألوان: `.r` أحمر، `.a` كهرماني، `.g` أخضر، `.b` أزرق.
- **`.seg`**: مفتاح مقسّم (segmented)، الزر المختار `.on` خلفية بيضاء مع ظل.
- **`.card`**: خلفية `--card`، حد، radius 16، ظل.
- **`.demo`**: نص 13px رمادي قبله نقطة كهرمانية 6px (لعلامة «تجريبي»).
- **الأيقونات**: SVG خطية بنفسي (viewBox 24، stroke 1.8، round caps) — 20px، والصغيرة `.s` 16px. أيقونة السهم `arrow` تنقلب في RTL (`[dir=rtl] .flip{transform:scaleX(-1)}`).
  الأيقونات المطلوبة: mail, check, clock, cal, home, spark, tasks, reply, users, shield, doc, loop, chat, timer, search, bell, play, pause, restart, expand, eyeoff, globe, menu, x, copy, edit, arrow, alert, coffee, userplus, monitor, phone, send, eye, down, zap, calc, side.
- **الشعار**: مربع أحمر 34px بزوايا 10px وبداخله أيقونة `loop` (سهمين دائريين) بالأبيض. جنبه نص `BACK FROM LEAVE` (وزن 800، 17px) وتحته سطر صغير `Your AI-powered return-to-work assistant`.

---

## 3. التواريخ (نسبية لليوم)

كل التواريخ تتحسب من تاريخ اليوم عشان العرض دايم يبان «حي»:
```js
const D0 = اليوم الساعة 00:00
const rel = n => تاريخ اليوم + n يوم
const nextDow = w => عدد الأيام لأقرب يوم أسبوع w قادم (لو اليوم نفسه → 7)
const TUE=nextDow(2), WED=nextDow(3), THU=nextDow(4)
const NEWGO=12, OLDGO=5   // موعد الإطلاق الجديد والقديم
```
- الأوقات تنخزن كدقائق من منتصف الليل (مثال 630 = 10:30).
- العرض الإنجليزي `en-GB` للتواريخ و`en-US` للأرقام والأوقات.
- **العربي:** استخدم اللوكال `ar-QA-u-ca-gregory-nu-arab` (أرقام عربية ٠١٢٣ + تقويم ميلادي). **لا تستخدم `ar-SA`** لأنه يطلع تواريخ هجرية.
- دوال: `fD(n)` تعطي «Today / Tomorrow / Yesterday» أو تاريخ مختصر، `fT(m)` وقت، `fDL([day,min])` «اليوم، 10:30 ص».

---

## 4. البيانات الخيالية (`window.BFL`)

### 4.1 الأشخاص `P` (كل واحد: اسم إنجليزي، اسم عربي، المسمى، القسم، لون الأفاتار)
| المفتاح | الاسم | بالعربي | المسمى | القسم | اللون |
|---|---|---|---|---|---|
| sara | Sara Al-Mansoori | سارة المنصوري | Senior Business Analyst | Digital Programs | #ED1C24 |
| khalid | Khalid Al-Hajri | خالد الهاجري | Head of Digital Programs (your manager) | Digital Programs | #18181B |
| noura | Noura Al-Kuwari | نورة الكواري | Finance Controller | Finance | #0F766E |
| faisal | Faisal Al-Marri | فيصل المري | Enterprise Customer Care Lead | Customer Care | #2563EB |
| lina | Lina Haddad | لينا حداد | Project Manager, Project Horizon | PMO | #7C3AED |
| maryam | Maryam Al-Sulaiti | مريم السليطي | HR Business Partner | Human Resources | #DB2777 |
| omar | Omar Nasser | عمر ناصر | Business Analyst | Digital Programs | #EA580C |
| hassan | Hassan Qureshi | حسن قريشي | Procurement Specialist | Procurement | #0891B2 |
| aisha | Aisha Rahman | عائشة رحمن | Executive Office Coordinator | Executive Office | #9333EA |
| yousef | Yousef Darwish | يوسف درويش | Network Operations Manager | Network Operations | #475569 |
| hamad | Hamad Al-Kubaisi | حمد الكبيسي | Business Analyst (covered for you) | Digital Programs | #65A30D |
| reem | Reem Saleh | ريم صالح | Business Analyst (new joiner) | Digital Programs | #C026D3 |
| fatima | Fatima Al-Emadi | فاطمة العمادي | Director, Strategy & Transformation | Strategy | #B45309 |
| rashid | Rashid Al-Naimi | راشد النعيمي | Retail Operations Manager | Retail | #4F46E5 |
| tariq | Tariq Aziz | طارق عزيز | CX Insights Analyst | Customer Experience | #0D9488 |
| comms | Corporate Communications | الاتصال المؤسسي | Internal communications | | #71717A |
| hrsys | HR Portal | بوابة الموارد البشرية | Automated | | #A1A1AA |
| it | IT Service Desk | مكتب خدمات تقنية المعلومات | Automated | | #A1A1AA |

وفيه `POOL` بـ16 اسم إضافي (مثل Ahmed Saeed/Network Planning، Mona Khalifa/Marketing، Priya Nair/IT Architecture ...) لتوليد إيميلات عامة.

### 4.2 تصنيفات الإيميلات `CATS` — **المجموع لازم = 387 بالضبط**
| المفتاح | العدد | الاسم | بالعربي | اللون |
|---|---|---|---|---|
| urg | **3** | Urgent actions | إجراءات عاجلة | #ED1C24 |
| wk | **5** | Actions this week | إجراءات هذا الأسبوع | #F59E0B |
| info | **42** | Important information | معلومات مهمة | #3B82F6 |
| fyi | **96** | CC and FYI | نسخة للعلم | #A1A1AA |
| auto | **73** | Automated notifications | إشعارات آلية | #C4C4CC |
| res | **88** | Resolved conversations | محادثات تم حلها | #16A34A |
| dup | **54** | Duplicates and superseded | مكررة أو أحدث منها متوفر | #8B5CF6 |
| news | **26** | Newsletters and announcements | نشرات وإعلانات | #0EA5E9 |

### 4.3 الإيميلات `E` (387 إيميل)
- **32 إيميل مكتوبة يدويًا** (E01–E32) بنص كامل واقعي، والباقي يتولّد بمولّد عشوائي **ثابت البذرة (seeded)** عشان يطلع نفس الشي كل مرة، لين يكمل كل تصنيف عدده.
- كل إيميل فيه: `id, cat, from, d` (اليوم النسبي، سالب = قبل)، `tm` (الوقت بالدقائق)، `th` (معرّف المحادثة/الثريد)، `appr` (يحتاج اعتماد)، `mgmt` (من الإدارة)، `subj`، `body`، `sum` (ملخص AI)، `act` (المطلوب)، `dl` ([يوم، دقيقة] الموعد)، `delay` (وش يصير لو تأخرت)، `hand` (هل أحد تكفّل فيه)، `rep` (معرّف الرد المقترح).
- **الترتيب:** حسب ترتيب التصنيف `['urg','wk','info','fyi','dup','res','auto','news']` ثم الأحدث.

**الإيميلات العاجلة الـ3 (urg):**
1. **E01** من noura، أمس 10:12، يحتاج اعتماد — `Approval required: November management report (due today 10:30)`. الملخص: المالية تحتاج اعتمادك على تقرير الإدارة لشهر نوفمبر قبل 10:30 اليوم عشان يوصل المكتب التنفيذي الساعة 11:00. الموعد اليوم 10:30. لو تأخرت: الحزمة توصل متأخرة. هل تكفّل أحد؟ جزئيًا — حمد راجع الأرقام بس الاعتماد لازم منك. الرد R1.
2. **E02** من khalid (المدير)، اليوم 7:12، إدارة — `Project Horizon: your written update needed by 12:00`. المطلوب تحديث مكتوب (التقدم، الموعد الجديد، أهم 3 مخاطر، الدعم المطلوب) قبل 12:00. الرد R2.
3. **E03** من faisal، أمس 9:05 — `Escalation CX-4471: Bayview Logistics, response due 2:00 PM today`. تصعيد عميل (شركة خيالية) يحتاج تأكيد الأثر وتاريخ المعالجة قبل 2:00 ظهرًا. الرد R3.

**إيميلات هذا الأسبوع الـ5 (wk):**
- **E08** aisha (إدارة) — `Monthly Management Review moved to Wednesday: please confirm attendance and slides` (الرد R4)
- **E05** maryam — `Reminder: annual performance self-assessment closes Thursday` (30 دقيقة، الخميس 5:00 م)
- **E04** lina — `Revised Project Horizon progress report: please use the new template` (قالب PMO v3، الثلاثاء 5:00 م، الرد R5)
- **E06** omar (اعتماد) — `Leave request for 28 to 31 December: needs your approval`
- **E07** hassan — `Input needed: analytics vendor contract renewal` (الرد R6)

**أمثلة من المعلومات:** E09 fatima `Decision: Project Horizon delivery extended by five working days`، E11 noura `Approved: Project Horizon Q1 budget`، E15 khalid `Notes from the team meeting: two new actions for Sara`، E16 fatima `Q1 priorities: customer self-service is number one`، وإيميلات مولّدة مثل `Update: Data governance board`، `Decision log: IT change freeze`، `For information: 5G coverage update timeline`.

**ثريدات مهمة لازم تكون موجودة:** ثريد مشكلة خدمة انحلت (E17–E21)، ثلاث رسائل لنفس الطلب (E26، E27، E01)، موعد تغيّر (E28 → E09)، طلب انسحب (E22، E23)، مهمة انتقلت لحمد (E24، E25).

### 4.4 المهام `TASKS` — 26 مهمة: **8 / 7 / 6 / 5**
كل مهمة: `id, g` (المجموعة)، `pri` (now/today/week/none)، `src` (الإيميل المصدر)، `eff` (المجهود بالدقائق)، `dl`، `t` (العنوان en/ar)، `imp`، `why`.

**8 تحتاج إجراءك (g:'act'):**
| ID | الأولوية | دقائق | الموعد | العنوان |
|---|---|---|---|---|
| T1 | now | 10 | اليوم 10:30 | Approve the November management report |
| T2 | today | 20 | اليوم 12:00 | Send the Project Horizon update to Khalid |
| T3 | today | 25 | اليوم 2:00 م | Review the Bayview Logistics escalation (CX-4471) |
| T4 | week | 60 | +2 يوم 5:00 م | Rebuild the progress report in PMO template v3 |
| T5 | week | 30 | +3 يوم 12:00 | Send vendor renewal input to Procurement |
| T6 | week | 5 | +3 يوم 5:00 م | Approve Omar's leave request |
| T7 | week | 30 | +4 يوم 5:00 م | Complete the performance self-assessment |
| T8 | week | 15 | +2 يوم 5:00 م | Confirm the Monthly Management Review and send slides |

**7 أنجزها الزملاء (done):** T9 Send the Q3 dashboard to Strategy، T10 Update the Project Horizon risk log، T11 Answer the audit query on licence counts، T12 Book the room for the Wednesday review، T13 Investigate the Corniche Mall service issue، T14 Share the onboarding pack with Reem، T15 Collect three vendor quotes.

**6 مكررة (dup):** T16 Approve monthly report (second reminder)، T17 Review the November report (first request)، T18 "Any update on Horizon?" (older ping)، T19 CX-4471 auto-created CRM task، T20 Progress report (calendar reminder)، T21 Self-assessment (HR system reminder).

**5 انتقلت لغيرك (re):** T22 Prepare the vendor onboarding checklist، T23 Draft the Q1 training schedule، T24 Network capacity review input، T25 Customer survey analysis، T26 Q4 forecast input (request withdrawn).

### 4.5 «وش فاتني» `SECS` + `MISSED` — 8 أقسام A–H، و16 بند
الأقسام: A Important decisions · B Management updates · C Project changes · D Team announcements · E Updated policies · F Changes affecting my work · G Issues already resolved · H Upcoming deadlines.
كل بند: `s` (القسم)، `src` (الإيميل)، `who`، `act` (يحتاج إجراء 1/0)، `top` (يطلع في «4 تحديثات مهمة»)، `t`، `imp` (الأثر)، `simple` (شرح مبسط)، `why` (ليش يهمني).
البنود:
- A: Project Horizon delivery extended by five working days (إجراء، top) · Project Horizon Q1 budget approved (top)
- B: Monthly Management Review moved to Wednesday (إجراء، top) · Customer self-service is the number one Q1 priority · New Director of Customer Experience appointed
- C: UAT sign-off date moved with the extension · Revised progress report requested in the new template (إجراء)
- D: Reem Saleh joined the team · Two new actions assigned to you in the team meeting (إجراء)
- E: Hybrid work policy updated from 1 January · New PMO reporting template (v3) is mandatory (top)
- F: Vendor onboarding checklist reassigned to Hamad
- G: Corniche Mall service issue resolved and confirmed · Q4 forecast input request withdrawn
- H: Monthly report approval due today 10:30 (إجراء) · Performance self-assessment closes Thursday (إجراء)

### 4.6 الاجتماعات `MEET` — 12 دعوة: **3 / 4 / 3 / 2**
كل اجتماع: `id, cls` (mand/opt/done/conf)، `d`، `s`، `e`، `org`، `t`، `pur` (الهدف)، `con` (المساهمة المتوقعة)، `bg` (خلفية)، `docs`، `qs` (أسئلة مقترحة)، `rec` (التوصية)، `why`، `brief` (ملخص 60 ثانية: sum, pts, ask, dec, refs).
- **إلزامية (3):** M1 Management meeting: Digital Programs (اليوم 10:00–10:30، khalid) · M2 Monthly Management Review (+3، 9:00–10:30، aisha) · M3 Project Horizon steering committee (+4، 11:00–12:00، lina) — كلها «Attend».
- **اختيارية (4):** M4 Welcome coffee for Reem (اليوم 2:00–2:30، Attend if possible) · M5 Digital innovation brown-bag (Optional: watch the recording) · M6 Vendor demo: analytics platform roadmap (Attend) · M7 HR town hall: hybrid policy Q&A (Optional).
- **انعقدت أثناء إجازتك (3):** M8 Q1 planning workshop (Read the notes) · M9 Project Horizon steering committee (Read the decision) · M10 Corniche Mall incident review (No action).
- **تعارضات (2):** M11 Customer journey mapping workshop (Decline and propose Thursday) · M12 IT security awareness session (اليوم 10:00، يتعارض مع M1 — Decline and watch the recording).

### 4.7 الردود المقترحة `REPLIES` — 6 ردود
| ID | الإيميل | إلى | النوع |
|---|---|---|---|
| R1 | E01 | noura | Approval acknowledgment |
| R2 | E02 | khalid | Management update |
| R3 | E03 | faisal | Follow-up response |
| R4 | E08 | aisha | Meeting confirmation |
| R5 | E04 | lina | Request for clarification |
| R6 | E07 | hassan | Deadline negotiation |
كل رد فيه `pts` = قائمة نقاط، كل نقطة لها صيغتين بديلتين (عشان زر «Regenerate» يبدّل بينها)، وفيه `ar` نسخة عربية كاملة جاهزة.

### 4.8 المتابعات
- **`WAITME` — 8 ناس ينتظرونك** (كل واحد: الشخص، المهمة المرتبطة، الطلب، تاريخ الطلب، عدد التذكيرات، ليش عاجل، الرد): noura/T1 (3 تذكيرات) · khalid/T2 (2) · faisal/T3 (2) · lina/T4 (1) · hassan/T5 (1) · omar/T6 (1) · maryam/T7 (1) · aisha/T8 (1).
- **`WAITON` — 5 أنت تنتظرهم:** yousef: Final root-cause note for CX-4471 · faisal: Two UAT testers from Customer Care · hamad: Vendor onboarding checklist · reem: Q1 training schedule draft · tariq: Customer survey analysis.
- **`RTH` — 5 محادثات محلولة:**
  - svc (E17–E21) «Urgent service issue: already resolved» → انحلت أثناء غيابك، لا شي مطلوب.
  - dupl (E26، E27، E01) «Three emails, one request» → آخر رسالة بس هي المعتمدة، وهي المهمة 1.
  - date (E28، E09) «Deadline changed» → الموعد القديم ملغي، استخدم الجديد.
  - wd (E22، E23) «Request withdrawn».
  - re (E24، E25) «Task reassigned» → صارت عند حمد.

### 4.9 المستندات `DOCS` — 6
D1 PMO progress report template v3 (lina، Use this week) · D2 November management report (noura، Awaiting your approval) · D3 Project Horizon milestone tracker (lina، Updated) · D4 Hybrid work policy (from 1 January) (maryam، Read when convenient) · D5 CX-4471 root-cause note (draft) (yousef، Needed today) · D6 Analytics vendor contract summary (hassan، This week). كل مستند فيه `ch` (وش تغيّر) و`sum` (ملخص).

### 4.10 خطط اليوم `PLANS` — 6 خطط
كل خطة: `msg` (رسالة en/ar) و`b` (بلوكات: `s`، `e` بالدقائق، `k` النوع urg/wk/mtg/foc/brk، `t`، و`tk` المهمة المرتبطة). يبدأ اليوم 8:00.
- **def** (متوازنة): «Balanced plan: all three urgent actions done before 10:00, with focus time and a real break.» تبدأ: 8:00 Review AI catch-up summary (foc) → 8:15 Approve monthly report (T1) → 8:25 Prepare strategic project update (T2) → 8:45 Review customer escalation (T3) → استراحة قهوة → 10:00 اجتماع الإدارة ...
- **two**: «Two hours only: the three urgent actions and meeting prep. Weekly items move to tomorrow.»
- **urg**: «Urgent work only. Everything else is parked, not lost.»
- **mtg**: «Rebuilt around an unplanned 45-minute meeting. The escalation is split so it still lands before 2:00 PM.»
- **calm**: «One thing at a time. Short tasks first, real breaks, and nothing new after the meeting.» (فيها «Short walk»)
- **lunch**: «Your most important work finishes before 12:00, including the progress report.»

---

## 5. الحالة (State) والتخزين

```js
const store = {get(k,d), set(k,v)}  // localStorage بمفتاح 'bfl-'+k، داخل try/catch
fresh() = {screen:'intro', view:'overview', navOpen:false, em:{}, tk:{}, plan:'def', pd:{}, added:[],
  rp:{id:'R1', tone:'professional', v:0, cut:0, ar:0, edit:null, editing:0}, rpSt:{},
  filter:'all', q:'', sel:null, lim:60, fu:'me', ap:'pri', chat:[], appr:{},
  missOpen:{}, docOpen:{}, convOpen:{}, mgr:'orig'}
S = fresh() + {lang: store.get('lang','en'), collapsed:false,
  calc: store.get('calc',{emp:500,vac:2,man:270,ai:15}), link: store.get('link','')}
```
- يُحفظ في localStorage فقط: اللغة، قيم الحاسبة، الرابط.
- زر «Restart experience» يرجع كل شي `fresh()` ويرجع للمقدمة.
- العدادات المشتقة (تتحدث لحظيًا لما تخلص مهمة):
  - عاجل باقي = مهام act أولويتها now/today وما خلصت.
  - هذا الأسبوع باقي = act أولويتها week وما خلصت.
  - المنجز من 8، الردود = 6، المنتظرين = WAITME اللي مهمتهم ما خلصت، الاعتمادات = E01 و E06 اللي ما انعتمدت.
- لما تعلّم مهمة «Done» → الإيميل المصدر حقها يصير حالته done (ويتشطب في الصندوق).

### المساعدات
`$` = querySelector، `esc()` تهريب HTML (لازم لكل نص)، `t(key)` ترجمة بمسار نقطي مع رجوع للإنجليزي، `L(obj)` يختار en/ar، `N(n)` تنسيق رقم حسب اللغة، `nm(id)` اسم الشخص حسب اللغة، `ini()` الحروف الأولى للأفاتار.
- **مؤقتات قابلة للإلغاء:** `later(fn, ms)` تخزن المعرّفات في Set، و`clearT()` تلغيها كلها عند تغيير الشاشة (عشان ما يصير شي بعد ما تطلع).
- `countUp(el, to, ms)` عدّاد بـ requestAnimationFrame مع easing `1-(1-p)^3`، ولو reduced motion يكتب الرقم النهائي مباشرة.
- `toast(msg)` إشعار صغير يختفي بعد 2.6 ثانية.
- `copyText()` نسخ للحافظة، ولو فشل يطلع «Copy isn't available here. Select the text and copy it manually.»

---

## 6. الشاشات بالترتيب

### الهيدر المشترك (`.top`)
الشعار + الاسم (يسار، `margin-inline-end:auto`) ثم مفتاح اللغة `EN | عربي` ثم الأزرار. padding `14px max(4vw,16px)`، يلتف على الجوال.

### 6.1 شاشة المقدمة `#s-intro` (الفوضى)
**الهيدر:** شعار، لغة، زر `▶ Play 30-second demo`، زر شفاف `Skip intro` (يروح للوحة مباشرة).
**التخطيط:** شبكة عمودين (`1fr` و `1.05fr`)، أقصى عرض 1320px.

**العمود الأيسر:**
- علامة `.demo`: `Concept demonstration · fictional data`
- عنوان كبير (clamp 38–64px، وزن 800، letter-spacing -.03em): `Welcome back, Sara!`
- سطر: `We hope you enjoyed your 14 days away.`
- 4 كروت إحصاء (تظهر بحركة نطّة spring): **387** Unread emails (ساخن/أحمر) · **26** Pending tasks · **12** Meeting invitations · **8** Urgent requests (ساخن)
- جملة مازحة: `I think I need another vacation.`
- زر أحمر كبير: `✦ HELP ME CATCH UP` وجنبه `Let AI organize everything for you.`

**العمود الأيمن (مشهد مرسوم SVG بالكامل):**
- مكتب رمادي بتدرج، شاشة لابتوب داكنة، صورة شاطئ مائلة -6° (سماء برتقالي→أصفر، شمس، بحر أزرق، نخلة)، نبتة في أصيص أحمر، **تقويم صغير فيه رقم يوم اليوم الحقيقي والشهر**، كوب قهوة أحمر مع بخار متحرك.
- فوق الشاشة نافذة «Inbox» (3 نقاط) فيها عدّاد ضخم أحمر يعدّ لـ 387 + «Unread emails» (العداد محاذى يسار عشان ما تغطيه الإشعارات).
- عمود إشعارات منبثقة على الجنب: أفاتار ملوّن بالحروف + الاسم + الرسالة. الرسائل (10، وفيه ترجمة عربية لكل وحدة):
  lina «Just following up on my previous email.» · khalid «Can you please provide an update?» · noura «URGENT: Approval required.» (عاجل) · aisha «Management requested the report today.» (عاجل) · it «Reminder: Meeting starts in 15 minutes.» · hassan «Please review the attached document.» · faisal «Any update on this?» · noura «Second reminder.» · faisal «Final reminder.» (عاجل) · reem «Welcome back! We need your support.»
  العاجلة لها حد أحمر. يظهر بحد أقصى 5 والقديمة تختفي.
- فوتر: `Concept demonstration for an employee AI innovation challenge. All people, companies, emails and results are fictional and simulated in your browser. Nothing is sent anywhere.`

**الجدول الزمني للأنيميشن (ms):**
- 900: تظهر نافذة الإنبوكس.
- 1300: العداد يبدأ يعدّ لـ 387 خلال 5200ms.
- 1700: تبدأ 17 إشعار، أول فاصل 900ms ويقصر كل مرة ×0.84 (حد أدنى 150ms) → إحساس فوضى متسارعة.
- 3600: الخلفية تتحول لوردي فاتح (`.storm`، `#FBF1F1`) خلال 1.2s.
- 4300 + i×260: كروت الإحصاء تدخل وتعدّ (900ms).
- 5900: المشهد كله يهتز 600ms.
- 7300: الجملة المازحة تظهر.
- 8000: زر المساعدة يظهر.
- لو reduced motion أو سبق شافها (أو غيّر اللغة): الحالة النهائية مباشرة مع 5 إشعارات ثابتة.
- **على الجوال (≤960px):** المشهد فوق النص، الإشعارات أضيق (`min(280px,56%)`) و**3 فقط** تظهر.

### 6.2 شاشة المحادثة `#s-chat` (ChatConnect)
- الهيدر: شعار، لغة، زر `Skip →`.
- كرت محادثة في الوسط: رأس فيه نقطة AI حمراء بأيقونة spark + `ChatConnect | AI Assistant` + chip كهرماني `Concept demonstration`.
- منطقة الرسائل (`aria-live="polite"`)، وتحت صندوق كتابة + زر إرسال أحمر دائري.

**التسلسل:**
1. بعد 500ms يبدأ **كتابة البرومبت تلقائيًا** في الصندوق (3 حروف كل 18ms، مع مؤشر وامض):
   ```
   I just returned from two weeks of vacation.

   Please review my emails, tasks, meeting invitations, and pending requests.

   Tell me what happened while I was away, identify what needs my attention, remove duplicates, prioritize my work, suggest replies, and create a realistic action plan for today.

   I don't want to spend my entire first day reading emails.
   ```
2. بعد ما يخلص بـ 450ms: زر الإرسال يتحرك (`.go`)، الصندوق يفضى، وبعد 250ms تطلع الرسالة كفقاعة داكنة من المستخدم.
3. رد المساعد: `On it, Sara. Here's what I'm doing with your demo inbox:` + شريط تقدم أحمر + `0 / 387 emails scanned` + 10 خطوات، كل خطوة 330ms (تدور ثم تصير ✓ خضراء، والشريط يزيد 10% والعداد يزيد 38.7):
   Reviewing 387 emails · Identifying duplicate conversations · Detecting resolved requests · Extracting important decisions · Identifying urgent actions · Reviewing meeting invitations · Detecting conflicting deadlines · Preparing suggested email replies · Building a personalized daily schedule · Preparing your executive summary
4. بعد الأخيرة بـ 300ms: نص أخضر `Done. Your catch-up is ready.` + زر `See my catch-up →`، وبعد 1800ms ينتقل تلقائيًا لشاشة الارتياح.

### 6.3 شاشة الارتياح `#s-relief`
- الهيدر: شعار، لغة، زر Play demo.
- عنوان كبير: `Relax, Sara. You're all caught up.`
- سطر: `Out of **387 emails**, only **8 require your action**.`
- **شبكة وافل:** كرت بعنوان `Every square is one email` فيه **387 مربع صغير**. المربعات رقم `[17,64,103,150,198,241,290,344]` مميزة: أول 3 حمراء والـ5 الباقية كهرمانية. في البداية كلها حمراء (فوضى)، وبعد 500ms تهدأ (`.calm`) فتصير رمادية فاتحة ويبقى بس الـ8 ملوّنة. مفتاح الألوان: `3 Urgent today` · `5 This week` · `379 No direct action`.
- 6 كروت أرقام (تدخل بتتابع 140ms وتعدّ 1000ms): **3** Urgent actions today (أحمر) · **5** Actions this week (كهرماني) · **6** Draft replies prepared (أخضر) · **379** Emails requiring no direct action · **12** Meeting invitations reviewed · **4** Important updates to know.
- كرت مقارنة الوقت: شريط أحمر 100% `Manual review estimate` **4 h 30 min**، وشريط أخضر 5.6% `AI-assisted review estimate` **15 min**، وتحتها `Illustrative demo estimates, not measured results.`، وعلى الجنب `Estimated time saved` **4 h 15 min**.
- `Your first day back just got easier.` + زر أحمر كبير (54px) `Open my dashboard →`.

### 6.4 لوحة التحكم `#s-dash`
**التخطيط:** شريط جانبي + منطقة رئيسية.
- **الشريط الجانبي:** الشعار، 11 زر تنقل (أيقونة + اسم + عدّاد)، وتحت علامة `.demo`. قابل للطي (أيقونات بس).
  | المفتاح | الاسم | الأيقونة | العداد |
  |---|---|---|---|
  | overview | Overview | home | — |
  | missed | What I Missed | eye | البنود top (4) |
  | inbox | Priority Inbox | mail | عاجل+أسبوع (8) |
  | plan | My Action Plan | tasks | 8 − المنجز |
  | replies | Smart Replies | reply | 6 − الجاهزة |
  | meetings | Meetings | cal | 12 |
  | approvals | Pending Approvals | shield | 2 |
  | docs | Documents | doc | 6 |
  | follow | Follow-ups | users | 8 |
  | assistant | AI Assistant | spark | — |
  | time | Time Saved | timer | — |
- **الشريط العلوي:** زر طي/فتح القائمة، بحث `Search 387 emails…`، مفتاح اللغة، جرس إشعارات بنقطة حمراء (يفتح قائمة: `Approval due today at 10:30` · `Management meeting at 10:00` · `Customer response due at 2:00 PM` · `6 draft replies ready to review`)، زر أحمر `Play 30-second demo` (على الجوال يصير أيقونة)، زر إعادة التجربة، أفاتار `SA`.
- **الرابط بالـ hash:** كل قسم له `#overview`، `#inbox` ... و`#campaign` يفتح الفيديو. فتح الصفحة على hash قسم يدخل اللوحة مباشرة. `history.replaceState` عند تغيير القسم.

#### القسم 1: Overview
- تحية: التاريخ الكامل، `Good morning, Sara.`، `Here is everything you need to know after your vacation.`
- **كرت «Start here»** (حد وخلفية حمراء فاتحة): chip `⚡ Start here`، عنوان أول مهمة غير منجزة حسب الأولوية (Approve the November management report)، شرح ليش، chips الموعد والدقائق، زرين `Open email` و `✓ Mark done`. لما تخلص كل الـ8: `All eight actions are done. Enjoy the coffee.`
- 4 كروت KPI: Urgent actions left today (3، أحمر) · Actions left this week (5) · Draft replies ready (6) · People waiting for you (8).
- **Today's progress**: شريط تقدم «x of 8 actions done» + أول 4 بلوكات قادمة من الخطة + زر `See full plan`.
- **Your 387 emails, sorted**: 8 صفوف للتصنيفات بشريط ملوّن متناسب (أقصى 96)، الضغط يفتح الصندوق مفلتر بالتصنيف، وصف المجموع 387.
- **4 updates to know** (بنود top من What I Missed) مع زر للإيميل المصدر.
- **Resolved while you were away** (أول 4 من RTH) + زر `✦ Prepare my return-to-work update` (يفتح نافذة تحديث المدير).
- كرت سفلي: `Illustrative time recovered today` **4 h 15 min** + زر يروح لـ Time Saved.

#### القسم 2: What I Missed
- مقدمة: `Everything important from your 14 days away, in eight groups. Every item links to its source email.`
- 8 أقسام بحرف (A–H) في دائرة، كل بند كرت: chip `Action needed` (أحمر) أو `No action` (أخضر)، اسم المرسل، العنوان، **Impact:** الأثر، عنوان الإيميل الأصلي، وأزرار: `View source` · `Explain this in simple language` · `Why does this matter to me?` (الأخيرين يفتحون صندوق شرح داخل الكرت).

#### القسم 3: Priority Inbox
- عنوان + فلاتر chips مع العدد: `All 387` · `Urgent 3` · `Requires my action 8` · `Management 11` · `Waiting for my approval 2` · `Information only 237` · `Already resolved 88` · `Duplicate 54` · `Upcoming deadline 8`.
- البحث يفلتر بالعنوان والنص والمرسل.
- عمودين: قائمة (60 أول وزر `Show more`) + تفاصيل. على الجوال: القائمة بس، والضغط يفتح التفاصيل مع زر `Back to list`.
- **صف الإيميل:** نقطة لون التصنيف، المرسل، chip التصنيف، الوقت، العنوان، سطر مختصر. المنجز مشطوب.
- **التفاصيل:** الإيميل كامل + كرت `AI analysis` يجاوب 6 أسئلة:
  `What is this email about?` · `What exactly is expected from me?` · `When is the deadline?` · `What happens if I delay?` · `Has anyone already handled this?` · `Suggested response` (معاينة الرد).
  للإيميلات المعلوماتية: «Nothing. Information only.» / «No deadline.» / «Nothing changes; you can read it later or skip it.» / «No reply needed.»
- أزرار إجراءات: `Generate reply` · `Add to today's plan` · `Mark as reviewed` · `Mark as completed` · `Delegate` (نافذة تختار زميل + `A handover note is drafted for you to send. Nothing is sent automatically.`) · `Set reminder` (Today 3:00 PM / Tomorrow 9:00 AM / Next week) · `View full conversation` (الثريد كامل مرتب زمنيًا).
- ملاحظة: `Emails are shown in their original language.`

#### القسم 4: My Action Plan
مفتاح بين `Priorities` و `Today's schedule`.
- **Priorities:** كرت `How 26 pending tasks became 8` بشريط مقسوم: 8 أحمر (Need your action) · 7 أخضر (Done by colleagues) · 6 بنفسجي `#8B5CF6` (Duplicates) · 5 رمادي (Reassigned). ثم أعمدة: `DO NOW` · `DO TODAY` · `DO THIS WEEK` · `NO ACTION REQUIRED`. كل مهمة كرت: العنوان، ليش، chips (الموعد، الدقائق، سبب الأهمية)، زر `Mark done`، وقائمة تغيير الأولوية. المكررة تقول «duplicate of …» والمنقولة «now owned by …».
- **Today's schedule:** رسالة الخطة، شريط «Working capacity» ملوّن حسب الأنواع (Urgent/Weekly/Meetings/Focus/Breaks) + `Free until 5:00 PM`، ثم خط زمني بلوكات (الوقت، المدة، العنوان، النوع، زر Mark done، والاستراحة أيقونة قهوة).
- زر `Reorganize my day` → نافذة `What changed today?` بخيارات:
  `I have only two hours available.` · `I want to focus on urgent work only.` · `I have unexpected meetings.` · `I am feeling overwhelmed.` · `I want to finish my most important work before lunch.` · `Back to the balanced plan` — كل وحدة تبدّل للخطة المقابلة (two/urg/mtg/calm/lunch/def).
- المهام المضافة من الصندوق تطلع تحت `Added from your inbox (fits in the buffer)`.

#### القسم 5: Smart Replies
- تحذير أعلى بنقطة كهرمانية: `Drafts are never sent automatically. You stay in control of every external action.`
- قائمة الـ6 ردود (الاسم + النوع)، وتحت: نغمات `Professional · Friendly · Concise · Diplomatic · Executive` + لغة `Arabic | English`.
- الإيميل الأصلي (`Original email`) ثم الرد المقترح (`Suggested reply`) يتبني من النقاط حسب النغمة (التحية والختام تتغير حسب النغمة).
- أزرار: `Regenerate` (يبدّل الصيغة) · `Make shorter` (يشيل نقطة) · `Make more professional` · `Edit response` · `Copy response` · `Save draft` · `Review before sending`.
- نافذة المراجعة: 3 خانات تحقق: `Facts match the source email` · `Tone and recipient are right` · `No confidential details added` → زر `Mark as ready to send` (يتفعّل بعد الثلاث). ملاحظة: `This demo never sends email. You would send it yourself from your mail app.` الحالة: Ready to send / Not reviewed.
- زر `Review all drafts`.

#### القسم 6: Meetings
- chip `12 invitations`. 4 أقسام: Mandatory (3) · Optional (4) · Already held during your leave (3) · Scheduling conflicts (2).
- كل اجتماع: التاريخ والوقت، العنوان، المنظم، chip التوصية (`Attend` أحمر ...)، وتنفتح تفاصيل: Purpose · Expected contribution · Background · Documents to review · Suggested questions · Recommended · Reason. والتعارض يقول «Conflicts with …».
- زر `Prepare me for this meeting in 60 seconds` → نافذة `60-second read`: Meeting summary · Key discussion points · Questions you may be asked · Outstanding decisions · Relevant emails. أي معلومة مو موجودة: `Not in your emails. Confirm this before the meeting rather than guessing.` (ملاحظة: الملخص يجي قبل قسم المعلومات).

#### القسم 7: Pending Approvals
- `Nothing is approved automatically. You confirm each approval yourself.`
- Pending (2): E01 (Due Today 10:30) و E06 (Due +3، 5:00 PM). كل وحدة: العنوان، المرسل والقسم، الشرح، زر أحمر `Review and approve` + `View source`.
- النافذة: خانة `I have reviewed the source document` → `Record approval (demo)` (يتفعّل بعد التحقق) + `Cancel`. بعدها: `Approved by you (demo record)`.
- `Closed while you were away`: Project Horizon Q1 budget (Done) · Purchase request PR-118 (UAT laptops) (Done).

#### القسم 8: Documents
- `Documents that changed while you were away, and what changed.` شبكة 3 أعمدة للـ6 مستندات: العنوان، من، التاريخ، chip الحالة، `What changed`، زر `Summarize for me` (يفتح الملخص).

#### القسم 9: Follow-ups
مفتاح 3 تبويبات: `Waiting for me (8)` · `I'm waiting for (5)` · `Already resolved`.
- **Waiting for me:** جدول (وعلى الجوال كروت): Person · Request · Requested · Reminders (رقم بدائرة حمراء) · Waiting (x days) · Deadline · Why it is urgent · Reply (`Draft ready`). أزرار: `Prepare all pending responses` (أحمر) و `Show me who I am waiting for`.
- **I'm waiting for:** `Requests that belong to someone else. Follow up only where you actually need the answer.`
- **Already resolved:** `Old requests that look urgent but need nothing from you.` + `Show full conversation / Hide conversation`.

#### القسم 10: AI Assistant
- رسالة ترحيب: `Hi Sara. I've organized your 387 emails, 26 tasks and 12 meeting invitations. Ask me anything about them, or pick a question.`
- خانة `Ask about your catch-up…` + زر Send، وعمود أسئلة مقترحة (13):
  What is the most important thing I need to do today? · What did my manager ask me to do? · Who is waiting for my response? · Which requests have already been resolved? · What deadlines changed while I was away? · What can I safely postpone? · Prepare my replies. · Prepare me for my next meeting. · What important decisions did I miss? · Summarize everything in five bullet points. · Explain all of this in Arabic. · Give me a 30-second briefing. · What should I tell my manager today?
- **المنطق:** إجابات مكتوبة مسبقًا `ANS` لكل مفتاح، تُبنى من البيانات (مو نص ثابت فقط). السؤال الحر يتوجّه بـ regex (إنجليزي وعربي):
  `most important|first|start|أهم|ابدأ` → top · `manager|khalid|boss|مدير|خالد` → mgr · `waiting for my|who.*wait|ينتظر` → waiting · `resolv|closed|solved|حل` → resolved · `deadline|date|changed|موعد|مواعيد` → deadlines · `postpone|later|delay|wait|أجل|تأجيل` → postpone · `repl|draft|respond|رد` → replies · `meeting|prepare me|اجتماع` → nextmtg · `decision|قرار` → decisions · `five|5 bullet|summar|خمس|لخص` → five · `arabic|عربي` → arabic · `30|brief|ملخص` → brief30 · `tell|say|أقول` → tellmgr.
- قبل الرد تطلع 3 نقاط «يكتب...» لحظة. لو ما تطابق شي: **ما يخمّن** — `I couldn't find a reliable answer to that in your demo data, and I won't guess. Try one of the suggested questions, such as "…"`.
- المحادثة تنحفظ في `S.chat` وتنزل تلقائي لآخرها.

#### القسم 11: Time Saved
- كرتين: **Before AI** (حد علوي أحمر، أيقونات تحذير): 387 emails to review · 26 pending tasks to investigate · 12 meeting invitations to assess · Many duplicated follow-ups · Unclear priorities · Estimated review time: 270 minutes.
  **After AI** (حد علوي أخضر، علامات ✓): 8 actionable requests · 3 urgent priorities today · 5 actions scheduled this week · 6 suggested replies · A personalized daily schedule · Estimated review time: 15 minutes.
- رسم أعمدة: عمود أحمر **270 min** (Before AI) يطلع 100%، وعمود أخضر **15 min** (After AI) بنسبة 15/270 (يتحرك بعد 60ms).
- `Estimated time recovered` **255 min** · `Equivalent to` **4 h 15 min** · `Illustrative reduction in review time` **94.4%** + ملاحظة توضيحية.
- **حاسبة المؤسسة** `What could this mean for your organization?`: 4 مدخلات — Number of employees (500) · Vacations per employee per year (2) · Manual review time (minutes) (270) · AI-assisted review time (minutes) (15).
  المعادلة: `ساعات = موظفين × إجازات × (يدوي − ذكي) / 60` ← مع الافتراضي = **4,250 ساعة**، و`أيام = ساعات / 8` (working days of 8 hours). تتحدث لحظيًا وتنحفظ. ملاحظة: `Illustrative estimate calculated only from the values you enter. Not a measured or promised result.`

### 6.5 نافذة تحديث المدير (Return-to-work update)
- تنفتح من Overview. نص تحديث جاهز لخالد مبني من البيانات (وش انجز، وش اليوم، وش يحتاج دعم).
- مفتاح: `Original` · `Shorten` · `Translate to Arabic` · `Convert to Teams message` — كل وحدة تعطي نسخة مختلفة. وأزرار Edit و Copy.

### 6.6 النوافذ المنبثقة (Modal) والتوست
- نافذة واحدة `#modal` (role dialog، aria-modal): هيدر بعنوان وزر إغلاق، جسم، فوتر. **Esc يسكّرها**، والتركيز يرجع للعنصر اللي فتحها.
- التوست أسفل الشاشة، يختفي بعد 2.6s. رسائل: Added to today's plan · Marked as reviewed · Marked as completed · Delegated · Reminder set · Approval recorded (demo) · Draft saved · Copied to clipboard.

### 6.7 معالجة الأحداث
**Event delegation** واحد على `document` يقرأ `data-*`:
`data-act` (camp, catchup, skipintro, toRelief, toDash, reset, side, bell, mgr, reorg, reviewall, prepall, mclose, unsel, clearq, more) · `data-view` · `data-lang` · `data-open` (فتح إيميل) · `data-tdone` · `data-sel` · `data-cat` · `data-fu` · `data-ap` · `data-mx` · `data-pd` ...
- `hashchange` يتعامل مع `#campaign` والأقسام.

---

## 7. فيديو الحملة (Campaign mode) — 30 ثانية

يفتح من أي زر Play أو `#campaign`، ويغطي الشاشة كاملة (`#camp`).

### التقنية
- **ساعة requestAnimationFrame** خاصة بالفيديو، والمشهد **دالة نقية للوقت**: `seek(t)` يرسم أي لحظة بالضبط (عشان الإيقاف والرجوع والسحب يشتغلون صح).
- المشاهد مكتوبة على **ساعة قصة من 20 وحدة** وتتمدد لـ 30 ثانية: `const DUR=30, K=DUR/20;` و `const t = C.t / K`.
- كل عنصر فيه:
  - `data-in="x"` = وقت ظهوره (يأخذ كلاس `.up` حركة طلوع، أو `.zoom` تكبير).
  - `data-cnt="start,end,target"` = عدّاد يعدّ بين وقتين.
  - `data-typ` = كتابة حرف حرف.
  - المشهد `.sc` فيه `data-a` و `data-b` = بداية ونهاية المشهد.
- المسرح يتقاس بـ **container queries** (`cqmin`) عشان يتكيّف مع 16:9 و 9:16.
- علامة ثابتة في الزاوية: `Concept demo · fictional data`.

### المشاهد (بوحدات القصة من 20)
| المشهد | الوقت | المحتوى |
|---|---|---|
| s1 | 0–3 | «First day back after vacation…» + رسم SVG لمكتب مع شاشة شاطئ ونخلة وكوب قهوة ببخار. عند 1.8 «قنبلة» تكبير: عدّاد ضخم 0→387 + «UNREAD EMAILS» |
| s2 | 3–6 | 8 فقاعات إشعارات متناثرة بزوايا مائلة تظهر كل 0.2: URGENT! · Any update? · Second reminder. · Approval required. · Meeting in 15 minutes. · Final reminder. · Please review. · Can you join? ثم تعتيم و3 أرقام تعدّ: 26 Pending Tasks · 12 Meetings · 8 Urgent Requests + «I need another vacation.» |
| s3 | 6–9 | «Let AI handle it.» + واجهة ChatConnect مصغّرة، مؤشر ماوس يتحرك ويضغط زر «HELP ME CATCH UP» (الزر دايم ظاهر، `.press` وقت الضغط)، يكتب «Tell me what I missed and organize my day.» |
| s4 | 9–13 | حلقة تقدم حمراء دائرية + عدّاد emails + 6 خطوات كل 0.55: Reviewing emails · Removing duplicates · Identifying completed requests · Prioritizing tasks · Preparing replies · Building today's plan |
| s5 | 13–17 | «387 Emails» ↓ «Only **8** Need Your Action» + 3 كروت: Urgent Today · This Week · Replies Ready + «Your day, organized»: 8:15 Approve monthly report · 8:25 Project update for manager · 8:45 Customer escalation · 9:25 Coffee break · 10:00 Management meeting |
| s6 | 17–20 | «4 hours and 15 minutes back.» + «Illustrative demo estimate.» + «Less Stress. More Coffee. Smarter Work.» + **Make It Smarter** + هاشتاق `#OplusAI` (ملفوف بـ `dir="ltr"` عشان ما ينقلب في العربي) |

**النص العربي للحملة بالخليجي:**
- c1: `أول يوم دوام بعد الإجازة…` · unread: `إيميل؟!`
- الإشعارات: `عاجل!` · `في أي جديد؟` · `تذكير ثاني` · `مطلوب اعتمادك` · `الاجتماع بعد ١٥ دقيقة` · `تذكير أخير` · `راجع المرفق` · `تقدر تنضم؟`
- `مهمة معلّقة` · `اجتماع` · `طلبات عاجلة` · `شكلي أحتاج إجازة ثانية!` · `خلّها على الذكاء الاصطناعي` · زر `ساعدني ألحق على شغلي` · `قول لي وش فاتني ورتّب لي يومي.`
- الخطوات: `مراجعة الإيميلات` · `حذف المكرر` · `تحديد الطلبات المنجزة` · `ترتيب الأولويات` · `تجهيز الردود` · `بناء خطة اليوم`
- `٣٨٧ إيميل` · `بس` `٨` `تحتاج تدخلك` · `مهام عاجلة اليوم` · `مهام خلال الأسبوع` · `ردودك جاهزة` · `يومك مرتّب`
- الخطة: ٨:١٥ اعتماد التقرير الشهري · ٨:٢٥ تحديث المشروع للمدير · ٨:٤٥ تصعيد العميل · ٩:٢٥ استراحة قهوة · ١٠:٠٠ اجتماع الإدارة
- `وقتك رجع لك: ٤ ساعات و١٥ دقيقة` · `تقدير توضيحي للعرض` · `قهوة أكثر، توتر أقل، وشغل أذكى` · `عرض توضيحي · بيانات افتراضية`
- **عدادات الحملة العربية تستخدم لغة الحملة نفسها** (أرقام عربية) مو لغة التطبيق.

### أدوات التحكم
- مفتاح `🖥 16:9 | 📱 9:16`، مفتاح لغة الحملة.
- شريط: زر أحمر `Play/Pause` (عرض 120px)، `Restart`، خط زمني قابل للسحب (`role="slider"`، aria-valuemax 30، يشتغل بالأسهم)، عداد `0.0 / 30s`، `Replay` عند النهاية، `Fullscreen` (لو مو متاح: «Fullscreen isn't available here. Use Hide controls instead.»)، `Hide controls` (يرجعها H أو دبل كليك: «Press H or double-click to show controls»)، `Close demo`.
- خانة `Your campaign link` (تنحفظ في localStorage).
- **الكيبورد:** Space تشغيل/إيقاف · H إخفاء/إظهار · R إعادة · F ملء الشاشة · Esc إغلاق · الأسهم تقديم/تأخير.
- reduced motion: يفتح على الإطار الأخير بدون تشغيل تلقائي.
- `window.CAMP={open, close, seek, rebuild}` و `rebuild` لما تتغير اللغة.

---

## 8. العربي و RTL بالتفصيل
- `document.documentElement.lang` و `dir` يتغيرون (`rtl` للعربي) ويُحفظ الاختيار.
- كل نص بالواجهة موجود في القاموس `TX.en` و `TX.ar` (العربي فصيح مبسّط بصيغة المؤنث لسارة: «اضغطي»، «استخدمي»). الحملة بالخليجي.
- استخدم خصائص CSS المنطقية (`margin-inline-end`، `inset-inline-start`، `padding-inline`) عشان الانعكاس يصير تلقائي.
- الأيقونات الاتجاهية تنقلب، والقائمة الجانبية على الجوال تطلع من اليمين في العربي (`translateX(100%)`).
- الإيميلات تبقى بلغتها الأصلية (إنجليزي) مع ملاحظة، بس الردود فيها نسخة عربية.
- الأرقام والتواريخ بـ `ar-QA-u-ca-gregory-nu-arab`.
- تغيير اللغة وقت المقدمة يخلّيها تقفز للحالة النهائية.

---

## 9. التجاوب (Responsive)
- **≤1100px:** أعمدة الأولويات 2، KPIs 2×2، المساعد عمود واحد والأسئلة تلتف أفقيًا.
- **≤960px:** المقدمة عمود واحد والمشهد فوق (أقصى 520px)، 3 إشعارات بس، الارتياح عمود واحد، الصندوق شاشة وحدة (قائمة أو تفاصيل + زر رجوع)، الردود قائمة أفقية تتمرر، الشبكات عمود واحد، **القائمة الجانبية تصير درج منزلق** مع ظل.
- **≤640px:** زر Play يصير أيقونة، الجداول تصير كروت، كروت المهام chips حقها تلتف.
- **لازم:** على عرض 390px ما يكون فيه تمرير أفقي أبدًا (`scrollWidth === 390`).

---

## 10. إمكانية الوصول
- كل زر أيقونة عليه `aria-label`. البحث عليه label مخفي `.sr`.
- `aria-live` للمحادثة والتوست. الخط الزمني `role="slider"`.
- أهداف لمس 44px على الأقل. حلقة تركيز واضحة.
- `aria-pressed` لأزرار Mark done.
- النافذة: Esc وإرجاع التركيز.

---

## 11. الأخطاء اللي صارت وانحلت (انتبه لها)
1. Playwright ما قدر يضغط `[data-lang=ar]` لأن الشاشات المخفية فيها نفس العناصر → **امسح innerHTML للشاشات غير النشطة**.
2. زر الحملة ما يبان لأن `.sc [data-in]{opacity:0}` أخفاه → كلاس `press` + `.cbtn{opacity:1!important}`، والمؤشر يتحرك بـ transform مباشر.
3. عدادات الحملة العربية كانت تاخذ لغة التطبيق → خلها تاخذ `C.lang`.
4. `ar-SA` طلع تواريخ هجرية → `ar-QA-u-ca-gregory-nu-arab`.
5. معاينة الرد في الإيميل كانت تقص أسطر غلط → `.slice(1,-1)` (بدون التحية والتوقيع).
6. الإشعارات غطّت عداد الإنبوكس → ضيّقها وخلّ العداد على اليسار، و3 بس على الجوال.
7. خلفية الصفحة ما توصل للآخر → `min-height:100dvh`.
8. chips كروت المهام طلعت برا الكرت → `flex-wrap`.
9. ترتيب تجهيز الاجتماع → الملخص قبل المعلومات.
10. `#OplusAI` انعكس في RTL → `dir="ltr"`.
11. الصندوق لازم يترتب حسب أولوية التصنيف مو بس التاريخ.

---

## 12. قائمة الفحص قبل التسليم
- [ ] 387 = 3+5+42+96+73+88+54+26 بالضبط، وكل الأرقام متسقة في كل الشاشات.
- [ ] 26 مهمة = 8+7+6+5، و12 اجتماع = 3+4+3+2، و6 ردود، و8 ينتظرونك، و5 تنتظرهم.
- [ ] شاشة الارتياح تنتهي على 3 / 5 / 6 / 379 / 12 / 4.
- [ ] فلتر Urgent يطلع 3 صفوف بالضبط.
- [ ] ما فيه أي إرسال أو اعتماد أو حذف تلقائي، وكل مكان فيه تنبيه «تجريبي».
- [ ] العربي كامل وRTL سليم في كل الشاشات والحملة.
- [ ] الحملة: 30 ثانية، تشغيل/إيقاف/إعادة/سحب/ملء شاشة/إخفاء أدوات، 16:9 و 9:16، والمشاهد تطلع صح عند 4.4 و13.4 و22 و30 ثانية.
- [ ] reduced motion يشتغل.
- [ ] صفر أخطاء Console على الكمبيوتر وعلى جوال 390px، وبدون تمرير أفقي.
- [ ] افحص بـ Playwright: لقطات للمقدمة، المحادثة، الارتياح، كل أقسام اللوحة، العربي، وإطارات الحملة.

---

## 13. (إضافي) فيديو الشرح 60 ثانية
بعد التطبيق انعمل فيديو شرح عمودي 9:16 (1080×1920، 60fps، إنجليزي) بأداة motion-reel: صور شاشة حقيقية من التطبيق داخل إطار جوال مرسوم بالكود على canvas، موسيقى house مولّدة 120 BPM بمقام D major (الدروب عند الثانية 12)، ومؤثرات صوتية على الإيقاع، و mastering على ‎-14 LUFS. التسلسل: المشكلة (387، 26 مهمة، 12 اجتماع، 54 مكرر، 270 دقيقة) ← الفكرة ← طريقة العمل (اطلب مرة، يقرأ كل شي، 387 ← 8) ← الفوائد (الصندوق، الخطة، الردود، الاجتماعات، المساعد) ← الوقت (270 ← 15 دقيقة، تقدير توضيحي) ← الثقة (لا إرسال/اعتماد/حذف تلقائي) ← الخاتمة «Make it smarter. #OplusAI».
