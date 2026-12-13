# Build prompt: "BACK FROM LEAVE", full specification

> Copy this whole file and give it to the AI. It is written as direct instructions.
> Text inside `code marks` must be used exactly as written: names, numbers, UI strings, colours.

---

## 0. The task in short

Build a complete, working, interactive web app (not a slide deck or a written proposal) called **BACK FROM LEAVE**. It is an "AI-powered return-to-work assistant" inside a platform called **ChatConnect**. It is a concept entry for Ooredoo's internal employee AI challenge, **"Make It Smarter"**.

The story: an employee, **Sara Al-Mansoori**, comes back from 14 days of leave to **387 unread emails**. She presses one button. A simulated assistant reads everything and shows her that **only 8 need her action**. It then builds her a dashboard with a sorted inbox, a day plan, draft replies, meeting briefs, approvals, documents, follow-ups, a chat assistant and a time-saved calculator. There is also a built-in 30-second autoplay "campaign video".

### Mandatory rules (never break these)
1. **All data is fictional**, and every screen says so clearly: "Concept demonstration · fictional data". Never claim a real integration with ChatConnect, Outlook or any other system.
2. **No auto-sending, no auto-approving, and no deleting emails.** The user confirms every external action, and the app never actually sends anything.
3. **Fully bilingual:** English (default) and Arabic, with full RTL. A language switch appears on every screen.
4. **Reduced motion** (`prefers-reduced-motion`): when it is on, every animation jumps straight to its final state.
5. **Zero console errors.**
6. **Numbers must be exact and consistent everywhere** (see the details below).
7. It runs as a single self-contained HTML file: no framework, no server.

---

## 1. Tech and file structure

- **Plain HTML, CSS and vanilla JavaScript.** No React, no libraries.
- Fonts from Google Fonts:
  `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap`
  - English: `Figtree`, then `IBM Plex Sans Arabic`, then `system-ui`.
  - Arabic (`html[lang=ar]`): `IBM Plex Sans Arabic` first, then `Figtree`.
- The code is split into 4 parts in `src/`. A `build.sh` script merges them into one `index.html`:
  1. `src/1-head.html`: doctype, head, meta, all CSS, and the body skeleton.
  2. `src/2-data.js`: all fictional data, exported as `window.BFL`.
  3. `src/3-app.js`: i18n dictionary, state, screens, dashboard, modals and events. Exposes `window.BFLAPP`.
  4. `src/4-camp.js`: the 30-second campaign video. Exposes `window.CAMP={open,close,seek,rebuild}`.
- `build.sh`:
  ```sh
  #!/bin/sh
  cd "$(dirname "$0")"
  { cat src/1-head.html; echo '<script>'; cat src/2-data.js src/3-app.js src/4-camp.js; echo '</script>'; echo '</body></html>'; } > index.html
  echo "built index.html ($(wc -c < index.html) bytes)"
  ```
- Wrap each JS file in a `{ ... }` block so variables don't leak.
- The final file is about 234 KB.

### Head
- `<html lang="en" dir="ltr">`, `meta charset utf-8`, `viewport width=device-width, initial-scale=1`, `<title>Back From Leave</title>`.
- `preconnect` to fonts.googleapis.com and fonts.gstatic.com.
- `<noscript>`: "Back From Leave is an interactive demo and needs JavaScript."

### Body skeleton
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
- The visible screen has class `.on`. **Important:** when you switch screens, clear the `innerHTML` of the hidden screens. Otherwise elements are duplicated, which breaks selectors and tests.

---

## 2. Visual identity (design tokens)

CSS variables on `:root`, with `color-scheme: light dark` and `light-dark()` (automatic dark mode):

| Variable | Light | Dark |
|---|---|---|
| `--bg` | `#F6F7F9` | `#0E0E11` |
| `--card` | `#FFFFFF` | `#18181C` |
| `--card2` | `#FAFAFB` | `#1F1F24` |
| `--ink` (text) | `#18181B` | `#F4F4F5` |
| `--mut` (secondary text) | `#5F5F67` | `#A1A1AA` |
| `--line` (borders) | `#E4E4E7` | `#2C2C33` |
| `--red` | `#ED1C24` | `#ED1C24` |
| `--redd` | `#C8141B` | `#FF4A50` |
| `--rs` (light red surface) | `#FDECEC` | `#34161A` |
| `--green` | `#16A34A` | |
| `--gd` | `#15803D` | `#4ADE80` |
| `--gs` | `#E8F6EE` | `#0F2C1B` |
| `--amber` | `#F59E0B` | |
| `--ad` | `#B45309` | `#FBBF24` |
| `--as` | `#FEF4DC` | `#33260B` |
| `--blue` | `#2563EB` | `#60A5FA` |
| `--bs` | `#EAF0FE` | `#132042` |

- Card shadow: `--sh: 0 1px 2px rgba(24,24,27,.05), 0 8px 24px -12px rgba(24,24,27,.12)`
- Large shadow: `--sh2: 0 20px 60px -20px rgba(24,24,27,.35)`
- Card radius: `--r: 16px`
- Required brand colours: red `#ED1C24`, white, charcoal `#18181B`, background `#F6F7F9`, green `#16A34A`, amber `#F59E0B`, grey `#71717A`.
- Body: `font: 16px/1.55`, `-webkit-font-smoothing: antialiased`, `overflow-x: clip`.
- Headings: `line-height 1.12`, `letter-spacing -.01em`.
- `*{box-sizing:border-box;min-width:0}`
- Focus ring: `outline: 3px solid color-mix(in srgb, var(--red) 55%, transparent); outline-offset: 2px`.
- `.screen{min-height:100vh; min-height:100dvh}`, so the background reaches the bottom.

### Core components
- **`.btn`**: inline-flex, 8px gap, **min-height 44px** (comfortable touch target), padding 10px 18px, 12px radius, `--line` border, `--card` background, weight 600, 15px. It scales to `.97` while pressed.
  - `.btn.p` (primary): red background, white text, shadow `0 8px 20px -8px rgba(237,28,36,.6)`, hover `#d5141c`.
  - `.btn.g` (ghost), `.btn.sm` (36px, 14px text, 10px radius), `.btn.ok` (light green), `[disabled]` (opacity 0.5).
- **`.chip`**: 99px pill, 13px, weight 600. Colours: `.r` red, `.a` amber, `.g` green, `.b` blue.
- **`.seg`**: segmented control. The selected button (`.on`) gets a white background and a shadow.
- **`.card`**: `--card` background, border, 16px radius, shadow.
- **`.demo`**: 13px grey text with a 6px amber dot before it (the "demo" marker).
- **Icons**: hand-made line SVGs (viewBox 24, stroke 1.8, round caps), 20px; small ones (`.s`) are 16px. The `arrow` icon flips in RTL (`[dir=rtl] .flip{transform:scaleX(-1)}`).
  Required icons: mail, check, clock, cal, home, spark, tasks, reply, users, shield, doc, loop, chat, timer, search, bell, play, pause, restart, expand, eyeoff, globe, menu, x, copy, edit, arrow, alert, coffee, userplus, monitor, phone, send, eye, down, zap, calc, side.
