{
/* ================= DATES ================= */
const D0=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();
const rel=n=>new Date(D0.getFullYear(),D0.getMonth(),D0.getDate()+n);
const nextDow=w=>{const k=(w-D0.getDay()+7)%7;return k||7};
const TUE=nextDow(2),WED=nextDow(3),THU=nextDow(4);
const fdE=(n,o)=>rel(n).toLocaleDateString('en-GB',o||{weekday:'long',day:'numeric',month:'long'});
const NEWGO=12, OLDGO=5; // go-live: old and new (5 working days later)

/* ================= PEOPLE ================= */
const P={
 sara:{n:'Sara Al-Mansoori',ar:'سارة المنصوري',role:'Senior Business Analyst',dept:'Digital Programs',c:'#ED1C24'},
 khalid:{n:'Khalid Al-Hajri',ar:'خالد الهاجري',role:'Head of Digital Programs (your manager)',dept:'Digital Programs',c:'#18181B'},
 noura:{n:'Noura Al-Kuwari',ar:'نورة الكواري',role:'Finance Controller',dept:'Finance',c:'#0F766E'},
 faisal:{n:'Faisal Al-Marri',ar:'فيصل المري',role:'Enterprise Customer Care Lead',dept:'Customer Care',c:'#2563EB'},
 lina:{n:'Lina Haddad',ar:'لينا حداد',role:'Project Manager, Project Horizon',dept:'PMO',c:'#7C3AED'},
 maryam:{n:'Maryam Al-Sulaiti',ar:'مريم السليطي',role:'HR Business Partner',dept:'Human Resources',c:'#DB2777'},
 omar:{n:'Omar Nasser',ar:'عمر ناصر',role:'Business Analyst',dept:'Digital Programs',c:'#EA580C'},
 hassan:{n:'Hassan Qureshi',ar:'حسن قريشي',role:'Procurement Specialist',dept:'Procurement',c:'#0891B2'},
 aisha:{n:'Aisha Rahman',ar:'عائشة رحمن',role:'Executive Office Coordinator',dept:'Executive Office',c:'#9333EA'},
 yousef:{n:'Yousef Darwish',ar:'يوسف درويش',role:'Network Operations Manager',dept:'Network Operations',c:'#475569'},
 hamad:{n:'Hamad Al-Kubaisi',ar:'حمد الكبيسي',role:'Business Analyst (covered for you)',dept:'Digital Programs',c:'#65A30D'},
 reem:{n:'Reem Saleh',ar:'ريم صالح',role:'Business Analyst (new joiner)',dept:'Digital Programs',c:'#C026D3'},
 fatima:{n:'Fatima Al-Emadi',ar:'فاطمة العمادي',role:'Director, Strategy & Transformation',dept:'Strategy',c:'#B45309'},
 rashid:{n:'Rashid Al-Naimi',ar:'راشد النعيمي',role:'Retail Operations Manager',dept:'Retail',c:'#4F46E5'},
 tariq:{n:'Tariq Aziz',ar:'طارق عزيز',role:'CX Insights Analyst',dept:'Customer Experience',c:'#0D9488'},
 comms:{n:'Corporate Communications',ar:'الاتصال المؤسسي',role:'Internal communications',dept:'Corporate Communications',c:'#71717A'},
 hrsys:{n:'HR Portal',ar:'بوابة الموارد البشرية',role:'Automated',dept:'Human Resources',c:'#A1A1AA'},
 it:{n:'IT Service Desk',ar:'مكتب خدمات تقنية المعلومات',role:'Automated',dept:'IT',c:'#A1A1AA'}
};
const POOL=[['Ahmed Saeed','Network Planning'],['Mona Khalifa','Marketing'],['Jassim Al-Thani','Retail'],['Priya Nair','IT Architecture'],['Bilal Hussain','Billing'],['Sana Mirza','Data & Analytics'],['Abdulla Al-Sada','Security'],['Huda Farouk','Customer Experience'],['Daniel Ortiz','Vendor Management'],['Latifa Al-Ansari','Legal'],['Kareem Mansour','Contact Centre'],['Nadia Haidar','Finance'],['Tom Fischer','Cloud Platform'],['Ruba Odeh','Training'],['Salman Jaber','Sales Operations'],['Grace Liu','Internal Audit']];

/* ================= CATEGORIES ================= */
const CATS=[
 {k:'urg',n:3,en:'Urgent actions',ar:'إجراءات عاجلة',c:'#ED1C24'},
 {k:'wk',n:5,en:'Actions this week',ar:'إجراءات هذا الأسبوع',c:'#F59E0B'},
 {k:'info',n:42,en:'Important information',ar:'معلومات مهمة',c:'#3B82F6'},
 {k:'fyi',n:96,en:'CC and FYI',ar:'نسخة للعلم',c:'#A1A1AA'},
 {k:'auto',n:73,en:'Automated notifications',ar:'إشعارات آلية',c:'#C4C4CC'},
 {k:'res',n:88,en:'Resolved conversations',ar:'محادثات تم حلها',c:'#16A34A'},
 {k:'dup',n:54,en:'Duplicates and superseded',ar:'مكررة أو أحدث منها متوفر',c:'#8B5CF6'},
 {k:'news',n:26,en:'Newsletters and announcements',ar:'نشرات وإعلانات',c:'#0EA5E9'}
];

/* ================= HANDWRITTEN EMAILS ================= */
const E=[
{id:'E01',cat:'urg',from:'noura',d:-1,tm:1012,th:'T-FIN',appr:1,
 subj:'Approval required: November management report (due today 10:30)',
 body:`Hi Sara,

Welcome back. The November management report is ready in the Finance reporting workspace and is waiting for your approval as the Digital Programs reviewer. Hamad checked the figures last week, but the approval has to come from you as the named owner.

We submit the pack to the Executive Office at 11:00 today, so please approve it by 10:30. If anything needs to change, flag it by 10:00 so we have time to update.

Thanks,
Noura`,
 sum:'Finance needs your approval on the November management report by 10:30 today so the pack reaches the Executive Office at 11:00.',
 act:'Review and approve the November management report in the Finance workspace.',dl:[0,630],
 delay:'The management reporting pack reaches the Executive Office late (11:00 cut-off).',
 hand:'Partly. Hamad pre-checked the figures, but only you can approve as the named owner.',rep:'R1'},
{id:'E02',cat:'urg',from:'khalid',d:0,tm:432,th:'T-HZN',mgmt:1,
 subj:'Project Horizon: your written update needed by 12:00',
 body:`Morning Sara, welcome back!

Project Horizon is on the agenda of today's 10:00 management meeting, and I need your written update for the management pack by 12:00. Please cover:
- progress since the last report
- the revised delivery date (the steering committee agreed a five-working-day extension)
- the top three risks
- any support you need

A short version is fine. I mainly need the numbers and the new date confirmed.

Khalid`,
 sum:'Your manager needs a short written Project Horizon update (progress, new date, top 3 risks, support needed) by 12:00 for the management pack.',
 act:'Send Khalid a written Project Horizon update: progress, revised date, top three risks, support needed.',dl:[0,720],
 delay:'The management pack goes out without the Project Horizon section, and Khalid presents without your numbers.',
 hand:'No. Lina shared the latest milestone tracker on Thursday, which has most of the numbers you need.',rep:'R2'},
{id:'E03',cat:'urg',from:'faisal',d:-1,tm:905,th:'T-CX',
 subj:'Escalation CX-4471: Bayview Logistics, response due 2:00 PM today',
 body:`Hi Sara,

Bayview Logistics (a fictional enterprise customer in this demo) has escalated the delay in getting access to the bulk SIM activation portal (ticket CX-4471). Their contract commits us to a formal response within five working days, which falls at 2:00 PM today.

Network Ops has a draft root-cause note. Before we reply to the customer, we need you to confirm the business impact and the remediation date from the Project Horizon side.

Regards,
Faisal`,
 sum:'A customer escalation needs your confirmation of business impact and remediation date before Customer Care replies at 2:00 PM today.',
 act:'Review escalation CX-4471 and confirm the business impact and remediation date to Faisal.',dl:[0,840],
 delay:'The contractual response time is missed and the escalation may go to the account director.',
 hand:'Partly. Network Ops drafted the root-cause note; the business confirmation is still yours.',rep:'R3'},
{id:'E04',cat:'wk',from:'lina',d:-3,tm:820,th:'T-RPT',
 subj:'Revised Project Horizon progress report: please use the new template',
 body:`Hi Sara,

Hope you had a great break. As agreed in the team meeting, could you rebuild the Project Horizon progress report in the new PMO template (v3)? Khalid asked for the revised version by ${fdE(TUE)}, 5:00 PM.

The latest milestone tracker is on the project site: 4 of 6 milestones are complete and integration testing is about 70% done. The tracker also lists the top risks.

Thanks,
Lina`,
 sum:'Rebuild the Project Horizon progress report in the new PMO template (v3) by Tuesday 5:00 PM.',
 act:'Rebuild the progress report in the PMO template v3.',dl:[TUE,1020],
 delay:'The PMO pack for the steering committee is incomplete.',
 hand:'No. This was assigned to you in the team meeting while you were away.',rep:'R5'},
{id:'E05',cat:'wk',from:'maryam',d:-2,tm:600,th:'T-HR',
 subj:'Reminder: annual performance self-assessment closes Thursday',
 body:`Dear Sara,

A reminder that the annual performance self-assessment in the HR portal closes on ${fdE(THU)} at 5:00 PM. It takes about 30 minutes. Your manager review starts the following week.

Kind regards,
Maryam`,
 sum:'Your annual performance self-assessment closes Thursday at 5:00 PM; it takes about 30 minutes.',
 act:'Complete the self-assessment in the HR portal (about 30 minutes).',dl:[THU,1020],
 delay:'Your manager cannot start your review on time.',hand:'No. Only you can complete it.'},
{id:'E06',cat:'wk',from:'omar',d:-4,tm:690,th:'T-LV',appr:1,
 subj:'Leave request for 28 to 31 December: needs your approval',
 body:`Hi Sara,

I've submitted a leave request for 28 to 31 December in the HR portal. Hamad said he could cover my reports. Could you approve it when you're back, ideally by ${fdE(3)} so I can book travel?

Thanks a lot,
Omar`,
 sum:'Omar asks you to approve his leave for 28 to 31 December, ideally within three days; Hamad has offered cover.',
 act:'Approve or discuss Omar\'s leave request in the HR portal.',dl:[3,1020],
 delay:'Omar cannot confirm his travel plans.',hand:'No. You are his approver.'},
{id:'E07',cat:'wk',from:'hassan',d:-5,tm:780,th:'T-VND',
 subj:'Input needed: analytics vendor contract renewal',
 body:`Hi Sara,

The analytics platform contract is up for renewal and the notice period closes on ${fdE(7)}. As the main business user, could you send me your usage feedback and a renew / renegotiate / exit recommendation by ${fdE(3)}, 12:00?

Regards,
Hassan`,
 sum:'Procurement wants your usage feedback and renewal recommendation for the analytics vendor within three days; the notice period closes in a week.',
 act:'Send usage feedback and a renewal recommendation to Procurement.',dl:[3,720],
 delay:'The contract may auto-renew on current terms.',hand:'No. Assigned to you in the team meeting.',rep:'R6'},
{id:'E08',cat:'wk',from:'aisha',d:-2,tm:870,th:'T-MMR',mgmt:1,
 subj:'Monthly Management Review moved to Wednesday: please confirm attendance and slides',
 body:`Dear Sara,

The Monthly Management Review has moved to ${fdE(WED)} at 9:00. Please confirm your attendance and send your Digital Programs slides by the end of the previous working day.

Best regards,
Aisha`,
 sum:'The Monthly Management Review moved to Wednesday 9:00. Confirm attendance and send your slides the day before.',
 act:'Confirm attendance and send Digital Programs slides.',dl:[Math.max(1,WED-1),1020],
 delay:'Your section may be dropped from the review agenda.',hand:'No.',rep:'R4'},
{id:'E09',cat:'info',from:'fatima',d:-6,tm:960,th:'T-HZN',mgmt:1,
 subj:'Decision: Project Horizon delivery extended by five working days',
 body:`Dear all,

Following today's steering committee, the Project Horizon delivery date moves by five working days, from ${fdE(OLDGO)} to ${fdE(NEWGO)}. This gives the team time to finish integration testing with the vendor API. All plans and reports should use the new date.

Fatima`,
 sum:`The steering committee extended Project Horizon by five working days. New delivery date: ${fdE(NEWGO)}.`,
 hand:'Decision recorded. Use the new date in your update to Khalid and the progress report.'},
{id:'E10',cat:'info',from:'lina',d:-9,tm:610,th:'T-PMO',
 subj:'New PMO reporting template (v3) is now mandatory',
 body:`Hi team,

From this week all project progress reports must use the PMO template v3. Main changes: a new red/amber/green status section, financials based on month-end actuals, and a mandatory link to the risk register.

Lina`,
 sum:'All progress reports must now use PMO template v3 (new status section, month-end actuals, risk register link).'},
{id:'E11',cat:'info',from:'noura',d:-7,tm:840,th:'T-BUD',
 subj:'Approved: Project Horizon Q1 budget',
 body:`Hi all,

The Project Horizon Q1 budget was approved by the Finance Committee today. No further action is needed from the project team. Purchase orders can be raised from 1 January.

Noura`,
 sum:'The Project Horizon Q1 budget was approved. No action needed.',hand:'Yes. Finance Committee approved it.'},
{id:'E12',cat:'info',from:'maryam',d:-10,tm:720,th:'T-POL',
 subj:'Updated hybrid work policy from 1 January',
 body:`Dear colleagues,

The updated hybrid work policy applies from 1 January. Teams agree two fixed office days per week with their manager, and requests for remote weeks now go through the HR portal.

HR`,
 sum:'From 1 January: two fixed office days per week agreed with your manager; remote weeks are requested in the HR portal.'},
{id:'E13',cat:'info',from:'khalid',d:-11,tm:540,th:'T-TEAM',
 subj:'Team update: welcome Reem; Hamad covering vendor onboarding',
 body:`Hi team,

Please welcome Reem Saleh, who joins Digital Programs as a Business Analyst. Hamad will take over the vendor onboarding checklist while Sara is away and keep it going afterwards.

Khalid`,
 sum:'Reem Saleh joined the team. Hamad now owns the vendor onboarding checklist.'},
{id:'E14',cat:'info',from:'comms',d:-8,tm:660,th:'T-ORG',
 subj:'Leadership update: new Director of Customer Experience',
 body:`Dear colleagues,

We are pleased to announce the appointment of a new Director of Customer Experience, effective next month. Customer self-service and digital journeys will be a focus of the role.

Corporate Communications`,
 sum:'A new Director of Customer Experience starts next month, focused on self-service and digital journeys.'},
{id:'E15',cat:'info',from:'khalid',d:-4,tm:930,th:'T-TEAM',
 subj:'Notes from the team meeting: two new actions for Sara',
 body:`Hi all,

Notes from today's team meeting. Two actions were assigned to Sara for her return:
1. Rebuild the Project Horizon progress report in PMO template v3 (Lina will send details).
2. Provide input on the analytics vendor renewal to Procurement (Hassan will send details).

Khalid`,
 sum:'Two actions were assigned to you in the team meeting: the progress report and the vendor renewal input.'},
{id:'E16',cat:'info',from:'fatima',d:-5,tm:780,th:'T-STR',mgmt:1,
 subj:'Q1 priorities: customer self-service is number one',
 body:`Dear leaders,

For Q1, customer self-service is our first priority. Project Horizon is the flagship programme for it, and it will be reviewed monthly in the Monthly Management Review.

Fatima`,
 sum:'Customer self-service is the company\'s first priority for Q1, and Project Horizon is its flagship.'},
/* resolved service thread */
{id:'E17',cat:'res',from:'faisal',d:-12,tm:560,th:'T-SVC',
 subj:'URGENT: Please investigate the service issue at Corniche Mall store',
 body:`Sara,

The Corniche Mall store (fictional) cannot activate new lines since this morning. Customers are queuing. Please investigate urgently.

Faisal`},
{id:'E18',cat:'res',from:'faisal',d:-11,tm:600,th:'T-SVC',subj:'RE: URGENT: Following up on the below',body:`Following up on the below. Any news?

Faisal`},
{id:'E19',cat:'res',from:'rashid',d:-10,tm:620,th:'T-SVC',subj:'RE: URGENT: Can we please receive an update?',body:`Hi all,

Can we please receive an update? The store team is using manual forms.

Rashid`},
{id:'E20',cat:'res',from:'yousef',d:-9,tm:900,th:'T-SVC',subj:'RE: URGENT: The technical team has identified the issue',body:`All,

The technical team has identified the issue: a configuration change on the store's core switch. A fix is scheduled tonight.

Yousef`},
{id:'E21',cat:'res',from:'yousef',d:-8,tm:600,th:'T-SVC',subj:'RE: URGENT: Resolved and confirmed by the customer',body:`All,

The issue has been resolved. Line activation at Corniche Mall works again, and Rashid's team confirmed it with customers this morning. Closing the incident.

Yousef`,
 sum:'Resolved: Network Ops fixed the store\'s activation issue and the store confirmed it. No action needed from you.'},
/* withdrawn */
{id:'E22',cat:'res',from:'fatima',d:-9,tm:700,th:'T-FC',subj:'Request: Q4 forecast input from Digital Programs',body:`Hi Sara,

Could Digital Programs send its Q4 forecast input by the end of next week?

Fatima`},
{id:'E23',cat:'res',from:'fatima',d:-6,tm:690,th:'T-FC',subj:'Please disregard: Q4 forecast input no longer needed',body:`Hi Sara,

Please disregard my earlier request. Finance has taken the figures directly from the system, so no input is needed.

Fatima`,sum:'Withdrawn: the Q4 forecast input is no longer needed.'},
/* reassigned */
{id:'E24',cat:'res',from:'khalid',d:-10,tm:560,th:'T-VOC',subj:'Can you prepare the vendor onboarding checklist?',body:`Sara,

When you're back, can you prepare the vendor onboarding checklist?

Khalid`},
{id:'E25',cat:'res',from:'khalid',d:-9,tm:590,th:'T-VOC',subj:'Update: Hamad will take over the vendor onboarding checklist',body:`Hi Sara,

Update: Hamad is taking over the vendor onboarding checklist permanently, so nothing is needed from you.

Khalid`,sum:'Reassigned: Hamad now owns the vendor onboarding checklist.'},
/* duplicates & superseded */
{id:'E26',cat:'dup',from:'noura',d:-6,tm:840,th:'T-FIN',subj:'November management report ready for your review',body:`Hi Sara,

The November management report is ready for your review when you are back.

Noura`,sum:'Superseded by Noura\'s latest message, which has the 10:30 deadline.'},
{id:'E27',cat:'dup',from:'noura',d:-3,tm:870,th:'T-FIN',subj:'Second reminder: November management report approval',body:`Hi Sara,

Second reminder on the November report approval.

Noura`,sum:'A repeat reminder. Covered by the latest message in the thread.'},
{id:'E28',cat:'dup',from:'lina',d:-13,tm:600,th:'T-HZN',subj:`Project Horizon UAT sign-off due ${fdE(OLDGO,{day:'numeric',month:'short'})}`,body:`Hi team,

Reminder that UAT sign-off is due on ${fdE(OLDGO)}.

Lina`,sum:`Superseded: the date moved to ${fdE(NEWGO)} after the steering committee decision.`},
{id:'E29',cat:'dup',from:'khalid',d:-2,tm:1050,th:'T-HZN',subj:'Any update on Project Horizon?',body:`Sara, any update on Horizon when you're back?

K`,sum:'Superseded by Khalid\'s message this morning, which asks for the written update by 12:00.'},
{id:'E30',cat:'dup',from:'faisal',d:-1,tm:1000,th:'T-CX',subj:'Second reminder: Bayview escalation CX-4471',body:`Sara, second reminder on CX-4471. Response due tomorrow 2:00 PM.

Faisal`,sum:'A repeat reminder. Covered by Faisal\'s main escalation email.'},
{id:'E31',cat:'auto',from:'it',d:-1,tm:400,th:'T-IT',subj:'Your password expires in 5 days',body:`This is an automated message. Your network password expires in 5 days. Change it from the self-service portal.`,sum:'Automated reminder: change your password within 5 days.'},
{id:'E32',cat:'news',from:'comms',d:-3,tm:480,th:'T-NEWS',subj:'Lumen Weekly: year-end town hall and volunteering day',body:`This week: the year-end town hall date, the volunteering day sign-up, and the new canteen menu.`,sum:'Company newsletter. Nothing needed from you.'}
];

/* ================= GENERATED EMAILS ================= */
let seed=20261213;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const TOP=['network capacity plan','Q1 marketing calendar','data governance board','billing migration','CRM roadmap','store refresh programme','5G coverage update','customer NPS results','IT change freeze','cloud cost review','contact centre staffing','API gateway upgrade','brand guidelines refresh','fraud monitoring rules','partner portal release','eSIM launch readiness','retail POS upgrade','internal audit follow-ups','training calendar','data centre maintenance','loyalty programme pilot','procurement policy FAQ'];
const COLS=['hamad','reem','omar','yousef','tariq','lina'];
const SYS=[['Jira','Project tracking'],['ServiceNow','IT Service Management'],['Calendar','Microsoft 365'],['SharePoint','Document management'],['Expense system','Finance'],['HR Portal','Human Resources'],['Teams','Collaboration']];
const NEWS=['year-end town hall recap','new wellbeing benefits','customer service awards','innovation challenge opens','security awareness month','new mobile app release','sustainability report','volunteering day photos','leadership blog','quarterly results summary','new office floor plan','employee survey results','holiday schedule'];
const T={
 fyi:{s:[t=>`RE: ${t}: copying you for visibility`,t=>`FW: ${t}: notes from today`,t=>`${t}: weekly status (CC)`,t=>`RE: RE: ${t} next steps`],
  b:(t,f)=>`Hi all,\n\nSharing the latest on the ${t}. The workstream is on track and the next checkpoint is in two weeks.\n\nSara is copied for visibility. No action needed.\n\nBest,\n${f}`,
  m:t=>`You were copied for visibility on the ${t}. No response or action is requested from you.`,h:'Not applicable. Information only.'},
 info:{s:[t=>`Update: ${t}`,t=>`Decision log: ${t}`,t=>`For information: ${t} timeline`,t=>`Summary: ${t} review`],
  b:(t,f)=>`Hello,\n\nA short update on the ${t}: the plan was reviewed this week and the timeline is unchanged. Details are on the team site.\n\nRegards,\n${f}`,
  m:t=>`Background update on the ${t}. Good to know; nothing is needed from you.`,h:'Not applicable. Information only.'},
 res:{s:[t=>`Resolved: ${t} issue`,t=>`RE: ${t}: closed`,t=>`Done: ${t} request completed`,t=>`RE: ${t} question answered`],
  b:(t,f,c)=>`Hi,\n\nClosing the loop on the ${t}. ${c} completed this and the requester confirmed. No further action.\n\nThanks,\n${f}`,
  m:(t,c)=>`Resolved while you were away: ${c} handled the ${t} item and it was confirmed closed.`},
 dup:{s:[t=>`RE: RE: ${t}`,t=>`Reminder: ${t}`,t=>`Following up: ${t}`,t=>`FW: ${t} (resending)`],
  b:(t,f)=>`Hi,\n\nFollowing up on my earlier note about the ${t}.\n\n${f}`,
  m:t=>`A repeated message about the ${t}. A newer message in the same thread supersedes it.`,h:'Superseded by a newer message in the same thread.'}
};
const GEN={info:34,fyi:96,auto:72,res:79,dup:49,news:25};
let gi=0;
for(const k of Object.keys(GEN)){
 for(let i=0;i<GEN[k];i++){
  gi++;const id='G'+String(gi).padStart(3,'0');const d=-Math.floor(rnd()*14);const tm=420+Math.floor(rnd()*690);
  const t=pick(TOP);const pp=pick(POOL);const first=pp[0].split(' ')[0];
  let e={id,cat:k,d,tm,th:'T-'+(1000+gi),gen:1};
  if(k==='auto'){const s=pick(SYS);const n=1000+Math.floor(rnd()*8999);
   const subs={Jira:`[Jira] HZN-${n} moved to Done`,ServiceNow:`[ServiceNow] Incident INC0${n} resolved`,Calendar:`Updated invitation: ${t} sync`,SharePoint:`SharePoint: "${t}" document was modified`,'Expense system':`Expense report EXP-${n} approved`,'HR Portal':`HR Portal: new learning module available`,Teams:`Teams: you have missed messages in "${t}"`};
   Object.assign(e,{fn:s[0],dept:s[1],subj:subs[s[0]],body:`This is an automated notification from ${s[0]}.\n\n${subs[s[0]]}.\n\nYou are receiving this because you are subscribed to updates.`,sum:'Automated system notification. No action needed.',hand:'Not applicable. Automated.'});
  }else if(k==='news'){const h=pick(NEWS);
   Object.assign(e,{fn:'Corporate Communications',dept:'Corporate Communications',subj:`Lumen Weekly: ${h}`,body:`This week in Lumen Weekly: ${h}, plus team news and upcoming events.`,sum:'Company newsletter. Read when convenient; nothing needed from you.',hand:'Not applicable.'});
  }else{const tp=T[k];const c=P[pick(COLS)].n;
   Object.assign(e,{fn:pp[0],dept:pp[1],subj:pick(tp.s)(t.charAt(0).toUpperCase()+t.slice(1)),body:tp.b(t,first,c),sum:tp.m(t,c),hand:tp.h||`Yes. ${c} handled it and it was confirmed closed.`});
  }
  E.push(e);
 }
}
const CO=['urg','wk','info','fyi','dup','res','auto','news'];E.sort((a,b)=>(CO.indexOf(a.cat)-CO.indexOf(b.cat))||(b.d-a.d)||(b.tm-a.tm));

/* ================= TASKS (26) ================= */
const TASKS=[
 {id:'T1',g:'act',pri:'now',src:'E01',eff:10,dl:[0,630],t:{en:'Approve the November management report',ar:'اعتماد تقرير الإدارة لشهر نوفمبر'},
  imp:{en:'Management reporting delay',ar:'تأخير تقارير الإدارة'},
  why:{en:'Highest priority: Finance is waiting for your approval, the deadline is 10:30 today, and the pack goes to the Executive Office at 11:00.',ar:'الأولوية القصوى: المالية بانتظار اعتمادك، والموعد النهائي ١٠:٣٠ صباح اليوم، والتقرير يُرفع للمكتب التنفيذي الساعة ١١:٠٠.'}},
 {id:'T2',g:'act',pri:'today',src:'E02',eff:20,dl:[0,720],t:{en:'Send the Project Horizon update to Khalid',ar:'إرسال تحديث مشروع هورايزن إلى خالد'},
  imp:{en:'Needed for the management meeting pack',ar:'مطلوب لملف اجتماع الإدارة'},
  why:{en:'High priority: your manager asked directly, it feeds the management pack, and the deadline is 12:00 today.',ar:'أولوية عالية: طلب مباشر من مديرك، ويدخل في ملف اجتماع الإدارة، والموعد ١٢:٠٠ ظهرًا اليوم.'}},
 {id:'T3',g:'act',pri:'today',src:'E03',eff:25,dl:[0,840],t:{en:'Review the Bayview Logistics escalation (CX-4471)',ar:'مراجعة تصعيد العميل (CX-4471)'},
  imp:{en:'Customer experience and service commitment',ar:'تجربة العميل والتزام الخدمة'},
  why:{en:'High priority: a contractual customer response is due at 2:00 PM and Customer Care is blocked until you confirm.',ar:'أولوية عالية: رد تعاقدي للعميل مستحق الساعة ٢:٠٠ ظهرًا، وفريق خدمة العملاء متوقف حتى تأكيدك.'}},
 {id:'T4',g:'act',pri:'week',src:'E04',eff:60,dl:[TUE,1020],t:{en:'Rebuild the progress report in PMO template v3',ar:'إعادة إعداد تقرير التقدم بقالب PMO الجديد'},
  imp:{en:'Steering committee pack',ar:'ملف اللجنة التوجيهية'},
  why:{en:'This week: assigned to you in the team meeting, due Tuesday 5:00 PM, and no one else is blocked today.',ar:'هذا الأسبوع: كُلّفت به في اجتماع الفريق، ومستحق الثلاثاء الساعة ٥:٠٠ مساءً، ولا أحد متوقف عليه اليوم.'}},
 {id:'T5',g:'act',pri:'week',src:'E07',eff:30,dl:[3,720],t:{en:'Send vendor renewal input to Procurement',ar:'إرسال رأيك في تجديد عقد المورّد للمشتريات'},
  imp:{en:'Contract may auto-renew',ar:'قد يتجدد العقد تلقائيًا'},
  why:{en:'This week: due in three days, and the notice period closes in a week, so there is still room to ask for more time.',ar:'هذا الأسبوع: مستحق خلال ثلاثة أيام، وفترة الإشعار تنتهي بعد أسبوع، فهناك مجال لطلب مهلة.'}},
 {id:'T6',g:'act',pri:'week',src:'E06',eff:5,dl:[3,1020],t:{en:'Approve Omar\'s leave request',ar:'اعتماد طلب إجازة عمر'},
  imp:{en:'A team member is waiting to book travel',ar:'زميل ينتظر لحجز سفره'},
  why:{en:'This week: quick to do and someone is waiting, but it is not due today.',ar:'هذا الأسبوع: سريع الإنجاز وهناك من ينتظر، لكنه غير مستحق اليوم.'}},
 {id:'T7',g:'act',pri:'week',src:'E05',eff:30,dl:[THU,1020],t:{en:'Complete the performance self-assessment',ar:'إكمال التقييم الذاتي للأداء'},
  imp:{en:'Your manager review starts next week',ar:'مراجعة مديرك تبدأ الأسبوع القادم'},
  why:{en:'This week: closes Thursday and only you can complete it.',ar:'هذا الأسبوع: يُغلق يوم الخميس ولا يمكن لغيرك إكماله.'}},
 {id:'T8',g:'act',pri:'week',src:'E08',eff:15,dl:[Math.max(1,WED-1),1020],t:{en:'Confirm the Monthly Management Review and send slides',ar:'تأكيد حضور مراجعة الإدارة الشهرية وإرسال الشرائح'},
  imp:{en:'Your section could be dropped from the agenda',ar:'قد يُحذف قسمك من جدول الأعمال'},
  why:{en:'This week: the review moved to Wednesday and the slides are due the day before.',ar:'هذا الأسبوع: نُقلت المراجعة إلى الأربعاء والشرائح مطلوبة قبلها بيوم.'}},
 // done by colleagues
 {id:'T9',g:'done',by:'hamad',t:{en:'Send the Q3 dashboard to Strategy',ar:'إرسال لوحة الربع الثالث لإدارة الاستراتيجية'}},
 {id:'T10',g:'done',by:'lina',t:{en:'Update the Project Horizon risk log',ar:'تحديث سجل مخاطر مشروع هورايزن'}},
 {id:'T11',g:'done',by:'noura',t:{en:'Answer the audit query on licence counts',ar:'الرد على استفسار التدقيق حول التراخيص'}},
 {id:'T12',g:'done',by:'aisha',t:{en:'Book the room for the Wednesday review',ar:'حجز قاعة مراجعة الأربعاء'}},
 {id:'T13',g:'done',by:'yousef',t:{en:'Investigate the Corniche Mall service issue',ar:'التحقيق في عطل خدمة فرع كورنيش مول'}},
 {id:'T14',g:'done',by:'omar',t:{en:'Share the onboarding pack with Reem',ar:'مشاركة حزمة التهيئة مع ريم'}},
 {id:'T15',g:'done',by:'hassan',t:{en:'Collect three vendor quotes',ar:'جمع ثلاثة عروض أسعار من الموردين'}},
 // duplicates
 {id:'T16',g:'dup',of:'T1',t:{en:'Approve monthly report (second reminder)',ar:'اعتماد التقرير الشهري (تذكير ثانٍ)'}},
 {id:'T17',g:'dup',of:'T1',t:{en:'Review the November report (first request)',ar:'مراجعة تقرير نوفمبر (الطلب الأول)'}},
 {id:'T18',g:'dup',of:'T2',t:{en:'"Any update on Horizon?" (older ping)',ar:'"أي جديد في هورايزن؟" (رسالة أقدم)'}},
 {id:'T19',g:'dup',of:'T3',t:{en:'CX-4471 auto-created CRM task',ar:'مهمة CRM آلية للتصعيد CX-4471'}},
 {id:'T20',g:'dup',of:'T4',t:{en:'Progress report (calendar reminder)',ar:'تقرير التقدم (تذكير التقويم)'}},
 {id:'T21',g:'dup',of:'T7',t:{en:'Self-assessment (HR system reminder)',ar:'التقييم الذاتي (تذكير النظام)'}},
 // reassigned
 {id:'T22',g:'re',by:'hamad',t:{en:'Prepare the vendor onboarding checklist',ar:'إعداد قائمة تهيئة الموردين'}},
 {id:'T23',g:'re',by:'reem',t:{en:'Draft the Q1 training schedule',ar:'إعداد مسودة جدول تدريب الربع الأول'}},
 {id:'T24',g:'re',by:'yousef',t:{en:'Network capacity review input',ar:'مدخلات مراجعة سعة الشبكة'}},
 {id:'T25',g:'re',by:'tariq',t:{en:'Customer survey analysis',ar:'تحليل استبيان العملاء'}},
 {id:'T26',g:'re',by:'fatima',t:{en:'Q4 forecast input (request withdrawn)',ar:'مدخلات توقعات الربع الرابع (سُحب الطلب)'}}
];

/* ================= WHAT I MISSED ================= */
const SECS=[['A',{en:'Important decisions',ar:'قرارات مهمة'}],['B',{en:'Management updates',ar:'تحديثات الإدارة'}],['C',{en:'Project changes',ar:'تغييرات المشاريع'}],['D',{en:'Team announcements',ar:'إعلانات الفريق'}],['E',{en:'Updated policies',ar:'سياسات محدّثة'}],['F',{en:'Changes affecting my work',ar:'تغييرات تؤثر على عملي'}],['G',{en:'Issues already resolved',ar:'مشكلات تم حلها'}],['H',{en:'Upcoming deadlines',ar:'مواعيد نهائية قادمة'}]];
const MISSED=[
 {s:'A',src:'E09',who:'fatima',act:1,top:1,t:{en:'Project Horizon delivery extended by five working days',ar:'تمديد تسليم مشروع هورايزن خمسة أيام عمل'},
  imp:{en:`New delivery date ${fdE(NEWGO,{day:'numeric',month:'short'})}. Use it in your update to Khalid and in the progress report.`,ar:'استخدم الموعد الجديد في تحديثك لخالد وفي تقرير التقدم.'},
  simple:{en:'The project got one extra working week. Any date you quote must be the new one.',ar:'المشروع حصل على أسبوع عمل إضافي، وأي تاريخ تذكره يجب أن يكون الجديد.'},
  why:{en:'You report on this project today. Quoting the old date in front of management would be the most visible mistake you could make this week.',ar:'ستقدّم تحديث المشروع اليوم، وذكر التاريخ القديم أمام الإدارة سيكون أوضح خطأ ممكن هذا الأسبوع.'}},
 {s:'A',src:'E11',who:'noura',act:0,top:1,t:{en:'Project Horizon Q1 budget approved',ar:'اعتماد ميزانية الربع الأول لمشروع هورايزن'},
  imp:{en:'No action. Purchase orders can be raised from 1 January.',ar:'لا إجراء مطلوب. يمكن رفع أوامر الشراء من ١ يناير.'},
  simple:{en:'The money for next quarter is approved. Nothing to chase.',ar:'تمت الموافقة على ميزانية الربع القادم، ولا شيء للمتابعة.'},
  why:{en:'It removes a risk from your update: you can say funding is secured.',ar:'يزيل خطرًا من تحديثك: يمكنك القول إن التمويل مضمون.'}},
 {s:'B',src:'E08',who:'aisha',act:1,top:1,t:{en:'Monthly Management Review moved to Wednesday',ar:'نقل مراجعة الإدارة الشهرية إلى الأربعاء'},
  imp:{en:'Confirm attendance and send slides the day before.',ar:'أكّد الحضور وأرسل الشرائح قبل الموعد بيوم.'},
  simple:{en:'The big monthly meeting is on a new day. You need to say you\'ll come and send your slides early.',ar:'الاجتماع الشهري الكبير في يوم جديد، وعليك تأكيد الحضور وإرسال الشرائح مبكرًا.'},
  why:{en:'Your slides are now due earlier than you planned before your leave.',ar:'شرائحك أصبحت مطلوبة قبل الموعد الذي خططت له قبل إجازتك.'}},
 {s:'B',src:'E16',who:'fatima',act:0,t:{en:'Customer self-service is the number one Q1 priority',ar:'الخدمة الذاتية للعملاء هي الأولوية الأولى للربع الأول'},
  imp:{en:'Project Horizon is the flagship, so expect more visibility.',ar:'مشروع هورايزن هو المشروع الرئيسي، فتوقع اهتمامًا أكبر.'},
  simple:{en:'Leadership says your project matters most next quarter.',ar:'القيادة تعتبر مشروعك الأهم في الربع القادم.'},
  why:{en:'More senior attention on your work: updates should be crisp and on time.',ar:'اهتمام أعلى بعملك، فيجب أن تكون التحديثات واضحة وفي موعدها.'}},
 {s:'B',src:'E14',who:'comms',act:0,t:{en:'New Director of Customer Experience appointed',ar:'تعيين مدير جديد لتجربة العملاء'},
  imp:{en:'Starts next month with a focus on self-service.',ar:'يبدأ الشهر القادم مع تركيز على الخدمة الذاتية.'},
  simple:{en:'A new senior leader joins who cares about the same topic as your project.',ar:'قائد جديد ينضم ويهتم بنفس موضوع مشروعك.'},
  why:{en:'A likely new stakeholder for Project Horizon.',ar:'غالبًا صاحب مصلحة جديد لمشروع هورايزن.'}},
 {s:'C',src:'E28',who:'lina',act:0,t:{en:'UAT sign-off date moved with the extension',ar:'تغيّر موعد اعتماد اختبار المستخدم مع التمديد'},
  imp:{en:`The old reminder for ${fdE(OLDGO,{day:'numeric',month:'short'})} is out of date.`,ar:'التذكير القديم لم يعد صالحًا.'},
  simple:{en:'Ignore the old testing date reminder.',ar:'تجاهل تذكير موعد الاختبار القديم.'},
  why:{en:'Stops you from rushing to meet a deadline that no longer exists.',ar:'يمنعك من الاستعجال لموعد لم يعد قائمًا.'}},
 {s:'C',src:'E04',who:'lina',act:1,top:0,t:{en:'Revised progress report requested in the new template',ar:'طلب تقرير تقدم معدّل بالقالب الجديد'},
  imp:{en:'Due Tuesday 5:00 PM.',ar:'مستحق الثلاثاء الساعة ٥:٠٠ مساءً.'},
  simple:{en:'Same report, new format, due Tuesday.',ar:'نفس التقرير بشكل جديد، مستحق الثلاثاء.'},
  why:{en:'It is one of your eight real actions this week.',ar:'إنه أحد إجراءاتك الثمانية الفعلية هذا الأسبوع.'}},
 {s:'D',src:'E13',who:'khalid',act:0,t:{en:'Reem Saleh joined the team',ar:'انضمام ريم صالح إلى الفريق'},
  imp:{en:'Optional welcome coffee today at 2:00 PM.',ar:'قهوة ترحيب اختيارية اليوم الساعة ٢:٠٠ ظهرًا.'},
  simple:{en:'There is a new colleague on your team.',ar:'هناك زميلة جديدة في فريقك.'},
  why:{en:'She may take some analysis work, which can free your time.',ar:'قد تتولى بعض أعمال التحليل، مما يخفف عنك.'}},
 {s:'D',src:'E15',who:'khalid',act:1,t:{en:'Two new actions assigned to you in the team meeting',ar:'إجراءان جديدان أُسندا إليك في اجتماع الفريق'},
  imp:{en:'Progress report and vendor renewal input. Both are in your plan.',ar:'تقرير التقدم ورأيك في تجديد عقد المورد، وكلاهما في خطتك.'},
  simple:{en:'Your team gave you two jobs while you were away.',ar:'فريقك كلّفك بمهمتين أثناء غيابك.'},
  why:{en:'These were never sent as direct requests, so they are easy to miss.',ar:'لم تُرسل كطلبات مباشرة، لذا من السهل أن تفوتك.'}},
 {s:'E',src:'E12',who:'maryam',act:0,t:{en:'Hybrid work policy updated from 1 January',ar:'تحديث سياسة العمل المرن من ١ يناير'},
  imp:{en:'Agree two fixed office days with Khalid.',ar:'اتفق مع خالد على يومين ثابتين في المكتب.'},
  simple:{en:'From January you pick two set office days per week with your manager.',ar:'من يناير تختار مع مديرك يومين ثابتين أسبوعيًا في المكتب.'},
  why:{en:'You will need to agree your days before January.',ar:'ستحتاج للاتفاق على أيامك قبل يناير.'}},
 {s:'E',src:'E10',who:'lina',act:0,top:1,t:{en:'New PMO reporting template (v3) is mandatory',ar:'قالب تقارير PMO الجديد إلزامي'},
  imp:{en:'Use it for Tuesday\'s progress report.',ar:'استخدمه في تقرير الثلاثاء.'},
  simple:{en:'Project reports now have a new required format.',ar:'تقارير المشاريع لها الآن شكل إلزامي جديد.'},
  why:{en:'Using the old template would mean redoing the report.',ar:'استخدام القالب القديم يعني إعادة العمل.'}},
 {s:'F',src:'E25',who:'khalid',act:0,t:{en:'Vendor onboarding checklist reassigned to Hamad',ar:'نقل قائمة تهيئة الموردين إلى حمد'},
  imp:{en:'Removed from your list.',ar:'أُزيلت من قائمتك.'},
  simple:{en:'Someone else now owns this job.',ar:'شخص آخر يتولى هذه المهمة الآن.'},
  why:{en:'One less task, and you won\'t duplicate Hamad\'s work.',ar:'مهمة أقل، ولن تكرر عمل حمد.'}},
 {s:'G',src:'E21',who:'yousef',act:0,t:{en:'Corniche Mall service issue resolved and confirmed',ar:'حل عطل خدمة كورنيش مول وتأكيده'},
  imp:{en:'No action, even though the thread started as URGENT.',ar:'لا إجراء، رغم أن المحادثة بدأت كعاجلة.'},
  simple:{en:'The urgent problem from last week is already fixed.',ar:'المشكلة العاجلة من الأسبوع الماضي تم حلها.'},
  why:{en:'Saves you reading five emails and chasing a closed issue.',ar:'يوفر عليك قراءة خمس رسائل ومتابعة مشكلة مغلقة.'}},
 {s:'G',src:'E23',who:'fatima',act:0,t:{en:'Q4 forecast input request withdrawn',ar:'سحب طلب مدخلات توقعات الربع الرابع'},
  imp:{en:'No action needed.',ar:'لا إجراء مطلوب.'},
  simple:{en:'They no longer need this from you.',ar:'لم يعودوا بحاجة لهذا منك.'},
  why:{en:'Avoids an hour of unnecessary work.',ar:'يوفر ساعة من عمل غير ضروري.'}},
 {s:'H',src:'E01',who:'noura',act:1,t:{en:'Monthly report approval due today 10:30',ar:'اعتماد التقرير الشهري مستحق اليوم ١٠:٣٠'},
  imp:{en:'First thing on your plan.',ar:'أول بند في خطتك.'},
  simple:{en:'Approve the report this morning.',ar:'اعتمد التقرير صباح اليوم.'},
  why:{en:'Earliest deadline of all your actions.',ar:'أقرب موعد نهائي بين كل إجراءاتك.'}},
 {s:'H',src:'E05',who:'maryam',act:1,t:{en:'Performance self-assessment closes Thursday',ar:'التقييم الذاتي يُغلق يوم الخميس'},
  imp:{en:'About 30 minutes.',ar:'حوالي ٣٠ دقيقة.'},
  simple:{en:'Fill in your yearly self-review by Thursday.',ar:'أكمل تقييمك السنوي قبل الخميس.'},
  why:{en:'Late submission delays your own review.',ar:'التأخير يؤخر مراجعة أدائك.'}}
];

/* ================= MEETINGS (12) ================= */
const MEET=[
 {id:'M1',cls:'mand',d:0,s:600,e:630,org:'khalid',t:'Management meeting: Digital Programs',
  pur:'Weekly management meeting. Project Horizon status is on the agenda.',con:'Give a two-minute verbal update on Project Horizon.',
  bg:'Delivery extended by five working days; Q1 budget approved; written update due to Khalid at 12:00.',docs:['Project Horizon milestone tracker','November management report'],
  qs:['Which UAT testers will Customer Care provide?','Does the extension change the go-live communications plan?'],rec:'Attend',why:'Your manager presents your project; you are the subject-matter owner.',
  brief:{sum:'Khalid will present Project Horizon. Expect two or three questions on dates and risks.',pts:[`New delivery date: ${fdE(NEWGO,{weekday:'short',day:'numeric',month:'short'})} (five-working-day extension).`,'Progress: 4 of 6 milestones complete; integration testing about 70% done.','Q1 budget approved by the Finance Committee.','Customer escalation CX-4471 is open and due today at 2:00 PM.'],
   ask:[['Are we confident in the new date?','The tracker shows integration testing at 70%, and the extension was agreed for exactly this. Confidence depends on vendor API stability (top risk).'],['What support do you need?','Two UAT testers from Customer Care by Thursday (from the tracker).'],['What is the impact of CX-4471 on the project?',null]],
   dec:['Confirm UAT tester allocation from Customer Care.'],refs:['E02','E09','E11','E03']}},
 {id:'M2',cls:'mand',d:WED,s:540,e:630,org:'aisha',t:'Monthly Management Review',
  pur:'Monthly review of company priorities, now on Wednesday.',con:'Present the Digital Programs slides.',
  bg:'Moved from its usual slot. Customer self-service is the number one Q1 priority.',docs:['Digital Programs slides','PMO template v3'],
  qs:['Is self-service adoption tracked as a Q1 KPI?'],rec:'Attend',why:'You own the Digital Programs section.',
  brief:{sum:'Leadership review where Project Horizon is the flagship for the Q1 priority.',pts:['Self-service is the number one Q1 priority.','Slides are due the working day before.','A new Director of Customer Experience starts next month.'],
   ask:[['How does Horizon support the Q1 priority?','It is named as the flagship programme for customer self-service (Fatima\'s note).'],['What adoption target are you committing to?',null]],dec:['Agree self-service KPIs for Q1.'],refs:['E08','E16','E14']}},
 {id:'M3',cls:'mand',d:THU,s:660,e:720,org:'lina',t:'Project Horizon steering committee',
  pur:'Fortnightly steering committee.',con:'Present the progress report in template v3.',bg:'Last session agreed the five-working-day extension.',docs:['Progress report (template v3)','Risk register'],
  qs:['Is the vendor API fix on track?'],rec:'Attend',why:'You are the business lead for the project.',
  brief:{sum:'Checkpoint after the extension. The committee will want evidence the new date holds.',pts:['Progress report in template v3 is due Tuesday.','Top risks: vendor API stability, UAT resourcing, data migration window.'],ask:[['Will UAT start on time?','Depends on two testers from Customer Care, still to be confirmed.'],['What is the vendor\'s fix date for the API?',null]],dec:['Confirm UAT start date.'],refs:['E04','E09','E10']}},
 {id:'M4',cls:'opt',d:0,s:840,e:870,org:'khalid',t:'Welcome coffee for Reem',pur:'Informal team welcome.',con:'None required.',bg:'Reem joined while you were away.',docs:[],qs:[],rec:'Attend if possible',why:'Low effort and builds the relationship with a new colleague who may support your work.'},
 {id:'M5',cls:'opt',d:TUE,s:750,e:810,org:'tariq',t:'Digital innovation brown-bag',pur:'Lunch-and-learn on AI in customer care.',con:'None.',bg:'Recorded.',docs:[],qs:[],rec:'Optional: watch the recording',why:'Not linked to your current actions; a recording is available.'},
 {id:'M6',cls:'opt',d:TUE,s:840,e:900,org:'hassan',t:'Vendor demo: analytics platform roadmap',pur:'The vendor presents next year\'s roadmap.',con:'Ask about renewal terms.',bg:'Related to your vendor renewal input.',docs:['Analytics contract summary'],qs:['What changes in pricing at renewal?'],rec:'Attend',why:'Useful input for your renewal recommendation due this week.'},
 {id:'M7',cls:'opt',d:WED,s:780,e:840,org:'maryam',t:'HR town hall: hybrid policy Q&A',pur:'Questions on the new hybrid work policy.',con:'None.',bg:'Policy applies from 1 January.',docs:['Hybrid work policy'],qs:[],rec:'Optional',why:'The policy summary covers what you need.'},
 {id:'M8',cls:'done',d:-8,s:540,e:660,org:'fatima',t:'Q1 planning workshop',pur:'Agree Q1 priorities.',con:'—',bg:'Held during your leave.',docs:[],qs:[],rec:'Read the notes',why:'Outcome: self-service named the number one priority.'},
 {id:'M9',cls:'done',d:-6,s:600,e:690,org:'fatima',t:'Project Horizon steering committee',pur:'Decide on the delivery date.',con:'—',bg:'Held during your leave.',docs:[],qs:[],rec:'Read the decision',why:'Outcome: delivery extended by five working days.'},
 {id:'M10',cls:'done',d:-9,s:840,e:870,org:'yousef',t:'Corniche Mall incident review',pur:'Review the store outage.',con:'—',bg:'Held during your leave.',docs:[],qs:[],rec:'No action',why:'Outcome: issue resolved and confirmed by the store.'},
 {id:'M11',cls:'conf',d:WED,s:540,e:600,org:'tariq',conf:'M2',t:'Customer journey mapping workshop',pur:'Map the self-service journey.',con:'Business input on journeys.',bg:'Overlaps the Monthly Management Review.',docs:[],qs:[],rec:'Decline and propose Thursday',why:'Conflicts with a mandatory meeting; Omar can attend for the team.'},
 {id:'M12',cls:'conf',d:0,s:600,e:660,org:'it',conf:'M1',t:'IT security awareness session',pur:'Annual security training.',con:'None.',bg:'Overlaps today\'s management meeting. A recording counts for completion.',docs:[],qs:[],rec:'Decline and watch the recording',why:'Conflicts with a mandatory meeting; the recording meets the requirement.'}
];

/* ================= REPLIES (6) ================= */
const REPLIES=[
 {id:'R1',em:'E01',to:'noura',type:{en:'Approval acknowledgment',ar:'إقرار اعتماد'},pts:[
  ['Thank you for preparing the November management report.','Thanks for getting the November management report ready.'],
  ['I am reviewing it now and will record my approval in the Finance workspace before 10:30 today.','I\'m going through it this morning and will approve it in the Finance workspace before the 10:30 deadline.'],
  ['If anything needs to change, I will flag it to you by 10:00.','Should anything need adjusting, you\'ll hear from me before 10:00.']],
  ar:'عزيزتي نورة،\n\nشكرًا لإعداد تقرير الإدارة لشهر نوفمبر. أراجعه الآن وسأسجّل اعتمادي في مساحة عمل المالية قبل الساعة ١٠:٣٠ صباح اليوم.\n\nإذا احتاج أي جزء إلى تعديل، سأبلغك قبل الساعة ١٠:٠٠.\n\nمع التحية،\nسارة'},
 {id:'R2',em:'E02',to:'khalid',type:{en:'Management update',ar:'تحديث للإدارة'},pts:[
  ['Here is the Project Horizon update for the management pack.','Please find the Project Horizon update for today\'s management pack below.'],
  ['Progress: 4 of 6 milestones are complete and integration testing is about 70% done.','Progress: four of six milestones are closed; integration testing is roughly 70% complete.'],
  [`Revised delivery date: ${fdE(NEWGO)}, after the five-working-day extension agreed by the steering committee.`,`The delivery date is now ${fdE(NEWGO)}, reflecting the steering committee's five-working-day extension.`],
  ['Top risks: vendor API stability, UAT resourcing and the data migration window.','The three main risks are vendor API stability, UAT resourcing and the data migration window.'],
  ['Support needed: two UAT testers from Customer Care confirmed by Thursday.','The one thing I need is confirmation of two UAT testers from Customer Care by Thursday.']],
  ar:`صباح الخير خالد،\n\nإليك تحديث مشروع هورايزن لملف الإدارة:\n• التقدم: اكتمل ٤ من ٦ مراحل، واختبارات التكامل منجزة بنسبة ٧٠٪ تقريبًا.\n• موعد التسليم الجديد: ${rel(NEWGO).toLocaleDateString('ar-QA-u-ca-gregory-nu-arab',{weekday:'long',day:'numeric',month:'long'})} بعد تمديد خمسة أيام عمل أقرّته اللجنة التوجيهية.\n• أبرز المخاطر: استقرار واجهة المورّد البرمجية، وتوفير موارد اختبار المستخدم، ونافذة ترحيل البيانات.\n• الدعم المطلوب: تأكيد مختبِرَين من خدمة العملاء قبل الخميس.\n\nسارة`},
 {id:'R3',em:'E03',to:'faisal',type:{en:'Follow-up response',ar:'رد متابعة'},pts:[
  ['Thank you for flagging the Bayview Logistics escalation (CX-4471).','Thanks for the update on escalation CX-4471.'],
  ['I am reviewing the Network Ops root-cause note this morning and will confirm the business impact and remediation date by 1:30 PM, ahead of the 2:00 PM commitment.','I\'ll go through Network Ops\' root-cause note this morning and send you the business impact and remediation date by 1:30 PM, before the 2:00 PM deadline.'],
  ['Could you share the customer\'s latest message so I can make sure we cover every point?','It would help to see the customer\'s latest message so we address every point.']],
  ar:'مرحبًا فيصل،\n\nشكرًا لإبلاغي بتصعيد العميل (CX-4471). سأراجع مذكرة السبب الجذري من عمليات الشبكة صباح اليوم، وسأؤكد لك أثر المشكلة على العمل وموعد المعالجة قبل الساعة ١:٣٠ ظهرًا، أي قبل الالتزام المحدد الساعة ٢:٠٠.\n\nهل يمكنك مشاركة آخر رسالة من العميل لنتأكد من تغطية جميع النقاط؟\n\nتحياتي،\nسارة'},
 {id:'R4',em:'E08',to:'aisha',type:{en:'Meeting confirmation',ar:'تأكيد حضور اجتماع'},pts:[
  ['Thank you for letting me know the Monthly Management Review has moved to Wednesday.','Thanks for the note about the Monthly Management Review moving to Wednesday.'],
  [`I confirm I will attend on ${fdE(WED)} at 9:00.`,`Confirmed: I will be there on ${fdE(WED)} at 9:00.`],
  ['You will have the Digital Programs slides by the end of the previous working day.','The Digital Programs slides will reach you by close of business the day before.']],
  ar:'عزيزتي عائشة،\n\nشكرًا لإبلاغي بنقل مراجعة الإدارة الشهرية إلى يوم الأربعاء. أؤكد حضوري الساعة ٩:٠٠ صباحًا، وستصلك شرائح البرامج الرقمية قبل نهاية يوم العمل السابق للاجتماع.\n\nمع التحية،\nسارة'},
 {id:'R5',em:'E04',to:'lina',type:{en:'Request for clarification',ar:'طلب توضيح'},pts:[
  ['Thanks for sending the new PMO template.','Thank you for the PMO template v3.'],
  ['Before I rebuild the progress report, could you confirm whether the financial section should use October actuals or November month-end figures?','One question before I start: should the financials use October actuals or the November month-end figures?'],
  [`I will send you the revised report by ${fdE(TUE)}, 5:00 PM.`,`You'll have the revised report by 5:00 PM on ${fdE(TUE)}.`]],
  ar:'مرحبًا لينا،\n\nشكرًا لإرسال قالب PMO الجديد. قبل إعادة إعداد تقرير التقدم، هل يمكنك تأكيد ما إذا كان القسم المالي يعتمد على أرقام أكتوبر الفعلية أم أرقام نهاية نوفمبر؟\n\nسأرسل التقرير المعدّل يوم الثلاثاء قبل الساعة ٥:٠٠ مساءً.\n\nشكرًا،\nسارة'},
 {id:'R6',em:'E07',to:'hassan',type:{en:'Deadline negotiation',ar:'طلب تمديد موعد'},pts:[
  ['Thank you for your patience on the analytics vendor renewal input.','Thanks for waiting on my input for the analytics renewal.'],
  [`As I am just back from leave with priority items today, could we move my input to ${fdE(5)}?`,`I'm just back from leave and handling urgent items, so could my input come on ${fdE(5)} instead?`],
  ['That still leaves two days before the notice period closes. If that does not work, I can send a short preliminary view by the original date.','That still gives you two days before the notice period ends; if not, I can send a brief preliminary view on the original date.']],
  ar:'مرحبًا حسن،\n\nشكرًا لصبرك بخصوص رأيي في تجديد عقد منصة التحليلات. بما أنني عدت للتو من الإجازة ولدي أولويات عاجلة اليوم، هل يمكن تأجيل مدخلاتي يومين؟\n\nيبقى ذلك قبل انتهاء فترة الإشعار بيومين. وإذا لم يناسبك ذلك، يمكنني إرسال رأي أولي مختصر في الموعد الأصلي.\n\nمع التحية،\nسارة'}
];

/* ================= WAITING ================= */
const WAITME=[
 {p:'noura',tk:'T1',req:{en:'Approve the November management report',ar:'اعتماد تقرير نوفمبر'},d:-6,rem:3,why:{en:'Submission to the Executive Office at 11:00',ar:'الرفع للمكتب التنفيذي الساعة ١١:٠٠'},rep:'R1'},
 {p:'khalid',tk:'T2',req:{en:'Written Project Horizon update',ar:'تحديث مكتوب لمشروع هورايزن'},d:-2,rem:2,why:{en:'Your manager; feeds the management pack',ar:'مديرك، ويدخل في ملف الإدارة'},rep:'R2'},
 {p:'faisal',tk:'T3',req:{en:'Confirm impact and remediation date for CX-4471',ar:'تأكيد الأثر وموعد المعالجة للتصعيد'},d:-1,rem:2,why:{en:'Contractual customer response at 2:00 PM',ar:'رد تعاقدي للعميل الساعة ٢:٠٠'},rep:'R3'},
 {p:'lina',tk:'T4',req:{en:'Progress report in template v3',ar:'تقرير التقدم بالقالب الجديد'},d:-3,rem:1,why:{en:'Steering committee pack',ar:'ملف اللجنة التوجيهية'},rep:'R5'},
 {p:'hassan',tk:'T5',req:{en:'Vendor renewal input',ar:'رأيك في تجديد العقد'},d:-5,rem:1,why:{en:'Notice period closes in a week',ar:'فترة الإشعار تنتهي خلال أسبوع'},rep:'R6'},
 {p:'omar',tk:'T6',req:{en:'Approve leave for 28 to 31 December',ar:'اعتماد إجازة ٢٨-٣١ ديسمبر'},d:-4,rem:1,why:{en:'Needs to book travel',ar:'يحتاج لحجز السفر'}},
 {p:'maryam',tk:'T7',req:{en:'Performance self-assessment',ar:'التقييم الذاتي للأداء'},d:-2,rem:1,why:{en:'Review cycle deadline',ar:'موعد دورة التقييم'}},
 {p:'aisha',tk:'T8',req:{en:'Confirm attendance and send slides',ar:'تأكيد الحضور وإرسال الشرائح'},d:-2,rem:1,why:{en:'Agenda is being finalised',ar:'جدول الأعمال قيد الإعداد'},rep:'R4'}
];
const WAITON=[
 {p:'yousef',req:{en:'Final root-cause note for CX-4471',ar:'المذكرة النهائية للسبب الجذري'},note:{en:'You need it before confirming to Faisal. Draft exists; ask for the final version.',ar:'تحتاجها قبل الرد على فيصل. توجد مسودة؛ اطلب النسخة النهائية.'}},
 {p:'faisal',req:{en:'Two UAT testers from Customer Care',ar:'مختبِران من خدمة العملاء'},note:{en:'Mentioned as the support you need in your update to Khalid.',ar:'مذكور كدعم مطلوب في تحديثك لخالد.'}},
 {p:'hamad',req:{en:'Vendor onboarding checklist',ar:'قائمة تهيئة الموردين'},note:{en:'Reassigned to Hamad. Don\'t follow up on it as your own task.',ar:'نُقلت إلى حمد، فلا تتابعها كمهمة لك.'}},
 {p:'reem',req:{en:'Q1 training schedule draft',ar:'مسودة جدول التدريب'},note:{en:'Reassigned to Reem. No action from you.',ar:'نُقلت إلى ريم، ولا إجراء منك.'}},
 {p:'tariq',req:{en:'Customer survey analysis',ar:'تحليل استبيان العملاء'},note:{en:'Reassigned to CX Insights. Expect results next week.',ar:'نُقلت إلى فريق رؤى العملاء، والنتائج متوقعة الأسبوع القادم.'}}
];

/* ================= RESOLVED THREADS ================= */
const RTH=[
 {k:'svc',ems:['E17','E18','E19','E20','E21'],t:{en:'Urgent service issue: already resolved',ar:'عطل خدمة عاجل: تم حله'},v:{en:'Resolved during your absence. No action required from you. Resolution confirmed in the latest email.',ar:'تم الحل أثناء غيابك. لا إجراء مطلوب منك. التأكيد في آخر رسالة.'}},
 {k:'dupl',ems:['E26','E27','E01'],t:{en:'Three emails, one request',ar:'ثلاث رسائل وطلب واحد'},v:{en:'Duplicate follow-ups. Only the latest message counts, and it is in your plan as task 1.',ar:'متابعات مكررة. المهم آخر رسالة فقط، وهي في خطتك كمهمة أولى.'}},
 {k:'date',ems:['E28','E09'],t:{en:'Deadline changed',ar:'تغيّر الموعد النهائي'},v:{en:'The older deadline is out of date. Use the new date from the steering committee decision.',ar:'الموعد القديم لم يعد صالحًا. استخدم الموعد الجديد من قرار اللجنة التوجيهية.'}},
 {k:'wd',ems:['E22','E23'],t:{en:'Request withdrawn',ar:'طلب تم سحبه'},v:{en:'The requester withdrew it. No action required.',ar:'سحب صاحب الطلب طلبه. لا إجراء مطلوب.'}},
 {k:'re',ems:['E24','E25'],t:{en:'Task reassigned',ar:'مهمة أُعيد إسنادها'},v:{en:'Now owned by Hamad. Removed from your list.',ar:'أصبحت من مسؤولية حمد، وأُزيلت من قائمتك.'}}
];

/* ================= DOCUMENTS ================= */
const DOCS=[
 {id:'D1',t:'PMO progress report template v3',by:'lina',d:-9,st:{en:'Use this week',ar:'استخدمه هذا الأسبوع'},ch:['New red/amber/green status section','Financials based on month-end actuals','Mandatory link to the risk register'],sum:'Required format for Tuesday\'s progress report. Main effort: moving your existing content into the new status section.'},
 {id:'D2',t:'November management report',by:'noura',d:-1,st:{en:'Awaiting your approval',ar:'بانتظار اعتمادك'},ch:['Final figures checked by Hamad','Variance notes added by Finance'],sum:'Ready for your approval by 10:30. Hamad has pre-checked the figures.'},
 {id:'D3',t:'Project Horizon milestone tracker',by:'lina',d:-4,st:{en:'Updated',ar:'محدّث'},ch:[`Delivery date moved to ${fdE(NEWGO,{day:'numeric',month:'short'})}`,'4 of 6 milestones complete; integration testing about 70%','Top risks: vendor API stability, UAT resourcing, data migration window','Support needed: two UAT testers from Customer Care'],sum:'Source for your update to Khalid: all numbers in the draft come from here.'},
 {id:'D4',t:'Hybrid work policy (from 1 January)',by:'maryam',d:-10,st:{en:'Read when convenient',ar:'اقرأه عند الحاجة'},ch:['Two fixed office days per week','Remote weeks requested in the HR portal'],sum:'Agree your two office days with Khalid before January.'},
 {id:'D5',t:'CX-4471 root-cause note (draft)',by:'yousef',d:-1,st:{en:'Needed today',ar:'مطلوب اليوم'},ch:['Draft root cause: portal access provisioning delay','Remediation date not yet confirmed'],sum:'The remediation date is missing. You need to confirm it from the project side before Faisal replies.'},
 {id:'D6',t:'Analytics vendor contract summary',by:'hassan',d:-5,st:{en:'This week',ar:'هذا الأسبوع'},ch:[`Notice period closes ${fdE(7,{day:'numeric',month:'short'})}`,'Usage data for the last 12 months attached'],sum:'Supporting material for your renewal recommendation.'}
];

/* ================= DAY PLANS ================= */
const B=(s,e,k,en,ar,tk)=>({s,e,k,t:{en,ar},tk});
const PLANS={
 def:{msg:{en:'Balanced plan: all three urgent actions done before 10:00, with focus time and a real break.',ar:'خطة متوازنة: إنجاز المهام العاجلة الثلاث قبل الساعة ١٠:٠٠ مع وقت تركيز واستراحة حقيقية.'},b:[
  B(480,495,'foc','Review AI catch-up summary','مراجعة ملخص اللحاق بالعمل'),
  B(495,505,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(505,525,'urg','Prepare strategic project update','إعداد تحديث المشروع الاستراتيجي','T2'),
  B(525,550,'urg','Review customer escalation','مراجعة تصعيد العميل','T3'),
  B(550,565,'wk','Review suggested replies','مراجعة الردود المقترحة'),
  B(565,580,'brk','Coffee break','استراحة قهوة'),
  B(580,600,'mtg','Prepare for management meeting','التحضير لاجتماع الإدارة'),
  B(600,630,'mtg','Management meeting','اجتماع الإدارة'),
  B(630,720,'foc','Focus time: progress report in template v3','وقت تركيز: تقرير التقدم بالقالب الجديد','T4'),
  B(720,780,'brk','Lunch','غداء'),
  B(780,840,'wk','Vendor renewal input and leave approval','رأي تجديد المورد واعتماد الإجازة','T5'),
  B(840,870,'mtg','Welcome coffee for Reem (optional)','قهوة ترحيب بريم (اختياري)'),
  B(870,960,'foc','Buffer for follow-ups and new requests','وقت احتياطي للمتابعات والطلبات الجديدة')]},
 two:{msg:{en:'Two hours only: the three urgent actions and meeting prep. Weekly items move to tomorrow.',ar:'ساعتان فقط: المهام العاجلة الثلاث والتحضير للاجتماع، والمهام الأسبوعية تنتقل للغد.'},b:[
  B(480,490,'foc','Skim the 5-bullet briefing','قراءة الملخص في خمس نقاط'),
  B(490,500,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(500,520,'urg','Send strategic project update','إرسال تحديث المشروع الاستراتيجي','T2'),
  B(520,545,'urg','Review customer escalation','مراجعة تصعيد العميل','T3'),
  B(545,560,'wk','Send the three most urgent replies','إرسال أهم ثلاثة ردود'),
  B(560,570,'brk','Short break','استراحة قصيرة'),
  B(570,600,'mtg','Prepare for management meeting','التحضير لاجتماع الإدارة')],def:{en:'Moved to tomorrow: progress report, vendor input, leave approval, self-assessment.',ar:'نُقل للغد: تقرير التقدم، رأي المورد، اعتماد الإجازة، التقييم الذاتي.'}},
 urg:{msg:{en:'Urgent work only. Everything else is parked, not lost.',ar:'العمل العاجل فقط، وكل ما عداه مؤجل وليس منسيًا.'},b:[
  B(480,490,'foc','Skim catch-up summary','قراءة سريعة للملخص'),
  B(490,500,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(500,520,'urg','Send strategic project update','إرسال تحديث المشروع الاستراتيجي','T2'),
  B(520,545,'urg','Review customer escalation','مراجعة تصعيد العميل','T3'),
  B(545,560,'brk','Coffee break','استراحة قهوة'),
  B(560,600,'mtg','Prepare for management meeting','التحضير لاجتماع الإدارة'),
  B(600,630,'mtg','Management meeting','اجتماع الإدارة')],def:{en:'Parked for this week: 5 weekly actions stay in your list with their deadlines.',ar:'مؤجل لهذا الأسبوع: ٥ إجراءات أسبوعية تبقى في قائمتك بمواعيدها.'}},
 mtg:{msg:{en:'Rebuilt around an unplanned 45-minute meeting. The escalation is split so it still lands before 2:00 PM.',ar:'أعيد بناء اليوم حول اجتماع طارئ مدته ٤٥ دقيقة، وقُسّم التصعيد ليُنجز قبل ٢:٠٠ ظهرًا.'},b:[
  B(480,490,'foc','Skim catch-up summary','قراءة سريعة للملخص'),
  B(490,500,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(500,520,'urg','Send strategic project update','إرسال تحديث المشروع الاستراتيجي','T2'),
  B(520,540,'urg','Escalation: first review','التصعيد: مراجعة أولى'),
  B(540,585,'mtg','Unplanned meeting','اجتماع طارئ'),
  B(585,600,'mtg','Quick prep for management meeting','تحضير سريع لاجتماع الإدارة'),
  B(600,630,'mtg','Management meeting','اجتماع الإدارة'),
  B(630,650,'urg','Escalation: confirm to Faisal','التصعيد: الرد على فيصل','T3'),
  B(650,665,'brk','Coffee break','استراحة قهوة'),
  B(665,720,'wk','Review suggested replies','مراجعة الردود المقترحة'),
  B(720,780,'brk','Lunch','غداء'),
  B(780,900,'foc','Focus: progress report and vendor input','تركيز: تقرير التقدم ورأي المورد','T4')]},
 calm:{msg:{en:'One thing at a time. Short tasks first, real breaks, and nothing new after the meeting.',ar:'خطوة واحدة في كل مرة: مهام قصيرة أولًا، واستراحات حقيقية، ولا شيء جديد بعد الاجتماع.'},b:[
  B(480,500,'foc','Read the 5-bullet briefing only','قراءة الملخص في خمس نقاط فقط'),
  B(500,510,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(510,520,'brk','Short walk','مشي قصير'),
  B(520,540,'urg','Send strategic project update (draft is ready)','إرسال تحديث المشروع (المسودة جاهزة)','T2'),
  B(540,555,'brk','Coffee break','استراحة قهوة'),
  B(555,580,'urg','Review customer escalation','مراجعة تصعيد العميل','T3'),
  B(580,600,'mtg','Read the 60-second meeting brief','قراءة ملخص الاجتماع في ٦٠ ثانية'),
  B(600,630,'mtg','Management meeting','اجتماع الإدارة'),
  B(630,660,'wk','Light task: check three drafted replies','مهمة خفيفة: مراجعة ثلاثة ردود جاهزة'),
  B(660,720,'foc','Protected time: no new work','وقت محمي: بلا أعمال جديدة')],def:{en:'Parked until tomorrow: weekly actions. Their deadlines still fit.',ar:'مؤجل للغد: الإجراءات الأسبوعية، ومواعيدها ما زالت مناسبة.'}},
 lunch:{msg:{en:'Your most important work finishes before 12:00, including the progress report.',ar:'أهم أعمالك تنتهي قبل الساعة ١٢:٠٠، بما فيها تقرير التقدم.'},b:[
  B(480,490,'foc','Skim catch-up summary','قراءة سريعة للملخص'),
  B(490,500,'urg','Approve monthly report','اعتماد التقرير الشهري','T1'),
  B(500,520,'urg','Send strategic project update','إرسال تحديث المشروع الاستراتيجي','T2'),
  B(520,545,'urg','Review customer escalation','مراجعة تصعيد العميل','T3'),
  B(545,555,'brk','Short break','استراحة قصيرة'),
  B(555,600,'foc','Progress report: part 1','تقرير التقدم: الجزء الأول','T4'),
  B(600,630,'mtg','Management meeting','اجتماع الإدارة'),
  B(630,700,'foc','Progress report: finish','تقرير التقدم: إنهاء'),
  B(700,720,'wk','Send drafted replies','إرسال الردود الجاهزة'),
  B(720,780,'brk','Lunch','غداء'),
  B(780,840,'wk','Vendor input and leave approval','رأي المورد واعتماد الإجازة','T5')]}
};

window.BFL={D0,rel,P,POOL,CATS,E,TASKS,SECS,MISSED,MEET,REPLIES,WAITME,WAITON,RTH,DOCS,PLANS,TUE,WED,THU,NEWGO,OLDGO};
}
