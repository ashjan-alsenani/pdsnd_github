{
const A=window.BFLAPP;const $=s=>document.querySelector(s);
const CT={
en:{c1:'First day back after vacation…',unread:'UNREAD EMAILS',n:['URGENT!','Any update?','Second reminder.','Approval required.','Meeting in 15 minutes.','Final reminder.','Please review.','Can you join?'],
 s:['Pending Tasks','Meetings','Urgent Requests'],need:'I need another vacation.',hand:'Let AI handle it.',btn:'HELP ME CATCH UP',prompt:'Tell me what I missed and organize my day.',
 steps:['Reviewing emails','Removing duplicates','Identifying completed requests','Prioritizing tasks','Preparing replies','Building today\'s plan'],scan:'emails',
 from:'387 Emails',to1:'Only',to2:'8',to3:'Need Your Action',trio:['Urgent Today','This Week','Replies Ready'],plan:'Your day, organized',
 pl:[['8:15','Approve monthly report','r'],['8:25','Project update for manager','r'],['8:45','Customer escalation','r'],['9:25','Coffee break','g'],['10:00','Management meeting','b']],
 back:'4 hours and 15 minutes back.',lab:'Illustrative demo estimate.',tag:'Less Stress. More Coffee. Smarter Work.',mis:'Make It Smarter',demo:'Concept demo · fictional data'},
ar:{c1:'أول يوم دوام بعد الإجازة…',unread:'إيميل؟!',n:['عاجل!','في أي جديد؟','تذكير ثاني','مطلوب اعتمادك','الاجتماع بعد ١٥ دقيقة','تذكير أخير','راجع المرفق','تقدر تنضم؟'],
 s:['مهمة معلّقة','اجتماع','طلبات عاجلة'],need:'شكلي أحتاج إجازة ثانية!',hand:'خلّها على الذكاء الاصطناعي',btn:'ساعدني ألحق على شغلي',prompt:'قول لي وش فاتني ورتّب لي يومي.',
 steps:['مراجعة الإيميلات','حذف المكرر','تحديد الطلبات المنجزة','ترتيب الأولويات','تجهيز الردود','بناء خطة اليوم'],scan:'إيميل',
 from:'٣٨٧ إيميل',to1:'بس',to2:'٨',to3:'تحتاج تدخلك',trio:['مهام عاجلة اليوم','مهام خلال الأسبوع','ردودك جاهزة'],plan:'يومك مرتّب',
 pl:[['٨:١٥','اعتماد التقرير الشهري','r'],['٨:٢٥','تحديث المشروع للمدير','r'],['٨:٤٥','تصعيد العميل','r'],['٩:٢٥','استراحة قهوة','g'],['١٠:٠٠','اجتماع الإدارة','b']],
 back:'وقتك رجع لك: ٤ ساعات و١٥ دقيقة',lab:'تقدير توضيحي للعرض',tag:'قهوة أكثر، توتر أقل، وشغل أذكى',mis:'Make It Smarter',demo:'عرض توضيحي · بيانات افتراضية'}
};
const DUR=30,K=DUR/20;// scene timings are authored on a 20-unit story clock and stretched to DUR seconds
const C={t:0,play:false,last:0,raf:0,v:false,hide:false,lang:null};
const ic=A.ico;
const NP=[[8,14,-4],[56,10,3],[14,62,2],[60,58,-3],[30,36,1],[4,38,-2],[66,34,4],[34,74,-1]];
function stageHTML(){const L=C.lang,T=CT[L];const dir=L==='ar'?'rtl':'ltr';
 const steps=T.steps.map((s,i)=>`<div class="cstep" data-in="${(9.3+i*.55).toFixed(2)}"><i>${ic('check')}</i>${s}</div>`).join('');
 return `<div class="stage" id="stage" dir="${dir}" lang="${L}">
 <div class="cdemo">${T.demo}</div>
 <section class="sc s1" data-a="0" data-b="3"><p class="cap1 up" data-in=".15">${T.c1}</p>
  <svg viewBox="0 0 560 330" aria-hidden="true"><defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDBA74"/><stop offset="1" stop-color="#FDE68A"/></linearGradient></defs>
  <rect x="0" y="250" width="560" height="80" rx="16" fill="#D6D3D1"/><rect x="130" y="40" width="300" height="200" rx="14" fill="#27272A"/><rect x="140" y="50" width="280" height="180" rx="4" fill="url(#csky)"/><circle cx="330" cy="110" r="22" fill="#FB923C"/><rect x="140" y="170" width="280" height="60" fill="#38BDF8"/><path d="M200 230c2-26 6-44 2-62" stroke="#78350F" stroke-width="5" fill="none"/><path d="M202 168c-18-10-32-4-38 6 14-5 24-3 38-6zm0 0c14-14 32-12 38-4-14-2-24 0-38 4zm0 0c-6-14-20-18-30-14 12 2 22 7 30 14z" fill="#16A34A"/>
  <path d="M100 240h360l-18 22H118z" fill="#3F3F46"/><path d="M460 196h46v28a14 14 0 0 1-14 14h-18a14 14 0 0 1-14-14z" fill="#ED1C24"/><path d="M506 202h5a9 9 0 0 1 0 18h-5" stroke="#ED1C24" stroke-width="6" fill="none"/><g stroke="#A1A1AA" stroke-width="3" fill="none" stroke-linecap="round" class="steam"><path d="M474 186c-5-7 5-10 0-17"/><path d="M490 184c-5-7 5-10 0-17"/></g></svg>
  <div class="bomb zoom" data-in="1.8"><div class="mega" data-cnt="1.8,2.85,387">0</div><div class="megal">${T.unread}</div></div></section>
 <section class="sc s2" data-a="3" data-b="6">${T.n.map((n,i)=>`<div class="cn zoom" style="left:${NP[i][0]}%;top:${NP[i][1]}%;--r:${NP[i][2]}deg" data-in="${(3.05+i*.2).toFixed(2)}"><i></i>${n}</div>`).join('')}
  <div class="dim" data-in="4.55"></div><div class="cstats">${[26,12,8].map((n,i)=>`<div class="cstat zoom" data-in="${(4.6+i*.15).toFixed(2)}"><b data-cnt="${(4.6+i*.15).toFixed(2)},${(5.1+i*.15).toFixed(2)},${n}">0</b><span>${T.s[i]}</span></div>`).join('')}</div><p class="need up" data-in="5.25">${T.need}</p></section>
 <section class="sc s3" data-a="6" data-b="9"><p class="cap1 up" data-in="6" style="margin-bottom:3cqmin">${T.hand}</p><div class="cui"><div class="hd"><span class="ai-dot">${ic('spark')}</span>ChatConnect <span style="color:#71717A;font-weight:500">| AI Assistant</span><small>Concept demo</small></div>
  <div class="bd"><div style="position:relative"><div class="cbtn">${T.btn}</div><svg class="cursor" data-in="6.15" viewBox="0 0 24 24" style="position:absolute;left:62%;top:52%;width:6cqmin;height:6cqmin;transform:translate(26cqmin,18cqmin);transition:transform .7s cubic-bezier(.5,0,.2,1)"><path d="M4 2l16 9-7 2-3 7z" fill="#18181B" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>
  <div class="ctype" data-in="7.1"><span data-typ="7.2,8.45" data-text="${T.prompt.replace(/"/g,'&quot;')}"></span><em class="cs" data-in="8.6">${ic('send')}</em></div></div></div></section>
 <section class="sc s4" data-a="9" data-b="13"><div class="wrap"><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7"/><circle id="rg" cx="50" cy="50" r="44" fill="none" stroke="#ED1C24" stroke-width="7" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="276.5"/></svg><b><span data-cnt="9.1,12.5,387">0</span></b></div><div class="steps">${steps}</div></div></section>
 <section class="sc s5" data-a="13" data-b="17"><p class="from up" data-in="13.05">${T.from}</p><p class="arrow up" data-in="13.4">↓</p><p class="to zoom" data-in="13.6">${T.to1} <b>${T.to2}</b> ${T.to3}</p>
  <div class="trio">${[[3,'r'],[5,'a'],[6,'g']].map(([n,c],i)=>`<div class="${c} up" data-in="${(14.6+i*.2).toFixed(1)}"><b data-cnt="${(14.6+i*.2).toFixed(1)},${(15.1+i*.2).toFixed(1)},${n}">0</b><span>${T.trio[i]}</span></div>`).join('')}</div>
  <div class="mplan" data-in="15.9"><h3>${T.plan}</h3>${T.pl.map(([tm,x,c],i)=>`<div class="mp ${c==='r'?'':c} up" data-in="${(16.05+i*.18).toFixed(2)}"><small>${tm}</small><span>${x}</span><em>✓</em></div>`).join('')}</div></section>
 <section class="sc s6" data-a="17" data-b="20"><p class="h zoom" data-in="17.1">${T.back}</p><p class="lab up" data-in="17.5">${T.lab}</p><p class="tag up" data-in="18.2">${T.tag}</p>
  <div class="end up" data-in="18.9"><b>${T.mis}</b><span dir="ltr">#OplusAI</span>${A.S().link?`<small dir="ltr">${String(A.S().link).replace(/[&<>"']/g,'')}</small>`:''}</div></section>
 <div class="wm" id="wm">BACK FROM LEAVE</div></div>`}
function build(){if(!C.lang)C.lang=A.S().lang;const T=A.TX[C.lang]||A.TX.en;const camp=$('#camp');
 camp.innerHTML=`<div class="ctop"><button class="btn sm" data-c="close">${ic('x','s')} ${A.t('close2')}</button><div class="seg"><button data-c="len" class="${C.lang==='en'?'on':''}">EN</button><button data-c="lar" class="${C.lang==='ar'?'on':''}">عربي</button></div>
  <div class="seg"><button data-c="h" class="${!C.v?'on':''}">${ic('monitor','s')} 16:9</button><button data-c="v" class="${C.v?'on':''}">${ic('phone','s')} 9:16</button></div>
  <label class="sr" for="clink">${A.t('campLink')}</label><input id="clink" class="linkin" placeholder="${A.t('campLink')}" value="${String(A.S().link||'').replace(/"/g,'&quot;')}"></div>
  ${stageHTML()}
  <div class="cbar"><button class="btn p" data-c="pp" id="cpp" style="min-width:120px"></button><button class="btn" data-c="rs">${ic('restart','s')} ${A.t('restartC')}</button><div class="ctime" id="ctime" role="slider" aria-label="Timeline" aria-valuemin="0" aria-valuemax="30" tabindex="0"><div><i id="cprog"></i></div></div><span class="cnum" id="cnum">0.0 / 30s</span><button class="btn" data-c="fs">${ic('expand','s')} ${A.t('fs')}</button><button class="btn" data-c="hide">${ic('eyeoff','s')} ${A.t('hideC')}</button></div>`;
 camp.classList.toggle('v',C.v);camp.classList.toggle('hide',C.hide);
 $('#wm').classList.toggle('light',false);
 $('#stage').addEventListener('dblclick',()=>{if(C.hide)toggleHide()});
 upd();ppLabel()}
function ppLabel(){const b=$('#cpp');if(!b)return;b.innerHTML=C.play?`${ic('pause','s')} ${A.t('pause')}`:C.t>=DUR?`${ic('restart','s')} ${A.t('replay')}`:`${ic('play','s')} ${A.t('play')}`}
function upd(){const t=C.t/K,st=$('#stage');if(!st)return;
 st.querySelectorAll('.sc').forEach(s=>{const a=+s.dataset.a,b=+s.dataset.b;s.classList.toggle('on',t>=a&&(t<b||b===20))});
 st.querySelectorAll('[data-in]').forEach(el=>el.classList.toggle('in',t>=+el.dataset.in));
 st.querySelectorAll('[data-cnt]').forEach(el=>{const [a,b,to]=el.dataset.cnt.split(',').map(Number);const p=Math.min(1,Math.max(0,(t-a)/(b-a)));el.textContent=Math.round(to*(1-(1-p)**3)).toLocaleString(C.lang==='ar'?A.ARL:'en-US')});
 st.querySelectorAll('[data-typ]').forEach(el=>{const [a,b]=el.dataset.typ.split(',').map(Number);const tx=el.dataset.text;const p=Math.min(1,Math.max(0,(t-a)/(b-a)));el.textContent=tx.slice(0,Math.round(tx.length*p))});
 st.querySelector('.cbtn')?.classList.toggle('press',t>=6.9&&t<7.2);const cur=st.querySelector('.cursor');if(cur)cur.style.transform=t>=6.15?'translate(0,0)':'translate(26cqmin,18cqmin)';
 const rg=$('#rg');if(rg){const p=Math.min(1,Math.max(0,(t-9.1)/3.4));rg.setAttribute('stroke-dashoffset',(276.5*(1-p)).toFixed(1))}
 const s6=t>=17&&t<=20,s2=t>=3&&t<6,s4=t>=9&&t<13;$('#wm').classList.toggle('light',s6||s2||s4);
 const pr=$('#cprog');if(pr)pr.style.width=(C.t/DUR*100)+'%';const n=$('#cnum');if(n)n.textContent=`${C.t.toFixed(1)} / ${DUR}s`;
 $('#ctime')?.setAttribute('aria-valuenow',C.t.toFixed(1))}
function loop(now){if(!C.play)return;C.t+=(now-C.last)/1000;C.last=now;if(C.t>=DUR){C.t=DUR;C.play=false;upd();ppLabel();return}upd();C.raf=requestAnimationFrame(loop)}
function play(){if(C.t>=DUR)C.t=0;C.play=true;C.last=performance.now();cancelAnimationFrame(C.raf);C.raf=requestAnimationFrame(loop);ppLabel()}
function pause(){C.play=false;cancelAnimationFrame(C.raf);ppLabel()}
function seek(t){C.t=Math.min(DUR,Math.max(0,t));C.last=performance.now();upd();ppLabel()}
function toggleHide(){C.hide=!C.hide;$('#camp').classList.toggle('hide',C.hide);if(C.hide)A.toast(A.t('showHint'),'eye')}
function open(){C.lang=A.S().lang;C.t=0;C.hide=false;$('#camp').hidden=false;document.body.style.overflow='hidden';build();setTimeout(play,350)}
function close(){pause();$('#camp').hidden=true;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});if(location.hash==='#campaign')history.replaceState(null,'',location.pathname+location.search)}
$('#camp').addEventListener('click',ev=>{const b=ev.target.closest('[data-c]');if(!b)return;switch(b.dataset.c){
 case 'close':return close();case 'pp':return C.play?pause():play();case 'rs':seek(0);return play();
 case 'len':case 'lar':{C.lang=b.dataset.c==='len'?'en':'ar';const was=C.play;pause();build();if(was)play();return}
 case 'h':case 'v':C.v=b.dataset.c==='v';$('#camp').classList.toggle('v',C.v);b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));return;
 case 'fs':{const el=$('#camp');const p=el.requestFullscreen?el.requestFullscreen():null;if(!p){A.toast(A.t('fsNo'),'alert');return}p.catch(()=>A.toast(A.t('fsNo'),'alert'));return}
 case 'hide':return toggleHide()}});
$('#camp').addEventListener('pointerdown',ev=>{const tl=ev.target.closest('#ctime');if(!tl)return;const r=tl.getBoundingClientRect();const rtl=getComputedStyle(tl).direction==='rtl';const f=x=>{let p=(x-r.left)/r.width;if(rtl)p=1-p;seek(p*DUR)};pause();f(ev.clientX);const mv=e=>f(e.clientX);const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
$('#camp').addEventListener('input',ev=>{if(ev.target.id==='clink'){const s=A.S();s.link=ev.target.value.slice(0,120);try{localStorage.setItem('bfl-link',JSON.stringify(s.link))}catch(e){}const end=$('.s6 .end');if(end){let sm=end.querySelector('small');if(!s.link){sm?.remove();return}if(!sm){sm=document.createElement('small');sm.dir='ltr';end.append(sm)}sm.textContent=s.link}}});
document.addEventListener('keydown',ev=>{if($('#camp').hidden||ev.target.matches('input,textarea'))return;const k=ev.key.toLowerCase();
 if(k===' '){ev.preventDefault();C.play?pause():play()}else if(k==='h')toggleHide();else if(k==='r'){seek(0);play()}else if(k==='f')$('#camp [data-c=fs]')?.click();
 else if(k==='escape'&&!document.fullscreenElement){if(C.hide)toggleHide();else close()}
 else if(k==='arrowright')seek(C.t+(document.dir==='rtl'?-1:1));else if(k==='arrowleft')seek(C.t+(document.dir==='rtl'?1:-1))});
window.CAMP={open,close,seek:t=>{pause();seek(t)},rebuild:()=>{if(!$('#camp').hidden){C.lang=A.S().lang;const w=C.play;pause();build();if(w)play()}}};
if(location.hash==='#campaign')setTimeout(open,100);
}