- **Logo**: a 34px red square with 10px corners and a white `loop` icon (two circular arrows) inside. Next to it, `BACK FROM LEAVE` (weight 800, 17px), with a small line under it: `Your AI-powered return-to-work assistant`.

---

## 3. Dates (relative to today)

All dates are computed from today, so the demo always looks live:
```js
const D0 = today at 00:00
const rel = n => today + n days
const nextDow = w => days until the next weekday w (today itself → 7)
const TUE=nextDow(2), WED=nextDow(3), THU=nextDow(4)
const NEWGO=12, OLDGO=5   // new and old go-live dates
```
- Times are stored as minutes since midnight (for example, 630 = 10:30).
- English uses `en-GB` for dates and `en-US` for numbers and times.
- **Arabic:** use the locale `ar-QA-u-ca-gregory-nu-arab` (Arabic digits and the Gregorian calendar). **Do not use `ar-SA`**: it gives Hijri dates.
- Helpers: `fD(n)` returns "Today / Tomorrow / Yesterday" or a short date; `fT(m)` returns a time; `fDL([day,min])` returns, for example, "Today, 10:30 AM".

---

## 4. Fictional data (`window.BFL`)

### 4.1 People, `P` (each has an English name, Arabic name, role, department and avatar colour)
| Key | Name | Arabic | Role | Department | Colour |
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

There is also a `POOL` of 16 extra names for generated emails (for example Ahmed Saeed / Network Planning, Mona Khalifa / Marketing, Priya Nair / IT Architecture).

### 4.2 Email categories, `CATS`: **the total must be exactly 387**
| Key | Count | Name | Arabic | Colour |
|---|---|---|---|---|
| urg | **3** | Urgent actions | إجراءات عاجلة | #ED1C24 |
| wk | **5** | Actions this week | إجراءات هذا الأسبوع | #F59E0B |
| info | **42** | Important information | معلومات مهمة | #3B82F6 |
| fyi | **96** | CC and FYI | نسخة للعلم | #A1A1AA |
| auto | **73** | Automated notifications | إشعارات آلية | #C4C4CC |
| res | **88** | Resolved conversations | محادثات تم حلها | #16A34A |
| dup | **54** | Duplicates and superseded | مكررة أو أحدث منها متوفر | #8B5CF6 |
| news | **26** | Newsletters and announcements | نشرات وإعلانات | #0EA5E9 |

### 4.3 Emails, `E` (387 emails)
- **32 handwritten emails** (E01–E32) with full, realistic bodies. A **seeded** generator creates the rest, so they come out the same every time, until each category reaches its count.
- Each email has:
  - `id`, `cat`, `from`.
  - `d`: relative day (negative means in the past).
  - `tm`: time in minutes.
  - `th`: thread id.
  - `appr`: needs approval.
  - `mgmt`: from management.
  - `subj`, `body`.
  - `sum`: the AI summary.
  - `act`: what is expected.
  - `dl`: deadline as [day, minute].
  - `delay`: what happens if you delay.
  - `hand`: whether anyone has already handled it.
  - `rep`: the id of the suggested reply.
- **Sort order:** by category in the order `['urg','wk','info','fyi','dup','res','auto','news']`, then newest first.

**The 3 urgent emails (urg):**
1. **E01**, from noura, yesterday 10:12, needs approval: `Approval required: November management report (due today 10:30)`.
   - Summary: Finance needs your approval on the November management report by 10:30 today, so the pack reaches the Executive Office at 11:00.
   - If delayed: the pack arrives late.
   - Already handled? Partly: Hamad pre-checked the figures, but the approval must come from you as the named owner.
   - Reply: R1.
2. **E02**, from khalid (the manager), today 7:12, management: `Project Horizon: your written update needed by 12:00`.
   - Asks for a written update (progress, revised date, top three risks, support needed) by 12:00.
   - Reply: R2.
3. **E03**, from faisal, yesterday 9:05: `Escalation CX-4471: Bayview Logistics, response due 2:00 PM today`.
   - A customer escalation (a fictional company) that needs your confirmation of business impact and remediation date before 2:00 PM.
   - Reply: R3.

**The 5 "this week" emails (wk):**
- **E08**, aisha (management): `Monthly Management Review moved to Wednesday: please confirm attendance and slides` (reply R4)
- **E05**, maryam: `Reminder: annual performance self-assessment closes Thursday` (30 minutes; Thursday 5:00 PM)
- **E04**, lina: `Revised Project Horizon progress report: please use the new template` (PMO template v3; Tuesday 5:00 PM; reply R5)
- **E06**, omar (approval): `Leave request for 28 to 31 December: needs your approval`
- **E07**, hassan: `Input needed: analytics vendor contract renewal` (reply R6)

**Information examples:**
- E09, fatima: `Decision: Project Horizon delivery extended by five working days`
- E11, noura: `Approved: Project Horizon Q1 budget`
- E15, khalid: `Notes from the team meeting: two new actions for Sara`
- E16, fatima: `Q1 priorities: customer self-service is number one`
- Generated ones such as `Update: Data governance board`, `Decision log: IT change freeze` and `For information: 5G coverage update timeline`.

**Threads that must exist:**
- A service issue that was resolved (E17–E21).
- Three emails for one request (E26, E27, E01).
- A deadline that changed (E28 → E09).
- A withdrawn request (E22, E23).
- A task reassigned to Hamad (E24, E25).

### 4.4 Tasks, `TASKS`: 26 tasks, split **8 / 7 / 6 / 5**
Each task has:
- `id`, `g` (group).
- `pri`: now / today / week / none.
- `src`: the source email.
- `eff`: effort in minutes.
- `dl`, `t` (title, en/ar), `imp`, `why`.

**8 need your action (g:'act'):**
| ID | Priority | Min | Deadline | Title |
|---|---|---|---|---|
| T1 | now | 10 | today 10:30 | Approve the November management report |
| T2 | today | 20 | today 12:00 | Send the Project Horizon update to Khalid |
| T3 | today | 25 | today 2:00 PM | Review the Bayview Logistics escalation (CX-4471) |
| T4 | week | 60 | +2 days 5:00 PM | Rebuild the progress report in PMO template v3 |
| T5 | week | 30 | +3 days 12:00 | Send vendor renewal input to Procurement |
| T6 | week | 5 | +3 days 5:00 PM | Approve Omar's leave request |
| T7 | week | 30 | +4 days 5:00 PM | Complete the performance self-assessment |
| T8 | week | 15 | +2 days 5:00 PM | Confirm the Monthly Management Review and send slides |

