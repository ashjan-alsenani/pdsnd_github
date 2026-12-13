{
const {D0,rel,P,CATS,E,TASKS,SECS,MISSED,MEET,REPLIES,WAITME,WAITON,RTH,DOCS,PLANS,TUE,WED,THU,NEWGO,OLDGO}=window.BFL;
const EM=Object.fromEntries(E.map(e=>[e.id,e]));
const TK=Object.fromEntries(TASKS.map(t=>[t.id,t]));
const ARL='ar-QA-u-ca-gregory-nu-arab';

/* ================= I18N ================= */
const TX={
en:{brandSub:'Your AI-powered return-to-work assistant',demoTag:'Concept demonstration · fictional data',playDemo:'Play 30-second demo',skipIntro:'Skip intro',welcome:'Welcome back, Sara!',enjoyed:'We hope you enjoyed your 14 days away.',
 unread:'Unread emails',pendingTasks:'Pending tasks',meetInv:'Meeting invitations',urgentReq:'Urgent requests',funny:'I think I need another vacation.',helpMe:'HELP ME CATCH UP',letAI:'Let AI organize everything for you.',inbox:'Inbox',
 footNote:'Concept demonstration for an employee AI innovation challenge. All people, companies, emails and results are fictional and simulated in your browser. Nothing is sent anywhere.',
 ccTitle:'ChatConnect',ccSub:'AI Assistant',concept:'Concept demonstration',skip:'Skip',msgPh:'Message the assistant…',
 prompt:'I just returned from two weeks of vacation.\n\nPlease review my emails, tasks, meeting invitations, and pending requests.\n\nTell me what happened while I was away, identify what needs my attention, remove duplicates, prioritize my work, suggest replies, and create a realistic action plan for today.\n\nI don\'t want to spend my entire first day reading emails.',
 onIt:'On it, Sara. Here\'s what I\'m doing with your demo inbox:',scanned:'emails scanned',
 st:['Reviewing 387 emails','Identifying duplicate conversations','Detecting resolved requests','Extracting important decisions','Identifying urgent actions','Reviewing meeting invitations','Detecting conflicting deadlines','Preparing suggested email replies','Building a personalized daily schedule','Preparing your executive summary'],
 doneMsg:'Done. Your catch-up is ready.',seeCatch:'See my catch-up',
 relax:'Relax, Sara. You\'re all caught up.',outOf:'Out of <b>387 emails</b>, only <b>8 require your action</b>.',
 rUrg:'Urgent actions today',rWk:'Actions this week',rRep:'Draft replies prepared',rNo:'Emails requiring no direct action',rMtg:'Meeting invitations reviewed',rUpd:'Important updates to know',
 waffleT:'Every square is one email',k1:'Urgent today',k2:'This week',k0:'No direct action',
 manual:'Manual review estimate',aiRev:'AI-assisted review estimate',saved:'Estimated time saved',h430:'4 h 30 min',m15:'15 min',h415:'4 h 15 min',illus:'Illustrative demo estimates, not measured results.',
 easier:'Your first day back just got easier.',openDash:'Open my dashboard',
 nav:{overview:'Overview',missed:'What I Missed',inbox:'Priority Inbox',plan:'My Action Plan',replies:'Smart Replies',meetings:'Meetings',approvals:'Pending Approvals',docs:'Documents',follow:'Follow-ups',assistant:'AI Assistant',time:'Time Saved'},
 gm:'Good morning, Sara.',gmSub:'Here is everything you need to know after your vacation.',search:'Search 387 emails…',restart:'Restart experience',collapse:'Collapse menu',notifs:'Notifications',
 startHere:'Start here',allDone:'All eight actions are done. Enjoy the coffee.',openEmail:'Open email',markDone:'Mark done',undo:'Undo',done:'Done',
 urgLeft:'Urgent actions left today',wkLeft:'Actions left this week',draftsReady:'Draft replies ready',peopleWait:'People waiting for you',
 progress:'Today\'s progress',actionsDone:'of 8 actions done',nextUp:'Next on your plan',seePlan:'See full plan',sorted:'Your 387 emails, sorted',sortedSub:'Select a group to open it in the inbox.',
 updates:'4 updates to know',resolvedAway:'Resolved while you were away',seeAll:'See all',mgrUpd:'Prepare my return-to-work update',timeTease:'Illustrative time recovered today',
 missedLead:'Everything important from your 14 days away, in eight groups. Every item links to its source email.',
 actionNeeded:'Action needed',noAction:'No action',viewSource:'View source',explain:'Explain this in simple language',whyMatter:'Why does this matter to me?',simply:'In simple terms',matters:'Why it matters',impact:'Impact',
 all:'All',f:{urg:'Urgent',act:'Requires my action',mgmt:'Management',appr:'Waiting for my approval',info:'Information only',res:'Already resolved',dup:'Duplicate',dl:'Upcoming deadline'},
 results:'Results for',clear:'Clear',showMore:'Show more',noMatch:'No emails match.',origLang:'Emails are shown in their original language.',
 pick:'Select an email to see the AI analysis.',back:'Back to list',aiAna:'AI analysis',
 qAbout:'What is this email about?',qExp:'What exactly is expected from me?',qDl:'When is the deadline?',qDelay:'What happens if I delay?',qHand:'Has anyone already handled this?',qRep:'Suggested response',
 nothing:'Nothing. Information only.',noDl:'No deadline.',noDelay:'Nothing changes; you can read it later or skip it.',noRep:'No reply needed.',
 aGen:'Generate reply',aPlan:'Add to today\'s plan',aRev:'Mark as reviewed',aDone:'Mark as completed',aDel:'Delegate',aRem:'Set reminder',aConv:'View full conversation',
 stRev:'Reviewed',stDone:'Completed',stPlan:'In today\'s plan',stDlg:'Delegated to',stRem:'Reminder',
 prioT:'Priorities',schedT:'Today\'s schedule',recon:'How 26 pending tasks became 8',rcAct:'Need your action',rcDone:'Done by colleagues',rcDup:'Duplicates',rcRe:'Reassigned',
 pr:{now:'DO NOW',today:'DO TODAY',week:'DO THIS WEEK',none:'NO ACTION REQUIRED'},due:'Due',effort:'min',moveTo:'Priority',by:'by',dupOf:'duplicate of',reTo:'now owned by',
 reorg:'Reorganize my day',reorgQ:'What changed today?',ro:{two:'I have only two hours available.',urg:'I want to focus on urgent work only.',mtg:'I have unexpected meetings.',calm:'I am feeling overwhelmed.',lunch:'I want to finish my most important work before lunch.',def:'Back to the balanced plan'},
 capacity:'Working capacity',freeTo5:'Free until 5:00 PM',kinds:{urg:'Urgent',wk:'Weekly',mtg:'Meetings',foc:'Focus',brk:'Breaks'},addedInbox:'Added from your inbox (fits in the buffer)',minutes:'min',
 tones:{professional:'Professional',friendly:'Friendly',concise:'Concise',diplomatic:'Diplomatic',executive:'Executive'},arabic:'Arabic',english:'English',
 orig:'Original email',draft:'Suggested reply',regen:'Regenerate',shorter:'Make shorter',morePro:'Make more professional',edit:'Edit response',copy:'Copy response',saveD:'Save draft',review:'Review before sending',reviewAll:'Review all drafts',
 neverSend:'Drafts are never sent automatically. You stay in control of every external action.',savedD:'Draft saved',ready:'Ready to send',notRev:'Not reviewed',
 chk:['Facts match the source email','Tone and recipient are right','No confidential details added'],markReady:'Mark as ready to send',sendNote:'This demo never sends email. You would send it yourself from your mail app.',
 mcls:{mand:'Mandatory',opt:'Optional',done:'Already held during your leave',conf:'Scheduling conflicts'},prep60:'Prepare me for this meeting in 60 seconds',
 purpose:'Purpose',contrib:'Expected contribution',bg:'Background',docsRev:'Documents to review',sugQ:'Suggested questions',recA:'Recommended',reason:'Reason',
 bSum:'Meeting summary',bPts:'Key discussion points',bAsk:'Questions you may be asked',bDec:'Outstanding decisions',bRefs:'Relevant emails',notFound:'Not in your emails. Confirm this before the meeting rather than guessing.',noneFound:'None found in your emails.',conflictW:'Conflicts with',read60:'60-second read',
 apprLead:'Nothing is approved automatically. You confirm each approval yourself.',pending:'Pending',closed:'Closed while you were away',revApprove:'Review and approve',approvedBy:'Approved by you (demo record)',
 apprChk:'I have reviewed the source document',recordAppr:'Record approval (demo)',cancel:'Cancel',close:'Close',
 docLead:'Documents that changed while you were away, and what changed.',changed:'What changed',sumDoc:'Summarize for me',
 fuMe:'Waiting for me',fuOn:'I\'m waiting for',fuRes:'Already resolved',prepAll:'Prepare all pending responses',showOn:'Show me who I am waiting for',
 cols:['Person','Request','Requested','Reminders','Waiting','Deadline','Why it is urgent','Reply'],days:'days',draftReady:'Draft ready',
 onLead:'Requests that belong to someone else. Follow up only where you actually need the answer.',resLead:'Old requests that look urgent but need nothing from you.',showConv:'Show full conversation',hideConv:'Hide conversation',
 asstHi:'Hi Sara. I\'ve organized your 387 emails, 26 tasks and 12 meeting invitations. Ask me anything about them, or pick a question.',ask:'Ask about your catch-up…',sendB:'Send',
 sq:{top:'What is the most important thing I need to do today?',mgr:'What did my manager ask me to do?',waiting:'Who is waiting for my response?',resolved:'Which requests have already been resolved?',deadlines:'What deadlines changed while I was away?',postpone:'What can I safely postpone?',replies:'Prepare my replies.',nextmtg:'Prepare me for my next meeting.',decisions:'What important decisions did I miss?',five:'Summarize everything in five bullet points.',arabic:'Explain all of this in Arabic.',brief30:'Give me a 30-second briefing.',tellmgr:'What should I tell my manager today?'},
 before:'Before AI',after:'After AI',recov:'Estimated time recovered',equiv:'Equivalent to',reduct:'Illustrative reduction in review time',
 bl:['387 emails to review','26 pending tasks to investigate','12 meeting invitations to assess','Many duplicated follow-ups','Unclear priorities','Estimated review time: 270 minutes'],
 al:['8 actionable requests','3 urgent priorities today','5 actions scheduled this week','6 suggested replies','A personalized daily schedule','Estimated review time: 15 minutes'],
 calcT:'What could this mean for your organization?',cEmp:'Number of employees',cVac:'Vacations per employee per year',cMan:'Manual review time (minutes)',cAi:'AI-assisted review time (minutes)',
 cRes:'Potential hours recovered per year',cDays:'working days of 8 hours',cNote:'Illustrative estimate calculated only from the values you enter. Not a measured or promised result.',
 mgrT:'Return-to-work update',shorten:'Shorten',toAr:'Translate to Arabic',teams:'Convert to Teams message',original:'Original',copied:'Copied to clipboard',copyFail:'Copy isn\'t available here. Select the text and copy it manually.',
 delT:'Delegate',delTo:'Delegate to',delNote:'A handover note is drafted for you to send. Nothing is sent automatically.',confirm:'Confirm',remT:'Set a reminder',remO:['Today, 3:00 PM','Tomorrow, 9:00 AM','Next week'],
 added:'Added to today\'s plan',reviewed:'Marked as reviewed',completed:'Marked as completed',delegated:'Delegated',remSet:'Reminder set',approvedT:'Approval recorded (demo)',
 today:'Today',tomorrow:'Tomorrow',yesterday:'Yesterday',campLink:'Your campaign link',close2:'Close demo',fs:'Fullscreen',hideC:'Hide controls',showHint:'Press H or double-click to show controls',play:'Play',pause:'Pause',replay:'Replay',restartC:'Restart',
 fsNo:'Fullscreen isn\'t available here. Use Hide controls instead.',convT:'Full conversation',bellT:['Approval due today at 10:30','Management meeting at 10:00','Customer response due at 2:00 PM','6 draft replies ready to review'],
 storm:'notifications'},
ar:{brandSub:'مساعدك الذكي للعودة إلى العمل',demoTag:'عرض توضيحي لفكرة · بيانات افتراضية',playDemo:'تشغيل العرض في ٣٠ ثانية',skipIntro:'تخطي المقدمة',welcome:'أهلًا بعودتك يا سارة!',enjoyed:'نتمنى أنك استمتعتِ بإجازتك التي استمرت ١٤ يومًا.',
 unread:'رسالة غير مقروءة',pendingTasks:'مهمة معلّقة',meetInv:'دعوة اجتماع',urgentReq:'طلبات عاجلة',funny:'شكلي أحتاج إجازة ثانية!',helpMe:'ساعدني ألحق على شغلي',letAI:'خلّها على الذكاء الاصطناعي ينظّم كل شيء.',inbox:'البريد الوارد',
 footNote:'عرض توضيحي لفكرة ضمن تحدي ابتكار للموظفين. جميع الأشخاص والشركات والرسائل والنتائج افتراضية، وتُحاكى داخل متصفحك فقط، ولا يُرسل أي شيء.',
 ccTitle:'ChatConnect',ccSub:'المساعد الذكي',concept:'عرض توضيحي',skip:'تخطي',msgPh:'اكتب رسالتك للمساعد…',
 prompt:'رجعت للتو من إجازة لمدة أسبوعين.\n\nراجع إيميلاتي ومهامي ودعوات الاجتماعات والطلبات المعلّقة.\n\nقل لي وش صار وأنا غايبة، ووش يحتاج انتباهي، واحذف المكرر، ورتّب أولوياتي، واقترح ردود، وسوّ لي خطة عمل واقعية لليوم.\n\nما أبي أقضي أول يوم كله أقرأ إيميلات.',
 onIt:'أبشري يا سارة. هذا اللي أسويه الحين مع بريدك التجريبي:',scanned:'رسالة تمت مراجعتها',
 st:['مراجعة ٣٨٧ رسالة','تحديد المحادثات المكررة','اكتشاف الطلبات التي تم حلها','استخراج القرارات المهمة','تحديد الإجراءات العاجلة','مراجعة دعوات الاجتماعات','اكتشاف تعارض المواعيد','تجهيز ردود مقترحة','بناء جدول يومي مخصص','إعداد الملخص التنفيذي'],
 doneMsg:'تم. ملخص اللحاق بالعمل جاهز.',seeCatch:'اعرض الملخص',
 relax:'ارتاحي يا سارة، كل شيء صار تحت السيطرة.',outOf:'من بين <b>٣٨٧ إيميل</b>، بس <b>٨ تحتاج تدخلك</b>.',
 rUrg:'مهام عاجلة اليوم',rWk:'مهام خلال الأسبوع',rRep:'ردود جاهزة كمسودات',rNo:'رسائل لا تحتاج إجراءً مباشرًا',rMtg:'دعوات اجتماعات تمت مراجعتها',rUpd:'تحديثات مهمة يجب معرفتها',
 waffleT:'كل مربع يمثل رسالة واحدة',k1:'عاجل اليوم',k2:'هذا الأسبوع',k0:'لا تحتاج إجراءً',
 manual:'تقدير المراجعة اليدوية',aiRev:'تقدير المراجعة بالذكاء الاصطناعي',saved:'الوقت الموفَّر المقدَّر',h430:'٤ س ٣٠ د',m15:'١٥ د',h415:'٤ س ١٥ د',illus:'تقديرات توضيحية للعرض، وليست نتائج مقاسة.',
 easier:'أول يوم بعد الإجازة صار أسهل.',openDash:'افتحي لوحة التحكم',
 nav:{overview:'نظرة عامة',missed:'ما فاتني',inbox:'البريد حسب الأولوية',plan:'خطة عملي',replies:'الردود الذكية',meetings:'الاجتماعات',approvals:'الموافقات المعلّقة',docs:'المستندات',follow:'المتابعات',assistant:'المساعد الذكي',time:'الوقت الموفَّر'},
 gm:'صباح الخير يا سارة.',gmSub:'هذا كل ما تحتاجين معرفته بعد إجازتك.',search:'ابحثي في ٣٨٧ رسالة…',restart:'إعادة التجربة',collapse:'طي القائمة',notifs:'الإشعارات',
 startHere:'ابدئي من هنا',allDone:'أنجزتِ الإجراءات الثمانية كلها. استمتعي بقهوتك.',openEmail:'فتح الرسالة',markDone:'تم الإنجاز',undo:'تراجع',done:'منجز',
 urgLeft:'إجراءات عاجلة متبقية اليوم',wkLeft:'إجراءات متبقية هذا الأسبوع',draftsReady:'ردود جاهزة',peopleWait:'أشخاص ينتظرونك',
 progress:'تقدّم اليوم',actionsDone:'من ٨ إجراءات منجزة',nextUp:'التالي في خطتك',seePlan:'عرض الخطة كاملة',sorted:'رسائلك الـ٣٨٧ مرتبة',sortedSub:'اختاري مجموعة لفتحها في البريد.',
 updates:'٤ تحديثات يجب معرفتها',resolvedAway:'تم حلها أثناء غيابك',seeAll:'عرض الكل',mgrUpd:'جهّزي تحديث العودة للعمل',timeTease:'الوقت الموفَّر اليوم (توضيحي)',
 missedLead:'كل ما هو مهم خلال ١٤ يومًا من الغياب، في ثماني مجموعات. كل بند مرتبط برسالته الأصلية.',
 actionNeeded:'يحتاج إجراء',noAction:'لا إجراء',viewSource:'عرض المصدر',explain:'اشرح لي ببساطة',whyMatter:'لماذا يهمني هذا؟',simply:'ببساطة',matters:'لماذا يهمك',impact:'الأثر',
 all:'الكل',f:{urg:'عاجل',act:'يحتاج إجرائي',mgmt:'الإدارة',appr:'بانتظار موافقتي',info:'للعلم فقط',res:'تم حلها',dup:'مكررة',dl:'موعد قريب'},
 results:'نتائج',clear:'مسح',showMore:'عرض المزيد',noMatch:'لا توجد رسائل مطابقة.',origLang:'تُعرض الرسائل بلغتها الأصلية.',
 pick:'اختاري رسالة لعرض تحليل الذكاء الاصطناعي.',back:'العودة للقائمة',aiAna:'تحليل الذكاء الاصطناعي',
 qAbout:'عن ماذا تتحدث هذه الرسالة؟',qExp:'ما المطلوب مني بالضبط؟',qDl:'ما الموعد النهائي؟',qDelay:'ماذا يحدث إذا تأخرت؟',qHand:'هل تولّى أحد هذا الأمر؟',qRep:'الرد المقترح',
 nothing:'لا شيء، للعلم فقط.',noDl:'لا يوجد موعد نهائي.',noDelay:'لا يتغير شيء، يمكنك قراءتها لاحقًا.',noRep:'لا حاجة للرد.',
 aGen:'إنشاء رد',aPlan:'إضافة لخطة اليوم',aRev:'تمت المراجعة',aDone:'تم الإنجاز',aDel:'تفويض',aRem:'تذكير',aConv:'عرض المحادثة كاملة',
 stRev:'تمت المراجعة',stDone:'منجز',stPlan:'في خطة اليوم',stDlg:'فُوّض إلى',stRem:'تذكير',
 prioT:'الأولويات',schedT:'جدول اليوم',recon:'كيف أصبحت ٢٦ مهمة معلّقة ٨ فقط',rcAct:'تحتاج إجراءك',rcDone:'أنجزها الزملاء',rcDup:'مكررة',rcRe:'أُسندت لغيرك',
 pr:{now:'الآن',today:'اليوم',week:'هذا الأسبوع',none:'لا تحتاج إجراء'},due:'الموعد',effort:'د',moveTo:'الأولوية',by:'بواسطة',dupOf:'مكررة من',reTo:'أصبحت لدى',
 reorg:'أعيدي ترتيب يومي',reorgQ:'ما الذي تغيّر اليوم؟',ro:{two:'لدي ساعتان فقط.',urg:'أريد التركيز على العاجل فقط.',mtg:'لدي اجتماعات طارئة.',calm:'أشعر بالضغط.',lunch:'أريد إنهاء أهم أعمالي قبل الغداء.',def:'العودة للخطة المتوازنة'},
 capacity:'سعة العمل',freeTo5:'وقت متاح حتى ٥:٠٠ مساءً',kinds:{urg:'عاجل',wk:'أسبوعي',mtg:'اجتماعات',foc:'تركيز',brk:'استراحات'},addedInbox:'أُضيف من بريدك (ضمن الوقت الاحتياطي)',minutes:'د',
 tones:{professional:'رسمي',friendly:'ودّي',concise:'مختصر',diplomatic:'دبلوماسي',executive:'تنفيذي'},arabic:'العربية',english:'الإنجليزية',
 orig:'الرسالة الأصلية',draft:'الرد المقترح',regen:'إعادة الصياغة',shorter:'اختصار',morePro:'أكثر رسمية',edit:'تعديل الرد',copy:'نسخ الرد',saveD:'حفظ المسودة',review:'مراجعة قبل الإرسال',reviewAll:'مراجعة كل المسودات',
 neverSend:'لا تُرسل المسودات تلقائيًا أبدًا. أنتِ تتحكمين في كل إجراء خارجي.',savedD:'تم حفظ المسودة',ready:'جاهز للإرسال',notRev:'لم تُراجع',
 chk:['المعلومات مطابقة للرسالة الأصلية','الأسلوب والمستلم صحيحان','لا توجد تفاصيل سرية مضافة'],markReady:'تحديد كجاهز للإرسال',sendNote:'هذا العرض لا يرسل أي بريد. ترسلينه بنفسك من تطبيق البريد.',
 mcls:{mand:'إلزامية',opt:'اختيارية',done:'عُقدت أثناء إجازتك',conf:'تعارض في المواعيد'},prep60:'جهّزني لهذا الاجتماع في ٦٠ ثانية',
 purpose:'الهدف',contrib:'المساهمة المتوقعة',bg:'خلفية',docsRev:'مستندات للمراجعة',sugQ:'أسئلة مقترحة',recA:'التوصية',reason:'السبب',
 bSum:'ملخص الاجتماع',bPts:'نقاط النقاش الرئيسية',bAsk:'أسئلة قد تُطرح عليك',bDec:'قرارات معلّقة',bRefs:'رسائل ذات صلة',notFound:'غير موجود في رسائلك. تأكدي منه قبل الاجتماع بدل التخمين.',noneFound:'لا يوجد في رسائلك.',conflictW:'يتعارض مع',read60:'قراءة في ٦٠ ثانية',
 apprLead:'لا يُعتمد أي شيء تلقائيًا. أنتِ تؤكدين كل موافقة بنفسك.',pending:'معلّقة',closed:'أُغلقت أثناء غيابك',revApprove:'مراجعة واعتماد',approvedBy:'اعتمدتِه (سجل تجريبي)',
 apprChk:'راجعتُ المستند الأصلي',recordAppr:'تسجيل الاعتماد (تجريبي)',cancel:'إلغاء',close:'إغلاق',
 docLead:'المستندات التي تغيّرت أثناء غيابك، وما الذي تغيّر.',changed:'ما الذي تغيّر',sumDoc:'لخّصه لي',
 fuMe:'ينتظرونني',fuOn:'أنتظرهم',fuRes:'تم حلها',prepAll:'جهّز كل الردود المعلّقة',showOn:'من أنتظر منهم؟',
 cols:['الشخص','الطلب','تاريخ الطلب','التذكيرات','مدة الانتظار','الموعد','سبب الاستعجال','الرد'],days:'أيام',draftReady:'المسودة جاهزة',
 onLead:'طلبات مسؤوليتها على غيرك. تابعي فقط ما تحتاجين إجابته فعلًا.',resLead:'طلبات قديمة تبدو عاجلة لكنها لا تحتاج منك شيئًا.',showConv:'عرض المحادثة كاملة',hideConv:'إخفاء المحادثة',
 asstHi:'مرحبًا سارة. رتّبت رسائلك الـ٣٨٧ ومهامك الـ٢٦ ودعوات الاجتماعات الـ١٢. اسأليني أي شيء عنها، أو اختاري سؤالًا.',ask:'اسألي عن ملخصك…',sendB:'إرسال',
 sq:{top:'ما أهم شيء يجب أن أفعله اليوم؟',mgr:'ماذا طلب مني مديري؟',waiting:'من ينتظر ردي؟',resolved:'ما الطلبات التي تم حلها؟',deadlines:'ما المواعيد التي تغيّرت أثناء غيابي؟',postpone:'ما الذي يمكنني تأجيله بأمان؟',replies:'جهّز ردودي.',nextmtg:'جهّزني لاجتماعي القادم.',decisions:'ما القرارات المهمة التي فاتتني؟',five:'لخّص كل شيء في خمس نقاط.',arabic:'اشرح كل هذا بالعربية.',brief30:'أعطني ملخصًا في ٣٠ ثانية.',tellmgr:'ماذا أقول لمديري اليوم؟'},
 before:'قبل الذكاء الاصطناعي',after:'بعد الذكاء الاصطناعي',recov:'الوقت المستعاد المقدَّر',equiv:'ما يعادل',reduct:'انخفاض توضيحي في وقت المراجعة',
 bl:['٣٨٧ رسالة للمراجعة','٢٦ مهمة معلّقة للتحقق منها','١٢ دعوة اجتماع للتقييم','متابعات مكررة كثيرة','أولويات غير واضحة','وقت المراجعة المقدَّر: ٢٧٠ دقيقة'],
 al:['٨ طلبات تحتاج إجراء','٣ أولويات عاجلة اليوم','٥ إجراءات مجدولة هذا الأسبوع','٦ ردود مقترحة','جدول يومي مخصص','وقت المراجعة المقدَّر: ١٥ دقيقة'],
 calcT:'ماذا قد يعني هذا لمؤسستك؟',cEmp:'عدد الموظفين',cVac:'عدد الإجازات لكل موظف سنويًا',cMan:'وقت المراجعة اليدوية (دقيقة)',cAi:'وقت المراجعة بالذكاء الاصطناعي (دقيقة)',
 cRes:'الساعات التي يمكن استعادتها سنويًا',cDays:'يوم عمل بثماني ساعات',cNote:'تقدير توضيحي محسوب فقط من القيم التي تدخلينها، وليس نتيجة مقاسة أو موعودة.',
 mgrT:'تحديث العودة للعمل',shorten:'اختصار',toAr:'ترجمة للعربية',teams:'تحويل لرسالة Teams',original:'الأصل',copied:'تم النسخ',copyFail:'النسخ غير متاح هنا. حددي النص وانسخيه يدويًا.',
 delT:'تفويض',delTo:'تفويض إلى',delNote:'تُجهَّز مذكرة تسليم لترسليها بنفسك، ولا يُرسل شيء تلقائيًا.',confirm:'تأكيد',remT:'ضبط تذكير',remO:['اليوم ٣:٠٠ مساءً','غدًا ٩:٠٠ صباحًا','الأسبوع القادم'],
 added:'أُضيف لخطة اليوم',reviewed:'تمت المراجعة',completed:'تم الإنجاز',delegated:'تم التفويض',remSet:'تم ضبط التذكير',approvedT:'سُجّل الاعتماد (تجريبي)',
 today:'اليوم',tomorrow:'غدًا',yesterday:'أمس',campLink:'رابط مشاركتك',close2:'إغلاق العرض',fs:'ملء الشاشة',hideC:'إخفاء الأدوات',showHint:'اضغطي H أو انقري مرتين لإظهار الأدوات',play:'تشغيل',pause:'إيقاف مؤقت',replay:'إعادة',restartC:'من البداية',
 fsNo:'ملء الشاشة غير متاح هنا. استخدمي إخفاء الأدوات.',convT:'المحادثة كاملة',bellT:['اعتماد مستحق اليوم ١٠:٣٠','اجتماع الإدارة الساعة ١٠:٠٠','رد العميل مستحق ٢:٠٠ ظهرًا','٦ ردود جاهزة للمراجعة'],
 storm:'إشعارات'}
};

/* ================= STATE ================= */
const store={get(k,d){try{const v=localStorage.getItem('bfl-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('bfl-'+k,JSON.stringify(v))}catch(e){}}};
const fresh=()=>({screen:'intro',view:'overview',navOpen:false,em:{},tk:{},plan:'def',pd:{},added:[],rp:{id:'R1',tone:'professional',v:0,cut:0,ar:0,edit:null,editing:0},rpSt:{},
 filter:'all',q:'',sel:null,lim:60,fu:'me',ap:'pri',chat:[],appr:{},missOpen:{},docOpen:{},convOpen:{},mgr:'orig'});
let S=Object.assign(fresh(),{lang:store.get('lang','en'),collapsed:false,calc:store.get('calc',{emp:500,vac:2,man:270,ai:15}),link:store.get('link','')});

/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=k=>{const v=k.split('.').reduce((o,p)=>o?.[p],TX[S.lang]);return v??k.split('.').reduce((o,p)=>o?.[p],TX.en)??k};
const L=x=>x==null?'':typeof x==='string'?x:(x[S.lang]??x.en);
const N=n=>Number(n).toLocaleString(S.lang==='ar'?ARL:'en-US');
const fT=m=>new Date(2000,0,1,Math.floor(m/60),m%60).toLocaleTimeString(S.lang==='ar'?ARL:'en-US',{hour:'numeric',minute:'2-digit'});
const fD=n=>n===0?t('today'):n===1?t('tomorrow'):n===-1?t('yesterday'):rel(n).toLocaleDateString(S.lang==='ar'?ARL:'en-GB',{weekday:'short',day:'numeric',month:'short'});
const fDL=dl=>dl?`${fD(dl[0])}, ${fT(dl[1])}`:'';
const nm=id=>P[id]?(S.lang==='ar'?P[id].ar:P[id].n):id;
const first=id=>P[id].n.split(' ')[0];
const ini=s=>s.split(/\s+/).map(w=>w[0]).slice(0,2).join('');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TM=new Set();const later=(f,ms)=>{const id=setTimeout(()=>{TM.delete(id);f()},ms);TM.add(id);return id};
const clearT=()=>{TM.forEach(clearTimeout);TM.clear()};
const ease=p=>1-(1-Math.min(1,Math.max(0,p)))**3;
function countUp(el,to,ms){if(reduce||!ms){el.textContent=N(to);return}const st=performance.now();const f=now=>{const p=(now-st)/ms;el.textContent=N(Math.round(to*ease(p)));if(p<1&&el.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)}
function toast(msg,icon='check'){const d=document.createElement('div');d.innerHTML=ico(icon,'s')+`<span>${esc(msg)}</span>`;$('#toast').append(d);setTimeout(()=>d.remove(),2600)}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast(t('copied'))}catch(e){toast(t('copyFail'),'alert')}}

/* ================= ICONS ================= */
const IC={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',check:'<path d="M20 6 9 17l-5-5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
tasks:'<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',reply:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v4"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
doc:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',loop:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',play:'<path d="M7 4v16l13-8z"/>',pause:'<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
restart:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.7M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',coffee:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3"/>',
userplus:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',monitor:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h8"/>',side:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'};
const ico=(n,c='')=>`<svg class="i ${c}${n==='play'||n==='pause'?' f':''}${n==='arrow'?' flip':''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const logo=`<span class="logo">${ico('loop')}</span>`;

/* ================= DERIVED ================= */
const tkS=id=>S.tk[id]||{};
const tkDone=id=>!!tkS(id).done;
const tkPri=id=>tkS(id).pri||TK[id].pri;
const ACT=TASKS.filter(x=>x.g==='act');
const cnt={
 urg:()=>ACT.filter(x=>['now','today'].includes(tkPri(x.id))&&!tkDone(x.id)).length,
 wk:()=>ACT.filter(x=>tkPri(x.id)==='week'&&!tkDone(x.id)).length,
 doneA:()=>ACT.filter(x=>tkDone(x.id)).length,
 drafts:()=>REPLIES.length,
 wait:()=>WAITME.filter(w=>!tkDone(w.tk)).length,
 appr:()=>['E01','E06'].filter(id=>!S.appr[id]).length,
 readyR:()=>REPLIES.filter(r=>S.rpSt[r.id]==='ready').length
};
function setTask(id,done){S.tk[id]=Object.assign({},S.tk[id],{done});const src=TK[id]?.src;if(src){S.em[src]=Object.assign({},S.em[src],{st:done?'done':undefined})}}
const linkedTask=eid=>TASKS.find(x=>x.src===eid);
const emSt=id=>S.em[id]?.st;

/* ================= LANGUAGE ================= */
function applyLang(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';store.set('lang',S.lang)}
function setLang(l){S.lang=l;applyLang();if(S.screen==='intro'){S.introDone=true;clearT()}renderScreen();if(!$('#camp').hidden)window.CAMP?.rebuild()}
const langSeg=(id='lng')=>`<div class="seg" role="group" aria-label="Language"><button data-lang="en" class="${S.lang==='en'?'on':''}">EN</button><button data-lang="ar" class="${S.lang==='ar'?'on':''}">عربي</button></div>`;

/* ================= SCREENS ================= */
function go(scr){clearT();S.screen=scr;document.querySelectorAll('.screen').forEach(s=>{const on=s.id==='s-'+scr;s.classList.toggle('on',on);if(!on)s.innerHTML=''});renderScreen();window.scrollTo(0,0)}
function renderScreen(){({intro:rIntro,chat:rChat,relief:rRelief,dash:rDash})[S.screen]()}

/* ---------- INTRO ---------- */
const NOTI=[['lina',{en:'Just following up on my previous email.',ar:'أتابع رسالتي السابقة فقط.'}],['khalid',{en:'Can you please provide an update?',ar:'ممكن تحديث بالوضع؟'}],['noura',{en:'URGENT: Approval required.',ar:'عاجل: مطلوب اعتمادك.'},1],['aisha',{en:'Management requested the report today.',ar:'الإدارة طلبت التقرير اليوم.'},1],['it',{en:'Reminder: Meeting starts in 15 minutes.',ar:'تذكير: الاجتماع يبدأ بعد ١٥ دقيقة.'}],['hassan',{en:'Please review the attached document.',ar:'يرجى مراجعة المستند المرفق.'}],['faisal',{en:'Any update on this?',ar:'في أي جديد؟'}],['noura',{en:'Second reminder.',ar:'تذكير ثاني.'}],['faisal',{en:'Final reminder.',ar:'تذكير أخير.'},1],['reem',{en:'Welcome back! We need your support.',ar:'أهلًا بعودتك! نحتاج مساعدتك.'}]];
const deskSVG=()=>`<svg class="desk" viewBox="0 0 560 500" aria-hidden="true">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDBA74"/><stop offset="1" stop-color="#FDE68A"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#0284C7"/></linearGradient><linearGradient id="dsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6D3D1"/><stop offset="1" stop-color="#A8A29E"/></linearGradient></defs>
<g transform="rotate(-6 70 70)"><rect x="18" y="26" width="112" height="78" rx="4" fill="#fff" stroke="#E4E4E7"/><rect x="24" y="32" width="100" height="66" fill="url(#sky)"/><circle cx="96" cy="56" r="10" fill="#FB923C"/><rect x="24" y="72" width="100" height="26" fill="url(#sea)"/><path d="M50 98c2-14 4-24 2-34" stroke="#78350F" stroke-width="3" fill="none"/><path d="M52 64c-10-6-18-2-22 4 8-3 14-2 22-4zm0 0c8-8 18-7 22-2-8-1-14 0-22 2zm0 0c-4-8-12-10-18-8 7 1 13 4 18 8zm0 0c6-6 14-6 18-2-6 0-12 0-18 2z" fill="#16A34A"/><circle cx="74" cy="28" r="3" fill="#ED1C24"/></g>
<g><rect x="460" y="168" width="44" height="40" rx="6" fill="#ED1C24" opacity=".9"/><path d="M468 168c0-30 6-52 14-62M482 168c2-24 10-40 20-48M474 168c-6-20-10-34-20-40" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="482" cy="106" rx="9" ry="16" fill="#22C55E" transform="rotate(25 482 106)"/><ellipse cx="502" cy="120" rx="8" ry="15" fill="#16A34A" transform="rotate(60 502 120)"/><ellipse cx="454" cy="128" rx="8" ry="15" fill="#16A34A" transform="rotate(-50 454 128)"/></g>
<rect x="0" y="372" width="560" height="128" rx="18" fill="url(#dsk)"/><rect x="0" y="372" width="560" height="8" rx="4" fill="#E7E5E4"/>
<ellipse cx="280" cy="372" rx="230" ry="10" fill="#000" opacity=".12"/>
<rect x="110" y="75" width="340" height="238" rx="14" fill="#27272A"/><rect x="120" y="85" width="320" height="218" rx="4" fill="#3F3F46"/>
<path d="M70 313h420l-22 50H92z" fill="#3F3F46"/><path d="M70 313h420v8H70z" fill="#52525B"/><rect x="235" y="342" width="90" height="10" rx="5" fill="#27272A"/>
<g><rect x="22" y="298" width="80" height="72" rx="8" fill="#fff" stroke="#E4E4E7"/><rect x="22" y="298" width="80" height="20" rx="8" fill="#ED1C24"/><rect x="22" y="310" width="80" height="8" fill="#ED1C24"/><text x="62" y="352" text-anchor="middle" font-size="30" font-weight="800" fill="#18181B" font-family="Figtree,sans-serif">${D0.getDate()}</text><text x="62" y="313" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Figtree,sans-serif">${esc(D0.toLocaleDateString('en-GB',{month:'short'}).toUpperCase())}</text></g>
<g><path d="M462 322h56v34a18 18 0 0 1-18 18h-20a18 18 0 0 1-18-18z" fill="#ED1C24"/><path d="M518 330h6a12 12 0 0 1 0 24h-6" stroke="#ED1C24" stroke-width="7" fill="none"/><ellipse cx="490" cy="322" rx="28" ry="5" fill="#7C2D12"/><path d="M470 336h40" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
<g class="steam" stroke="#A1A1AA" stroke-width="3" fill="none" stroke-linecap="round"><path d="M478 310c-6-8 6-12 0-20"/><path d="M490 306c-6-8 6-12 0-20"/><path d="M502 310c-6-8 6-12 0-20"/></g></g>
</svg>`;
function rIntro(){
 const el=$('#s-intro');el.classList.remove('storm');
 el.innerHTML=`<header class="top"><div class="brand">${logo}<div>BACK FROM LEAVE<small>${t('brandSub')}</small></div></div>
 ${langSeg()}<button class="btn sm" data-act="camp">${ico('play','s')} ${t('playDemo')}</button><button class="btn sm g" data-act="skipintro">${t('skipIntro')}</button></header>
 <main class="hero"><div>
  <p class="demo">${t('demoTag')}</p>
  <h1 style="margin-top:12px">${t('welcome')}</h1><p class="sub">${t('enjoyed')}</p>
  <div class="stats">${[[387,'unread',1],[26,'pendingTasks'],[12,'meetInv'],[8,'urgentReq',1]].map(([n,k,h])=>`<div class="stat ${h?'hot':''}"><b data-to="${n}">0</b><span>${t(k)}</span></div>`).join('')}</div>
  <p class="funny">${t('funny')}</p>
  <div class="cta"><button class="btn p" data-act="catchup">${ico('spark')} ${t('helpMe')}</button><span class="mut">${t('letAI')}</span></div>
 </div>
 <div class="scene" id="scene">${deskSVG()}<div class="screenui" id="sui"><div class="bar"><i></i><i></i><i></i>&nbsp;${t('inbox')}</div><div class="inboxc"><b id="icount">0</b><span>${t('unread')}</span></div></div><div class="notifs" id="notifs"></div></div>
 </main><footer class="foot"><p class="mut" style="font-size:13px;max-width:760px;margin:0 auto">${t('footNote')}</p></footer>`;
 runIntro();
}
function runIntro(){
 const end=()=>{const el=$('#s-intro');el.classList.add('storm');$('#sui').classList.add('on');$('#icount').textContent=N(387);document.querySelectorAll('.stat').forEach(s=>{s.classList.add('in');s.querySelector('b').textContent=N(+s.querySelector('b').dataset.to)});
  $('.funny').classList.add('in');$('.cta').classList.add('in');const nb=$('#notifs');nb.innerHTML='';[9,8,6,3,2].forEach(i=>addNoti(i,true))};
 if(reduce||S.introDone){end();return}
 later(()=>$('#sui').classList.add('on'),900);
 later(()=>countUp($('#icount'),387,5200),1300);
 let tt=1700,iv=900;for(let i=0;i<17;i++){const k=i%10;later(()=>addNoti(k),tt);tt+=iv;iv=Math.max(150,iv*.84)}
 later(()=>$('#s-intro').classList.add('storm'),3600);
 [0,1,2,3].forEach(i=>later(()=>{const s=document.querySelectorAll('.stat')[i];s.classList.add('in');countUp(s.querySelector('b'),+s.querySelector('b').dataset.to,900)},4300+i*260));
 later(()=>{const s=$('#scene');s.classList.add('shake');setTimeout(()=>s.classList.remove('shake'),600)},5900);
 later(()=>$('.funny').classList.add('in'),7300);
 later(()=>{$('.cta').classList.add('in');S.introDone=true},8000);
}
function addNoti(k,still){const nb=$('#notifs');if(!nb)return;const [p,m,u]=NOTI[k];const d=document.createElement('div');d.className='nt'+(u?' u':'');if(still)d.style.animation='none';
 d.innerHTML=`<span class="av" style="background:${P[p].c}">${esc(ini(P[p].n))}</span><div><b>${esc(nm(p))}</b>${esc(L(m))}</div>`;nb.prepend(d);
 const kids=[...nb.children];kids.slice(5).forEach(x=>{x.classList.add('old');setTimeout(()=>x.remove(),400)})}

/* ---------- CHAT ---------- */
function rChat(){
 const el=$('#s-chat');
 el.innerHTML=`<header class="top"><div class="brand">${logo}<div>BACK FROM LEAVE<small>${t('brandSub')}</small></div></div>${langSeg()}<button class="btn sm g" data-act="toRelief">${t('skip')} ${ico('arrow','s')}</button></header>
 <div class="chatwrap"><div class="card cc"><div class="cchead"><span class="ai-dot">${ico('spark')}</span><h2>${t('ccTitle')} <span>| ${t('ccSub')}</span></h2><span class="chip a">${t('concept')}</span></div>
 <div class="msgs" id="msgs" aria-live="polite"></div>
 <div class="composer"><div class="box" id="cbox" data-ph="${esc(t('msgPh'))}"></div><button class="send" id="csend" aria-label="${esc(t('sendB'))}">${ico('send')}</button></div></div></div>`;
 runChat();
}
function runChat(){
 const box=$('#cbox'),msgs=$('#msgs'),txt=t('prompt');
 const finish=()=>{
  const b=document.createElement('div');b.className='bub me';b.textContent=txt;msgs.append(b);
  const r=document.createElement('div');r.className='airow';r.innerHTML=`<span class="ai-dot">${ico('spark')}</span><div class="bub ai" style="max-width:min(620px,100%)"><p>${t('onIt')}</p><div class="pbar"><i id="pb"></i></div><p class="mut" style="font-size:14px"><span class="scan" id="scn">0</span> / ${N(387)} ${t('scanned')}</p><div class="proc">${t('st').map(s=>`<div class="ps"><span class="ck">${ico('check')}</span>${esc(s)}</div>`).join('')}</div><div id="cdone"></div></div>`;
  msgs.append(r);
  const ps=[...r.querySelectorAll('.ps')];const step=reduce?0:330;
  ps.forEach((p,i)=>{later(()=>{ps.forEach(x=>x.classList.remove('run'));p.classList.add('run')},i*step);later(()=>{p.classList.remove('run');p.classList.add('done');$('#pb').style.width=((i+1)*10)+'%';$('#scn').textContent=N(Math.round(387*(i+1)/10))},i*step+step*.85)});
  later(()=>{$('#cdone').innerHTML=`<p style="margin-top:12px;font-weight:700;color:var(--gd)">${t('doneMsg')}</p><button class="btn p" style="margin-top:10px" data-act="toRelief">${t('seeCatch')} ${ico('arrow','s')}</button>`;later(()=>{if(S.screen==='chat')go('relief')},1800)},10*step+300);
 };
 if(reduce){finish();return}
 let i=0;box.classList.add('caret');
 const ty=()=>{if(S.screen!=='chat')return;i=Math.min(txt.length,i+3);box.textContent=txt.slice(0,i);box.scrollTop=box.scrollHeight;if(i<txt.length)later(ty,18);else later(()=>{$('#csend').classList.add('go');box.classList.remove('caret');box.textContent='';later(()=>{finish()},250)},450)};
 later(ty,500);
}

/* ---------- RELIEF ---------- */
const KEYCELLS=[17,64,103,150,198,241,290,344];
function rRelief(){
 const el=$('#s-relief');
 const cards=[[3,'rUrg','r'],[5,'rWk','a'],[6,'rRep','g'],[379,'rNo',''],[12,'rMtg',''],[4,'rUpd','']];
 el.innerHTML=`<header class="top"><div class="brand">${logo}<div>BACK FROM LEAVE<small>${t('brandSub')}</small></div></div>${langSeg()}<button class="btn sm" data-act="camp">${ico('play','s')} ${t('playDemo')}</button></header>
 <main class="rel"><h1>${t('relax')}</h1><p class="lead">${t('outOf')}</p>
 <div class="relgrid"><div class="card waf"><h3 style="font-size:17px">${t('waffleT')}</h3><div class="wgrid" id="wg">${Array.from({length:387},(_,i)=>{const k=KEYCELLS.indexOf(i);return `<i class="${k<0?'':k<3?'k1':'k2'}"></i>`}).join('')}</div>
  <div class="wleg"><span><i style="background:var(--red)"></i>${N(3)} ${t('k1')}</span><span><i style="background:var(--amber)"></i>${N(5)} ${t('k2')}</span><span><i style="background:color-mix(in srgb,var(--ink) 14%,transparent)"></i>${N(379)} ${t('k0')}</span></div></div>
 <div class="rcards">${cards.map(([n,k,c])=>`<div class="card rc ${c}"><b data-to="${n}">0</b><span>${t(k)}</span></div>`).join('')}</div></div>
 <div class="card tcmp"><div><div class="tr"><span>${t('manual')}</span><div class="trk"><i style="background:var(--red)" data-w="100"></i></div><b>${t('h430')}</b></div>
  <div class="tr"><span>${t('aiRev')}</span><div class="trk"><i style="background:var(--green)" data-w="5.6"></i></div><b>${t('m15')}</b></div><p class="demo" style="margin-top:6px">${t('illus')}</p></div>
  <div class="saved"><span class="mut" style="font-size:14px">${t('saved')}</span><b>${t('h415')}</b></div></div>
 <p class="easier">${t('easier')}</p><div class="relcta"><button class="btn p" data-act="toDash" style="min-height:54px;font-size:17px;padding-inline:26px">${t('openDash')} ${ico('arrow','s')}</button></div></main>`;
 const wg=$('#wg');later(()=>wg.classList.add('calm'),reduce?0:500);
 document.querySelectorAll('.rc').forEach((c,i)=>later(()=>{c.classList.add('in');countUp(c.querySelector('b'),+c.querySelector('b').dataset.to,1000)},reduce?0:700+i*140));
 later(()=>document.querySelectorAll('.tr i').forEach(i=>i.style.width=i.dataset.w+'%'),reduce?0:900);
}

/* ---------- DASHBOARD ---------- */
const NAV=[['overview','home'],['missed','eye'],['inbox','mail'],['plan','tasks'],['replies','reply'],['meetings','cal'],['approvals','shield'],['docs','doc'],['follow','users'],['assistant','spark'],['time','timer']];
function navCount(k){return {missed:MISSED.filter(m=>m.top).length,inbox:cnt.urg()+cnt.wk(),plan:8-cnt.doneA(),replies:REPLIES.length-cnt.readyR(),meetings:12,approvals:cnt.appr(),docs:DOCS.length,follow:cnt.wait()}[k]}
function rDash(){
 const el=$('#s-dash');
 el.innerHTML=`<aside class="side" id="side"><div class="brand">${logo}<div>BACK FROM LEAVE<small>${t('brandSub')}</small></div></div><nav class="nav" id="nav"></nav><div class="sidefoot"><span class="demo">${t('demoTag')}</span></div></aside>
 <div class="main"><header class="tbar"><button class="iconbtn" data-act="side" aria-label="${esc(t('collapse'))}">${ico('side')}</button>
  <label class="search">${ico('search','s')}<span class="sr">${t('search')}</span><input id="q" type="search" placeholder="${esc(t('search'))}" value="${esc(S.q)}" autocomplete="off"></label><span class="tsp"></span>
  ${langSeg()}<div class="rel-wrap"><button class="iconbtn" data-act="bell" aria-label="${esc(t('notifs'))}">${ico('bell')}<span class="dot"></span></button><div id="bellpop"></div></div>
  <button class="btn sm p hide-s" data-act="camp">${ico('play','s')} ${t('playDemo')}</button><button class="iconbtn" data-act="camp" aria-label="${esc(t('playDemo'))}" style="display:none" id="campS">${ico('play')}</button>
  <button class="iconbtn" data-act="reset" aria-label="${esc(t('restart'))}" title="${esc(t('restart'))}">${ico('restart')}</button><span class="avatar" title="Sara Al-Mansoori">SA</span></header>
  <main class="content" id="content"></main></div>`;
 el.classList.toggle('collapsed',S.collapsed);el.classList.toggle('navopen',S.navOpen);
 if(matchMedia('(max-width:640px)').matches)$('#campS').style.display='grid';
 rNav();rView();
}
function rNav(){const n=$('#nav');if(!n)return;n.innerHTML=NAV.map(([k,i])=>{const c=navCount(k);return `<button data-view="${k}" class="${S.view===k?'on':''}" title="${esc(t('nav.'+k))}">${ico(i)}<span class="lbl">${t('nav.'+k)}</span>${c!=null?`<span class="n">${N(c)}</span>`:''}</button>`}).join('')}
function setView(v){S.view=v;S.navOpen=false;$('#s-dash').classList.remove('navopen');rNav();rView();window.scrollTo(0,0);if(location.hash.slice(1)!==v)history.replaceState(null,'','#'+v)}
function rView(){const c=$('#content');if(!c)return;c.innerHTML=(VIEWS[S.view]||VIEWS.overview)();(AFTER[S.view]||(()=>{}))()}
function refresh(){rNav();rView()}

const greet=()=>`<div class="greet"><p class="date">${D0.toLocaleDateString(S.lang==='ar'?ARL:'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p><h1>${t('gm')}</h1><p>${t('gmSub')}</p></div>`;
const sech=(h,extra='')=>`<div class="sech"><h2>${h}</h2><span class="sp"></span>${extra}</div>`;
const catOf=k=>CATS.find(c=>c.k===k);

const VIEWS={},AFTER={};
/* ----- overview ----- */
VIEWS.overview=()=>{
 const order=['T1','T2','T3','T4','T5','T6','T7','T8'].sort((a,b)=>({now:0,today:1,week:2,none:3}[tkPri(a)]-{now:0,today:1,week:2,none:3}[tkPri(b)]));
 const nx=order.find(id=>!tkDone(id)&&tkPri(id)!=='none');const x=nx&&TK[nx];
 const plan=PLANS[S.plan].b;const doneA=cnt.doneA();
 return `${greet()}
 <div class="card next sec">${x?`<div><span class="chip r">${ico('zap','s')} ${t('startHere')}</span><h3>${L(x.t)}</h3><p class="mut">${L(x.why)}</p><div class="acts" style="margin-top:10px"><span class="chip">${ico('clock','s')} ${t('due')} ${fDL(x.dl)}</span><span class="chip">${N(x.eff)} ${t('effort')}</span></div></div>
  <div class="acts"><button class="btn" data-open="${x.src}">${ico('mail','s')} ${t('openEmail')}</button><button class="btn p" data-tdone="${x.id}">${ico('check','s')} ${t('markDone')}</button></div>`:`<div><h3>${t('allDone')}</h3></div>`}</div>
 <div class="g4 sec">${[[cnt.urg(),'urgLeft','r'],[cnt.wk(),'wkLeft','a'],[cnt.drafts(),'draftsReady','g'],[cnt.wait(),'peopleWait','b']].map(([n,k,c])=>`<div class="card kpi ${c}"><b>${N(n)}</b><span>${t(k)}</span></div>`).join('')}</div>
 <div class="g2 sec"><div class="card pad">${sech(t('progress'),`<span class="mut" style="font-weight:600">${N(doneA)} ${t('actionsDone')}</span>`)}<div class="prog"><i style="width:${doneA/8*100}%"></i></div>
  <h3 style="font-size:15px;margin:18px 0 6px" class="mut">${t('nextUp')}</h3><div class="list">${plan.filter((b,i)=>!S.pd[S.plan+i]&&!(b.tk&&tkDone(b.tk))).slice(0,4).map(b=>`<div class="li"><span class="chip ${b.k==='urg'?'r':b.k==='mtg'?'b':b.k==='brk'?'g':b.k==='wk'?'a':''}" style="min-width:76px;justify-content:center">${fT(b.s)}</span><div class="grow tt">${L(b.t)}</div></div>`).join('')}</div>
  <button class="btn sm" style="margin-top:12px" data-view="plan">${t('seePlan')} ${ico('arrow','s')}</button></div>
 <div class="card pad">${sech(t('sorted'))}<p class="mut" style="font-size:14px;margin:-6px 0 8px">${t('sortedSub')}</p>${CATS.map(c=>`<button class="catrow" data-cat="${c.k}"><span>${L(c)}</span><span class="trk"><i style="width:${Math.max(1.5,c.n/96*100)}%;background:${c.c}"></i></span><b>${N(c.n)}</b></button>`).join('')}
  <div class="catrow" style="font-weight:800;border-top:1px solid var(--line);border-radius:0;margin-top:4px"><span>${S.lang==='ar'?'المجموع':'Total'}</span><span></span><b>${N(387)}</b></div></div></div>
 <div class="g2 sec"><div class="card pad">${sech(t('updates'),`<button class="btn sm g" data-view="missed">${t('seeAll')}</button>`)}<div class="list">${MISSED.filter(m=>m.top).map(m=>`<div class="li"><span class="letter">${m.s}</span><div class="grow"><div class="tt">${L(m.t)}</div><div class="meta">${L(m.imp)}</div></div><button class="btn sm g" data-open="${m.src}" aria-label="${esc(t('viewSource'))}">${ico('mail','s')}</button></div>`).join('')}</div></div>
 <div class="card pad">${sech(t('resolvedAway'),`<button class="btn sm g" data-fu="res">${t('seeAll')}</button>`)}<div class="list">${RTH.slice(0,4).map(r=>`<div class="li"><span class="chip g">${ico('check','s')}</span><div class="grow"><div class="tt">${L(r.t)}</div><div class="meta">${L(r.v)}</div></div></div>`).join('')}</div>
  <button class="btn" style="margin-top:12px" data-act="mgr">${ico('spark','s')} ${t('mgrUpd')}</button></div></div>
 <div class="card pad sec" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:220px"><p class="mut" style="font-weight:600">${t('timeTease')}</p><p class="big" style="color:var(--gd)">${t('h415')}</p><p class="demo">${t('illus')}</p></div><button class="btn" data-view="time">${t('nav.time')} ${ico('arrow','s')}</button></div>`;
};
/* ----- missed ----- */
VIEWS.missed=()=>`${sech(t('nav.missed'))}<p class="mut" style="margin-top:-4px;max-width:720px">${t('missedLead')}</p>
 ${SECS.map(([s,h])=>`<div class="sec"><div class="sech"><span class="letter">${s}</span><h2>${L(h)}</h2></div><div class="mgrid">${MISSED.map((m,i)=>[m,i]).filter(([m])=>m.s===s).map(([m,i])=>{const e=EM[m.src];const o=S.missOpen[i];return `<article class="card mi"><div class="row">${m.act?`<span class="chip r">${t('actionNeeded')}</span>`:`<span class="chip g">${t('noAction')}</span>`}<span>${esc(nm(m.who))}</span>·<span>${fD(e.d)}</span>·<span>${esc(m.src)}</span></div>
  <h4>${L(m.t)}</h4><p class="imp"><b>${t('impact')}:</b> ${L(m.imp)}</p><p class="mut" style="font-size:13.5px">${esc(e.subj)}</p>
  <div class="acts"><button class="btn sm" data-open="${m.src}">${ico('mail','s')} ${t('viewSource')}</button><button class="btn sm g" data-mx="${i}:s">${t('explain')}</button><button class="btn sm g" data-mx="${i}:w">${t('whyMatter')}</button></div>
  ${o==='s'?`<div class="ex"><b>${t('simply')}</b>${L(m.simple)}</div>`:''}${o==='w'?`<div class="ex"><b>${t('matters')}</b>${L(m.why)}</div>`:''}</article>`}).join('')}</div></div>`).join('')}`;
/* ----- inbox ----- */
const FIL={urg:e=>e.cat==='urg',act:e=>e.cat==='urg'||e.cat==='wk',mgmt:e=>!!e.mgmt||e.from==='khalid'||e.from==='fatima',appr:e=>!!e.appr,info:e=>['info','fyi','auto','news'].includes(e.cat),res:e=>e.cat==='res',dup:e=>e.cat==='dup',dl:e=>!!e.dl&&e.dl[0]<=7};
function emails(){const q=S.q.trim().toLowerCase();return E.filter(e=>(S.filter==='all'||(FIL[S.filter]||(x=>x.cat===S.filter))(e))&&(!q||[e.subj,e.body,e.fn,P[e.from]?.n,P[e.from]?.dept,e.dept].join(' ').toLowerCase().includes(q)))}
const fromN=e=>e.from?nm(e.from):e.fn;const fromD=e=>e.from?P[e.from].dept:e.dept;
VIEWS.inbox=()=>{const list=emails();const fl=['all',...Object.keys(FIL),...(CATS.some(c=>c.k===S.filter)&&!FIL[S.filter]?[S.filter]:[])];
 return `${sech(t('nav.inbox'),S.lang==='ar'?`<span class="mut" style="font-size:14px">${t('origLang')}</span>`:'')}
 <div class="filters" role="toolbar">${fl.map(k=>`<button class="fb ${S.filter===k?'on':''}" data-f="${k}">${k==='all'?t('all'):FIL[k]?t('f.'+k):L(catOf(k))}<span class="c">${N(k==='all'?387:E.filter(FIL[k]||(x=>x.cat===k)).length)}</span></button>`).join('')}</div>
 ${S.q?`<p style="margin-bottom:10px">${t('results')} “${esc(S.q)}”: <b>${N(list.length)}</b> <button class="btn sm g" data-act="clearq">${t('clear')}</button></p>`:''}
 <div class="inbox ${S.sel?'open':''}" id="ibx"><div class="card ilist"><div class="elist" id="elist">${list.length?list.slice(0,S.lim).map(erow).join('')+(list.length>S.lim?`<div style="padding:12px;text-align:center"><button class="btn sm" data-act="more">${t('showMore')} (${N(list.length-S.lim)})</button></div>`:''):`<p class="pad mut">${t('noMatch')}</p>`}</div></div>
 <div class="card detail" id="detail">${S.sel?mailView(EM[S.sel]):`<div class="pad mut" style="text-align:center;padding:48px 20px">${ico('spark')}<p style="margin-top:8px">${t('pick')}</p></div>`}</div></div>`};
function erow(e){const c=catOf(e.cat);const st=emSt(e.id);return `<button class="er ${S.sel===e.id?'on':''} ${st==='done'?'done':''}" data-sel="${e.id}"><span class="pd" style="background:${c.c}"></span><span><span class="fr">${esc(fromN(e))}${e.cat==='urg'?`<span class="chip r" style="padding:0 8px;font-size:12px">${t('f.urg')}</span>`:''}${st?`<span class="chip g" style="padding:0 8px;font-size:12px">${stLabel(e.id)}</span>`:''}</span><span class="sj" style="display:block">${esc(e.subj)}</span><span class="sm" style="display:block">${esc(e.sum||'')}</span></span><span class="dt">${fD(e.d)}</span></button>`}
function stLabel(id){const s=S.em[id]||{};return s.st==='done'?t('stDone'):s.st==='plan'?t('stPlan'):s.st==='dlg'?`${t('stDlg')} ${s.who||''}`:s.st==='rem'?`${t('stRem')}: ${s.when||''}`:s.st==='rev'?t('stRev'):''}
function mailView(e,compact){const c=catOf(e.cat);const r=e.rep&&REPLIES.find(x=>x.id===e.rep);const hand=e.hand||(e.cat==='res'?(S.lang==='ar'?'نعم، تم حلها وإغلاقها.':'Yes. Resolved and closed in this thread.'):e.cat==='dup'?(S.lang==='ar'?'تغطيها رسالة أحدث في نفس المحادثة.':'Covered by a newer message in the same thread.'):(S.lang==='ar'?'لا ينطبق.':'Not applicable.'));
 const delay=e.delay||t('noDelay');
 return `<div class="mailhd">${compact?'':`<button class="btn sm g back" data-act="unsel">${ico('arrow','s flip')} ${t('back')}</button>`}<div class="acts"><span class="chip" style="background:color-mix(in srgb,${c.c} 18%,transparent);color:var(--ink)">${L(c)}</span>${e.dl?`<span class="chip r">${ico('clock','s')} ${fDL(e.dl)}</span>`:''}${emSt(e.id)?`<span class="chip g">${stLabel(e.id)}</span>`:''}</div>
 <h3>${esc(e.subj)}</h3><p class="mut" style="font-size:14px"><b style="color:var(--ink)">${esc(fromN(e))}</b> · ${esc(fromD(e))} · ${fD(e.d)}, ${fT(e.tm)} · ${esc(e.th)}</p></div>
 <div class="mailbody">${esc(e.body)}</div>
 <div class="ana"><h4>${ico('spark','s')} ${t('aiAna')}</h4><div class="qa">
 <div><b>${t('qAbout')}</b>${esc(e.sum||'')}</div><div><b>${t('qExp')}</b>${esc(e.act||t('nothing'))}</div><div><b>${t('qDl')}</b>${e.dl?fDL(e.dl):t('noDl')}</div>
 <div><b>${t('qDelay')}</b>${esc(delay)}</div><div><b>${t('qHand')}</b>${esc(hand)}</div><div><b>${t('qRep')}</b>${r?esc(compose(r,'concise',0,0).split('\n').filter(Boolean).slice(1,-1).join(' ')):t('noRep')}</div></div></div>
 <div class="mailacts acts">${compact?`<button class="btn sm p" data-goinbox="${e.id}">${ico('mail','s')} ${t('nav.inbox')}</button>`:`
 <button class="btn sm" data-ea="gen:${e.id}">${ico('reply','s')} ${t('aGen')}</button><button class="btn sm" data-ea="plan:${e.id}">${ico('cal','s')} ${t('aPlan')}</button><button class="btn sm" data-ea="rev:${e.id}">${ico('eye','s')} ${t('aRev')}</button><button class="btn sm" data-ea="done:${e.id}">${ico('check','s')} ${t('aDone')}</button><button class="btn sm" data-ea="dlg:${e.id}">${ico('userplus','s')} ${t('aDel')}</button><button class="btn sm" data-ea="rem:${e.id}">${ico('bell','s')} ${t('aRem')}</button><button class="btn sm" data-ea="conv:${e.id}">${ico('chat','s')} ${t('aConv')}</button>`}</div>`}
/* ----- plan / priorities ----- */
VIEWS.plan=()=>`${sech(t('nav.plan'),`<div class="seg"><button data-ap="pri" class="${S.ap==='pri'?'on':''}">${t('prioT')}</button><button data-ap="sch" class="${S.ap==='sch'?'on':''}">${t('schedT')}</button></div>`)}${S.ap==='pri'?priView():schedView()}`;
function priView(){const g=k=>TASKS.filter(x=>x.g===k);const W=[[8,'var(--red)','rcAct'],[7,'var(--green)','rcDone'],[6,'#8B5CF6','rcDup'],[5,'#71717A','rcRe']];
 const col=p=>{const ts=ACT.filter(x=>tkPri(x.id)===p);return `<div class="col"><h3><i style="background:${{now:'var(--red)',today:'#F97316',week:'var(--amber)',none:'var(--green)'}[p]}"></i>${t('pr.'+p)}<span class="n">${N(ts.length+(p==='none'?18:0))}</span></h3>${ts.map(tcard).join('')}${p==='none'?[['done','rcDone'],['dup','rcDup'],['re','rcRe']].map(([k,l])=>`<p class="mut" style="font-size:13px;font-weight:700;margin:12px 4px 6px">${t(l)} (${N(g(k).length)})</p>`+g(k).map(x=>`<div class="tk mini"><h4>${L(x.t)}</h4><p class="mut" style="font-size:13px">${k==='dup'?`${t('dupOf')} ${L(TK[x.of].t)}`:`${k==='re'?t('reTo'):t('by')} ${esc(nm(x.by))}`}</p></div>`).join('')).join(''):''}</div>`};
 return `<div class="card pad">${sech(t('recon'))}<div class="recon">${W.map(([n,c,l])=>`<div style="flex:${n};background:${c}">${N(n)}</div>`).join('')}</div><div class="rlab">${W.map(([n,c,l])=>`<div><b style="color:${c}">${N(n)}</b>${t(l)}</div>`).join('')}</div></div>
 <div class="cols sec">${['now','today','week','none'].map(col).join('')}</div>`}
function tcard(x){const d=tkDone(x.id);return `<div class="tk ${d?'done':''}"><h4>${L(x.t)}</h4><p class="why">${L(x.why)}</p><div class="row"><span class="chip r">${ico('clock','s')} ${fDL(x.dl)}</span><span class="chip">${N(x.eff)} ${t('effort')}</span><span class="chip a">${L(x.imp)}</span></div>
 <div class="ctl"><button class="btn sm ${d?'ok':''}" data-tdone="${x.id}">${ico('check','s')} ${d?t('done'):t('markDone')}</button><label class="sr" for="pri-${x.id}">${t('moveTo')}</label><select id="pri-${x.id}" data-pri="${x.id}">${['now','today','week','none'].map(p=>`<option value="${p}" ${tkPri(x.id)===p?'selected':''}>${t('pr.'+p)}</option>`).join('')}</select><button class="btn sm g" data-open="${x.src}" aria-label="${esc(t('openEmail'))}">${ico('mail','s')}</button></div></div>`}
function schedView(){const pl=PLANS[S.plan];const b=pl.b;const last=b[b.length-1].e;const by={urg:0,wk:0,mtg:0,foc:0,brk:0};b.forEach(x=>by[x.k]+=x.e-x.s);const free=Math.max(0,1020-last);const tot=1020-480;
 const kc={urg:'var(--red)',wk:'var(--amber)',mtg:'var(--blue)',foc:'#8B5CF6',brk:'var(--green)'};
 return `<div class="g2" style="align-items:start"><div class="card pad"><div class="sech" style="margin:0"><h2 style="font-size:17px">${D0.toLocaleDateString(S.lang==='ar'?ARL:'en-GB',{weekday:'long',day:'numeric',month:'long'})}</h2><span class="sp"></span><button class="btn p sm" data-act="reorg">${ico('spark','s')} ${t('reorg')}</button></div><p class="mut" style="margin-top:6px">${L(pl.msg)}</p>${pl.def?`<p style="margin-top:6px;font-size:14px"><span class="chip a">${L(pl.def)}</span></p>`:''}</div>
 <div class="card pad"><b style="font-size:14px">${t('capacity')}</b><div class="cap">${Object.entries(by).filter(([k,v])=>v).map(([k,v])=>`<i style="flex:${v};background:${kc[k]}" title="${t('kinds.'+k)}"></i>`).join('')}${free?`<i style="flex:${free};background:color-mix(in srgb,var(--ink) 10%,transparent)"></i>`:''}</div>
 <div class="wleg" style="margin-top:10px">${Object.entries(by).filter(([k,v])=>v).map(([k,v])=>`<span><i style="background:${kc[k]}"></i>${t('kinds.'+k)} ${N(v)} ${t('minutes')}</span>`).join('')}<span><i style="background:color-mix(in srgb,var(--ink) 10%,transparent)"></i>${t('freeTo5')}: ${N(free)} ${t('minutes')}</span></div></div></div>
 <div class="tl sec">${b.map((x,i)=>{const d=S.pd[S.plan+i]||(x.tk&&tkDone(x.tk));return `<div class="blk k-${x.k} ${d?'done':''}" style="animation-delay:${i*40}ms"><div class="tm">${fT(x.s)} – ${fT(x.e)}<small>${N(x.e-x.s)} ${t('minutes')}</small></div><div><h4>${L(x.t)}</h4><span class="mut" style="font-size:13px">${t('kinds.'+x.k)}</span></div>${x.k==='brk'?ico('coffee'):`<button class="btn sm ${d?'ok':''}" data-pd="${i}" aria-pressed="${d?'true':'false'}">${ico('check','s')} ${d?t('done'):t('markDone')}</button>`}</div>`}).join('')}
 ${S.added.length?`<div class="card pad" style="margin-top:12px"><b>${t('addedInbox')}</b><div class="list">${S.added.map(id=>`<div class="li"><span class="chip">${ico('mail','s')}</span><div class="grow tt">${esc(EM[id].subj)}</div><button class="btn sm g" data-open="${id}">${t('openEmail')}</button></div>`).join('')}</div></div>`:''}</div>`}
/* ----- replies ----- */
function compose(r,tone,v,cut){const f=first(r.to);let pts=r.pts.map(p=>p[v%2]);if(cut)pts=pts.slice(0,Math.max(1,pts.length-cut));
 switch(tone){case 'friendly':return `Hi ${f},\n\nThanks for your patience while I was away! ${pts.join(' ')}\n\nThanks again,\nSara`;
 case 'concise':return `Hi ${f},\n\n${pts.slice(0,2).join(' ')}\n\nSara`;
 case 'diplomatic':return `Dear ${f},\n\nThank you for following up, and apologies for the wait while I was on leave. ${pts.join(' ')} Please let me know if any of this does not work for you.\n\nKind regards,\nSara`;
 case 'executive':return `${f},\n\n${pts.map(p=>'• '+p).join('\n')}\n\nSara`;
 default:return `Dear ${f},\n\n${pts.join(' ')}\n\nKind regards,\nSara Al-Mansoori\nSenior Business Analyst, Digital Programs`}}
const curDraft=r=>S.rp.edit??(S.rp.ar?r.ar:compose(r,S.rp.tone,S.rp.v,S.rp.cut));
VIEWS.replies=()=>{const r=REPLIES.find(x=>x.id===S.rp.id);const e=EM[r.em];const st=S.rpSt[r.id];
 return `${sech(t('nav.replies'),`<button class="btn sm" data-act="reviewall">${ico('eye','s')} ${t('reviewAll')}</button>`)}<p class="demo" style="margin:-4px 0 12px">${t('neverSend')}</p>
 <div class="rp"><div class="card rpl">${REPLIES.map(x=>`<button class="${x.id===r.id?'on':''}" data-rp="${x.id}"><b>${esc(nm(x.to))}</b><span>${L(x.type)}${S.rpSt[x.id]?` · ${S.rpSt[x.id]==='ready'?t('ready'):t('savedD')}`:''}</span></button>`).join('')}</div>
 <div class="card"><div class="tones">${Object.keys(TX.en.tones).map(k=>`<button class="fb ${!S.rp.ar&&S.rp.tone===k?'on':''}" data-tone="${k}">${t('tones.'+k)}</button>`).join('')}<span style="width:1px;background:var(--line);margin-inline:4px"></span><button class="fb ${S.rp.ar?'on':''}" data-tone="ar">${t('arabic')}</button><button class="fb ${!S.rp.ar?'on':''}" data-tone="en">${t('english')}</button></div>
 <div class="rpx"><div><h4>${ico('mail','s')} ${t('orig')}</h4><p style="font-weight:700">${esc(e.subj)}</p><p class="mut" style="font-size:13.5px;margin-bottom:8px">${esc(fromN(e))} · ${fD(e.d)}</p><div style="white-space:pre-wrap;font-size:14.5px">${esc(e.body)}</div></div>
 <div><h4>${ico('spark','s')} ${t('draft')} ${st?`<span class="chip g">${st==='ready'?t('ready'):t('savedD')}</span>`:''}</h4>${S.rp.editing?`<label class="sr" for="dtext">${t('edit')}</label><textarea class="draft" id="dtext" rows="12" ${S.rp.ar?'dir="rtl"':'dir="ltr"'}>${esc(curDraft(r))}</textarea>`:`<div class="draft" ${S.rp.ar?'dir="rtl"':'dir="ltr"'} style="text-align:start">${esc(curDraft(r))}</div>`}</div></div>
 <div class="mailacts acts"><button class="btn sm" data-ra="regen">${ico('restart','s')} ${t('regen')}</button><button class="btn sm" data-ra="short">${t('shorter')}</button><button class="btn sm" data-ra="pro">${t('morePro')}</button><button class="btn sm" data-ra="edit">${ico('edit','s')} ${S.rp.editing?t('done'):t('edit')}</button><button class="btn sm" data-ra="copy">${ico('copy','s')} ${t('copy')}</button><button class="btn sm" data-ra="save">${t('saveD')}</button><button class="btn sm p" data-ra="review">${ico('eye','s')} ${t('review')}</button></div></div></div>`};
/* ----- meetings ----- */
VIEWS.meetings=()=>`${sech(t('nav.meetings'),`<span class="chip">${N(12)} ${S.lang==='ar'?'دعوة':'invitations'}</span>`)}${['mand','opt','done','conf'].map(c=>{const ms=MEET.filter(m=>m.cls===c);return `<div class="sec"><div class="sech"><h2 style="font-size:18px">${t('mcls.'+c)}</h2><span class="chip ${c==='mand'?'r':c==='conf'?'a':c==='done'?'g':''}">${N(ms.length)}</span></div><div class="g3">${ms.map(m=>`<button class="mt" data-mt="${m.id}"><div class="row"><span>${ico('cal','s')} ${fD(m.d)}, ${fT(m.s)} – ${fT(m.e)}</span></div><h4>${esc(m.t)}</h4><div class="row"><span>${esc(nm(m.org))}</span>${m.conf?`<span class="chip a">${t('conflictW')}: ${esc(MEET.find(x=>x.id===m.conf).t)}</span>`:''}</div><div class="row"><span class="chip ${/^Attend$/.test(m.rec)?'r':''}">${esc(m.rec)}</span></div></button>`).join('')}</div></div>`}).join('')}`;
/* ----- approvals ----- */
VIEWS.approvals=()=>{const pend=['E01','E06'];const closedA=[{t:'Project Horizon Q1 budget',by:'noura',d:-7,n:{en:'Approved by the Finance Committee. No action needed.',ar:'اعتمدتها لجنة المالية. لا إجراء مطلوب.'}},{t:'Purchase request PR-118 (UAT laptops)',by:'khalid',d:-5,n:{en:'Approved by Khalid while you were away.',ar:'اعتمدها خالد أثناء غيابك.'}}];
 return `${sech(t('nav.approvals'))}<p class="mut" style="margin:-4px 0 6px">${t('apprLead')}</p><div class="sec"><div class="sech"><h2 style="font-size:18px">${t('pending')}</h2><span class="chip r">${N(cnt.appr())}</span></div><div class="g2">${pend.map(id=>{const e=EM[id];const a=S.appr[id];return `<div class="card pad"><div class="acts"><span class="chip ${a?'g':'r'}">${a?t('approvedBy'):`${t('due')} ${fDL(e.dl)}`}</span></div><h3 style="font-size:18px;margin:10px 0 6px">${esc(e.subj)}</h3><p class="mut">${esc(fromN(e))} · ${esc(fromD(e))}</p><p style="margin-top:8px">${esc(e.sum)}</p><div class="acts" style="margin-top:12px">${a?`<span class="chip g">${ico('check','s')} ${a}</span>`:`<button class="btn p sm" data-appr="${id}">${ico('shield','s')} ${t('revApprove')}</button>`}<button class="btn sm g" data-open="${id}">${t('viewSource')}</button></div></div>`}).join('')}</div></div>
 <div class="sec"><div class="sech"><h2 style="font-size:18px">${t('closed')}</h2></div><div class="g2">${closedA.map(c=>`<div class="card pad"><span class="chip g">${ico('check','s')} ${t('done')}</span><h3 style="font-size:17px;margin:10px 0 4px">${esc(c.t)}</h3><p class="mut">${esc(nm(c.by))} · ${fD(c.d)}</p><p style="margin-top:6px">${L(c.n)}</p></div>`).join('')}</div></div>`};
/* ----- docs ----- */
VIEWS.docs=()=>`${sech(t('nav.docs'))}<p class="mut" style="margin:-4px 0 14px">${t('docLead')}</p><div class="g3">${DOCS.map(d=>`<div class="card pad" style="display:flex;flex-direction:column;gap:8px"><div class="acts"><span class="chip ${/approval|اعتماد/.test(L(d.st))||/today|اليوم/.test(L(d.st))?'r':'b'}">${L(d.st)}</span></div><h3 style="font-size:17px">${ico('doc','s')} ${esc(d.t)}</h3><p class="mut" style="font-size:14px">${esc(nm(d.by))} · ${fD(d.d)}</p><b style="font-size:14px">${t('changed')}</b><ul style="margin:0;padding-inline-start:18px;font-size:14.5px">${d.ch.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><button class="btn sm" style="margin-top:auto;align-self:flex-start" data-doc="${d.id}">${ico('spark','s')} ${t('sumDoc')}</button>${S.docOpen[d.id]?`<div class="ex"><b>${ico('spark','s')} AI</b>${esc(d.sum)}</div>`:''}</div>`).join('')}</div>`;
/* ----- follow-ups ----- */
VIEWS.follow=()=>`${sech(t('nav.follow'),`<div class="seg"><button data-fu="me" class="${S.fu==='me'?'on':''}">${t('fuMe')} (${N(cnt.wait())})</button><button data-fu="on" class="${S.fu==='on'?'on':''}">${t('fuOn')} (${N(WAITON.length)})</button><button data-fu="res" class="${S.fu==='res'?'on':''}">${t('fuRes')}</button></div>`)}
 ${S.fu==='me'?`<div class="acts" style="margin-bottom:12px"><button class="btn p sm" data-act="prepall">${ico('spark','s')} ${t('prepAll')}</button><button class="btn sm" data-fu="on">${t('showOn')}</button></div>
 <div class="card scroll"><table class="stack"><thead><tr>${t('cols').map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${WAITME.map(w=>{const d=tkDone(w.tk);const dl=TK[w.tk].dl;return `<tr style="${d?'opacity:.5':''}"><td><b>${esc(nm(w.p))}</b><br><span class="mut" style="font-size:13px">${esc(P[w.p].dept)}</span></td><td>${L(w.req)}${d?` <span class="chip g">${t('done')}</span>`:''}</td><td>${fD(w.d)}</td><td>${w.rem>1?`<span class="chip r">${N(w.rem)}</span>`:N(w.rem)}</td><td>${N(-w.d)} ${t('days')}</td><td>${fDL(dl)}</td><td>${L(w.why)}</td><td>${w.rep?`<button class="btn sm" data-rp="${w.rep}" data-view="replies">${t('draftReady')}</button>`:`<button class="btn sm g" data-open="${TK[w.tk].src}">${t('openEmail')}</button>`}</td></tr>`}).join('')}</tbody></table></div>`:''}
 ${S.fu==='on'?`<p class="mut" style="margin-bottom:12px">${t('onLead')}</p><div class="g2">${WAITON.map(w=>`<div class="card pad"><div style="display:flex;gap:12px;align-items:center"><span class="avatar" style="width:38px;height:38px;background:${P[w.p].c}">${esc(ini(P[w.p].n))}</span><div><b>${esc(nm(w.p))}</b><p class="mut" style="font-size:13px">${esc(P[w.p].role)}</p></div></div><p style="font-weight:700;margin-top:10px">${L(w.req)}</p><p class="mut" style="font-size:14.5px;margin-top:4px">${L(w.note)}</p></div>`).join('')}</div>`:''}
 ${S.fu==='res'?`<p class="mut" style="margin-bottom:12px">${t('resLead')}</p><div class="g2" style="align-items:start">${RTH.map(r=>{const o=S.convOpen[r.k];const ems=r.ems.map(id=>EM[id]).sort((a,b)=>(a.d-b.d)||(a.tm-b.tm));const sh=o?ems:[ems[0],ems[ems.length-1]];return `<div class="card pad"><h3 style="font-size:17px;margin-bottom:10px">${L(r.t)}</h3><div class="verdict">${ico('check')}<div><b>${L(r.v).split('. ')[0]}.</b><span>${esc(L(r.v).split('. ').slice(1).join('. '))}</span></div></div>
 <div class="thread">${sh.map((e,i)=>`<div class="tm2 ${e===ems[ems.length-1]?'last':''}"><b>${esc(e.subj)}</b><p class="mut" style="font-size:13px">${esc(fromN(e))} · ${fD(e.d)}</p>${o?`<p style="font-size:14px;white-space:pre-wrap;margin-top:4px">${esc(e.body)}</p>`:''}</div>${!o&&i===0&&ems.length>2?`<p class="mut" style="font-size:13px;padding:4px 0">+ ${N(ems.length-2)}</p>`:''}`).join('')}</div><button class="btn sm g" data-conv="${r.k}">${o?t('hideConv'):t('showConv')}</button></div>`}).join('')}</div>`:''}`;
/* ----- assistant ----- */
VIEWS.assistant=()=>`${sech(t('nav.assistant'),`<span class="chip a">${t('concept')}</span>`)}<div class="asst"><div class="card achat"><div class="alog" id="alog"><div class="airow"><span class="ai-dot">${ico('spark')}</span><div class="bub ai">${t('asstHi')}</div></div>${S.chat.map(m=>m.me?`<div class="bub me">${esc(m.q)}</div>`:`<div class="airow"><span class="ai-dot">${ico('spark')}</span><div class="bub ai" ${m.dir?`dir="${m.dir}"`:''}>${m.h}</div></div>`).join('')}</div>
 <form class="ain" id="aform"><label class="sr" for="ainp">${t('ask')}</label><input id="ainp" placeholder="${esc(t('ask'))}" autocomplete="off"><button class="btn p" type="submit">${ico('send','s')}<span class="hide-s">${t('sendB')}</span></button></form></div>
 <div class="sugg">${Object.keys(TX.en.sq).map(k=>`<button data-q="${k}">${t('sq.'+k)}</button>`).join('')}</div></div>`;
AFTER.assistant=()=>{const a=$('#alog');a.scrollTop=a.scrollHeight};
/* ----- time ----- */
VIEWS.time=()=>{const c=S.calc;return `${sech(t('nav.time'))}
 <div class="ba"><div class="card pad bef"><h3>${t('before')}</h3><ul>${t('bl').map(x=>`<li>${ico('alert','s')} ${x}</li>`).join('')}</ul></div><div class="card pad aft"><h3>${t('after')}</h3><ul>${t('al').map(x=>`<li style="color:var(--ink)"><span style="color:var(--gd)">${ico('check','s')}</span> ${x}</li>`).join('')}</ul></div></div>
 <div class="g2 sec"><div class="card pad"><div class="chart"><div class="bar"><b>${N(270)} ${t('minutes')}</b><i id="cb1" style="background:var(--red)"></i></div><div class="bar"><b>${N(15)} ${t('minutes')}</b><i id="cb2" style="background:var(--green)"></i></div></div><div class="chartl"><span>${t('before')}</span><span>${t('after')}</span></div></div>
 <div class="card pad" style="display:grid;gap:16px;align-content:center"><div><p class="mut" style="font-weight:600">${t('recov')}</p><p class="big" style="color:var(--gd)">${N(255)} ${t('minutes')}</p></div><div><p class="mut" style="font-weight:600">${t('equiv')}</p><p style="font-size:28px;font-weight:800">${t('h415')}</p></div><div><p class="mut" style="font-weight:600">${t('reduct')}</p><p style="font-size:28px;font-weight:800">${N(94.4)}%</p></div><p class="demo">${t('illus')}</p></div></div>
 <div class="card pad sec">${sech(t('calcT'),ico('calc'))}<div class="g2" style="align-items:center"><div class="calc">${[['emp','cEmp',1,20000,10],['vac','cVac',1,6,1],['man','cMan',30,600,5],['ai','cAi',5,120,1]].map(([k,l,mn,mx,stp])=>`<label for="c-${k}">${t(l)}<input type="number" id="c-${k}" data-calc="${k}" min="${mn}" max="${mx}" step="${stp}" value="${c[k]}"><input type="range" aria-label="${esc(t(l))}" data-calc="${k}" min="${mn}" max="${mx}" step="${stp}" value="${c[k]}"></label>`).join('')}</div>
 <div class="res"><p style="opacity:.75;font-weight:600">${t('cRes')}</p><p class="big" id="cres">0</p><p style="margin-top:6px;opacity:.85" id="cdays"></p><p style="margin-top:14px;font-size:13px;opacity:.75">${t('cNote')}</p></div></div></div>`};
AFTER.time=()=>{setTimeout(()=>{const a=$('#cb1'),b=$('#cb2');if(a){a.style.height='100%';b.style.height=(15/270*100)+'%'}},60);calcUpd()};
function calcUpd(){const c=S.calc;const h=Math.max(0,c.emp*c.vac*(c.man-c.ai)/60);const r=$('#cres');if(!r)return;r.textContent=N(Math.round(h));$('#cdays').textContent=`≈ ${N(Math.round(h/8))} ${t('cDays')}`;store.set('calc',c)}

/* ================= ASSISTANT ANSWERS ================= */
const ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const lnk=(v,l)=>`<button class="btn sm" data-view="${v}" style="margin-top:8px">${l} ${ico('arrow','s')}</button>`;
const ANS={
 top:()=>{const nx=['T1','T2','T3'].find(id=>!tkDone(id));if(!nx)return S.lang==='ar'?'أنجزتِ المهام العاجلة الثلاث. التالي: تقرير التقدم بالقالب الجديد (مستحق الثلاثاء).':'All three urgent actions are done. Next: the progress report in template v3 (due Tuesday).';const x=TK[nx];
  return S.lang==='ar'?`<b>${L(x.t)}</b> قبل ${fDL(x.dl)}.<br>${L(x.why)}<br><br>بعدها: ${['T1','T2','T3'].filter(i=>i!==nx&&!tkDone(i)).map(i=>L(TK[i].t)+' ('+fT(TK[i].dl[1])+')').join('، ')}.${lnk('plan',t('nav.plan'))}`:`<b>${L(x.t)}</b> by ${fDL(x.dl)}. ${L(x.why)}<br><br>After that: ${['T1','T2','T3'].filter(i=>i!==nx&&!tkDone(i)).map(i=>L(TK[i].t)+' ('+fT(TK[i].dl[1])+')').join(', ')}.${lnk('plan',t('nav.plan'))}`},
 mgr:()=>S.lang==='ar'?`طلب منك خالد ثلاثة أشياء:${ul([`<b>تحديث مكتوب لمشروع هورايزن</b> قبل ١٢:٠٠ اليوم (التقدم، الموعد الجديد، أهم ٣ مخاطر، الدعم المطلوب). المسودة جاهزة.`,`<b>تقرير التقدم بقالب PMO الجديد</b> قبل الثلاثاء ٥:٠٠ مساءً (من اجتماع الفريق).`,`<b>رأيك في تجديد عقد منصة التحليلات</b> لإدارة المشتريات (من اجتماع الفريق).`])}رسالته "أي جديد في هورايزن؟" القديمة تغطيها رسالة اليوم.`:`Khalid asked you for three things:${ul([`<b>A written Project Horizon update</b> by 12:00 today: progress, revised date, top three risks, support needed. A draft is ready. (E02)`,`<b>The progress report in PMO template v3</b> by Tuesday 5:00 PM, assigned in the team meeting. (E15, E04)`,`<b>Your analytics vendor renewal input</b> for Procurement, also from the team meeting. (E15, E07)`])}His older “Any update on Horizon?” message is covered by today's email.`,
 waiting:()=>(S.lang==='ar'?`${N(cnt.wait())} أشخاص ينتظرون ردك:`:`${cnt.wait()} people are waiting for you:`)+ul(WAITME.filter(w=>!tkDone(w.tk)).map(w=>`<b>${esc(nm(w.p))}</b>: ${L(w.req)}, ${S.lang==='ar'?`منذ ${N(-w.d)} أيام، ${N(w.rem)} تذكير`:`${-w.d} days, ${w.rem} reminder${w.rem>1?'s':''}`}`))+(S.lang==='ar'?'نورة أرسلت ٣ تذكيرات، فابدئي بها.':'Noura has sent three reminders, so start there.')+lnk('follow',t('nav.follow')),
 resolved:()=>S.lang==='ar'?`<b>${N(88)}</b> محادثة تم حلها، و<b>${N(54)}</b> رسالة مكررة أو أحدث منها متوفر. أبرزها:${ul(['عطل خدمة كورنيش مول: بدأ "عاجل"، وحُلّ وأكّده الفرع.','طلب مدخلات توقعات الربع الرابع: سُحب.','قائمة تهيئة الموردين: نُقلت إلى حمد.','تذكيرات اعتماد التقرير: ثلاث رسائل لطلب واحد.'])}${lnk('follow',t('fuRes'))}`:`<b>88</b> conversations were resolved and <b>54</b> messages are duplicates or superseded. The ones that would have cost you time:${ul(['Corniche Mall service issue: started as URGENT, fixed and confirmed by the store.','Q4 forecast input request: withdrawn.','Vendor onboarding checklist: reassigned to Hamad.','Monthly report reminders: three emails for one request.'])}${lnk('follow',t('fuRes'))}`,
 deadlines:()=>S.lang==='ar'?ul([`<b>مشروع هورايزن</b>: الموعد انتقل خمسة أيام عمل، من ${rel(OLDGO).toLocaleDateString(ARL,{day:'numeric',month:'long'})} إلى ${rel(NEWGO).toLocaleDateString(ARL,{day:'numeric',month:'long'})}.`,`<b>مراجعة الإدارة الشهرية</b>: نُقلت إلى الأربعاء ٩:٠٠، والشرائح مطلوبة قبلها بيوم.`,`<b>اعتماد اختبار المستخدم</b>: التذكير القديم لم يعد صالحًا.`]):ul([`<b>Project Horizon delivery</b>: moved by five working days, from ${fD(OLDGO)} to ${fD(NEWGO)}. (E09)`,`<b>Monthly Management Review</b>: moved to Wednesday 9:00; slides are due the working day before. (E08)`,`<b>UAT sign-off</b>: the old reminder is out of date and follows the new delivery date. (E28)`]),
 postpone:()=>S.lang==='ar'?`يمكنك تأجيل هذه بأمان:${ul(['رأيك في تجديد العقد: اطلبي يومين إضافيين (المسودة جاهزة).','التقييم الذاتي: يُغلق الخميس.','اعتماد إجازة عمر: حتى بعد ثلاثة أيام.','الجلسة التعريفية الاختيارية: التسجيل متاح.','دعوتا الاجتماع المتعارضتان: الاعتذار مع بديل.'])}<b>لا تؤجلي</b> المهام العاجلة الثلاث.`:`Safe to postpone:${ul(['Vendor renewal input: ask for two more days (a draft request is ready).','Performance self-assessment: closes Thursday.','Omar\'s leave approval: due within three days.','The innovation brown-bag: a recording is available.','The two conflicting invitations: decline with an alternative.'])}<b>Don't postpone</b> the three urgent actions: they have same-day deadlines and someone is blocked on each.`,
 replies:()=>(S.lang==='ar'?'٦ ردود جاهزة كمسودات، ولا يُرسل أي منها تلقائيًا:':'Six drafts are ready, and none will be sent automatically:')+ul(REPLIES.map(r=>`<b>${esc(nm(r.to))}</b>: ${L(r.type)}`))+lnk('replies',t('nav.replies')),
 nextmtg:()=>{const m=MEET[0];return S.lang==='ar'?`<b>اجتماع الإدارة اليوم ١٠:٠٠</b> مع خالد.${ul(['موعد التسليم الجديد بعد التمديد.','التقدم: ٤ من ٦ مراحل، واختبارات التكامل ٧٠٪.','الميزانية معتمدة.','قد يُسأل عن أثر التصعيد CX-4471: غير موجود في رسائلك، فتأكدي منه.'])}ملاحظة: جلسة التوعية الأمنية الساعة ١٠:٠٠ تتعارض معه، والتسجيل يكفي.`:`<b>${esc(m.t)}</b>, today ${fT(m.s)} with Khalid.${ul(m.brief.pts.map(esc))}You may be asked about the impact of CX-4471 on the project. That isn't in your emails, so confirm it rather than guess.<br>Note: the IT security session at 10:00 conflicts; the recording counts for completion.${lnk('meetings',t('nav.meetings'))}`},
 decisions:()=>S.lang==='ar'?ul(['تمديد تسليم هورايزن خمسة أيام عمل.','اعتماد ميزانية الربع الأول.','الخدمة الذاتية هي الأولوية الأولى للربع الأول.','قائمة تهيئة الموردين أصبحت لدى حمد.','سياسة العمل المرن الجديدة من ١ يناير.']):ul(['Project Horizon delivery extended by five working days (steering committee).','Project Horizon Q1 budget approved (Finance Committee).','Customer self-service named the number one Q1 priority.','Vendor onboarding checklist permanently reassigned to Hamad.','Updated hybrid work policy from 1 January.']),
 five:()=>S.lang==='ar'?ul(['من ٣٨٧ رسالة، ٨ فقط تحتاج إجراءك.','٣ عاجلة اليوم: اعتماد التقرير (١٠:٣٠)، تحديث هورايزن (١٢:٠٠)، تصعيد العميل (٢:٠٠).','٥ خلال الأسبوع، و٦ ردود جاهزة.','قرارات مهمة: تمديد المشروع، واعتماد الميزانية، ونقل الاجتماع الشهري للأربعاء.','٨٨ محادثة حُلّت و٥٤ رسالة مكررة، فلا داعي لقراءتها.']):ul(['Of 387 emails, only 8 need your action.','3 urgent today: report approval (10:30), Horizon update (12:00), customer escalation (2:00 PM).','5 more this week, and 6 replies are drafted.','Key decisions: project extended five working days, Q1 budget approved, monthly review moved to Wednesday.','88 conversations were resolved and 54 emails are duplicates, so you can skip them.']),
 arabic:()=>({dir:'rtl',h:`<b>الخلاصة بالعربي:</b>${ul(['من بين ٣٨٧ إيميل، بس ٨ تحتاج تدخلك.','٣ مهام عاجلة اليوم: اعتماد تقرير نوفمبر قبل ١٠:٣٠، وإرسال تحديث مشروع هورايزن لخالد قبل ١٢:٠٠، والرد على تصعيد العميل قبل ٢:٠٠.','٥ مهام خلال الأسبوع، أهمها تقرير التقدم بالقالب الجديد يوم الثلاثاء.','المشروع تمدد خمسة أيام عمل، والميزانية انعتمدت، والاجتماع الشهري صار الأربعاء.','٦ ردود جاهزة، وما ينرسل شي إلا بعد موافقتك.'])}`}),
 brief30:()=>S.lang==='ar'?`<b>ملخص في ٣٠ ثانية:</b> من ٣٨٧ رسالة، ٨ فقط تحتاجك. اعتمدي تقرير نوفمبر قبل ١٠:٣٠، وأرسلي تحديث هورايزن لخالد قبل ١٢:٠٠ (المسودة جاهزة)، وأكّدي لفيصل أثر التصعيد قبل ٢:٠٠. المشروع تمدد خمسة أيام عمل، والاجتماع الشهري صار الأربعاء. الباقي إما محلول أو مكرر أو للعلم فقط.`:`<b>30-second briefing:</b> Of 387 emails, only 8 need you. Approve the November report by 10:30, send Khalid the Horizon update by 12:00 (the draft is ready), and confirm the escalation impact to Faisal by 2:00 PM. The project was extended by five working days and the monthly review moved to Wednesday. Everything else is resolved, duplicated, or for information only.`,
 tellmgr:()=>`${S.lang==='ar'?'اقتراح:':'Suggested message:'}<div class="ex" style="white-space:pre-wrap">${esc(MGR[S.lang==='ar'?'ar':'orig']())}</div><button class="btn sm" data-act="mgr" style="margin-top:8px">${ico('edit','s')} ${t('mgrUpd')}</button>`
};
const ROUTE=[[/most important|first|start|أهم|ابدأ/i,'top'],[/manager|khalid|boss|مدير|خالد/i,'mgr'],[/waiting for my|who.*wait|ينتظر/i,'waiting'],[/resolv|closed|solved|حل/i,'resolved'],[/deadline|date|changed|موعد|مواعيد/i,'deadlines'],[/postpone|later|delay|wait|أجل|تأجيل/i,'postpone'],[/repl|draft|respond|رد/i,'replies'],[/meeting|prepare me|اجتماع/i,'nextmtg'],[/decision|قرار/i,'decisions'],[/five|5 bullet|summar|خمس|لخص/i,'five'],[/arabic|عربي/i,'arabic'],[/30|brief|ملخص/i,'brief30'],[/tell|say|أقول/i,'tellmgr']];
function ask(q,key){if(!key){key=(ROUTE.find(([r])=>r.test(q))||[])[1]}
 S.chat.push({me:1,q});const log=$('#alog');if(S.view==='assistant'&&log){log.insertAdjacentHTML('beforeend',`<div class="bub me">${esc(q)}</div><div class="airow" id="typing"><span class="ai-dot">${ico('spark')}</span><div class="bub ai typing"><span></span><span></span><span></span></div></div>`);log.scrollTop=log.scrollHeight}
 setTimeout(()=>{let r=key?ANS[key]():(S.lang==='ar'?`لم أجد إجابة دقيقة لهذا في بياناتك التجريبية. جربي أحد الأسئلة المقترحة، مثل: "${t('sq.top')}"`:`I couldn't find a reliable answer to that in your demo data, and I won't guess. Try one of the suggested questions, such as “${t('sq.top')}”`);
  S.chat.push(typeof r==='object'?r:{h:r});if(S.view==='assistant')rView()},reduce?0:700)}

/* ================= MANAGER UPDATE ================= */
const MGR={
 orig:()=>`Good morning,\n\nI have reviewed the key updates and pending activities during my absence.\n\nThree priority actions have been identified for completion today, while five additional activities are scheduled for this week.\n\nThe remaining communications have been reviewed and categorized, including matters already resolved by the team.\n\nI will follow up on the outstanding priorities and provide further updates as required.\n\nBest regards,\nSara`,
 short:()=>`Good morning,\n\nI'm back and caught up. Three priorities are being completed today and five more are scheduled this week. Everything else has been reviewed, including items the team already resolved.\n\nSara`,
 ar:()=>`صباح الخير،\n\nراجعتُ أهم التحديثات والأعمال المعلّقة خلال فترة غيابي.\n\nتم تحديد ثلاثة إجراءات ذات أولوية لإنجازها اليوم، إضافة إلى خمسة أنشطة مجدولة خلال هذا الأسبوع.\n\nكما تمت مراجعة باقي المراسلات وتصنيفها، بما فيها المواضيع التي سبق أن أنهاها الفريق.\n\nسأتابع الأولويات المتبقية وأوافيكم بأي مستجدات.\n\nمع التحية،\nسارة`,
 teams:()=>`Morning Khalid, I'm back and caught up.\n\nToday: November report approval (10:30), your Horizon update (12:00), and the CX-4471 escalation (2:00 PM).\nThis week: 5 more actions are scheduled.\nEverything else is reviewed, including what the team already closed. I'll keep you posted.`
};
function mgrModal(){const v=S.mgr;modal(t('mgrT'),`<div class="seg" style="margin-bottom:12px;flex-wrap:wrap">${[['orig','original'],['short','shorten'],['ar','toAr'],['teams','teams']].map(([k,l])=>`<button data-mg="${k}" class="${v===k?'on':''}">${t(l)}</button>`).join('')}</div>
 ${S.mgrEdit?`<label class="sr" for="mgtext">${t('edit')}</label><textarea class="draft" id="mgtext" rows="12" dir="${v==='ar'?'rtl':'ltr'}">${esc(S.mgrTxt??MGR[v]())}</textarea>`:`<div class="draft" dir="${v==='ar'?'rtl':'ltr'}" style="text-align:start;padding:14px;border-radius:12px;background:var(--card2);border:1px solid var(--line)">${esc(S.mgrTxt??MGR[v]())}</div>`}<p class="demo" style="margin-top:10px">${t('neverSend')}</p>`,
 `<button class="btn" data-mg="edit">${ico('edit','s')} ${S.mgrEdit?t('done'):t('edit')}</button><button class="btn p" data-mg="copy">${ico('copy','s')} ${t('copy')}</button>`)}

/* ================= MODAL ================= */
let lastFocus=null;
function modal(title,body,foot=''){const m=$('#modal');if(m.hidden)lastFocus=document.activeElement;$('#mbox').innerHTML=`<header><h3>${title}</h3><button class="iconbtn" data-act="mclose" aria-label="${esc(t('close'))}">${ico('x')}</button></header><div class="mb">${body}</div>${foot?`<footer>${foot}</footer>`:''}`;m.hidden=false;m.setAttribute('aria-label',title.replace(/<[^>]+>/g,''));setTimeout(()=>$('#mbox [data-act=mclose]')?.focus(),30)}
function mclose(){$('#modal').hidden=true;S.mgrEdit=0;S.mgrTxt=null;lastFocus?.focus?.()}
function meetModal(id,brief){const m=MEET.find(x=>x.id===id);const b=m.brief||{sum:m.pur,pts:[m.bg],ask:[],dec:[],refs:[]};
 const info=`<div class="qa" style="gap:8px">${[['purpose',m.pur],['contrib',m.con],['bg',m.bg],['docsRev',m.docs.join(', ')||'—'],['sugQ',m.qs.join(' ')||'—'],['recA',m.rec],['reason',m.why]].map(([k,v])=>`<div><b>${t(k)}</b>${esc(v)}</div>`).join('')}</div>`;
 const br=`<div class="brief" style="margin-top:14px"><div style="display:flex;align-items:center;gap:14px"><span class="cd" id="cd">60</span><span class="mut">${t('read60')}</span></div>
  <section><h5>${t('bSum')}</h5>${esc(b.sum)}</section><section style="animation-delay:.15s"><h5>${t('bPts')}</h5>${ul(b.pts.map(esc))}</section>
  <section style="animation-delay:.3s"><h5>${t('bAsk')}</h5>${b.ask.length?ul(b.ask.map(([q,a])=>`<b>${esc(q)}</b><br>${a?esc(a):`<span style="color:var(--ad)">${t('notFound')}</span>`}`)):t('noneFound')}</section>
  <section style="animation-delay:.45s"><h5>${t('bDec')}</h5>${b.dec.length?ul(b.dec.map(esc)):t('noneFound')}</section>
  <section style="animation-delay:.6s"><h5>${t('bRefs')}</h5>${b.refs.length?`<div class="acts">${b.refs.map(r=>`<button class="btn sm" data-open="${r}">${r}: ${esc(EM[r].subj.slice(0,38))}…</button>`).join('')}</div>`:t('noneFound')}</section></div>`;
 modal(esc(m.t),`<p class="mut" style="margin-bottom:12px">${ico('cal','s')} ${fD(m.d)}, ${fT(m.s)} – ${fT(m.e)} · ${esc(nm(m.org))} · <span class="chip">${t('mcls.'+m.cls)}</span></p>${brief?br+'<h4 style="margin:18px 0 8px">'+t('bg')+'</h4>':''}${info}`,brief?'':`<button class="btn p" data-prep="${id}">${ico('zap','s')} ${t('prep60')}</button>`);
 if(brief&&!reduce){let n=60;const tick=()=>{const c=$('#cd');if(!c||$('#modal').hidden)return;n--;c.textContent=N(n);if(n>0)setTimeout(tick,1000)};$('#cd').textContent=N(60);setTimeout(tick,1000)}}
function apprModal(id){const e=EM[id];modal(t('revApprove'),`<p style="font-weight:700">${esc(e.subj)}</p><p class="mut" style="margin:4px 0 12px">${esc(fromN(e))} · ${t('due')} ${fDL(e.dl)}</p><div class="qa"><div><b>${t('qAbout')}</b>${esc(e.sum)}</div><div><b>${t('qExp')}</b>${esc(e.act)}</div><div><b>${t('qHand')}</b>${esc(e.hand)}</div></div>
 <label style="display:flex;gap:10px;align-items:center;margin-top:14px;min-height:44px"><input type="checkbox" id="achk" style="width:20px;height:20px;accent-color:var(--red)"> ${t('apprChk')}</label><p class="demo">${t('apprLead')}</p>`,`<button class="btn" data-act="mclose">${t('cancel')}</button><button class="btn p" id="adoit" data-doappr="${id}" disabled>${ico('shield','s')} ${t('recordAppr')}</button>`)}
function reviewModal(){const r=REPLIES.find(x=>x.id===S.rp.id);const e=EM[r.em];modal(t('review'),`<p class="mut">To: <b style="color:var(--ink)">${esc(nm(r.to))}</b> · RE: ${esc(e.subj)}</p><div class="draft" style="margin:12px 0;padding:14px;border-radius:12px;background:var(--card2);border:1px solid var(--line);min-height:0" dir="${S.rp.ar?'rtl':'ltr'}">${esc(curDraft(r))}</div>${t('chk').map((c,i)=>`<label style="display:flex;gap:10px;align-items:center;min-height:40px"><input type="checkbox" class="rchk" style="width:20px;height:20px;accent-color:var(--red)"> ${c}</label>`).join('')}<p class="demo" style="margin-top:8px">${t('sendNote')}</p>`,`<button class="btn" data-act="mclose">${t('cancel')}</button><button class="btn p" id="rdoit" data-rready="${r.id}" disabled>${ico('check','s')} ${t('markReady')}</button>`)}
function reviewAll(){modal(t('reviewAll'),`<div class="list">${REPLIES.map(r=>`<div class="li"><div class="grow"><div class="tt">${esc(nm(r.to))} · ${L(r.type)}</div><div class="meta">RE: ${esc(EM[r.em].subj)}</div></div><span class="chip ${S.rpSt[r.id]==='ready'?'g':S.rpSt[r.id]?'b':''}">${S.rpSt[r.id]==='ready'?t('ready'):S.rpSt[r.id]?t('savedD'):t('notRev')}</span><button class="btn sm" data-rp="${r.id}" data-view="replies" data-close="1">${t('edit')}</button></div>`).join('')}</div><p class="demo" style="margin-top:10px">${t('neverSend')}</p>`)}
function prepAll(){modal(t('prepAll'),`<div class="list">${WAITME.filter(w=>!tkDone(w.tk)).map(w=>{const r=w.rep&&REPLIES.find(x=>x.id===w.rep);const txt=r?compose(r,'concise',0,0):`Hi ${first(w.p)},\n\nThanks for your patience while I was away. I've picked this up and will complete it by ${fDL(TK[w.tk].dl)}.\n\nSara`;return `<div class="li" style="flex-direction:column;align-items:stretch"><div style="display:flex;gap:8px;align-items:center"><b>${esc(nm(w.p))}</b><span class="mut" style="font-size:13px">${L(w.req)}</span></div><div class="draft" dir="ltr" style="min-height:0;font-size:14px;padding:10px 12px;border-radius:10px;background:var(--card2);border:1px solid var(--line);margin-top:6px">${esc(txt)}</div></div>`}).join('')}</div><p class="demo" style="margin-top:10px">${t('neverSend')}</p>`,`<button class="btn" data-act="reviewall">${t('reviewAll')}</button><button class="btn p" data-act="mclose">${t('done')}</button>`)}
function convModal(id){const e=EM[id];const th=E.filter(x=>x.th===e.th).sort((a,b)=>(a.d-b.d)||(a.tm-b.tm));modal(t('convT'),`<div class="thread">${th.map((x,i)=>`<div class="tm2 ${i===th.length-1?'last':''}"><b>${esc(x.subj)}</b><p class="mut" style="font-size:13px">${esc(fromN(x))} · ${fD(x.d)}, ${fT(x.tm)}</p><p style="white-space:pre-wrap;font-size:14.5px;margin-top:4px">${esc(x.body)}</p></div>`).join('')}</div>`)}
function dlgModal(id){modal(t('delT'),`<label for="dlgw" style="font-weight:600">${t('delTo')}</label><select id="dlgw" style="width:100%;min-height:46px;border-radius:12px;border:1px solid var(--line);background:var(--card);padding:0 12px;margin-top:6px;font-size:16px">${['hamad','omar','reem'].map(p=>`<option value="${p}">${esc(nm(p))} · ${esc(P[p].role)}</option>`).join('')}</select><p class="demo" style="margin-top:12px">${t('delNote')}</p>`,`<button class="btn" data-act="mclose">${t('cancel')}</button><button class="btn p" data-dodlg="${id}">${t('confirm')}</button>`)}
function remModal(id){modal(t('remT'),`<div class="ropts">${t('remO').map((o,i)=>`<button data-dorem="${id}:${i}">${ico('bell','s')} ${o}</button>`).join('')}</div>`)}
function reorgModal(){modal(t('reorg'),`<p class="mut" style="margin-bottom:10px">${t('reorgQ')}</p><div class="ropts">${['two','urg','mtg','calm','lunch','def'].map(k=>`<button data-plan="${k}" ${S.plan===k?'style="border-color:var(--red)"':''}>${t('ro.'+k)}</button>`).join('')}</div>`)}
function emailModal(id){modal(t('viewSource'),`<div style="margin:-18px -20px">${mailView(EM[id],true)}</div>`)}

/* ================= EVENTS ================= */
function emailAction(a,id){const e=EM[id];const lt=linkedTask(id);
 if(a==='gen'){if(e.rep){S.rp=Object.assign(S.rp,{id:e.rep,edit:null,editing:0,ar:S.lang==='ar'?1:0});setView('replies')}else{modal(t('aGen'),`<div class="draft" style="min-height:0;padding:14px;border-radius:12px;background:var(--card2);border:1px solid var(--line)">${esc(`Hi ${(fromN(e)||'').split(' ')[0]},\n\nThanks for the update, noted.\n\nBest regards,\nSara`)}</div><p class="mut" style="margin-top:10px">${t('noRep')}</p>`)}return}
 if(a==='conv')return convModal(id);if(a==='dlg')return dlgModal(id);if(a==='rem')return remModal(id);
 if(a==='plan'){S.em[id]=Object.assign({},S.em[id],{st:'plan'});if(!S.added.includes(id)&&!lt)S.added.push(id);toast(t('added'))}
 if(a==='rev'){S.em[id]=Object.assign({},S.em[id],{st:'rev'});toast(t('reviewed'))}
 if(a==='done'){if(lt)setTask(lt.id,true);S.em[id]=Object.assign({},S.em[id],{st:'done'});toast(t('completed'))}
 refresh()}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button,[data-act]');
 if(!$('#bellpop')?.contains(ev.target)&&!ev.target.closest('[data-act=bell]')&&$('#bellpop'))$('#bellpop').innerHTML='';
 if(ev.target.id==='modal'){mclose();return}
 if(!b)return;const d=b.dataset;
 if(d.lang)return setLang(d.lang);
 if(d.close)mclose();
 if(d.act){switch(d.act){
  case 'camp':return window.CAMP.open();
  case 'catchup':return go('chat');
  case 'skipintro':S.introDone=true;return go('dash');
  case 'toRelief':return go('relief');
  case 'toDash':return go('dash');
  case 'side':if(matchMedia('(max-width:960px)').matches){S.navOpen=!S.navOpen;$('#s-dash').classList.toggle('navopen',S.navOpen)}else{S.collapsed=!S.collapsed;$('#s-dash').classList.toggle('collapsed',S.collapsed)}return;
  case 'bell':{const p=$('#bellpop');p.innerHTML=p.innerHTML?'':`<div class="card pop"><div class="list">${t('bellT').map((x,i)=>`<div class="li"><span class="chip ${i<3?'r':'g'}">${ico(i===1?'cal':i===3?'reply':'clock','s')}</span><div class="grow tt" style="font-size:14.5px">${x}</div></div>`).join('')}</div></div>`;return}
  case 'reset':{clearT();const keep={lang:S.lang,calc:S.calc,link:S.link,collapsed:S.collapsed};S=Object.assign(fresh(),keep);S.introDone=false;history.replaceState(null,'',location.pathname+location.search);return go('intro')}
  case 'mclose':return mclose();
  case 'mgr':S.mgr=S.lang==='ar'?'ar':'orig';return mgrModal();
  case 'reorg':return reorgModal();
  case 'reviewall':return reviewAll();
  case 'prepall':return prepAll();
  case 'clearq':S.q='';$('#q').value='';return rView();
  case 'more':S.lim+=60;return rView();
  case 'unsel':S.sel=null;return rView();
 }}
 if(d.view){if(d.rp){S.rp=Object.assign(S.rp,{id:d.rp,edit:null,editing:0})}setView(d.view);return}
 if(d.cat){S.filter=d.cat;S.sel=null;S.lim=60;setView('inbox');return}
 if(d.open){if(!$('#modal').hidden&&$('#mbox').contains(b)){emailModal(d.open);return}emailModal(d.open);return}
 if(d.goinbox){mclose();S.filter='all';S.q='';if($('#q'))$('#q').value='';S.sel=d.goinbox;S.lim=387;setView('inbox');setTimeout(()=>document.querySelector(`[data-sel="${d.goinbox}"]`)?.scrollIntoView({block:'center'}),50);return}
 if(d.tdone){setTask(d.tdone,!tkDone(d.tdone));if(tkDone(d.tdone))toast(t('completed'));refresh();return}
 if(d.mx){const [i,k]=d.mx.split(':');S.missOpen[i]=S.missOpen[i]===k?null:k;rView();return}
 if(d.f){S.filter=d.f;S.sel=null;S.lim=60;rView();return}
 if(d.sel){S.sel=d.sel;document.querySelectorAll('.er').forEach(x=>x.classList.toggle('on',x.dataset.sel===d.sel));$('#detail').innerHTML=mailView(EM[d.sel]);$('#detail').scrollTop=0;$('#ibx').classList.add('open');if(matchMedia('(max-width:960px)').matches)window.scrollTo(0,0);return}
 if(d.ea){const [a,id]=d.ea.split(':');emailAction(a,id);return}
 if(d.ap){S.ap=d.ap;rView();return}
 if(d.pd!=null){const i=+d.pd;const bl=PLANS[S.plan].b[i];const k=S.plan+i;const now=!(S.pd[k]||(bl.tk&&tkDone(bl.tk)));S.pd[k]=now;if(bl.tk)setTask(bl.tk,now);refresh();return}
 if(d.plan){S.plan=d.plan;S.pd={};mclose();S.ap='sch';rView();toast(L(PLANS[d.plan].msg).split('.')[0]+'.','spark');return}
 if(d.rp){S.rp=Object.assign(S.rp,{id:d.rp,edit:null,editing:0,cut:0});rView();return}
 if(d.tone){if(d.tone==='ar')S.rp.ar=1;else if(d.tone==='en')S.rp.ar=0;else{S.rp.tone=d.tone;S.rp.ar=0}S.rp.edit=null;S.rp.editing=0;S.rp.cut=0;rView();return}
 if(d.ra){const r=REPLIES.find(x=>x.id===S.rp.id);switch(d.ra){
  case 'regen':S.rp.v++;S.rp.edit=null;S.rp.cut=0;break;
  case 'short':if(S.rp.ar){toast(S.lang==='ar'?'النسخة العربية مختصرة بالفعل.':'The Arabic version is already short.','alert');return}S.rp.cut=Math.min(r.pts.length-1,S.rp.cut+1);S.rp.edit=null;break;
  case 'pro':S.rp.tone='professional';S.rp.ar=0;S.rp.edit=null;S.rp.cut=0;break;
  case 'edit':if(S.rp.editing){S.rp.edit=$('#dtext').value}S.rp.editing=!S.rp.editing;break;
  case 'copy':if(S.rp.editing)S.rp.edit=$('#dtext').value;copyText(curDraft(r));return;
  case 'save':if(S.rp.editing)S.rp.edit=$('#dtext').value;S.rpSt[r.id]=S.rpSt[r.id]==='ready'?'ready':'saved';toast(t('savedD'));break;
  case 'review':if(S.rp.editing){S.rp.edit=$('#dtext').value;S.rp.editing=0}rView();return reviewModal();
 }refresh();if(d.ra==='edit'&&S.rp.editing)$('#dtext')?.focus();return}
 if(d.rready){S.rpSt[d.rready]='ready';mclose();toast(t('ready'));refresh();return}
 if(d.mt)return meetModal(d.mt,false);
 if(d.prep)return meetModal(d.prep,true);
 if(d.appr)return apprModal(d.appr);
 if(d.doappr){const id=d.doappr;S.appr[id]=`${t('approvedBy')} · ${fT(new Date().getHours()*60+new Date().getMinutes())}`;const lt=linkedTask(id);if(lt)setTask(lt.id,true);mclose();toast(t('approvedT'));refresh();return}
 if(d.dodlg){const w=$('#dlgw').value;S.em[d.dodlg]=Object.assign({},S.em[d.dodlg],{st:'dlg',who:nm(w)});mclose();toast(`${t('delegated')}: ${nm(w)}`);refresh();return}
 if(d.dorem){const [id,i]=d.dorem.split(':');S.em[id]=Object.assign({},S.em[id],{st:'rem',when:t('remO')[i]});mclose();toast(`${t('remSet')}: ${t('remO')[i]}`);refresh();return}
 if(d.doc){S.docOpen[d.doc]=!S.docOpen[d.doc];rView();return}
 if(d.fu){S.fu=d.fu;if(S.view!=='follow')setView('follow');else rView();return}
 if(d.conv){S.convOpen[d.conv]=!S.convOpen[d.conv];rView();return}
 if(d.q){ask(t('sq.'+d.q),d.q);return}
 if(d.mg){if(d.mg==='copy'){const ta=$('#mgtext');copyText(ta?ta.value:(S.mgrTxt??MGR[S.mgr]()));return}if(d.mg==='edit'){if(S.mgrEdit)S.mgrTxt=$('#mgtext').value;S.mgrEdit=!S.mgrEdit;mgrModal();return}S.mgr=d.mg;S.mgrTxt=null;S.mgrEdit=0;mgrModal();return}
});
document.addEventListener('change',ev=>{const el=ev.target;
 if(el.dataset.pri){S.tk[el.dataset.pri]=Object.assign({},S.tk[el.dataset.pri],{pri:el.value});refresh()}
 if(el.id==='achk')$('#adoit').disabled=!el.checked;
 if(el.classList.contains('rchk'))$('#rdoit').disabled=![...document.querySelectorAll('.rchk')].every(x=>x.checked);
});
document.addEventListener('input',ev=>{const el=ev.target;
 if(el.id==='q'){S.q=el.value;S.sel=null;S.lim=60;if(S.view!=='inbox'){S.filter='all';setView('inbox');$('#q').focus()}else rView()}
 if(el.dataset.calc){const k=el.dataset.calc;let v=+el.value;if(!isFinite(v))return;S.calc[k]=v;document.querySelectorAll(`[data-calc="${k}"]`).forEach(x=>{if(x!==el)x.value=v});calcUpd()}
});
document.addEventListener('submit',ev=>{if(ev.target.id==='aform'){ev.preventDefault();const i=$('#ainp');const q=i.value.trim();if(!q)return;i.value='';ask(q)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('#modal').hidden){mclose()}});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='campaign')window.CAMP.open();else if(NAV.some(([k])=>k===h)){if(S.screen!=='dash'){S.view=h;go('dash')}else if(S.view!==h)setView(h)}});

window.BFLAPP={t,L,N,S:()=>S,ico,setLang,toast,TX,ARL,reduce};
applyLang();
const h=location.hash.slice(1);
if(NAV.some(([k])=>k===h)){S.view=h;S.introDone=true;go('dash')}else{renderScreen()}
}