**7 done by colleagues (done):**
- T9: Send the Q3 dashboard to Strategy
- T10: Update the Project Horizon risk log
- T11: Answer the audit query on licence counts
- T12: Book the room for the Wednesday review
- T13: Investigate the Corniche Mall service issue
- T14: Share the onboarding pack with Reem
- T15: Collect three vendor quotes

**6 duplicates (dup):**
- T16: Approve monthly report (second reminder)
- T17: Review the November report (first request)
- T18: "Any update on Horizon?" (older ping)
- T19: CX-4471 auto-created CRM task
- T20: Progress report (calendar reminder)
- T21: Self-assessment (HR system reminder)

**5 reassigned (re):**
- T22: Prepare the vendor onboarding checklist
- T23: Draft the Q1 training schedule
- T24: Network capacity review input
- T25: Customer survey analysis
- T26: Q4 forecast input (request withdrawn)

### 4.5 "What I Missed": `SECS` + `MISSED`, 8 sections (A–H) and 16 items
Sections:
- A: Important decisions
- B: Management updates
- C: Project changes
- D: Team announcements
- E: Updated policies
- F: Changes affecting my work
- G: Issues already resolved
- H: Upcoming deadlines

Each item has:
- `s` (section), `src` (email), `who`.
- `act`: needs action, 1 or 0.
- `top`: shown in "4 updates to know".
- `t`, `imp` (impact), `simple` (plain-language explanation), `why` (why it matters to me).

Items:
- A: Project Horizon delivery extended by five working days (action, top) · Project Horizon Q1 budget approved (top)
- B: Monthly Management Review moved to Wednesday (action, top) · Customer self-service is the number one Q1 priority · New Director of Customer Experience appointed
- C: UAT sign-off date moved with the extension · Revised progress report requested in the new template (action)
- D: Reem Saleh joined the team · Two new actions assigned to you in the team meeting (action)
- E: Hybrid work policy updated from 1 January · New PMO reporting template (v3) is mandatory (top)
- F: Vendor onboarding checklist reassigned to Hamad
- G: Corniche Mall service issue resolved and confirmed · Q4 forecast input request withdrawn
- H: Monthly report approval due today 10:30 (action) · Performance self-assessment closes Thursday (action)

### 4.6 Meetings, `MEET`: 12 invitations, split **3 / 4 / 3 / 2**
Each meeting has:
- `id`, `cls` (mand / opt / done / conf), `d`, `s`, `e`, `org`, `t`.
- `pur`: purpose.
- `con`: expected contribution.
- `bg`: background.
- `docs`.
- `qs`: suggested questions.
- `rec`: recommendation.
- `why`.
- `brief`: the 60-second brief (sum, pts, ask, dec, refs).

The meetings:
- **Mandatory (3)**, all "Attend":
  - M1: Management meeting: Digital Programs (today 10:00–10:30, khalid)
  - M2: Monthly Management Review (+3 days, 9:00–10:30, aisha)
  - M3: Project Horizon steering committee (+4 days, 11:00–12:00, lina)
- **Optional (4):**
  - M4: Welcome coffee for Reem (today 2:00–2:30; Attend if possible)
  - M5: Digital innovation brown-bag (Optional: watch the recording)
  - M6: Vendor demo: analytics platform roadmap (Attend)
  - M7: HR town hall: hybrid policy Q&A (Optional)
- **Already held during your leave (3):**
  - M8: Q1 planning workshop (Read the notes)
  - M9: Project Horizon steering committee (Read the decision)
  - M10: Corniche Mall incident review (No action)
- **Scheduling conflicts (2):**
  - M11: Customer journey mapping workshop (Decline and propose Thursday)
  - M12: IT security awareness session (today 10:00, clashes with M1; Decline and watch the recording)

### 4.7 Suggested replies, `REPLIES`: 6 replies
| ID | Email | To | Type |
|---|---|---|---|
| R1 | E01 | noura | Approval acknowledgment |
| R2 | E02 | khalid | Management update |
| R3 | E03 | faisal | Follow-up response |
| R4 | E08 | aisha | Meeting confirmation |
| R5 | E04 | lina | Request for clarification |
| R6 | E07 | hassan | Deadline negotiation |
Each reply has `pts`, a list of points with two alternative wordings each (the "Regenerate" button switches between them), and `ar`, a complete Arabic version.

### 4.8 Follow-ups
- **`WAITME`: 8 people waiting for you.** Each has the person, the linked task, the request, the request date, the number of reminders, why it is urgent, and the reply:
  - noura / T1 (3 reminders)
  - khalid / T2 (2)
  - faisal / T3 (2)
  - lina / T4 (1)
  - hassan / T5 (1)
  - omar / T6 (1)
  - maryam / T7 (1)
  - aisha / T8 (1)
- **`WAITON`: 5 people you are waiting for:**
  - yousef: Final root-cause note for CX-4471
  - faisal: Two UAT testers from Customer Care
  - hamad: Vendor onboarding checklist
  - reem: Q1 training schedule draft
  - tariq: Customer survey analysis
- **`RTH`: 5 resolved threads:**
  - svc (E17–E21), "Urgent service issue: already resolved": resolved during your absence; nothing required from you.
  - dupl (E26, E27, E01), "Three emails, one request": only the latest message counts, and it is task 1 in your plan.
  - date (E28, E09), "Deadline changed": the old deadline is out of date; use the new date from the steering committee decision.
  - wd (E22, E23), "Request withdrawn".
  - re (E24, E25), "Task reassigned": now owned by Hamad.

### 4.9 Documents, `DOCS`: 6
| ID | Document | Owner | Status |
|---|---|---|---|
| D1 | PMO progress report template v3 | lina | Use this week |
| D2 | November management report | noura | Awaiting your approval |
| D3 | Project Horizon milestone tracker | lina | Updated |
| D4 | Hybrid work policy (from 1 January) | maryam | Read when convenient |
| D5 | CX-4471 root-cause note (draft) | yousef | Needed today |
| D6 | Analytics vendor contract summary | hassan | This week |

Each document also has `ch` (what changed) and `sum` (a summary).

### 4.10 Day plans, `PLANS`: 6 plans
Each plan has `msg` (en/ar) and `b`, a list of blocks. Each block has:
- `s`, `e` in minutes.
- `k`, the kind: urg / wk / mtg / foc / brk.
- `t`, the title.
- `tk`, the linked task.

The day starts at 8:00. The plans:
- **def** (balanced): "Balanced plan: all three urgent actions done before 10:00, with focus time and a real break."
  - It starts with: 8:00 Review AI catch-up summary (foc) → 8:15 Approve monthly report (T1) → 8:25 Prepare strategic project update (T2) → 8:45 Review customer escalation (T3) → coffee break → 10:00 management meeting …
- **two**: "Two hours only: the three urgent actions and meeting prep. Weekly items move to tomorrow."
- **urg**: "Urgent work only. Everything else is parked, not lost."
- **mtg**: "Rebuilt around an unplanned 45-minute meeting. The escalation is split so it still lands before 2:00 PM."
- **calm**: "One thing at a time. Short tasks first, real breaks, and nothing new after the meeting." (includes a "Short walk")
- **lunch**: "Your most important work finishes before 12:00, including the progress report."

---

## 5. State and storage

```js
const store = {get(k,d), set(k,v)}  // localStorage with key 'bfl-'+k, inside try/catch
fresh() = {screen:'intro', view:'overview', navOpen:false, em:{}, tk:{}, plan:'def', pd:{}, added:[],
  rp:{id:'R1', tone:'professional', v:0, cut:0, ar:0, edit:null, editing:0}, rpSt:{},
  filter:'all', q:'', sel:null, lim:60, fu:'me', ap:'pri', chat:[], appr:{},
  missOpen:{}, docOpen:{}, convOpen:{}, mgr:'orig'}
S = fresh() + {lang: store.get('lang','en'), collapsed:false,
  calc: store.get('calc',{emp:500,vac:2,man:270,ai:15}), link: store.get('link','')}
```
- Only three things are saved to localStorage: the language, the calculator values and the campaign link.
- "Restart experience" resets everything to `fresh()` and returns to the intro.
- Derived counters, updated live when a task is completed:
  - Urgent left: act tasks with priority now/today that are not done.
  - This week left: act tasks with priority week that are not done.
  - Done: out of 8.
  - Drafts: 6.
  - Waiting: WAITME entries whose task is not done.
  - Approvals: E01 and E06, if not yet approved.
- Marking a task "Done" sets its source email to done, and that email shows struck through in the inbox.

### Helpers
- `$`: querySelector.
- `esc()`: HTML escaping, required for every piece of text.
- `t(key)`: dotted-path translation that falls back to English.
- `L(obj)`: picks en or ar.
- `N(n)`: number formatting for the current language.
- `nm(id)`: a person's name in the current language.
- `ini()`: initials for avatars.
- **Cancellable timers:** `later(fn, ms)` stores timer ids in a Set, and `clearT()` cancels them all on every screen change, so nothing fires after you leave a screen.
- `countUp(el, to, ms)`: a requestAnimationFrame counter with easing `1-(1-p)^3`. With reduced motion it writes the final number at once.
- `toast(msg)`: a small notice that disappears after 2.6 s.
- `copyText()`: copies to the clipboard; on failure it shows "Copy isn't available here. Select the text and copy it manually."

---

## 6. Screens, in order

### Shared header (`.top`)
- Logo and name on the left (`margin-inline-end:auto`), then the `EN | عربي` switch, then buttons.
- Padding `14px max(4vw,16px)`. It wraps on mobile.

### 6.1 Intro screen, `#s-intro` (the chaos)
**Header:** logo, language switch, a `▶ Play 30-second demo` button, and a ghost `Skip intro` button (goes straight to the dashboard).
**Layout:** two-column grid (`1fr` and `1.05fr`), max width 1320px.

**Left column:**
- `.demo` marker: `Concept demonstration · fictional data`
- Big heading (clamp 38–64px, weight 800, letter-spacing -.03em): `Welcome back, Sara!`
- Line: `We hope you enjoyed your 14 days away.`
- 4 stat cards, which enter with a spring bounce:
  - **387** Unread emails (hot / red)
  - **26** Pending tasks
  - **12** Meeting invitations
  - **8** Urgent requests (hot)
- A joke line: `I think I need another vacation.`
- A big red button, `✦ HELP ME CATCH UP`, with `Let AI organize everything for you.` next to it.

**Right column (a scene drawn entirely in SVG):**
- The scene:
  - a grey gradient desk and a dark laptop screen
  - a beach photo tilted -6° (orange→yellow sky, sun, blue sea, palm tree)
  - a plant in a red pot
  - **a small desk calendar showing today's real day number and month**
  - a red coffee mug with animated steam
- An "Inbox" window over the screen (3 dots) with a huge red counter that counts to 387, labelled "Unread emails". The counter is left-aligned so the notifications don't cover it.
- A column of pop-up notifications at the side: coloured initials avatar, name and message. There are 10 messages, each with an Arabic translation:
  1. lina: "Just following up on my previous email."
  2. khalid: "Can you please provide an update?"
  3. noura: "URGENT: Approval required." (urgent)
  4. aisha: "Management requested the report today." (urgent)
  5. it: "Reminder: Meeting starts in 15 minutes."
  6. hassan: "Please review the attached document."
  7. faisal: "Any update on this?"
  8. noura: "Second reminder."
  9. faisal: "Final reminder." (urgent)
  10. reem: "Welcome back! We need your support."

  Urgent ones get a red border. At most 5 show at once, and older ones fade out.
- Footer: `Concept demonstration for an employee AI innovation challenge. All people, companies, emails and results are fictional and simulated in your browser. Nothing is sent anywhere.`

**Animation timeline (ms):**
- 900: the inbox window appears.
- 1300: the counter starts counting to 387 over 5200 ms.
- 1700: 17 notifications start. The first gap is 900 ms and each gap shrinks ×0.84 (minimum 150 ms), so the chaos speeds up.
- 3600: the background turns light pink (`.storm`, `#FBF1F1`) over 1.2 s.
- 4300 + i×260: the stat cards enter and count up (900 ms).
- 5900: the whole scene shakes for 600 ms.
- 7300: the joke line appears.
- 8000: the help button appears.
- With reduced motion, if it was already seen, or after a language change: show the final state at once, with 5 static notifications.
- **On mobile (≤960px):** the scene goes above the text, notifications are narrower (`min(280px,56%)`), and **only 3** show.

### 6.2 Chat screen, `#s-chat` (ChatConnect)
- Header: logo, language switch, a `Skip →` button.
- A centred chat card:
  - Header: a red AI dot with a spark icon, `ChatConnect | AI Assistant`, and an amber chip `Concept demonstration`.
  - A message area (`aria-live="polite"`).
  - A composer with a round red send button.

**Sequence:**
1. After 500 ms, **the prompt types itself** into the composer (3 characters every 18 ms, with a blinking caret):
   ```
   I just returned from two weeks of vacation.

   Please review my emails, tasks, meeting invitations, and pending requests.

   Tell me what happened while I was away, identify what needs my attention, remove duplicates, prioritize my work, suggest replies, and create a realistic action plan for today.

   I don't want to spend my entire first day reading emails.
   ```
2. 450 ms after typing ends, the send button animates (`.go`) and the composer clears. 250 ms later, the message appears as a dark user bubble.
3. The assistant replies: `On it, Sara. Here's what I'm doing with your demo inbox:`, followed by a red progress bar, `0 / 387 emails scanned`, and 10 steps. Each step takes 330 ms: it spins, then turns into a green ✓, while the bar grows 10% and the counter grows by 38.7. The steps:
   1. Reviewing 387 emails
   2. Identifying duplicate conversations
   3. Detecting resolved requests
   4. Extracting important decisions
   5. Identifying urgent actions
   6. Reviewing meeting invitations
   7. Detecting conflicting deadlines
   8. Preparing suggested email replies
   9. Building a personalized daily schedule
   10. Preparing your executive summary
4. 300 ms after the last step: green text `Done. Your catch-up is ready.` and a `See my catch-up →` button. 1800 ms later it moves to the relief screen on its own.

### 6.3 Relief screen, `#s-relief`
- Header: logo, language switch, a Play demo button.
- Big heading: `Relax, Sara. You're all caught up.`
- Line: `Out of **387 emails**, only **8 require your action**.`
- **Waffle grid:** a card titled `Every square is one email`, with **387 small squares**.
  - Squares number `[17,64,103,150,198,241,290,344]` are key cells: the first 3 are red and the other 5 are amber.
  - At first every square is red (chaos). After 500 ms the grid calms (`.calm`): everything turns light grey except the 8 key cells.
  - Legend: `3 Urgent today` · `5 This week` · `379 No direct action`.
- 6 number cards. They enter 140 ms apart and count up over 1000 ms:
  - **3** Urgent actions today (red)
  - **5** Actions this week (amber)
  - **6** Draft replies prepared (green)
  - **379** Emails requiring no direct action
  - **12** Meeting invitations reviewed
  - **4** Important updates to know
- Time comparison card:
  - A red bar at 100%: `Manual review estimate`, **4 h 30 min**.
  - A green bar at 5.6%: `AI-assisted review estimate`, **15 min**.
  - Under them: `Illustrative demo estimates, not measured results.`
  - At the side: `Estimated time saved`, **4 h 15 min**.
- `Your first day back just got easier.` and a large red button (54px), `Open my dashboard →`.

### 6.4 Dashboard, `#s-dash`
**Layout:** a sidebar plus a main area.
- **Sidebar:** the logo, 11 nav buttons (icon, name, counter), and the `.demo` marker at the bottom. It can collapse to icons only.
  | Key | Name | Icon | Counter |
  |---|---|---|---|
  | overview | Overview | home | — |
  | missed | What I Missed | eye | top items (4) |
  | inbox | Priority Inbox | mail | urgent + week (8) |
  | plan | My Action Plan | tasks | 8 − done |
  | replies | Smart Replies | reply | 6 − ready |
  | meetings | Meetings | cal | 12 |
  | approvals | Pending Approvals | shield | 2 |
  | docs | Documents | doc | 6 |
  | follow | Follow-ups | users | 8 |
  | assistant | AI Assistant | spark | — |
  | time | Time Saved | timer | — |
- **Top bar**, in order:
  1. Collapse/expand menu button.
  2. Search: `Search 387 emails…`.
  3. Language switch.
  4. Bell with a red dot. It opens a list: `Approval due today at 10:30` · `Management meeting at 10:00` · `Customer response due at 2:00 PM` · `6 draft replies ready to review`.
  5. A red `Play 30-second demo` button (an icon on mobile).
  6. A restart button.
  7. An `SA` avatar.
- **Hash links:** every section has a hash (`#overview`, `#inbox`, …), and `#campaign` opens the video. Opening the page on a section hash goes straight to the dashboard. Use `history.replaceState` when the section changes.

#### Section 1: Overview
- Greeting: the full date, `Good morning, Sara.`, and `Here is everything you need to know after your vacation.`
- **"Start here" card** (red border and light red surface):
  - A chip `⚡ Start here`.
  - The first unfinished task by priority (Approve the November management report), with the reason.
  - Chips for the deadline and the minutes.
  - Two buttons: `Open email` and `✓ Mark done`.
  - When all 8 are done it reads `All eight actions are done. Enjoy the coffee.`
- 4 KPI cards: Urgent actions left today (3, red) · Actions left this week (5) · Draft replies ready (6) · People waiting for you (8).
- **Today's progress:** a progress bar ("x of 8 actions done"), the next 4 blocks from the plan, and a `See full plan` button.
- **Your 387 emails, sorted:** 8 category rows with proportional coloured bars (max 96). Clicking a row opens the inbox filtered to that category. A total row shows 387.
- **4 updates to know:** the top items from What I Missed, each with a button to its source email.
- **Resolved while you were away:** the first 4 RTH items, plus a `✦ Prepare my return-to-work update` button that opens the manager-update modal.
- Bottom card: `Illustrative time recovered today`, **4 h 15 min**, and a button to Time Saved.

#### Section 2: What I Missed
- Intro: `Everything important from your 14 days away, in eight groups. Every item links to its source email.`
- 8 sections, each with its letter (A–H) in a circle. Each item is a card with:
  - a chip: `Action needed` (red) or `No action` (green)
  - the sender's name and the title
  - **Impact:** the impact
  - the original email subject
  - buttons: `View source` · `Explain this in simple language` · `Why does this matter to me?` The last two open an explanation box inside the card.

#### Section 3: Priority Inbox
- Title, then filter chips with counts:
  - `All 387`
  - `Urgent 3`
  - `Requires my action 8`
  - `Management 11`
  - `Waiting for my approval 2`
  - `Information only 237`
  - `Already resolved 88`
  - `Duplicate 54`
  - `Upcoming deadline 8`
- Search filters by subject, body and sender.
- Two columns: a list (the first 60, with a `Show more` button) and a detail pane. On mobile only the list shows; tapping a row opens the detail with a `Back to list` button.
- **Email row:** category dot, sender, category chip, time, subject and a one-line preview. Done emails are struck through.
- **Detail pane:** the full email, plus an `AI analysis` card that answers 6 questions:
  1. `What is this email about?`
  2. `What exactly is expected from me?`
  3. `When is the deadline?`
  4. `What happens if I delay?`
  5. `Has anyone already handled this?`
  6. `Suggested response` (a preview of the reply)

  For information-only emails the answers are: "Nothing. Information only." / "No deadline." / "Nothing changes; you can read it later or skip it." / "No reply needed."
- Action buttons:
  - `Generate reply`
  - `Add to today's plan`
  - `Mark as reviewed`
  - `Mark as completed`
  - `Delegate`: a modal to pick a colleague, with the note "A handover note is drafted for you to send. Nothing is sent automatically."
  - `Set reminder`: Today 3:00 PM / Tomorrow 9:00 AM / Next week.
  - `View full conversation`: the whole thread in time order.
- Note: `Emails are shown in their original language.`

#### Section 4: My Action Plan
A switch between `Priorities` and `Today's schedule`.
- **Priorities:**
  - A card, `How 26 pending tasks became 8`, with a segmented bar: 8 red (Need your action) · 7 green (Done by colleagues) · 6 purple `#8B5CF6` (Duplicates) · 5 grey (Reassigned).
  - Then columns: `DO NOW` · `DO TODAY` · `DO THIS WEEK` · `NO ACTION REQUIRED`.
  - Each task is a card with the title, the reason, chips (deadline, minutes, why it matters), a `Mark done` button and a priority dropdown.
  - Duplicates say "duplicate of …"; reassigned tasks say "now owned by …".
- **Today's schedule:**
  - The plan message.
  - A "Working capacity" bar coloured by kind (Urgent / Weekly / Meetings / Focus / Breaks), plus `Free until 5:00 PM`.
  - A timeline of blocks: time, duration, title, kind and a Mark done button. Breaks show a coffee icon instead.
- A `Reorganize my day` button opens a modal, `What changed today?`. Each option switches to its plan:
  - `I have only two hours available.` → two
  - `I want to focus on urgent work only.` → urg
  - `I have unexpected meetings.` → mtg
  - `I am feeling overwhelmed.` → calm
  - `I want to finish my most important work before lunch.` → lunch
  - `Back to the balanced plan` → def
- Tasks added from the inbox appear under `Added from your inbox (fits in the buffer)`.

#### Section 5: Smart Replies
- A warning at the top with an amber dot: `Drafts are never sent automatically. You stay in control of every external action.`
- A list of the 6 replies (name and type). Under it, the tones `Professional · Friendly · Concise · Diplomatic · Executive` and the language switch `Arabic | English`.
- `Original email`, then `Suggested reply`. The reply is built from the points for the chosen tone; the greeting and sign-off change with the tone.
- Buttons:
  - `Regenerate` switches wording.
  - `Make shorter` drops a point.
  - `Make more professional`
  - `Edit response`
  - `Copy response`
  - `Save draft`
  - `Review before sending`
- The review modal:
  - 3 checkboxes: `Facts match the source email` · `Tone and recipient are right` · `No confidential details added`.
  - `Mark as ready to send` turns on only after all three are ticked.
  - Note: `This demo never sends email. You would send it yourself from your mail app.`
  - Status: Ready to send / Not reviewed.
- A `Review all drafts` button.

#### Section 6: Meetings
- A chip, `12 invitations`, and 4 sections: Mandatory (3) · Optional (4) · Already held during your leave (3) · Scheduling conflicts (2).
- Each meeting shows the date and time, the title, the organiser and a recommendation chip (`Attend` in red, and so on).
- It expands to show: Purpose · Expected contribution · Background · Documents to review · Suggested questions · Recommended · Reason.
- A conflict reads "Conflicts with …".
- A `Prepare me for this meeting in 60 seconds` button opens a `60-second read` modal with:
  - Meeting summary
  - Key discussion points
  - Questions you may be asked
  - Outstanding decisions
  - Relevant emails

  Anything not found says: `Not in your emails. Confirm this before the meeting rather than guessing.` The brief comes before the info section.

#### Section 7: Pending Approvals
- `Nothing is approved automatically. You confirm each approval yourself.`
- Pending (2): E01 (Due Today 10:30) and E06 (Due +3 days, 5:00 PM). Each shows the subject, the sender and department, an explanation, a red `Review and approve` button and `View source`.
- The approval modal: a checkbox `I have reviewed the source document`, then `Record approval (demo)` (enabled only after the checkbox) and `Cancel`. Afterwards the item reads `Approved by you (demo record)`.
- `Closed while you were away`: Project Horizon Q1 budget (Done) · Purchase request PR-118 (UAT laptops) (Done).

#### Section 8: Documents
- `Documents that changed while you were away, and what changed.`
- A 3-column grid of the 6 documents. Each card has the title, the owner, the date, a status chip, `What changed`, and a `Summarize for me` button that reveals the summary.

#### Section 9: Follow-ups
Three tabs: `Waiting for me (8)` · `I'm waiting for (5)` · `Already resolved`.
- **Waiting for me:** a table (cards on mobile) with these columns:
  - Person
  - Request
  - Requested
  - Reminders (a number in a red circle)
  - Waiting (x days)
  - Deadline
  - Why it is urgent
  - Reply (`Draft ready`)

  Buttons: `Prepare all pending responses` (red) and `Show me who I am waiting for`.
- **I'm waiting for:** `Requests that belong to someone else. Follow up only where you actually need the answer.`
- **Already resolved:** `Old requests that look urgent but need nothing from you.` Each has `Show full conversation / Hide conversation`.

#### Section 10: AI Assistant
- Welcome message: `Hi Sara. I've organized your 387 emails, 26 tasks and 12 meeting invitations. Ask me anything about them, or pick a question.`
- An input, `Ask about your catch-up…`, a Send button, and a column of 13 suggested questions:
  1. What is the most important thing I need to do today?
  2. What did my manager ask me to do?
  3. Who is waiting for my response?
  4. Which requests have already been resolved?
  5. What deadlines changed while I was away?
  6. What can I safely postpone?
  7. Prepare my replies.
  8. Prepare me for my next meeting.
  9. What important decisions did I miss?
  10. Summarize everything in five bullet points.
  11. Explain all of this in Arabic.
  12. Give me a 30-second briefing.
  13. What should I tell my manager today?
- **Logic:** each key has a pre-written answer in `ANS`, built from the data rather than fixed text alone. Free-text questions are routed with regexes (English and Arabic):

  | Pattern | Answer key |
  |---|---|
  | `most important\|first\|start\|أهم\|ابدأ` | top |
  | `manager\|khalid\|boss\|مدير\|خالد` | mgr |
  | `waiting for my\|who.*wait\|ينتظر` | waiting |
  | `resolv\|closed\|solved\|حل` | resolved |
  | `deadline\|date\|changed\|موعد\|مواعيد` | deadlines |
  | `postpone\|later\|delay\|wait\|أجل\|تأجيل` | postpone |
  | `repl\|draft\|respond\|رد` | replies |
  | `meeting\|prepare me\|اجتماع` | nextmtg |
  | `decision\|قرار` | decisions |
  | `five\|5 bullet\|summar\|خمس\|لخص` | five |
  | `arabic\|عربي` | arabic |
  | `30\|brief\|ملخص` | brief30 |
  | `tell\|say\|أقول` | tellmgr |

- A three-dot "typing" indicator shows briefly before each answer. If nothing matches, the assistant **does not guess**: `I couldn't find a reliable answer to that in your demo data, and I won't guess. Try one of the suggested questions, such as "…"`.
- The conversation is kept in `S.chat` and scrolls to the latest message.

#### Section 11: Time Saved
- Two cards:
  - **Before AI** (red top border, warning icons):
    - 387 emails to review
    - 26 pending tasks to investigate
    - 12 meeting invitations to assess
    - Many duplicated follow-ups
    - Unclear priorities
    - Estimated review time: 270 minutes
  - **After AI** (green top border, ✓ marks):
    - 8 actionable requests
    - 3 urgent priorities today
    - 5 actions scheduled this week
    - 6 suggested replies
    - A personalized daily schedule
    - Estimated review time: 15 minutes
- A bar chart: a red **270 min** bar (Before AI) at 100% and a green **15 min** bar (After AI) at 15/270. They animate 60 ms after the view opens.
- `Estimated time recovered` **255 min** · `Equivalent to` **4 h 15 min** · `Illustrative reduction in review time` **94.4%**, plus an illustrative note.
- **Organization calculator**, `What could this mean for your organization?`:
  - 4 inputs, with defaults: Number of employees (500) · Vacations per employee per year (2) · Manual review time (minutes) (270) · AI-assisted review time (minutes) (15).
  - Formula: `hours = employees × vacations × (manual − AI) / 60`. The defaults give **4,250 hours**. Also show `days = hours / 8` ("working days of 8 hours").
  - It updates live and is saved.
  - Note: `Illustrative estimate calculated only from the values you enter. Not a measured or promised result.`

### 6.5 Manager update modal (Return-to-work update)
- Opens from Overview. A ready-made update for Khalid, built from the data: what is done, what is happening today, and what support is needed.
- A switch: `Original` · `Shorten` · `Translate to Arabic` · `Convert to Teams message`. Each gives a different version, with Edit and Copy buttons.

### 6.6 Modal and toast
- One `#modal` (role dialog, aria-modal) with a header (title and close button), a body and a footer. **Esc closes it**, and focus returns to the element that opened it.
- The toast sits at the bottom of the screen and disappears after 2.6 s. Messages: Added to today's plan · Marked as reviewed · Marked as completed · Delegated · Reminder set · Approval recorded (demo) · Draft saved · Copied to clipboard.

### 6.7 Event handling
**One delegated listener** on `document` reads `data-*` attributes:
- `data-act`: camp, catchup, skipintro, toRelief, toDash, reset, side, bell, mgr, reorg, reviewall, prepall, mclose, unsel, clearq, more.
- Also: `data-view`, `data-lang`, `data-open` (open an email), `data-tdone`, `data-sel`, `data-cat`, `data-fu`, `data-ap`, `data-mx`, `data-pd`, and so on.

A `hashchange` listener handles `#campaign` and the section hashes.

---

## 7. Campaign mode: the 30-second video

It opens from any Play button or from `#campaign`, and covers the whole screen (`#camp`).

### Technique
- The video runs on its own **requestAnimationFrame clock**, and every frame is a **pure function of time**: `seek(t)` draws any moment exactly, so pause, rewind and scrubbing all work.
- Scenes are authored on a **20-unit story clock** and stretched to 30 seconds: `const DUR=30, K=DUR/20;` and `const t = C.t / K`.
- Element attributes:
  - `data-in="x"`: when the element appears. Class `.up` slides it up; `.zoom` scales it in.
  - `data-cnt="start,end,target"`: a counter that runs between two times.
  - `data-typ`: text that types letter by letter.
  - Each scene `.sc` has `data-a` and `data-b`: its start and end.
- The stage scales with **container queries** (`cqmin`), so it adapts to 16:9 and 9:16.
- A fixed corner label: `Concept demo · fictional data`.

### Scenes (in 20-unit story time)
**s1, 0–3:**
- "First day back after vacation…"
- An SVG desk with a beach screen, a palm tree and a steaming coffee mug.
- At 1.8, a zoom "bomb": a huge counter 0→387 and "UNREAD EMAILS".

**s2, 3–6:**
- 8 notification bubbles scattered at tilted angles, one every 0.2: URGENT! · Any update? · Second reminder. · Approval required. · Meeting in 15 minutes. · Final reminder. · Please review. · Can you join?
- Then the scene dims and 3 counters run: 26 Pending Tasks · 12 Meetings · 8 Urgent Requests.
- "I need another vacation."

**s3, 6–9:**
- "Let AI handle it."
- A mini ChatConnect window. A mouse cursor moves and clicks "HELP ME CATCH UP". The button is always visible and gets `.press` at the moment of the click.
- It types "Tell me what I missed and organize my day."

**s4, 9–13:**
- A red circular progress ring and an emails counter.
- 6 steps, one every 0.55: Reviewing emails · Removing duplicates · Identifying completed requests · Prioritizing tasks · Preparing replies · Building today's plan.

**s5, 13–17:**
- "387 Emails" ↓ "Only **8** Need Your Action".
- 3 cards: Urgent Today · This Week · Replies Ready.
- "Your day, organized": 8:15 Approve monthly report · 8:25 Project update for manager · 8:45 Customer escalation · 9:25 Coffee break · 10:00 Management meeting.

**s6, 17–20:**
- "4 hours and 15 minutes back."
- "Illustrative demo estimate."
- "Less Stress. More Coffee. Smarter Work."
- **Make It Smarter**, and the hashtag `#OplusAI`, wrapped in `dir="ltr"` so it doesn't reverse in Arabic.

**Arabic campaign text (Gulf dialect):**
- c1: `أول يوم دوام بعد الإجازة…` · unread: `إيميل؟!`
- Notifications: `عاجل!` · `في أي جديد؟` · `تذكير ثاني` · `مطلوب اعتمادك` · `الاجتماع بعد ١٥ دقيقة` · `تذكير أخير` · `راجع المرفق` · `تقدر تنضم؟`
- Stat labels: `مهمة معلّقة` · `اجتماع` · `طلبات عاجلة`
- Lines: `شكلي أحتاج إجازة ثانية!` · `خلّها على الذكاء الاصطناعي`
- Button: `ساعدني ألحق على شغلي` · prompt: `قول لي وش فاتني ورتّب لي يومي.`
- Steps: `مراجعة الإيميلات` · `حذف المكرر` · `تحديد الطلبات المنجزة` · `ترتيب الأولويات` · `تجهيز الردود` · `بناء خطة اليوم`
- Result: `٣٨٧ إيميل` · `بس` `٨` `تحتاج تدخلك` · `مهام عاجلة اليوم` · `مهام خلال الأسبوع` · `ردودك جاهزة` · `يومك مرتّب`
- Plan: ٨:١٥ اعتماد التقرير الشهري · ٨:٢٥ تحديث المشروع للمدير · ٨:٤٥ تصعيد العميل · ٩:٢٥ استراحة قهوة · ١٠:٠٠ اجتماع الإدارة
- Ending: `وقتك رجع لك: ٤ ساعات و١٥ دقيقة` · `تقدير توضيحي للعرض` · `قهوة أكثر، توتر أقل، وشغل أذكى` · `عرض توضيحي · بيانات افتراضية`
- **Arabic campaign counters use the campaign's own language** (Arabic digits), not the app's language.

### Controls
- A `🖥 16:9 | 📱 9:16` switch and a campaign language switch.
- The control bar:
  - a red `Play/Pause` button (120px wide)
  - `Restart`
  - a draggable timeline (`role="slider"`, aria-valuemax 30, works with the arrow keys)
  - a counter, `0.0 / 30s`
  - `Replay` at the end
  - `Fullscreen` (if unavailable: "Fullscreen isn't available here. Use Hide controls instead.")
  - `Hide controls` (H or a double-click brings them back: "Press H or double-click to show controls")
  - `Close demo`
- A `Your campaign link` field, saved to localStorage.
- **Keyboard:** Space play/pause · H hide/show · R restart · F fullscreen · Esc close · arrow keys seek.
- With reduced motion, it opens on the final frame without autoplay.
- `window.CAMP={open, close, seek, rebuild}`; `rebuild` runs when the language changes.

---

## 8. Arabic and RTL in detail
- Set `document.documentElement.lang` and `dir` (`rtl` for Arabic), and save the choice.
- Every UI string lives in the dictionary, in `TX.en` and `TX.ar`. The Arabic is simple Modern Standard Arabic, addressing Sara in the feminine ("اضغطي", "استخدمي"). The campaign uses the Gulf dialect.
- Use logical CSS properties (`margin-inline-end`, `inset-inline-start`, `padding-inline`) so the layout mirrors automatically.
- Directional icons flip, and on mobile the sidebar drawer slides in from the right in Arabic (`translateX(100%)`).
- Emails stay in their original language (English), with a note saying so; replies have a full Arabic version.
- Numbers and dates use `ar-QA-u-ca-gregory-nu-arab`.
- Changing the language during the intro jumps it to its final state.

---

## 9. Responsive
- **≤1100px:**
  - Priority columns go to 2.
  - KPIs go 2×2.
  - The assistant becomes one column, and the suggested questions wrap horizontally.
- **≤960px:**
  - The intro becomes one column, with the scene on top (max 520px) and only 3 notifications.
  - Relief becomes one column.
  - The inbox shows one pane at a time (list or detail, with a back button).
  - Replies become a horizontally scrolling list.
  - Grids become one column.
  - **The sidebar becomes a sliding drawer** with a shadow.
- **≤640px:**
  - The Play button becomes an icon.
  - Tables become cards.
  - Task-card chips wrap.
- **Required:** at 390px width there must be no horizontal scroll at all (`scrollWidth === 390`).

---

## 10. Accessibility
- Every icon button has an `aria-label`. The search field has a visually hidden `.sr` label.
- `aria-live` on the chat and the toast. The timeline uses `role="slider"`.
- Touch targets are at least 44px. The focus ring is clearly visible.
- Mark done buttons use `aria-pressed`.
- Modal: Esc closes it, and focus returns to the opener.

---

## 11. Bugs that happened and how they were fixed (avoid them)
1. Playwright couldn't click `[data-lang=ar]` because hidden screens held the same elements. Fix: **clear the innerHTML of inactive screens.**
2. The campaign's button was invisible because `.sc [data-in]{opacity:0}` hid it. Fix: a `press` class, `.cbtn{opacity:1!important}`, and a cursor moved directly with transform.
3. Arabic campaign counters used the app's language. Fix: use `C.lang`.
4. `ar-SA` produced Hijri dates. Fix: `ar-QA-u-ca-gregory-nu-arab`.
5. The reply preview in the email view sliced the wrong lines. Fix: `.slice(1,-1)` (drop the greeting and the signature).
6. Notifications covered the inbox counter. Fix: narrower notifications, a left-aligned counter, and only 3 on mobile.
7. The page background didn't reach the bottom. Fix: `min-height:100dvh`.
8. Task-card chips overflowed the card. Fix: `flex-wrap`.
9. Meeting brief order. Fix: the summary comes before the info section.
10. `#OplusAI` reversed in RTL. Fix: `dir="ltr"`.
11. The inbox must sort by category priority, not only by date.

---

## 12. Checklist before delivery
- [ ] 387 = 3+5+42+96+73+88+54+26 exactly, and every number is consistent on every screen.
- [ ] 26 tasks = 8+7+6+5; 12 meetings = 3+4+3+2; 6 replies; 8 waiting for you; 5 you are waiting for.
- [ ] The relief screen ends on 3 / 5 / 6 / 379 / 12 / 4.
- [ ] The Urgent filter shows exactly 3 rows.
- [ ] Nothing is sent, approved or deleted automatically, and every relevant place carries a "demo" notice.
- [ ] Arabic is complete, and RTL is correct on every screen and in the campaign.
- [ ] Campaign:
  - [ ] It runs 30 seconds.
  - [ ] Play, pause, restart, scrub, fullscreen and hide controls all work.
  - [ ] Both 16:9 and 9:16 work.
  - [ ] The right scenes show at 4.4, 13.4, 22 and 30 seconds.
- [ ] Reduced motion works.
- [ ] Zero console errors on desktop and on a 390px phone, with no horizontal scroll.
- [ ] Check with Playwright. Take screenshots of:
  - [ ] the intro, chat and relief screens
  - [ ] every dashboard section
  - [ ] the Arabic version
  - [ ] campaign frames

---

## 13. (Extra) The 60-second explainer video
- After the app, a vertical 9:16 explainer video was made with the motion-reel tool: 1080×1920, 60 fps, in English.
- **Picture:** real screenshots of the app inside a phone frame drawn in code on a canvas.
- **Sound:** a synthesized house track at 120 BPM in D major (the drop lands at 12 s), sound effects on the beat, and a master at -14 LUFS.
- **Sequence:**
  1. The problem: 387 emails, 26 tasks, 12 meetings, 54 duplicates, 270 minutes.
  2. The idea.
  3. How it works: ask once, it reads everything, 387 → 8.
  4. The benefits: inbox, plan, replies, meetings, assistant.
  5. Time: 270 → 15 minutes, labelled as an illustrative estimate.
  6. Trust: nothing sent, approved or deleted automatically.
  7. The end card: "Make it smarter. #OplusAI".
