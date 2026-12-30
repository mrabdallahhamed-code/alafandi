'use strict';
const SB_URL='https://fpjaupjwikaaxehcqprk.supabase.co',SB_KEY='sb_publishable_b_EiVWdAwTJDk-IGufOEBw_AzUMObDT',TS_KEY='0x4AAAAAAFRT2YVtaGHaOlpq';
// رابط استعادة كلمة المرور: نلتقطه قبل أن تمسحه مكتبة الدخول
const RECOVERY=/type=recovery/.test(location.hash)||/[?&]reset=1/.test(location.search);
const OLDHASH=location.hash.includes('#reset#')?new URLSearchParams(location.hash.split('#').pop()):null;
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const P=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC={
 exit:P('<path d="M14 4h5a1 1 0 011 1v14a1 1 0 01-1 1h-5M10 8l-4 4 4 4M6 12h10"/>'),
 hand:P('<path d="M8 12l3 3a2 2 0 003 0l5-5M3 11l4-4 3 2 3-2 4 4M3 11l5 5M21 11l-4 4"/>'),
 rocket:P('<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5 7-7zM15 9h.01"/>'),
 home:P('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'),
 building:P('<path d="M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20"/>'),
 tools:P('<path d="M4 20l7-7M14 4a4 4 0 104 6l3 3-3 3-3-3a4 4 0 01-4-6z"/>'),
 lock:P('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'),
 heart:P('<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>'),
 heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>',
 search:P('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
 check:P('<path d="M20 6L9 17l-5-5"/>'),
 eye:P('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 mail:P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
 list:P('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
 clock:P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 arrow:P('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
 next:P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 shield:P('<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>'),
 plus:P('<path d="M12 5v14M5 12h14"/>'),
 star:P('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
 flag:P('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
 grid:P('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
 out:P('<path d="M10 4H5a1 1 0 00-1 1v14a1 1 0 001 1h5M14 8l4 4-4 4M18 12H9"/>'),
 login:P('<path d="M14 4h5a1 1 0 011 1v14a1 1 0 01-1 1h-5M10 8l4 4-4 4M14 12H4"/>'),
 apps:P('<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>')
};
const TYPES=[
 {k:'بيع وتخارج',i:'exit',d:'بيع شركة أو نشاط أو أصول'},
 {k:'شراكة',i:'hand',d:'شريك تشغيلي أو استراتيجي'},
 {k:'مشروع ناشئ',i:'rocket',d:'من الفكرة إلى التشغيل'},
 {k:'مشروع منزلي',l:'أسر منتجة ومستقلون',i:'home',d:'مشاريع الأسر المنتجة والمستقلين'},
 {k:'توسع',i:'building',d:'منشآت قائمة تبحث عن نمو'},
 {k:'مقدم خدمات',i:'tools',d:'محاسبة وقانون وتسويق'}
];
const TL=t=>((TYPES.find(x=>x.k===t)||{}).l||t);
const CITIES=['الرياض','جدة','مكة المكرمة','المدينة المنورة','الدمام','الخبر','الأحساء','الطائف','أبها','القصيم','تبوك','حائل','جازان','نجران','الباحة','الجوف','الحدود الشمالية'];
const SECTORS=['الخدمات','التقنية','الصناعة','الأغذية','التجزئة','الخدمات المهنية','الصحة','التعليم','اللوجستيات','المقاولات','السياحة والضيافة','الزراعة','أخرى'];
const STAGES=['فكرة / دراسة','تحت التأسيس','بدأ التشغيل','تشغيل قائم'];
const LF=['شركة ذات مسؤولية محدودة','مؤسسة فردية','شركة توصية بسيطة','شركة تضامن','وثيقة عمل حر','نشاط حر أو فكرة غير مسجلة'];
const IND=[1,4,5],NOCONV=['بيع وتخارج','مقدم خدمات'];
const needConv=(lf,type)=>IND.includes(+lf)&&!NOCONV.includes(type);
const ST={published:['منشورة','v'],pending:['بانتظار المراجعة','gd'],rejected:['مرفوضة','bad'],paused:['متوقفة مؤقتاً',''],closed:['مغلقة','']};
const INQ={'جديد':'bl','قيد التواصل':'gd','مقبول للتواصل':'v','غير مناسب':'bad','مغلق':''};
const ERR={CONV_REQUIRED:'يلزم الموافقة على تأسيس شركة عند دخول شريك',STATUS_NOT_ALLOWED:'لا يمكن تغيير الحالة بهذه الطريقة',OPP_NOT_AVAILABLE:'الفرصة غير متاحة',NOT_OWNER:'هذه الفرصة ليست لك','duplicate key':'أرسلت طلباً على هذه الفرصة من قبل','Invalid login credentials':'البريد أو كلمة المرور غير صحيحة','Email not confirmed':'لم تؤكد بريدك بعد. افتح رسالة التأكيد في بريدك','User already registered':'هذا البريد مسجل من قبل. سجّل الدخول','captcha':'أكمل التحقق (أنا لست روبوتاً) ثم أعد المحاولة'};
const msgOf=e=>{const m=(e&&(e.message||e.error_description))||String(e);for(const k in ERR)if(m.includes(k))return ERR[k];return 'حدث خطأ: '+m};
const WM='<span class="wm"><span class="n">سوق </span><span class="b">ال</span><span class="n">أفن</span><span class="d">د</span><span class="n">ي</span></span>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const app=$('#app');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3200)};
const fmt=d=>{if(!d)return '';try{return new Date(d).toLocaleDateString('ar-SA-u-ca-gregory',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}};
const ic=k=>IC[(TYPES.find(t=>t.k===k)||TYPES[0]).i];
const empty=(t,s)=>`<div class="empty"><b>${t}</b>${s||''}</div>`;
const stat=(icn,l,n,g)=>`<div class="stat"><span class="ico ${g?'gd':''}">${IC[icn]}</span><div><small>${l}</small><b>${n}</b></div></div>`;
const busy=(b,on)=>{if(!b)return;b.disabled=on;if(on){b._t=b.innerHTML;b.textContent='لحظة…'}else if(b._t)b.innerHTML=b._t};

/* captcha */
let capTok='',capId=null;
function capMount(id){capTok='';capId=null;const go=()=>{const el=document.getElementById(id);if(!el)return;try{capId=turnstile.render(el,{sitekey:TS_KEY,language:'ar',callback:t=>{capTok=t},'expired-callback':()=>{capTok=''}})}catch(e){}};window.turnstile?go():setTimeout(()=>capMount(id),300)}
function capReset(){capTok='';try{window.turnstile&&turnstile.reset(capId)}catch(e){}}

/* state */
const S={user:null,prof:null,admin:false,role:'guest',fav:new Set()};
async function loadMe(){
 const {data:{session}}=await sb.auth.getSession();
 S.user=session?session.user:null;S.prof=null;S.admin=false;S.fav=new Set();
 if(S.user){
  const [p,a,f]=await Promise.all([
   sb.from('afandi_profiles').select('*').eq('id',S.user.id).maybeSingle(),
   sb.from('afandi_admins').select('user_id').eq('user_id',S.user.id).maybeSingle(),
   sb.from('afandi_favs').select('opp_id')]);
  S.prof=p.data;S.admin=!!a.data;(f.data||[]).forEach(x=>S.fav.add(x.opp_id));
 }
 S.role=!S.user?'guest':S.admin?'admin':S.prof?S.prof.role:'new';
}
const myName=()=>S.admin?'مشرف المنصة':(S.prof&&S.prof.full_name)||(S.user&&S.user.email.split('@')[0])||'';

/* data helpers */
async function pubOpps(){const {data,error}=await sb.from('afandi_opps').select('*').eq('status','published').order('published_at',{ascending:false}).limit(300);if(error)toast(msgOf(error));return data||[]}

const card=o=>`<article class="card" data-go="opp-${o.id}" tabindex="0">
 ${S.role==='investor'?`<button class="fav ${S.fav.has(o.id)?'on':''}" data-fav="${o.id}" aria-label="المفضلة">${S.fav.has(o.id)?IC.heartF:IC.heart}</button>`:''}
 <div class="ctop"><span class="ico">${ic(o.type)}</span><div><div class="ctype">${esc(TL(o.type))}</div><div class="ccity">${esc(o.city)} · ${esc(o.sector)}</div></div></div>
 <h4>${esc(o.title)}</h4>${o.need?`<div class="needb">تبحث عن: ${esc(o.need)}</div>`:''}<p>${esc(o.summary)}</p>
 <div class="cfoot"><span class="badge">${esc(LF[o.lf]||'')}</span><span>${esc(o.stage)}</span></div></article>`;
const mini=o=>`<div class="mini" data-go="opp-${o.id}"><span class="ico">${ic(o.type)}</span><span style="flex:1"><b>${esc(o.title)}</b><small>${esc(TL(o.type))} · ${esc(o.city)}</small></span></div>`;

/* ===== الواجهة العامة ===== */
async function landing(){
 const p=await pubOpps();
 app.innerHTML=`<section class="hero"><div class="wrap hgrid">
  <div><h1 style="margin:0;display:flex;align-items:center;gap:.28em;flex-wrap:nowrap"><span class="plate">${WM}</span></h1><div class="tagl">للفرص والشراكات</div>
   <p class="lead">اكتشف الشركات والمشاريع والفرص التجارية في المملكة، وتواصل مع أصحابها، وافتح آفاقاً جديدة للأعمال والشراكات.</p>
   <form class="hs" id="hs">${IC.search}<input id="hq" placeholder="ابحث عن نشاط، قطاع، أو مدينة..." aria-label="بحث"><button class="btn p">ابحث</button></form>
   <div class="qc"><button data-type="شراكة">ابحث عن شريك</button><button data-type="بيع وتخارج">شركات للبيع</button><button data-type="مشروع منزلي">أسر منتجة</button><button data-city="الرياض">فرص الرياض</button></div></div>
  <div class="panel"><h3>أحدث الفرص</h3>${p.length?p.slice(0,4).map(mini).join(''):'<p style="color:var(--mut);font-size:14px">كن أول من يعرض فرصته في الأفندي.</p>'}
   <a class="btn g" href="${S.role==='owner'?'#publish':'#signup'}" style="width:100%;margin-top:8px">اعرض شركتك أو مشروعك</a></div>
 </div></section>
 <section><div class="wrap tgrid">${TYPES.map(t=>`<button class="type" data-type="${esc(t.k)}"><span class="ico ${t.k==='مشروع منزلي'||t.k==='بيع وتخارج'?'gd':''}">${IC[t.i]}</span><b>${esc(t.l||t.k)}</b><small>${p.filter(o=>o.type===t.k).length} فرصة · ${esc(t.d)}</small></button>`).join('')}</div></section>
 ${p.length?`<section class="band"><div class="wrap"><div class="sh"><div><h2>أحدث الفرص</h2><p>فرص منشورة بعد مراجعة فريق المنصة.</p></div><a class="more" href="#explore">عرض كل الفرص ←</a></div><div class="cards">${p.slice(0,6).map(card).join('')}</div></div></section>`:''}
 <section class="band"><div class="wrap"><div class="sh"><div><h2>كيف يعمل الأفندي؟</h2><p>أربع خطوات واضحة، والقرار دائماً بيدك.</p></div></div>
  <div class="steps">
   <div class="step"><div class="num">١</div><b>أنشئ حسابك</b><p>صاحب منشأة أو مستثمر، ولكلٍّ لوحته الخاصة.</p></div>
   <div class="step"><div class="num">٢</div><b>اعرض فرصتك</b><p>تختار ما يظهر للجميع وما يبقى مقيداً، ويراجعها فريق المنصة قبل النشر.</p></div>
   <div class="step"><div class="num">٣</div><b>استقبل الاهتمام</b><p>يصلك طلب من المهتم، فتقبل التواصل أو تعتذر بضغطة.</p></div>
   <div class="step"><div class="num">٤</div><b>تواصل مباشرة</b><p>بعد القبول تظهر بيانات التواصل، وتُتمّ أي صفقة خارج المنصة عبر المختصين.</p></div>
  </div></div></section>
 <section class="band"><div class="wrap"><div class="cta" style="background:linear-gradient(120deg,#9a7838,#c9a45c)"><div><h2>مشروعك الناشئ يحتاج أكثر من إعلان؟</h2><p style="color:#fff8e8">حاضنة الأفندي الافتراضية ترافقك من الفكرة حتى العرض على المستثمرين.</p></div><a class="btn n" href="#incubator">تعرّف على الحاضنة</a></div></div></section>
 ${S.role==='guest'?`<section class="band"><div class="wrap"><div class="cta"><div><h2>ابدأ الآن مجاناً</h2><p>سجّل كصاحب منشأة لتعرض فرصتك، أو كمستثمر لتتابع الفرص.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn g" href="#signup">إنشاء حساب</a><a class="btn w" href="#login">لدي حساب</a></div></div></div></section>`:''}`;
}

let F={q:'',type:'',city:'',sec:'',lf:'',sort:'new'};
// ركن الأسر المنتجة: قسم داخل الأفندي
async function ruknPage(){
 // المستثمر لا يرى صفحة الركن (فيها دعوة لتسجيل مشروع)، بل يرى مشاريع الأسر ضمن الفرص
 if(S.role==='investor'){F={q:'',type:'مشروع منزلي',city:'',sec:'',lf:'',sort:'new'};location.hash='explore';return}
 const all=await pubOpps();const fam=all.filter(o=>o.type==='مشروع منزلي');const prov=all.filter(o=>o.type==='مقدم خدمات');let nf='';
 const draw=()=>{const list=fam.filter(o=>!nf||o.need===nf);
 app.innerHTML=`<section class="rhero"><div class="wrap"><span class="rtag">${IC.home} ركن الأسر المنتجة</span><h1>مشروعك المنزلي يستحق أن يكبر</h1>
  <p>اعرض مشروعك في الأفندي، واطلب ما تحتاجه لتتوسع: <b>شريك</b> يشاركك العمل، أو <b>ممول أو مستثمر</b>، أو <b>مقدم خدمة</b> في التغليف والتصوير والتوصيل والترخيص.</p>
  <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn g" href="${S.user?'#publish':'#signup'}" data-famstart>اعرض مشروع أسرتك</a><a class="btn w" href="#explore">تصفّح كل الفرص</a></div></div></section>
 <div class="wrap">
  <div class="g3 rsteps">${[['hand','شريك','من يشاركك الجهد أو الخبرة أو قنوات البيع.'],['star','ممول أو مستثمر','من يموّل توسعك. التمويل يتم بينكما مباشرة، والأفندي يعرّفكما فقط.'],['tools','مقدم خدمة','تغليف وتصوير وتسويق وتوصيل، وخدمات إتقان في استخراج وثيقة العمل الحر وترخيص العمل من المنزل.']].map(([i,t,d])=>`<div class="box rstep"><span class="ico gd">${IC[i]}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="note" style="margin:18px 0">مشروعك مسجل بوثيقة عمل حر أو نشاط حر؟ يقبله الأفندي، بشرط أن توافق على تأسيس شركة عند دخول شريك أو مستثمر معك.</div>
  <div class="row between" style="margin:26px 0 12px;align-items:center;flex-wrap:wrap;gap:10px"><h2 style="margin:0">مشاريع الأسر المنتجة</h2>
   <div class="chips"><button class="${!nf?'on':''}" data-nf="">الكل (${fam.length})</button>${NEEDS.map(n=>`<button class="${nf===n?'on':''}" data-nf="${esc(n)}">تبحث عن ${esc(n)} (${fam.filter(o=>o.need===n).length})</button>`).join('')}</div></div>
  ${list.length?`<div class="cards">${list.map(card).join('')}</div>`:empty('لا توجد مشاريع منشورة هنا بعد','كن أول أسرة تعرض مشروعها.')}
  <h2 style="margin:34px 0 12px">مقدمو الخدمات</h2>
  <div class="box rprov"><span class="ico gd">${IC.tools}</span><div style="flex:1"><b>خدمات إتقان للأسر المنتجة</b><p style="margin:4px 0 0;color:var(--mut)">استخراج وثيقة العمل الحر وترخيص العمل من المنزل، والاستشارات، وتأسيس الشركة عند دخول شريك.</p></div><a class="btn o s" href="https://store.itqanbs.sa" target="_blank" rel="noopener">اطلب الخدمة</a></div>
  ${prov.length?`<div class="cards" style="margin-top:14px">${prov.map(card).join('')}</div>`:''}
 </div>`;
 document.querySelectorAll('[data-nf]').forEach(b=>b.onclick=()=>{nf=b.dataset.nf;draw()});
 const st=document.querySelector('[data-famstart]');if(st&&S.user)st.onclick=e=>{e.preventDefault();W=W0();W.type='مشروع منزلي';W.lf=4;location.hash==='#publish'?publish():location.hash='publish'}};
 draw();
}
async function explore(){
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>اكتشف الفرص</h1><p>ابحث بين الشركات والمشاريع وفرص الشراكة في المملكة.</p>
  <form class="hs" id="es">${IC.search}<input id="fQ" placeholder="ابحث باسم الفرصة أو النشاط أو المدينة..." value="${esc(F.q)}" aria-label="بحث"></form></div></section>
 <div class="wrap"><div class="fbar">
  <div class="chips" id="chips"><button data-ft="" class="${!F.type?'on':''}">الكل</button>${TYPES.map(t=>`<button data-ft="${esc(t.k)}" class="${F.type===t.k?'on':''}">${esc(t.l||t.k)}</button>`).join('')}</div>
  <select id="fCity" aria-label="المدينة"><option value="">كل المدن</option>${CITIES.map(c=>`<option ${F.city===c?'selected':''}>${c}</option>`).join('')}</select>
  <select id="fSec" aria-label="القطاع"><option value="">كل القطاعات</option>${SECTORS.map(c=>`<option ${F.sec===c?'selected':''}>${c}</option>`).join('')}</select>
  <select id="fLf" aria-label="الشكل القانوني"><option value="">كل الأشكال القانونية</option>${LF.map((c,i)=>`<option value="${i}" ${F.lf===String(i)?'selected':''}>${c}</option>`).join('')}</select>
  <select id="fSort" aria-label="الترتيب"><option value="new">الأحدث</option><option value="views" ${F.sort==='views'?'selected':''}>الأكثر مشاهدة</option></select>
 </div><div class="resbar"><span id="cnt">جارٍ التحميل…</span><button class="clear" id="fReset">مسح التصفية</button></div><div class="cards" id="res"></div></div>`;
 const all=await pubOpps();
 const run=()=>{
  const q=F.q.trim();
  let r=all.filter(o=>(!F.type||o.type===F.type)&&(!F.city||o.city===F.city)&&(!F.sec||o.sector===F.sec)&&(!F.lf||String(o.lf)===F.lf)&&(!q||(o.title+o.summary+o.sector+o.city+o.type).includes(q)));
  if(F.sort==='views')r.sort((a,b)=>b.views-a.views);
  $('#cnt').textContent=r.length+' فرصة';
  $('#res').innerHTML=r.length?r.map(card).join(''):`<div style="grid-column:1/-1">${empty(all.length?'لا توجد فرص مطابقة':'لا توجد فرص منشورة بعد',all.length?'جرّب كلمة أخرى أو امسح التصفية.':'ستظهر الفرص هنا بعد اعتمادها.')}</div>`;
 };
 $('#fQ').oninput=e=>{F.q=e.target.value;run()};
 $('#es').onsubmit=e=>e.preventDefault();
 $('#chips').onclick=e=>{const b=e.target.closest('[data-ft]');if(!b)return;F.type=b.dataset.ft;document.querySelectorAll('#chips button').forEach(x=>x.classList.toggle('on',x===b));run()};
 $('#fCity').onchange=e=>{F.city=e.target.value;run()};
 $('#fSec').onchange=e=>{F.sec=e.target.value;run()};
 $('#fLf').onchange=e=>{F.lf=e.target.value;run()};
 $('#fSort').onchange=e=>{F.sort=e.target.value;run()};
 $('#fReset').onclick=()=>{F={q:'',type:'',city:'',sec:'',lf:'',sort:'new'};explore()};
 run();
}

const viewed=new Set();
async function detail(id){
 const {data:o}=await sb.from('afandi_opps').select('*').eq('id',id).maybeSingle();
 if(!o){app.innerHTML=`<div class="wrap band">${empty('الفرصة غير موجودة أو غير منشورة','<a class="btn o s" href="#explore" style="margin-top:10px">العودة إلى الفرص</a>')}</div>`;return}
 const R=S.role,own=S.user&&o.owner===S.user.id;
 if(!own&&R!=='admin'&&!viewed.has(id)){viewed.add(id);sb.rpc('afandi_view',{p_id:id})}
 let sent=null,priv=null;
 if(S.user){
  const [a,b]=await Promise.all([sb.from('afandi_inquiries').select('*').eq('opp_id',id).eq('investor',S.user.id).maybeSingle(),sb.from('afandi_opp_private').select('*').eq('opp_id',id).maybeSingle()]);
  sent=a.data;priv=b.data;
 }
 const open=!!priv&&(own||R==='admin'||(sent&&sent.status==='مقبول للتواصل'));
 let side='';
 if(R==='guest')side=`<h3>مهتم بهذه الفرصة؟</h3><p style="color:var(--mut);font-size:14px;margin-top:0">سجّل الدخول لإرسال طلب اهتمام وحفظ الفرصة.</p><a class="btn p" href="#login" style="width:100%">${IC.login} سجّل الدخول</a><a class="btn o" href="#signup" style="width:100%;margin-top:10px">إنشاء حساب</a>`;
 else if(own)side=`<h3>هذه فرصتك</h3><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span><p style="color:var(--mut);font-size:14px">${o.views} مشاهدة</p><a class="btn n" href="#my-opps" style="width:100%">إدارة فرصي</a><a class="btn o" href="#inbox" style="width:100%;margin-top:10px">الطلبات الواردة</a>`;
 else if(R==='admin')side=`<h3>إجراءات المشرف</h3><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span><div style="display:grid;gap:10px;margin-top:14px">${o.status==='pending'?`<button class="btn okb" data-ok="${o.id}">${IC.check} اعتماد ونشر</button><button class="btn badb" data-no="${o.id}">رفض</button>`:o.status==='published'?`<button class="btn badb" data-hide="${o.id}">إيقاف الفرصة</button>`:''}</div>`;
 else if(R==='investor'||R==='owner')side=sent?`<h3>طلبك مُرسل</h3><div class="sentok">الحالة: <b>${esc(sent.status)}</b></div>`:`<h3>مهتم بهذه الفرصة؟</h3><p style="color:var(--mut);font-size:14px;margin-top:0">أرسل طلب اهتمام، وصاحب الفرصة يقرر قبول التواصل.</p><button class="btn p" style="width:100%" id="inqBtn">${IC.mail} أرسل طلب اهتمام</button>`;
 else side=`<h3>أكمل ملفك</h3><a class="btn p" href="#home" style="width:100%">إكمال الملف</a>`;
 const conv=IND.includes(o.lf)?(NOCONV.includes(o.type)?'':`<div class="unlock" style="margin-top:12px;padding:12px 14px;font-size:14px">يوافق المالك على تأسيس شركة عند دخول شريك أو مستثمر.</div>`):'';
 app.innerHTML=`<div class="wrap" style="padding-top:26px">
  <a href="${R==='admin'?'#review':'#explore'}" class="back">→ رجوع</a>
  <div class="meta" style="margin:0"><span class="badge gd">${esc(TL(o.type))}</span>${o.status!=='published'?`<span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span>`:''}</div>
  <h1 style="margin:10px 0 8px;font-size:clamp(24px,3.2vw,36px)">${esc(o.title)}</h1><p style="margin:0;color:var(--onbm);max-width:70ch">${esc(o.summary)}</p>
  ${o.status==='rejected'&&o.reject_note&&(own||R==='admin')?`<div class="note" style="margin-top:12px">سبب الرفض: ${esc(o.reject_note)}</div>`:''}
 <div class="dgrid"><div>
  <div class="box"><div class="facts">
   <div class="fact"><small>القطاع</small><b>${esc(o.sector)}</b></div><div class="fact"><small>المدينة</small><b>${esc(o.city)}</b></div>
   <div class="fact"><small>المرحلة</small><b>${esc(o.stage)}</b></div><div class="fact"><small>تاريخ النشر</small><b>${fmt(o.published_at||o.created_at)}</b></div></div>
   <div class="fact" style="margin-top:12px"><small>الشكل القانوني</small><b>${esc(LF[o.lf])}</b></div>${conv}</div>
  ${o.details?`<div class="box"><h3>تفاصيل الفرصة</h3><p style="margin:0;white-space:pre-line">${esc(o.details)}</p></div>`:''}
  ${open?`<div class="unlock"><b>${IC.check.replace('<svg','<svg width="16" height="16"')} البيانات المقيدة ${own?'(تظهر لك لأنك المالك)':R==='admin'?'(تظهر للمشرف)':'— فُتحت بعد قبول طلبك'}</b>
   ${priv.info?`<div style="margin-top:10px">${esc(priv.info)}</div>`:''}${priv.contact?`<div style="margin-top:10px"><b>التواصل:</b> ${esc(priv.contact)}</div>`:''}${!priv.info&&!priv.contact?'<div style="margin-top:8px;color:var(--mut)">لم تُضف بيانات مقيدة.</div>':''}</div>`
  :`<div class="lock"><span class="ico">${IC.lock}</span><div><b>بيانات مقيدة</b><div style="color:var(--mut);font-size:14px">المعلومات المالية وبيانات التواصل تظهر فقط بعد موافقة صاحب الفرصة على طلب اهتمامك.</div></div></div>`}
 </div><aside class="side">
  <div class="box">${side}${R==='investor'?`<button class="btn o" style="width:100%;margin-top:10px" data-fav="${o.id}">${S.fav.has(o.id)?IC.heartF+' في المفضلة':IC.heart+' أضف إلى المفضلة'}</button>`:''}${S.user&&!own&&R!=='admin'?`<button class="btn o s" style="width:100%;margin-top:10px" id="repBtn">${IC.flag} الإبلاغ عن الفرصة</button>`:''}</div>
  <p class="note">الأفندي منصة ربط فقط: لا يستلم أموالاً ولا ينفّذ صفقات، ولا يضمن صحة المعلومات. تحقق بنفسك واستعن بالمختصين قبل أي اتفاق.</p>
 </aside></div></div>`;
 const ib=$('#inqBtn');if(ib)ib.onclick=()=>inqModal(o);
 const rb=$('#repBtn');if(rb)rb.onclick=()=>repModal(o);
}
function inqModal(o){
 $('#mbox').innerHTML=`<h3>طلب اهتمام</h3><p style="color:var(--mut);font-size:14px;margin:0 0 6px">${esc(o.title)}</p>
 <form id="inqF"><div class="g2"><div><label class="l" for="iR">صفتك</label><select id="iR"><option>مستثمر فرد</option><option>شريك محتمل</option><option>ممثل شركة</option></select></div>
 <div><label class="l" for="iK">نوع الاهتمام</label><select id="iK"><option>شراكة</option><option>استحواذ كامل</option><option>توزيع أو توريد</option><option>استفسار عام</option></select></div></div>
 <label class="l" for="iM">رسالة مختصرة</label><textarea id="iM" maxlength="500" minlength="5" required placeholder="عرّف بنفسك وبسبب اهتمامك، واكتب طريقة التواصل معك إن رغبت..."></textarea>
 <label class="check"><input type="checkbox" required> أوافق على مشاركة اسمي وصفتي ورسالتي مع صاحب الفرصة فقط.</label>
 <div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn p" type="submit">إرسال الطلب</button></div></form>`;
 $('#modal').classList.add('on');$('#iM').focus();
 $('#inqF').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  const {data:_n,error}=await sb.from('afandi_inquiries').insert({opp_id:o.id,role_label:$('#iR').value,kind:$('#iK').value,msg:$('#iM').value.trim()}).select('id').single();busy(b,0);if(!error&&_n)pushEv('inq_new',_n.id);
  if(error)return toast(msgOf(error));
  closeModal();toast('أُرسل طلب الاهتمام إلى صاحب الفرصة');detail(o.id)};
}
function repModal(o){
 $('#mbox').innerHTML=`<h3>الإبلاغ عن الفرصة</h3><p style="color:var(--mut);font-size:14px;margin:0 0 6px">${esc(o.title)}</p>
 <form id="repF"><label class="l" for="rR">سبب البلاغ</label><textarea id="rR" required minlength="5" maxlength="500"></textarea>
 <div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn badb" type="submit">إرسال البلاغ</button></div></form>`;
 $('#modal').classList.add('on');
 $('#repF').onsubmit=async e=>{e.preventDefault();const {data:_n,error}=await sb.from('afandi_reports').insert({opp_id:o.id,reason:$('#rR').value.trim()}).select('id').single();if(error)return toast(msgOf(error));if(_n)pushEv('report_new',_n.id);closeModal();toast('وصل البلاغ إلى فريق المراجعة')};
}
const closeModal=()=>$('#modal').classList.remove('on');

/* ===== الدخول والتسجيل ===== */
function authPage(mode){
 if(S.user&&mode!=='reset'){location.hash='home';return}
 const tabs=`<div class="tabs"><button data-go="login" class="${mode==='login'?'on':''}">الدخول</button><button data-go="signup" class="${mode==='signup'?'on':''}">حساب جديد</button></div>`;
 let f='';
 if(mode==='login')f=`<form id="aF"><label class="l" for="ae">البريد الإلكتروني</label><input id="ae" type="email" required autocomplete="email" dir="ltr">
  <label class="l" for="ap">كلمة المرور</label><input id="ap" type="password" required autocomplete="current-password" dir="ltr">
  <div class="cap" id="cap"></div><button class="btn n" style="width:100%;margin-top:6px">دخول</button><div class="err" id="aE"></div>
  <p style="text-align:center;font-size:14px;margin:6px 0 0"><a href="#forgot" style="color:var(--blue)">نسيت كلمة المرور؟</a></p></form>`;
 if(mode==='signup')f=`<form id="aF"><label class="l">أسجل بصفتي</label><div class="roles"><button type="button" class="opt on" data-role="owner"><span class="ico gd">${IC.building}</span><b>صاحب منشأة أو مشروع</b></button><button type="button" class="opt" data-role="investor"><span class="ico">${IC.star}</span><b>مستثمر أو شريك</b></button><button type="button" class="opt" data-role="both"><span class="ico gd">${IC.hand}</span><b>الاثنين معاً</b><small style="display:block;color:var(--mut);font-weight:400;font-size:12.5px">أعرض فرصي وأستثمر</small></button></div>
  <label class="l" for="sn">الاسم</label><input id="sn" required minlength="2" maxlength="80" autocomplete="name">
  <label class="l" for="so" id="soL">اسم المنشأة أو المشروع <small style="font-weight:400;color:var(--mut)">(اختياري)</small></label><input id="so" maxlength="120">
  <label class="l" for="se">البريد الإلكتروني</label><input id="se" type="email" required autocomplete="email" dir="ltr">
  <label class="l" for="sp">كلمة المرور</label><input id="sp" type="password" required minlength="8" autocomplete="new-password" dir="ltr"><div class="hint">8 أحرف على الأقل</div>
  <label class="check"><input type="checkbox" required> أقرّ بأن الأفندي منصة ربط لا تستلم أموالاً ولا تنفّذ صفقات، وأوافق على شروط الاستخدام.</label>
  <div class="cap" id="cap"></div><button class="btn p" style="width:100%;margin-top:6px">إنشاء الحساب</button><div class="err" id="aE"></div></form>`;
 if(mode==='forgot')f=`<form id="aF"><h3 style="margin:0">استعادة كلمة المرور</h3><p style="color:var(--mut);font-size:14px">نرسل لك رابطاً لتعيين كلمة مرور جديدة.</p><label class="l" for="ae">البريد الإلكتروني</label><input id="ae" type="email" required dir="ltr"><div class="cap" id="cap"></div><button class="btn n" style="width:100%;margin-top:6px">إرسال الرابط</button><div class="err" id="aE"></div><p style="text-align:center;font-size:14px"><a href="#login" style="color:var(--blue)">رجوع للدخول</a></p></form>`;
 if(mode==='reset')f=`<form id="aF"><h3 style="margin:0">كلمة مرور جديدة</h3><label class="l" for="np">كلمة المرور الجديدة</label><input id="np" type="password" required minlength="8" dir="ltr"><button class="btn n" style="width:100%;margin-top:16px">حفظ</button><div class="err" id="aE"></div></form>`;
 app.innerHTML=`<div class="wrap"><div class="auth"><div style="text-align:center;margin-bottom:18px"><span class="plate" style="font-size:40px">${WM}</span></div><div class="box">${mode==='login'||mode==='signup'?tabs:''}${f}</div>
 ${mode==='login'?'<p class="note">لديك حساب في منصات إتقان (مبتدأ، صمّام، وثيق...)؟ ادخل بالبريد نفسه وكلمة المرور نفسها.</p>':''}</div></div>`;
 if(mode!=='reset')capMount('cap');
 let role='owner';
 document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;document.querySelectorAll('[data-role]').forEach(x=>x.classList.toggle('on',x===b));$('#soL').firstChild.textContent=role!=='investor'?'اسم المنشأة أو المشروع ':'جهتك (اختياري) '});
 const E=m=>{$('#aE').textContent=m||''};
 $('#aF').onsubmit=async e=>{e.preventDefault();E('');const b=e.submitter||$('#aF button[type=submit],#aF .btn');busy(b,1);
  try{
   if(mode==='login'){
    const {error}=await sb.auth.signInWithPassword({email:$('#ae').value.trim(),password:$('#ap').value,options:{captchaToken:capTok}});capReset();
    if(error)throw error;await boot();location.hash='home';
   }else if(mode==='signup'){
    const {data,error}=await sb.auth.signUp({email:$('#se').value.trim(),password:$('#sp').value,options:{captchaToken:capTok,emailRedirectTo:location.origin+'/',data:{app:'afandi',role,full_name:$('#sn').value.trim(),org_name:$('#so').value.trim()}}});capReset();
    if(error)throw error;
    if(data.user&&data.user.identities&&data.user.identities.length===0)throw new Error('User already registered');
    if(data.session){await boot();location.hash='home'}
    else app.innerHTML=`<div class="wrap"><div class="gate box"><span class="ico" style="margin:0 auto 12px">${IC.mail}</span><h2 style="margin:0 0 6px">تحقق من بريدك</h2><p style="color:var(--mut)">أرسلنا رسالة تأكيد إلى بريدك. افتحها واضغط الرابط لتفعيل حسابك، ثم ادخل.</p><a class="btn n" href="#login">الدخول</a></div></div>`;
   }else if(mode==='forgot'){
    const {error}=await sb.auth.resetPasswordForEmail($('#ae').value.trim(),{redirectTo:location.origin+'/?reset=1',captchaToken:capTok});capReset();
    if(error)throw error;toast('أرسلنا الرابط إلى بريدك');location.hash='login';
   }else{
    const {error}=await sb.auth.updateUser({password:$('#np').value});if(error)throw error;toast('حُفظت كلمة المرور');await boot();location.hash='home';
   }
  }catch(err){E(msgOf(err))}finally{busy(b,0)}};
}
function completeProfile(){
 app.innerHTML=`<div class="wrap"><div class="auth"><div class="box"><h2 style="margin:0 0 6px">أهلاً بك في الأفندي</h2><p style="color:var(--mut);margin:0">حسابك من منصات إتقان. اختر صفتك لنجهّز لوحتك.</p>
 <form id="cF"><label class="l">أنا</label><div class="roles"><button type="button" class="opt on" data-role="owner"><span class="ico gd">${IC.building}</span><b>صاحب منشأة أو مشروع</b></button><button type="button" class="opt" data-role="investor"><span class="ico">${IC.star}</span><b>مستثمر أو شريك</b></button><button type="button" class="opt" data-role="both"><span class="ico gd">${IC.hand}</span><b>الاثنين معاً</b><small style="display:block;color:var(--mut);font-weight:400;font-size:12.5px">أعرض فرصي وأستثمر</small></button></div>
 <label class="l" for="cn">الاسم</label><input id="cn" required minlength="2" value="${esc((S.user.user_metadata||{}).full_name||'')}">
 <button class="btn p" style="width:100%;margin-top:18px">متابعة</button></form></div></div></div>`;
 let role='owner';
 document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;document.querySelectorAll('[data-role]').forEach(x=>x.classList.toggle('on',x===b))});
 $('#cF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.rpc('afandi_ensure_profile',{p_role:role,p_name:$('#cn').value.trim()});if(error)return toast(msgOf(error));await boot();route()};
}

/* ===== صاحب المنشأة ===== */
async function myOppsData(){const {data}=await sb.from('afandi_opps').select('*').eq('owner',S.user.id).order('created_at',{ascending:false});return data||[]}
async function recvData(){const {data}=await sb.from('afandi_inquiries').select('*,opp:afandi_opps!inner(id,title,owner)').eq('opp.owner',S.user.id).order('created_at',{ascending:false});return data||[]}
const inqItem=(i,acts)=>`<div class="item"><span class="av investor">${esc((i.from_name||'؟').trim()[0]||'؟')}</span><div class="main"><h4>${esc(i.from_name||'مستخدم')} <span class="badge">${esc(i.role_label||'')}</span></h4><p style="white-space:pre-line">«${esc(i.msg)}»</p><div class="meta"><span class="badge ${INQ[i.status]}">${esc(i.status)}</span><span>${esc(i.kind||'')} · على: <a href="#opp-${i.opp_id}" style="color:var(--blue)">${esc(i.opp&&i.opp.title)}</a> · ${fmt(i.created_at)}</span></div></div>
 ${acts&&!['مقبول للتواصل','غير مناسب','مغلق'].includes(i.status)?`<div class="acts"><button class="btn okb s" data-ist="${i.id}|مقبول للتواصل">${IC.check} قبول التواصل</button><button class="btn badb s" data-ist="${i.id}|غير مناسب">غير مناسب</button></div>`:''}</div>`;
async function ownerHome(){
 const [mine,r]=await Promise.all([myOppsData(),recvData()]);
 app.innerHTML=`<div class="wrap">
 <section class="xtop" style="margin-top:26px"><div><span>${TODAY()}</span><h1>${GREET()}، ${esc(myName())}</h1><p>${esc(S.prof.org_name||'لوحة فرصك')} · تابع فرصك ومن يهتم بها</p></div>
  <div class="xqa"><a class="btn g" href="#publish">${IC.plus} أضف فرصة</a><a class="btn w" href="#investors">المستثمرون</a></div></section>
 ${await pushCard()}<section class="xacts">${ACT(r.filter(i=>i.status==='جديد').length,'طلبات اهتمام جديدة تنتظر ردك','gd','#inbox')}${ACT(mine.filter(o=>o.status==='rejected').length,'فرص مرفوضة تحتاج تعديلاً','bad','#my-opps')}${ACT(mine.filter(o=>o.status==='pending').length,'فرص قيد مراجعة الإدارة','bl','#my-opps')}${ACT(S.prof&&S.prof.about?0:1,'اكتب نبذتك ليعرفك المستثمرون','or','#profile')}</section>
 <div class="stats">${stat('list','فرص منشورة',mine.filter(o=>o.status==='published').length)}${stat('eye','إجمالي المشاهدات',mine.reduce((a,o)=>a+o.views,0))}${stat('mail','طلبات جديدة',r.filter(i=>i.status==='جديد').length,1)}${stat('clock','بانتظار المراجعة',mine.filter(o=>o.status==='pending').length)}</div>
 <div class="two"><div class="box"><div class="sh" style="margin-bottom:14px"><h3 style="margin:0">أحدث طلبات الاهتمام</h3><a class="more" href="#inbox">عرض الكل ←</a></div>
  <div class="list">${r.length?r.slice(0,3).map(i=>inqItem(i,1)).join(''):'<p style="color:var(--mut)">لا توجد طلبات بعد.</p>'}</div></div>
 <div class="box"><h3>فرصي</h3><div class="list">${mine.length?mine.slice(0,4).map(o=>`<div class="item"><div class="main"><h4><a href="#opp-${o.id}">${esc(o.title)}</a></h4><div class="meta"><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span><span>${o.views} مشاهدة</span></div></div></div>`).join(''):'<p style="color:var(--mut)">لم تضف أي فرصة بعد.</p>'}</div><a class="btn o s" href="#my-opps" style="width:100%;margin-top:12px">كل فرصي</a></div></div></div>`;
}
async function myOpps(){
 const mine=await myOppsData();
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>فرصي</h1><p>كل فرصك وحالتها. أي تعديل على الفرصة يعيدها للمراجعة.</p></section><div style="margin-top:20px" class="list">
 ${mine.length?mine.map(o=>`<div class="item"><span class="ico">${ic(o.type)}</span><div class="main"><h4><a href="#opp-${o.id}">${esc(o.title)}</a></h4><div class="meta"><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span><span>${o.views} مشاهدة · ${fmt(o.created_at)}</span></div>${o.status==='rejected'&&o.reject_note?`<p style="margin-top:6px">سبب الرفض: ${esc(o.reject_note)}</p>`:''}</div>
  <div class="acts"><button class="btn o s" data-edit="${o.id}">تعديل</button>${o.status==='published'?`<button class="btn o s" data-st="${o.id}|paused">إيقاف مؤقت</button>`:o.status==='paused'?`<button class="btn p s" data-st="${o.id}|published">إعادة النشر</button>`:''}${['published','paused'].includes(o.status)?`<button class="btn o s" data-st="${o.id}|closed">إغلاق</button>`:''}</div></div>`).join(''):empty('لم تضف أي فرصة بعد','<a class="btn p s" href="#publish" style="margin-top:10px">أضف فرصة</a>')}
 </div></div>`;
}
async function inbox(){
 const r=await recvData();
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>الطلبات الواردة</h1><p>من يهتم بفرصك. عند قبولك تظهر له البيانات المقيدة وطريقة التواصل التي كتبتها.</p></section><div class="list" style="margin-top:20px">${r.length?r.map(i=>inqItem(i,1)).join(''):empty('لا توجد طلبات بعد','ستظهر هنا عندما يهتم أحد بفرصك.')}</div></div>`;
}
const NEEDS=['شريك','ممول أو مستثمر','مقدم خدمة'];
const W0=()=>({step:1,id:null,conv:false,need:null,lf:0,title:'',type:'شراكة',sector:SECTORS[0],city:CITIES[0],stage:STAGES[3],summary:'',details:'',info:'',contact:''});
let W=W0();
async function startEdit(id){
 const [{data:o},{data:p}]=await Promise.all([sb.from('afandi_opps').select('*').eq('id',id).single(),sb.from('afandi_opp_private').select('*').eq('opp_id',id).maybeSingle()]);
 W={...W0(),...o,step:1,id:o.id,info:(p&&p.info)||'',contact:(p&&p.contact)||''};W.details=W.details||'';
 if(location.hash==='#publish')publish();else location.hash='publish';
}
function publish(){
 const names=['نوع الفرصة','التفاصيل','البيانات المقيدة والإرسال'];
 let body='';
 if(W.step===1)body=`<h2 style="margin:0 0 4px">ما نوع فرصتك؟</h2><p style="color:var(--mut);margin:0 0 16px">اختر الأقرب لما تعرضه.</p>
  <div class="opts">${TYPES.map(t=>`<button type="button" class="opt ${W.type===t.k?'on':''}" data-wt="${esc(t.k)}"><span class="ico">${IC[t.i]}</span><b>${esc(t.l||t.k)}</b></button>`).join('')}</div>
  ${W.type==='مشروع منزلي'?`<label class="l">ماذا تحتاج أسرتك؟</label><div class="chips" style="margin-bottom:12px">${NEEDS.map(n=>`<button type="button" class="${W.need===n?'on':''}" data-wn="${esc(n)}">${esc(n)}</button>`).join('')}</div>`:''}
  <div class="g2"><div><label class="l" for="wS">القطاع</label><select id="wS">${SECTORS.map(x=>`<option ${W.sector===x?'selected':''}>${x}</option>`).join('')}</select></div>
  <div><label class="l" for="wC">المدينة</label><select id="wC">${CITIES.map(x=>`<option ${W.city===x?'selected':''}>${x}</option>`).join('')}</select></div></div>
  <label class="l" for="wG">المرحلة الحالية</label><select id="wG">${STAGES.map(x=>`<option ${W.stage===x?'selected':''}>${x}</option>`).join('')}</select>
  <label class="l" for="wL">الشكل القانوني</label><select id="wL">${LF.map((x,i)=>`<option value="${i}" ${W.lf===i?'selected':''}>${x}</option>`).join('')}</select>
  <div class="hint">لا يقبل الأفندي الشركات المساهمة ولا المساهمة المبسطة.</div>
  ${needConv(W.lf,W.type)?`<div class="note" style="margin-top:14px"><b style="color:var(--ink)">شرط للمؤسسات الفردية والعمل الحر</b><br>المؤسسة الفردية والعمل الحر لا يقبلان دخول شريك، لذلك يلزم الموافقة على تأسيس شركة عند دخول شريك أو مستثمر. لا يلزم هذا الشرط في البيع الكامل.<label class="check" style="margin-top:10px"><input type="checkbox" id="wConv" ${W.conv?'checked':''}> أوافق على تأسيس شركة (ذات مسؤولية محدودة مثلاً) عند دخول شريك أو مستثمر.</label></div>`:''}`;
 if(W.step===2)body=`<h2 style="margin:0 0 4px">صف فرصتك</h2><p style="color:var(--mut);margin:0 0 6px">ما تكتبه هنا يراه الجميع. لا تضع أرقاماً مالية أو بيانات تواصل؛ مكانها الخطوة التالية.</p>
  <label class="l" for="wT">عنوان الفرصة</label><input id="wT" maxlength="150" value="${esc(W.title)}" placeholder="مثال: مصنع قائم يبحث عن شريك توزيع"><div class="hint" id="hT"></div>
  <label class="l" for="wM">ملخص عام</label><textarea id="wM" maxlength="500" placeholder="جملتان تعرّف بالفرصة وما تبحث عنه...">${esc(W.summary)}</textarea><div class="hint" id="hM"></div>
  <label class="l" for="wD">تفاصيل إضافية <small style="font-weight:400;color:var(--mut)">(اختياري)</small></label><textarea id="wD" maxlength="3000">${esc(W.details)}</textarea>`;
 if(W.step===3)body=`<h2 style="margin:0 0 4px">البيانات المقيدة</h2><p style="color:var(--mut);margin:0 0 6px">لا يراها إلا من تقبل طلب اهتمامه، والمشرف.</p>
  <label class="l" for="wI">معلومات مالية أو تفاصيل خاصة <small style="font-weight:400;color:var(--mut)">(اختياري)</small></label><textarea id="wI" maxlength="3000" placeholder="مثال: الإيرادات التقريبية، المطلوب من الشريك، قيمة البيع المتوقعة...">${esc(W.info)}</textarea>
  <label class="l" for="wN">طريقة التواصل معك</label><input id="wN" maxlength="200" value="${esc(W.contact)}" placeholder="جوال أو بريد">
  <div class="facts" style="margin:18px 0 0"><div class="fact"><small>النوع</small><b>${esc(W.type)}</b></div><div class="fact"><small>القطاع</small><b>${esc(W.sector)}</b></div><div class="fact"><small>المدينة</small><b>${esc(W.city)}</b></div><div class="fact"><small>الشكل القانوني</small><b>${esc(LF[W.lf])}</b></div></div>
  <label class="check"><input type="checkbox" id="wOk"> أقرّ بأن المعلومات صحيحة وأنني مخوّل بنشرها، وأن المنصة ليست طرفاً في أي صفقة.</label>`;
 const pv=()=>card({id:0,title:W.title||'عنوان فرصتك يظهر هنا',type:W.type,city:W.city,sector:W.sector,stage:W.stage,lf:W.lf,summary:W.summary||'الملخص العام يظهر هنا كما سيراه الزوار.'}).replace('data-go="opp-0"','');
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>${W.id?'تعديل فرصة':'أضف فرصة'}</h1><p>${W.id?'بعد الحفظ تعود الفرصة للمراجعة قبل ظهورها.':'ثلاث خطوات قصيرة، ثم يراجعها فريق المنصة قبل النشر.'}</p></section>
 <div class="wiz"><div class="box">
  <div class="prog">${names.map((n,i)=>`<div class="${i+1===W.step?'on':i+1<W.step?'dn':''}"><span></span><small>${i+1}. ${n}</small></div>`).join('')}</div>
  <form id="wF">${body}
  <div class="wnav">${W.step>1?`<button type="button" class="btn o" id="wBack">${IC.next} السابق</button>`:'<span></span>'}
  <button class="btn p" type="submit">${W.step<3?'التالي '+IC.arrow:'إرسال للمراجعة'}</button></div></form></div>
  <div class="prev"><small>معاينة البطاقة كما ستظهر للزوار</small><div id="pv">${pv()}</div></div></div></div>`;
 if(W.step===1){document.querySelectorAll('[data-wt]').forEach(b=>b.onclick=()=>{W.type=b.dataset.wt;if(W.type!=='مشروع منزلي')W.need=null;publish()});document.querySelectorAll('[data-wn]').forEach(b=>b.onclick=()=>{W.need=b.dataset.wn;publish()});$('#wS').onchange=e=>{W.sector=e.target.value;publish()};$('#wC').onchange=e=>{W.city=e.target.value;publish()};$('#wG').onchange=e=>{W.stage=e.target.value;publish()};$('#wL').onchange=e=>{W.lf=+e.target.value;publish()};const wc=$('#wConv');if(wc)wc.onchange=e=>{W.conv=e.target.checked}}
 if(W.step===2){const chk=()=>{$('#hT').textContent=W.title.trim().length>=5?'✓ مناسب':'5 أحرف على الأقل';$('#hM').textContent=W.summary.trim().length>=20?`✓ ${W.summary.length}/500`:`${W.summary.trim().length}/20 حرفاً على الأقل`};
  $('#wT').oninput=e=>{W.title=e.target.value;chk();$('#pv').innerHTML=pv()};$('#wM').oninput=e=>{W.summary=e.target.value;chk();$('#pv').innerHTML=pv()};$('#wD').oninput=e=>{W.details=e.target.value};chk()}
 if(W.step===3){$('#wI').oninput=e=>{W.info=e.target.value};$('#wN').oninput=e=>{W.contact=e.target.value}}
 const bk=$('#wBack');if(bk)bk.onclick=()=>{W.step--;publish()};
 $('#wF').onsubmit=async e=>{e.preventDefault();
  if(W.step===1&&W.type==='مشروع منزلي'&&!W.need)return toast('اختر ما تحتاجه أسرتك: شريك أو ممول أو مقدم خدمة');
  if(W.step===1&&needConv(W.lf,W.type)&&!W.conv)return toast('يلزم الموافقة على تأسيس شركة عند دخول شريك');
  if(W.step===2&&(W.title.trim().length<5||W.summary.trim().length<20))return toast('أكمل العنوان والملخص أولاً');
  if(W.step<3){W.step++;publish();window.scrollTo(0,0);return}
  if(!$('#wOk').checked)return toast('يلزم الإقرار قبل الإرسال');
  const b=e.submitter;busy(b,1);
  const row={need:W.type==='مشروع منزلي'?W.need:null,title:W.title.trim(),type:W.type,sector:W.sector,city:W.city,stage:W.stage,lf:W.lf,conv:needConv(W.lf,W.type)?W.conv:false,summary:W.summary.trim(),details:W.details.trim()||null};
  let id=W.id,error;
  if(id)({error}=await sb.from('afandi_opps').update(row).eq('id',id));
  else{const r=await sb.from('afandi_opps').insert(row).select('id').single();error=r.error;id=r.data&&r.data.id}
  if(!error){const r=await sb.from('afandi_opp_private').upsert({opp_id:id,info:W.info.trim()||null,contact:W.contact.trim()||null});error=r.error}
  busy(b,0);
  if(error)return toast(msgOf(error));
  pushEv('opp_submit',id);
  W=W0();toast('أُرسلت الفرصة للمراجعة، وستظهر بعد اعتمادها');location.hash='my-opps'};
}

/* ===== المستثمر ===== */
const reqItem=i=>`<div class="item"><span class="ico">${ic(i.opp&&i.opp.type)}</span><div class="main"><h4><a href="#opp-${i.opp_id}">${esc(i.opp&&i.opp.title)}</a></h4><div class="meta"><span class="badge ${INQ[i.status]}">${esc(i.status)}</span><span>${esc(i.kind||'')} · ${fmt(i.created_at)}</span></div></div>${i.status==='مقبول للتواصل'?`<a class="btn okb s" href="#opp-${i.opp_id}">${IC.lock} عرض البيانات وطريقة التواصل</a>`:''}</div>`;
async function myReqData(){const {data}=await sb.from('afandi_inquiries').select('*,opp:afandi_opps(title,type)').eq('investor',S.user.id).order('created_at',{ascending:false});return data||[]}
async function invHome(){
 const [p,rq]=await Promise.all([pubOpps(),myReqData()]);
 app.innerHTML=`<div class="wrap">
 <section class="xtop" style="margin-top:26px"><div><span>${TODAY()}</span><h1>${GREET()}، ${esc(myName())}</h1><p>أحدث الفرص في السوق وحالة طلباتك</p></div><div class="xqa"><a class="btn g" href="#explore">${IC.search} اكتشف الفرص</a><a class="btn w" href="#profile">ملفي ونبذتي</a></div></section>
 ${!(S.prof&&S.prof.about)?`<div class="box" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border:1px solid var(--gold)"><div><b>أكمل نبذتك واكتب ما تبحث عنه</b><p style="margin:4px 0 0;color:var(--mut)">شراكة بالمال أو بالمجهود، أو شراء منشأة، أو دعم الأسر المنتجة. يراها أصحاب الفرص فيعرضون عليك ما يناسبك.</p></div><a class="btn p" href="#profile">اكتب نبذتك</a></div>`:''}
 ${await pushCard()}<section class="xacts">${ACT(rq.filter(i=>i.status==='مقبول للتواصل').length,'أصحاب فرص قبلوا تواصلك','ok','#requests')}${ACT(rq.filter(i=>i.status==='جديد'||i.status==='قيد التواصل').length,'طلبات أرسلتها بانتظار الرد','bl','#requests')}${ACT(S.fav.size,'فرص في مفضلتك','gd','#saved')}${ACT(p.filter(o=>new Date(o.created_at)>Date.now()-7*864e5).length,'فرص جديدة هذا الأسبوع','or','#explore')}</section>
 <div class="stats">${stat('star','فرص منشورة',p.length)}${stat('heart','في المفضلة',S.fav.size)}${stat('mail','طلبات أرسلتها',rq.length)}${stat('check','قُبل التواصل',rq.filter(i=>i.status==='مقبول للتواصل').length,1)}</div>
 ${rq.length?`<div class="sh"><div><h2>حالة طلباتك</h2></div><a class="more" href="#requests">عرض الكل ←</a></div><div class="list" style="margin-bottom:30px">${rq.slice(0,3).map(reqItem).join('')}</div>`:''}
 <div class="sh"><div><h2>أحدث الفرص</h2></div><a class="more" href="#explore">كل الفرص ←</a></div>
 <div class="cards">${p.length?p.slice(0,9).map(card).join(''):`<div style="grid-column:1/-1">${empty('لا توجد فرص منشورة بعد')}</div>`}</div></div>`;
}
async function saved(){
 const ids=[...S.fav];let f=[];
 if(ids.length){const {data}=await sb.from('afandi_opps').select('*').in('id',ids);f=data||[]}
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>المفضلة</h1><p>الفرص التي حفظتها لتعود إليها.</p></section><div class="cards" style="margin-top:20px">${f.length?f.map(card).join(''):`<div style="grid-column:1/-1">${empty('قائمة المفضلة فارغة','اضغط على القلب في أي فرصة لحفظها هنا.')}</div>`}</div></div>`;
}
async function requests(){
 const rq=await myReqData();
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>طلباتي</h1><p>طلبات الاهتمام التي أرسلتها وحالة كل طلب.</p></section><div class="list" style="margin-top:20px">${rq.length?rq.map(reqItem).join(''):empty('لم ترسل أي طلب بعد','<a class="btn p s" href="#explore" style="margin-top:10px">اكتشف الفرص</a>')}</div></div>`;
}

/* ===== النبذة واهتمامات المستثمر ===== */
const SEEK=['شراكة بالمال','شراكة بالمجهود والخبرة','شراء منشأة قائمة','تمويل مشروع ناشئ','دعم الأسر المنتجة','تقديم خدمات للمنشآت'];
const openM=h=>{$('#mbox').innerHTML=h;$('#modal').classList.add('on')};
const tags=a=>(a||[]).map(x=>`<span class="badge">${esc(x)}</span>`).join('');
const pick=(name,list,sel)=>`<div class="chips" data-pick="${name}" style="margin-bottom:6px">${list.map(x=>`<button type="button" class="${(sel||[]).includes(x)?'on':''}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
async function profilePage(){
 const p=S.prof||{},inv=(p.roles||[S.role]).includes('investor');
 app.innerHTML=`<div class="wrap" style="max-width:760px"><section class="phead"><h1>ملفي ونبذتي</h1><p>${inv?'عرّف بنفسك وبما تبحث عنه، ليجدك أصحاب الفرص المناسبة ويعرضوا عليك فرصهم.':'عرّف بنفسك وبمنشأتك، فتظهر نبذتك للمستثمرين عند عرض فرصتك عليهم.'}</p></section>
 <form class="box" id="pF" style="margin-top:16px">
  <label class="l" for="pN">الاسم</label><input id="pN" required maxlength="80" value="${esc(p.full_name||'')}">
  <label class="l" for="pO">${inv?'الجهة (اختياري)':'اسم المنشأة أو المشروع'}</label><input id="pO" maxlength="100" value="${esc(p.org_name||'')}">
  <label class="l" for="pC">المدينة</label><select id="pC"><option value="">اختر</option>${CITIES.map(c=>`<option ${p.city===c?'selected':''}>${c}</option>`).join('')}</select>
  <label class="l" for="pP">الجوال (لا يظهر إلا بعد قبول التواصل)</label><input id="pP" dir="ltr" maxlength="20" value="${esc(p.phone||'')}">
  <label class="l" for="pA">النبذة</label><textarea id="pA" maxlength="800" rows="5" placeholder="${inv?'مثال: رجل أعمال في قطاع الأغذية، أبحث عن شراكة بالمجهود والخبرة في مطاعم بالرياض، ويمكنني التمويل الجزئي.':'مثال: مطعم قائم في جدة منذ 2020، نبحث عن شريك يساعدنا في التوسع لفرع ثانٍ.'}">${esc(p.about||'')}</textarea>
  ${inv?`<label class="l">ما الذي تبحث عنه؟</label>${pick('seeking',SEEK,p.seeking)}
  <label class="l">القطاعات التي تهمك</label>${pick('sectors',SECTORS,p.sectors)}
  <label class="l">المدن التي تهمك</label>${pick('cities',CITIES,p.cities)}
  <label class="check" style="margin-top:14px"><input type="checkbox" id="pL" ${p.listed!==false?'checked':''}> اظهر نبذتي واهتماماتي لأصحاب الفرص ليعرضوا عليّ فرصهم (دون اسم جوالي أو بريدي)</label>`:''}
  <div class="wnav"><a class="btn o" href="#home">رجوع</a><button class="btn p">حفظ</button></div></form></div>`;
 document.querySelectorAll('[data-pick] button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 const got=n=>[...document.querySelectorAll(`[data-pick="${n}"] button.on`)].map(b=>b.dataset.v);
 $('#pF').onsubmit=async e=>{e.preventDefault();
  const row={full_name:$('#pN').value.trim(),org_name:$('#pO').value.trim()||null,city:$('#pC').value||null,phone:$('#pP').value.trim()||null,about:$('#pA').value.trim()||null};
  if(inv){row.seeking=got('seeking');row.sectors=got('sectors');row.cities=got('cities');row.listed=$('#pL').checked}
  const {error}=await sb.from('afandi_profiles').update(row).eq('id',S.user.id);if(error)return toast(msgOf(error));
  await boot();toast('حُفظت نبذتك');location.hash='home'};
}
async function investorsPage(){
 const [{data:I,error},{data:mine}]=await Promise.all([sb.rpc('afandi_investors'),sb.from('afandi_opps').select('id,title,status').eq('owner',S.user.id)]);
 if(error)throw error;
 const opps=(mine||[]).filter(o=>o.status==='published');
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>مستثمرون وشركاء</h1><p>مستثمرون كتبوا ما يبحثون عنه. اعرض فرصتك على من يناسبك، وتظهر بيانات التواصل بعد أن يبدي اهتمامه.</p></section>
 <div class="cards" style="margin-top:18px">${(I||[]).length?I.map(v=>`<article class="card"><div class="ctop"><span class="ico gd">${IC.star}</span><div><div class="ctype">${esc(v.org||'مستثمر')}</div><div class="ccity">${esc(v.city||'')}</div></div></div><h4>${esc(v.name||'مستثمر')}</h4><p>${esc(v.about||'')}</p>
  <div class="meta" style="flex-wrap:wrap;gap:6px">${tags(v.seeking)}</div>${(v.sectors||[]).length?`<small style="color:var(--mut);display:block;margin-top:8px">القطاعات: ${esc(v.sectors.join('، '))}</small>`:''}${(v.cities||[]).length?`<small style="color:var(--mut);display:block">المدن: ${esc(v.cities.join('، '))}</small>`:''}
  <div class="cfoot"><button class="btn p s" data-pitch="${v.id}" data-pn="${esc(v.name||'')}">اعرض فرصتك</button></div></article>`).join(''):`<div style="grid-column:1/-1">${empty('لا يوجد مستثمرون كتبوا نبذتهم بعد','سيظهرون هنا عندما يكملون ملفاتهم.')}</div>`}</div></div>`;
 document.querySelectorAll('[data-pitch]').forEach(b=>b.onclick=()=>{
  if(!opps.length)return toast('انشر فرصتك أولاً، ثم اعرضها على المستثمرين');
  openM(`<h3>اعرض فرصتك على ${esc(b.dataset.pn)}</h3><form id="ptF"><label class="l" for="ptO">الفرصة</label><select id="ptO">${opps.map(o=>`<option value="${o.id}">${esc(o.title)}</option>`).join('')}</select>
  <label class="l" for="ptM">رسالتك</label><textarea id="ptM" required minlength="5" maxlength="1000" placeholder="لماذا تناسبه فرصتك؟ وما الذي تحتاجه منه؟"></textarea>
  <div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn p">إرسال</button></div></form>`);
  $('#ptF').onsubmit=async e=>{e.preventDefault();const {data:_n,error}=await sb.from('afandi_pitches').insert({investor:b.dataset.pitch,opp_id:+$('#ptO').value,msg:$('#ptM').value.trim()}).select('id').single();if(!error&&_n)pushEv('pitch_new',_n.id);
   if(error)return toast(/duplicate|unique/.test(error.message)?'سبق أن عرضت هذه الفرصة عليه':msgOf(error));closeModal();toast('أُرسل العرض، وستصلك بيانات التواصل إن أبدى اهتمامه');location.hash='pitches'}});
}
async function pitchesPage(){
 const {data,error}=await sb.rpc('afandi_my_pitches');if(error)throw error;
 const L=data||[],inv=S.role==='investor';
 app.innerHTML=`<div class="wrap"><section class="phead"><h1>${inv?'عروض واردة من أصحاب الفرص':'عروضي على المستثمرين'}</h1><p>${inv?'أصحاب فرص رأوا نبذتك وعرضوا عليك فرصهم. أبدِ اهتمامك لتظهر بيانات التواصل للطرفين.':'تظهر بيانات تواصل المستثمر هنا عندما يبدي اهتمامه.'}</p></section>
 <div class="list" style="margin-top:18px">${L.length?L.map(t=>`<div class="item"><span class="ico ${t.status==='مهتم'?'gd':''}">${IC.mail}</span><div class="main"><h4>${t.opp_id?`<a href="#opp-${t.opp_id}">${esc(t.opp_title||'فرصة')}</a>`:'فرصة'}</h4><p>${esc(t.msg)}</p>
  <div class="meta"><span>${inv?'من':'إلى'}: ${esc(t.other_name||'')}${t.other_org?' — '+esc(t.other_org):''}</span><span class="badge ${t.status==='مهتم'?'gd':''}">${esc(t.status)}</span><span>${fmt(t.created_at)}</span></div>
  ${t.other_about?`<p style="color:var(--mut);font-size:13.5px;margin-top:6px">${esc(t.other_about)}</p>`:''}<div id="ct${t.id}"></div></div>
  ${inv&&t.status==='جديد'?`<div class="acts"><button class="btn p s" data-pt="${t.id}|مهتم">مهتم</button><button class="btn o s" data-pt="${t.id}|غير مهتم">غير مهتم</button></div>`:''}</div>`).join(''):empty(inv?'لا توجد عروض بعد':'لم تعرض فرصك على أحد بعد',inv?'أكمل نبذتك واهتماماتك من «ملفي» ليجدك أصحاب الفرص.':'<a class="btn p s" href="#investors" style="margin-top:10px">تصفح المستثمرين</a>')}</div></div>`;
 for(const t of L.filter(x=>x.status==='مهتم')){const {data:c}=await sb.rpc('afandi_pitch_contact',{p_id:t.id});if(c){const el=$('#ct'+t.id);if(el)el.innerHTML=`<div class="badge v" style="margin-top:8px;display:inline-flex;gap:10px">${esc(c.name||'')} · <span dir="ltr">${esc(c.phone||'')}</span> · <span dir="ltr">${esc(c.email||'')}</span></div>`}}
 document.querySelectorAll('[data-pt]').forEach(b=>b.onclick=async()=>{const [id,st]=b.dataset.pt.split('|');const {error}=await sb.from('afandi_pitches').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast(st==='مهتم'?'ظهرت بيانات التواصل للطرفين':'تم');pitchesPage()});
}

/* ===== المشرف ===== */
let CNT={p:0,r:0,i:0};
async function counts(){const [a,b,c]=await Promise.all([sb.from('afandi_opps').select('id',{count:'exact',head:true}).eq('status','pending'),sb.from('afandi_reports').select('id',{count:'exact',head:true}).eq('status','open'),sb.from('afandi_incub').select('id',{count:'exact',head:true}).eq('status','pending')]);CNT={p:a.count||0,r:b.count||0,i:c.count||0}}
const alay=(k,h)=>{app.innerHTML=`<div class="wrap alay"><aside class="aside"><div class="ttl">لوحة الإدارة</div>${[['home','نظرة عامة','grid',0],['review','مراجعة الفرص','clock',CNT.p],['members','المسجلون','building',0],['reports','البلاغات','flag',CNT.r],['incubation','الحاضنة','rocket',CNT.i],['explore','عرض السوق','search',0]].map(([h,l,i,n])=>`<a href="#${h}" class="${k===h?'on':''}">${IC[i]}${l}${n?`<span class="cnt">${n}</span>`:''}</a>`).join('')}</aside><div>${h}</div></div>`};
const revItem=o=>`<div class="item"><span class="ico">${ic(o.type)}</span><div class="main"><h4><a href="#opp-${o.id}">${esc(o.title)}</a></h4><p>${esc(o.summary)}</p><div class="meta"><span class="badge gd">${esc(TL(o.type))}</span><span class="badge">${esc(LF[o.lf])}</span>${needConv(o.lf,o.type)?'<span class="badge v">موافق على التحول لشركة</span>':''}<span>${esc(o.city)} · ${fmt(o.created_at)}</span></div></div><div class="acts"><button class="btn okb s" data-ok="${o.id}">${IC.check} اعتماد ونشر</button><button class="btn badb s" data-no="${o.id}">رفض</button></div></div>`;
const TODAY=()=>new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long'});
const GREET=()=>new Date().getHours()<12?'صباح الخير':'مساء الخير';
const AGO=d=>{const m=Math.round((Date.now()-new Date(d))/6e4);return m<60?`قبل ${Math.max(1,m)} د`:m<1440?`قبل ${Math.round(m/60)} س`:`قبل ${Math.round(m/1440)} يوم`};
const ACT=(n,t,c,href)=>`<a class="xa ${c} ${n?'':'zero'}" href="${href}"><b>${n}</b><span>${t}</span></a>`;
async function adminHome(){
 await counts();
 const safe=q=>Promise.resolve(q).then(r=>r||{}).catch(()=>({}));
 const [{data:opps},{data:inqs},{data:mem}]=await Promise.all([
  safe(sb.from('afandi_opps').select('id,title,type,status,views,city,created_at').order('created_at',{ascending:false}).limit(500)),
  safe(sb.from('afandi_inquiries').select('id,status,created_at,kind,opp:afandi_opps(id,title)').order('created_at',{ascending:false}).limit(300)),
  safe(sb.rpc('afandi_admin_members'))]);
 const O=opps||[],I=inqs||[],M=mem||[];
 const pub=O.filter(o=>o.status==='published'),wk=Date.now()-7*864e5;
 const newM=M.filter(m=>new Date(m.at)>wk).length,newI=I.filter(i=>new Date(i.created_at)>wk).length;
 const stale=I.filter(i=>i.status==='جديد'&&new Date(i.created_at)<Date.now()-3*864e5);
 const inv=M.filter(m=>m.role==='investor'||m.role==='both').length,own=M.filter(m=>m.role==='owner'||m.role==='both').length;
 const byT=TYPES.map(t=>[t.l||t.k,O.filter(o=>o.type===t.k&&o.status==='published').length]).filter(x=>x[1]),tmax=Math.max(1,...byT.map(x=>x[1]));
 const feed=[...O.slice(0,8).map(o=>({at:o.created_at,t:'فرصة جديدة',d:o.title,h:'#opp-'+o.id,b:ST[o.status]})),...I.slice(0,8).map(i=>({at:i.created_at,t:'طلب اهتمام',d:i.opp&&i.opp.title,h:i.opp?'#opp-'+i.opp.id:'#review',b:[i.status,INQ[i.status]||'']})),...M.slice().sort((a,b)=>new Date(b.at)-new Date(a.at)).slice(0,6).map(m=>({at:m.at,t:'تسجيل عضو',d:m.name+(m.org?' · '+m.org:''),h:'#members',b:null}))].sort((a,b)=>new Date(b.at)-new Date(a.at)).slice(0,9);
 const todo=CNT.p+CNT.r+CNT.i+stale.length;
 alay('home',`<section class="xtop"><div><span>${TODAY()}</span><h1>${GREET()}، ${esc(myName().split(' ')[0])}</h1><p>${todo?`لديك <b>${todo}</b> ${todo===1?'أمر يحتاج':'أمور تحتاج'} قرارك`:'لا شيء معلّق الآن، السوق يعمل بسلاسة'}</p></div>
  <div class="xqa"><a class="btn g" href="#review">مراجعة الفرص</a><a class="btn w" href="#members">المسجلون</a></div></section>
 ${await pushCard()}<section class="xacts">${ACT(CNT.p,'فرص تنتظر المراجعة قبل النشر','gd','#review')}${ACT(CNT.r,'بلاغات مفتوحة على فرص','bad','#reports')}${ACT(CNT.i,'طلبات احتضان قيد التقييم','bl','#incubation')}${ACT(stale.length,'طلبات اهتمام لم يرد عليها أصحابها منذ 3 أيام','or','#members')}</section>
 <section class="xk"><div class="xkk lead"><small>فرص منشورة</small><b>${pub.length}</b><span>${pub.reduce((a,o)=>a+(o.views||0),0).toLocaleString('en')} مشاهدة إجمالية</span></div>
  <div class="xkk"><small>الأعضاء</small><b>${M.length}</b><span>${own} صاحب فرصة · ${inv} مستثمر</span></div>
  <div class="xkk"><small>طلبات الاهتمام</small><b>${I.length}</b><span>${I.filter(i=>i.status==='مقبول للتواصل').length} قُبل للتواصل</span></div>
  <div class="xkk"><small>هذا الأسبوع</small><b>+${newM}</b><span>عضو جديد · ${newI} طلب اهتمام</span></div></section>
 <div class="xtwo"><section class="box"><div class="sh" style="margin:0 0 12px"><h3 style="margin:0">الفرص المنشورة حسب النوع</h3><a class="more" href="#explore">السوق ←</a></div>
   ${byT.length?`<div class="xbars">${byT.sort((a,b)=>b[1]-a[1]).map(([l,n])=>`<div><span>${esc(l)}</span><i><em style="width:${n/tmax*100}%"></em></i><b>${n}</b></div>`).join('')}</div>`:empty('لا فرص منشورة بعد')}</section>
  <section class="box"><h3 style="margin:0 0 8px">آخر النشاط</h3>${feed.length?`<ul class="xfeed">${feed.map(f=>`<li><a href="${f.h}"><b>${f.t}</b>${f.b?` <span class="badge ${f.b[1]}">${esc(f.b[0])}</span>`:''}<span>${esc(f.d||'')}</span></a><small>${AGO(f.at)}</small></li>`).join('')}</ul>`:empty('لا يوجد نشاط بعد')}</section></div>`);
}
async function review(){
 await counts();
 const [{data:pend},{data:done}]=await Promise.all([sb.from('afandi_opps').select('*').eq('status','pending').order('created_at'),sb.from('afandi_opps').select('*').neq('status','pending').order('created_at',{ascending:false}).limit(15)]);
 alay('review',`<section class="phead" style="padding-top:0"><h1>مراجعة الفرص</h1><p>لا تُنشر أي فرصة إلا بعد اعتمادك.</p></section>
 <div class="list" style="margin:16px 0 30px">${(pend||[]).length?pend.map(revItem).join(''):empty('لا توجد فرص بانتظار المراجعة','كل شيء محدّث.')}</div>
 <div class="box"><h3>آخر الفرص</h3><div style="overflow-x:auto"><table><thead><tr><th>الفرصة</th><th>الحالة</th><th>المشاهدات</th></tr></thead><tbody>${(done||[]).map(o=>`<tr><td><a href="#opp-${o.id}">${esc(o.title)}</a></td><td><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span></td><td>${o.views}</td></tr>`).join('')}</tbody></table></div></div>`);
}
async function members(){
 await counts();
 const {data,error}=await sb.rpc('afandi_admin_members');
 if(error)throw error;
 const M=(data||[]).slice().sort((a,b)=>new Date(b.at)-new Date(a.at));
 const RL={owner:'صاحب فرصة',investor:'مستثمر',both:'صاحب فرصة ومستثمر'};
 let f='all',q='';
 const wa=p=>{const d=String(p||'').replace(/\D/g,'').replace(/^00/,'').replace(/^0(?=5)/,'966');return d?`https://wa.me/${d}`:''};
 const draw=()=>{const t=q.trim();let r=f==='all'?M:M.filter(m=>m.role===f||(f!=='both'&&m.role==='both'));
  if(t)r=r.filter(m=>[m.name,m.org,m.city,m.phone,m.email,m.about,...(m.opps||[]).map(o=>o.title)].some(v=>String(v||'').includes(t)));
  $('#mlist').innerHTML=r.length?r.map(m=>`<div class="xr">
   <div class="xr-id"><span class="av ${m.role==='investor'?'investor':'owner'}">${esc((m.name||'؟').trim()[0]||'؟')}</span><div><b>${esc(m.name||'—')}</b><small>${esc(RL[m.role]||m.role)}${m.org?' · '+esc(m.org):''}${m.city?' · '+esc(m.city):''}</small></div></div>
   <div class="xr-ab">${m.about?`<p>${esc(m.about)}</p>`:'<p class="mut">لم يكتب نبذة</p>'}${(m.seeking||[]).length?`<div class="xr-tags">${m.seeking.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}</div>
   <div class="xr-op">${(m.opps||[]).length?m.opps.slice(0,3).map(o=>`<a href="#opp-${o.id}">${esc(o.title)} <span class="badge ${ST[o.status]?ST[o.status][1]:''}">${ST[o.status]?ST[o.status][0]:esc(o.status)}</span></a>`).join('')+(m.opps.length>3?`<small>و${m.opps.length-3} غيرها</small>`:''):`<small class="mut">${m.inq?m.inq+' طلب اهتمام أرسله':'لم ينشر فرصاً'}</small>`}</div>
   <div class="xr-ct">${m.phone?`<a href="tel:${esc(m.phone)}" dir="ltr">${esc(m.phone)}</a><a href="${wa(m.phone)}" target="_blank" rel="noopener">واتساب</a>`:''}${m.email?`<a href="mailto:${esc(m.email)}">بريد</a>`:''}<small>سجّل ${fmt(m.at)}</small></div></div>`).join(''):empty(t?'لا نتائج لهذا البحث':'لا يوجد أعضاء في هذا التصنيف');};
 const n=k=>k==='all'?M.length:M.filter(m=>m.role===k||(k!=='both'&&m.role==='both')).length;
 alay('members',`<section class="phead" style="padding-top:0"><h1>المسجلون</h1><p>كل من سجّل في الأفندي، وما يبحث عنه، وما نشره، وطرق التواصل معه.</p></section>
 <section class="xk" style="margin-top:14px"><div class="xkk lead"><small>إجمالي الأعضاء</small><b>${M.length}</b><span>${M.filter(m=>new Date(m.at)>Date.now()-7*864e5).length} هذا الأسبوع</span></div><div class="xkk"><small>أصحاب فرص</small><b>${n('owner')}</b><span>${M.filter(m=>(m.opps||[]).length).length} نشروا فرصاً</span></div><div class="xkk"><small>مستثمرون</small><b>${n('investor')}</b><span>${M.filter(m=>(m.role==='investor'||m.role==='both')&&m.about).length} كتبوا ما يبحثون عنه</span></div><div class="xkk"><small>بدون نبذة</small><b>${M.filter(m=>!m.about).length}</b><span>يستحقون تذكيراً</span></div></section>
 <div class="xbar"><input id="mq" type="search" placeholder="ابحث بالاسم أو المنشأة أو المدينة أو الجوال أو عنوان الفرصة"></div>
 <div class="tabs xtabs">${[['all','الكل'],['owner','أصحاب الفرص'],['investor','المستثمرون'],['both','الدوران معاً']].map(([k,l])=>`<button data-mf="${k}" class="${f===k?'on':''}">${l} <span>${n(k)}</span></button>`).join('')}</div>
 <div class="xrs" id="mlist"></div>`);
 draw();
 $('#mq').oninput=e=>{q=e.target.value;draw()};
 app.querySelectorAll('[data-mf]').forEach(b=>b.onclick=()=>{f=b.dataset.mf;app.querySelectorAll('[data-mf]').forEach(x=>x.classList.toggle('on',x===b));draw()});
}
async function reports(){
 await counts();
 const {data}=await sb.from('afandi_reports').select('*,opp:afandi_opps(id,title,status)').order('created_at',{ascending:false}).limit(100);
 const R=data||[];
 alay('reports',`<section class="phead" style="padding-top:0"><h1>البلاغات</h1><p>بلاغات المستخدمين عن الفرص.</p></section>
 <div class="list" style="margin-top:16px">${R.length?R.map(r=>`<div class="item"><span class="ico gd">${IC.flag}</span><div class="main"><h4>على: <a href="#opp-${r.opp_id}">${esc(r.opp&&r.opp.title)}</a></h4><p>${esc(r.reason)}</p><div class="meta"><span class="badge ${r.status==='open'?'gd':''}">${r.status==='open'?'مفتوح':'مغلق'}</span><span>${fmt(r.created_at)}</span></div></div>${r.status==='open'?`<div class="acts"><button class="btn badb s" data-rhide="${r.id}|${r.opp_id}">إيقاف الفرصة</button><button class="btn o s" data-rdis="${r.id}">إغلاق البلاغ</button></div>`:''}</div>`).join(''):empty('لا توجد بلاغات')}</div>`);
}
function rejectModal(id){
 $('#mbox').innerHTML=`<h3>رفض الفرصة</h3><form id="rjF"><label class="l" for="rjN">السبب (يظهر لصاحب الفرصة)</label><textarea id="rjN" required maxlength="500"></textarea><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn badb" type="submit">رفض</button></div></form>`;
 $('#modal').classList.add('on');
 $('#rjF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('afandi_opps').update({status:'rejected',reject_note:$('#rjN').value.trim()}).eq('id',id);if(error)return toast(msgOf(error));pushEv('opp_review',id);closeModal();toast('رُفضت الفرصة');route()};
}


/* ===== الحاضنة ===== */
const PH=['القبول والتهيئة','الإرشاد وبناء النموذج','الجاهزية للعرض','العرض على المستثمرين'];
const INS={pending:['قيد التقييم','gd'],accepted:['محتضَن','v'],rejected:['معتذر عنه','bad'],graduated:['تخرّج','bl']};
const SERV=[['grid','إرشاد متخصص','جلسات عن بعد مع مرشدين في الإدارة والمالية والتقنية.'],['list','برامج وورش افتراضية','لبناء نموذج العمل والتحقق من السوق.'],['star','الجاهزية للعرض','تجهيز الملف التعريفي وعرض المشروع أمام المستثمرين.'],['hand','ربط بالمستثمرين والشركاء','عرض المشاريع الجاهزة على مستثمري الأفندي.'],['tools','خدمات شركاء','محاسبة وقانون وتأسيس عبر مقدمي خدمات معتمدين.'],['shield','بلا مقر','الحاضنة افتراضية بالكامل، تعمل معك من أي مدينة.']];
async function incubator(partner){
 let mine=[];
 const PB=partner?`<div class="box" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;border:1px solid var(--gold);margin:0 0 18px"><span class="ico gd">${IC.hand}</span><div style="flex:1;min-width:240px"><b style="font-size:18px">بالشراكة مع ${partner}</b><p style="margin:4px 0 0;color:var(--mut)">طلبات الاحتضان في الأفندي تُحال إلى ${partner}، الحاضنة والمسرّعة المرخّصة من الهيئة العامة للمنشآت الصغيرة والمتوسطة، والمشاريع المتخرّجة تعود إلى سوق الأفندي لتلتقي بالمستثمرين.</p></div></div>`:'';
 if(S.user&&S.role!=='admin'){const {data}=await sb.from('afandi_incub').select('*').eq('applicant',S.user.id).order('created_at',{ascending:false});mine=data||[]}
 app.innerHTML=`<div class="wrap"><section class="hero" style="padding-bottom:30px"><div class="hgrid"><div><span class="badge gd">${partner?'حاضنة أعمال شريكة':'حاضنة أعمال افتراضية'}</span>
  <h1 style="font-size:clamp(32px,4.4vw,52px);margin:14px 0 10px">${partner?'الاحتضان في الأفندي':'حاضنة الأفندي'}</h1>${PB}
  <p class="lead">${partner?'إرشاد، وبرامج، وجاهزية للعرض، حضورياً أو عن بعد، ثم ربط مباشر بالمستثمرين والشركاء في سوق الأفندي.':'نحتضن المشاريع الناشئة والمنزلية عن بعد: إرشاد، وبرامج، وجاهزية للعرض، ثم ربط مباشر بالمستثمرين والشركاء في سوق الأفندي.'}</p>
  <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn g" data-apply="1">قدّم على الاحتضان</button></div></div>
  <div class="panel"><h3>رحلة المحتضَن</h3>${PH.map((x,i)=>`<div class="mini" style="cursor:default"><span class="ico gd" style="font-weight:700">${i+1}</span><span style="flex:1"><b>${x}</b></span></div>`).join('')}</div></div></section>
 ${mine.length?`<div class="sh"><div><h2>طلباتي في الحاضنة</h2></div></div><div class="list" style="margin-bottom:30px">${mine.map(a=>`<div class="item"><span class="ico gd">${IC.rocket}</span><div class="main"><h4>${esc(a.name)}</h4><div class="meta"><span class="badge ${INS[a.status][1]}">${INS[a.status][0]}</span>${a.status==='accepted'?`<span class="badge bl">المرحلة ${a.phase+1} من 4: ${PH[a.phase]}</span>`:''}<span>${fmt(a.created_at)}</span></div>${a.mentor?`<p style="margin-top:6px">المرشد: ${esc(a.mentor)}</p>`:''}${a.next_step?`<p>الخطوة التالية: ${esc(a.next_step)}</p>`:''}${a.admin_note?`<p>ملاحظة الحاضنة: ${esc(a.admin_note)}</p>`:''}</div></div>`).join('')}</div>`:''}
 <div class="sh"><div><h2>ماذا تقدم الحاضنة؟</h2><p>${partner?'حضورياً أو عن بعد.':'خدمات افتراضية بالكامل.'}</p></div></div>
 <div class="cards">${SERV.map(([i,t,d])=>`<div class="box" style="margin:0"><span class="ico">${IC[i]}</span><b style="display:block;margin:12px 0 4px">${t}</b><p style="margin:0;color:var(--mut);font-size:14px">${d}</p></div>`).join('')}</div>
 <p class="note" style="margin-top:30px">تستقبل الحاضنة الشركات ذات المسؤولية المحدودة والمؤسسات الفردية وشركات التوصية البسيطة والتضامن والمشاريع غير المسجلة بعد، ولا تستقبل الشركات المساهمة. الأفندي لا يتلقى أموالاً ولا ينفّذ صفقات، وأي عرض لحصص أو استثمار يخضع لأنظمة الجهات المختصة.</p></div>`;
}
function applyModal(){
 if(!S.user){toast('سجّل الدخول أولاً للتقديم على الحاضنة');location.hash='login';return}
 if(S.role==='admin')return toast('أنت مشرف — الطلبات تصلك في لوحة الحاضنة');
 $('#mbox').innerHTML=`<h3>طلب الانضمام إلى الحاضنة</h3><p style="color:var(--mut);font-size:14px;margin:0 0 6px">يقيّم فريق الحاضنة طلبك، ويصلك الرد في صفحة الحاضنة.</p>
 <form id="apF"><label class="l" for="aN">اسم المشروع</label><input id="aN" required minlength="3" maxlength="120">
 <div class="g2"><div><label class="l" for="aS">القطاع</label><select id="aS">${SECTORS.map(x=>`<option>${x}</option>`).join('')}</select></div><div><label class="l" for="aG">المرحلة</label><select id="aG">${STAGES.map(x=>`<option>${x}</option>`).join('')}</select></div></div>
 <label class="l" for="aL">الشكل القانوني</label><select id="aL">${LF.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select>
 <label class="check" id="aCw" style="display:none"><input type="checkbox" id="aC"> أوافق على تأسيس شركة عند دخول شريك أو مستثمر خلال الاحتضان.</label>
 <label class="l" for="aD">ماذا تحتاج من الحاضنة؟</label><textarea id="aD" required minlength="5" maxlength="1000" placeholder="إرشاد، شريك، جاهزية للعرض، ربط بمستثمرين..."></textarea>
 <label class="check"><input type="checkbox" required> أوافق على مشاركة بيانات المشروع مع فريق الحاضنة لتقييم الطلب.</label>
 <div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn p" type="submit">إرسال الطلب</button></div></form>`;
 $('#modal').classList.add('on');$('#aN').focus();
 const tg=()=>{const on=IND.includes(+$('#aL').value);$('#aCw').style.display=on?'flex':'none';$('#aC').required=on};$('#aL').onchange=tg;tg();
 $('#apF').onsubmit=async e=>{e.preventDefault();const b=e.submitter;busy(b,1);
  const {data:_n,error}=await sb.from('afandi_incub').insert({name:$('#aN').value.trim(),sector:$('#aS').value,stage:$('#aG').value,lf:+$('#aL').value,conv:$('#aC').checked,need:$('#aD').value.trim()}).select('id').single();busy(b,0);if(!error&&_n)pushEv('incub_new',_n.id);
  if(error)return toast(msgOf(error));closeModal();toast('وصل طلبك إلى فريق الحاضنة');if(location.hash==='#incubator')route();else location.hash='incubator'};
}
async function incubation(){
 await counts();
 const {data}=await sb.from('afandi_incub').select('*').order('created_at',{ascending:false});const A=data||[];
 const pend=A.filter(a=>a.status==='pending'),coh=A.filter(a=>a.status==='accepted');
 alay('incubation',`<section class="phead" style="padding-top:0"><h1>الحاضنة</h1><p>طلبات الاحتضان ومتابعة المحتضَنين.</p></section>
 <div class="stats" style="margin-top:16px">${stat('mail','طلبات جديدة',pend.length,1)}${stat('rocket','محتضَنون',coh.length)}${stat('star','جاهزون للعرض',coh.filter(c=>c.phase>=2).length)}${stat('check','تخرّجوا',A.filter(a=>a.status==='graduated').length)}</div>
 <div class="sh"><h2 style="font-size:22px">طلبات جديدة</h2></div>
 <div class="list">${pend.length?pend.map(a=>`<div class="item"><span class="ico gd">${IC.rocket}</span><div class="main"><h4>${esc(a.name)}</h4><p style="white-space:pre-line">${esc(a.need)}</p><div class="meta"><span class="badge">${esc(a.sector)}</span><span class="badge">${esc(LF[a.lf])}</span><span>${esc(a.stage)} · ${fmt(a.created_at)}</span></div></div><div class="acts"><button class="btn okb s" data-iok="${a.id}">${IC.check} قبول</button><button class="btn badb s" data-ino="${a.id}">اعتذار</button></div></div>`).join(''):empty('لا توجد طلبات جديدة')}</div>
 <div class="sh" style="margin-top:30px"><h2 style="font-size:22px">المحتضَنون</h2></div>
 <div class="list">${coh.length?coh.map(c=>`<div class="item"><span class="ico">${IC.rocket}</span><div class="main"><h4>${esc(c.name)}</h4><div class="meta"><span class="badge bl">المرحلة ${c.phase+1} من 4: ${PH[c.phase]}</span><span>المرشد: ${esc(c.mentor||'لم يُحدَّد')}</span></div><p style="margin-top:6px">التالي: ${esc(c.next_step||'—')}</p></div><div class="acts"><button class="btn o s" data-iedit="${c.id}">تحديث المتابعة</button>${c.phase<3?`<button class="btn p s" data-iadv="${c.id}|${c.phase+1}">المرحلة التالية</button>`:`<button class="btn okb s" data-igrad="${c.id}">تخرّج</button>`}</div></div>`).join(''):empty('لا يوجد محتضَنون بعد')}</div>`);
}
function incEditModal(id){
 sb.from('afandi_incub').select('*').eq('id',id).single().then(({data:a})=>{
 $('#mbox').innerHTML=`<h3>متابعة: ${esc(a.name)}</h3><form id="ieF"><label class="l" for="eM">المرشد</label><input id="eM" maxlength="120" value="${esc(a.mentor||'')}"><label class="l" for="eN">الخطوة التالية</label><input id="eN" maxlength="200" value="${esc(a.next_step||'')}"><label class="l" for="eX">ملاحظة تظهر لصاحب المشروع</label><textarea id="eX" maxlength="1000">${esc(a.admin_note||'')}</textarea><div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn p" type="submit">حفظ</button></div></form>`;
 $('#modal').classList.add('on');
 $('#ieF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('afandi_incub').update({mentor:$('#eM').value.trim()||null,next_step:$('#eN').value.trim()||null,admin_note:$('#eX').value.trim()||null}).eq('id',id);if(error)return toast(msgOf(error));closeModal();toast('حُفظت المتابعة');route()}})}

/* ===== التنقل ===== */
const NAV={
 guest:[['home','الرئيسية','home'],['explore','اكتشف الفرص','search'],['rukn','ركن الأسر','home'],['incubator','الحاضنة','rocket'],['login','الدخول','login']],
 owner:[['home','لوحتي','building'],['my-opps','فرصي','list'],['inbox','الطلبات الواردة','mail'],['investors','المستثمرون','star'],['publish','أضف فرصة','plus'],['incubator','الحاضنة','rocket']],
 investor:[['home','لوحتي','star'],['explore','اكتشف الفرص','search'],['pitches','عروض واردة','mail'],['profile','ملفي','list'],['saved','المفضلة','heart'],['requests','طلباتي','mail'],['incubator','الحاضنة','rocket']],
 admin:[['home','لوحة الإدارة','grid'],['review','المراجعة','clock'],['members','المسجلون','building'],['incubation','الحاضنة','rocket'],['reports','البلاغات','flag'],['explore','السوق','search']],
 new:[['home','إكمال الملف','home'],['explore','اكتشف الفرص','search']]
};
const PAGES={guest:{home:landing},owner:{home:ownerHome,'my-opps':myOpps,inbox,publish,investors:investorsPage,pitches:pitchesPage,profile:profilePage},investor:{home:invHome,saved,requests,pitches:pitchesPage,profile:profilePage},admin:{home:adminHome,review,members,reports,incubation},new:{home:completeProfile}};
const LABEL={owner:'صاحب منشأة',investor:'مستثمر',admin:'إدارة الأفندي',new:'حساب جديد'};
function chrome(h){
 const R=S.role,items=NAV[R];
 document.body.classList.toggle('in',R!=='guest');document.body.dataset.role=R;
 $('#links').innerHTML=items.filter(x=>x[0]!=='login').map(([k,l])=>`<a href="#${k}" class="${h===k?'on':''}">${l}</a>`).join('');
 {const pri={admin:['home','review','members','explore'],owner:['home','my-opps','inbox','publish'],investor:['home','explore','requests','saved'],guest:['home','explore','rukn','incubator'],new:['home','explore']}[R]||items.map(x=>x[0]);
 const main=pri.map(k=>items.find(x=>x[0]===k)).filter(Boolean),rest=items.filter(x=>!pri.includes(x[0]));
 const cnt=k=>R==='admin'?({review:CNT.p,reports:CNT.r,incubation:CNT.i}[k]||0):0;
 const restOn=rest.some(x=>x[0]===h);
 $('#bnav').innerHTML=main.map(([k,l,i])=>`<a href="#${k}" class="${h===k?'on':''}">${IC[i]}${l}${cnt(k)?`<em>${cnt(k)}</em>`:''}</a>`).join('')
  +(rest.length?`<button type="button" id="bmore" class="${restOn?'on':''}">${IC.grid}المزيد${rest.some(x=>cnt(x[0]))?'<em></em>':''}</button>`:'');
 let sh=$('#bsheet'); if(!sh){sh=document.createElement('div');sh.id='bsheet';document.body.appendChild(sh);}
 sh.className='';sh.innerHTML=`<div class="bs-in"><div class="bs-h"><b>المزيد</b><button type="button" data-bsx aria-label="إغلاق">✕</button></div>${rest.map(([k,l,i])=>`<a href="#${k}" class="${h===k?'on':''}">${IC[i]}<span>${l}</span>${cnt(k)?`<em>${cnt(k)}</em>`:''}</a>`).join('')}</div>`;
 const bm=$('#bmore'); if(bm) bm.onclick=()=>sh.classList.add('on');
 sh.onclick=e=>{ if(e.target===sh||e.target.closest('[data-bsx]')||e.target.closest('a')) sh.classList.remove('on'); };}
 $('#hright').innerHTML=R==='guest'?`<a class="btn w s" href="#login">دخول</a><a class="btn g s" href="#signup">حساب جديد</a>`:
  `<div class="uchip" id="uchip" tabindex="0"><span><b>${esc(myName())}</b><small>${LABEL[R]}</small></span><span class="av ${R==='new'?'investor':R}">${esc(myName()[0]||'')}</span>
  <div class="umenu" id="umenu"><div style="padding:8px 12px 10px;border-bottom:1px solid var(--line);margin-bottom:6px;font-size:13px;color:var(--mut);direction:ltr;text-align:right">${esc(S.user.email)}</div>${S.prof&&(S.prof.roles||[]).length>1?`<button data-mode="${S.role==='owner'?'investor':'owner'}">⇄ التبديل إلى ${S.role==='owner'?'مستثمر':'صاحب فرصة'}</button>`:''}${S.prof&&(S.prof.roles||[]).length===1&&(S.role==='owner'||S.role==='investor')?`<button data-addrole="${S.role==='owner'?'investor':'owner'}">+ ${S.role==='owner'?'أضف دور مستثمر':'أضف دور صاحب فرصة'}</button>`:''}${S.role==='owner'||S.role==='investor'?`<a href="#profile">ملفي ونبذتي</a>`:''}${S.role==='owner'?`<a href="#pitches">عروضي على المستثمرين</a>`:''}
  <a href="#notify">الإشعارات</a><button data-act="apps">${IC.apps} منصات إتقان</button><button data-act="out" style="color:var(--bad)">${IC.out} تسجيل الخروج</button></div></div>`;
}
const ROLE_OF={investors:'owner',profile:'owner',pitches:'owner','my-opps':'owner',inbox:'owner',publish:'owner',saved:'investor',requests:'investor',review:'admin',reports:'admin',incubation:'admin'};
async function route(){
 const h=location.hash.slice(1)||'home';
 chrome(h);closeModal();
 const R=S.role;
 try{
  if(h.startsWith('opp-'))await detail(+h.slice(4));
  else if(h==='explore')await explore();
  else if(h==='incubator')await incubator();
  else if(h==='rukn')await ruknPage();
  else if(h==='incubator-jovia')await incubator('جوفيا');
  else if(h==='notify'&&R!=='guest')await notifyPage();
  else if(['login','signup','forgot','reset'].includes(h))authPage(h);
  else if(PAGES[R][h])await PAGES[R][h]();
  else if(ROLE_OF[h]&&R==='guest')authPage('login');
  else if(ROLE_OF[h])app.innerHTML=`<div class="wrap"><div class="gate box"><span class="ico" style="margin:0 auto 12px">${IC.lock}</span><h2 style="margin:0 0 6px">هذه الصفحة ليست لحسابك</h2><p style="color:var(--mut)">كل دور في الأفندي يرى ما يخصه فقط.</p><a class="btn n" href="#home">لوحتي</a></div></div>`;
  else await PAGES[R].home();
 }catch(e){console.error(e);app.innerHTML=`<div class="wrap band">${empty('تعذّر التحميل','تحقق من الاتصال ثم حدّث الصفحة.')}</div>`}
 if(!h.startsWith('opp-'))window.scrollTo(0,0);
}
const goExplore=()=>{location.hash==='#explore'?route():location.hash='explore'};
document.addEventListener('click',async e=>{
 const T=s=>e.target.closest(s);
 const um=$('#umenu');
 if(T('#uchip')&&!T('#umenu')){um.classList.toggle('on');return}
 if(um&&!T('#umenu'))um.classList.remove('on');
 if(T('[data-close]')||e.target.id==='modal'){closeModal();return}
 let x;
 if(x=T('[data-mode]')){const {error}=await sb.rpc('afandi_set_mode',{p_role:x.dataset.mode});if(error)return toast(msgOf(error));await boot();toast(x.dataset.mode==='owner'?'أنت الآن بصفة صاحب فرصة':'أنت الآن بصفة مستثمر');location.hash='home';route();return}
 if(x=T('[data-addrole]')){if(!confirm(x.dataset.addrole==='owner'?'تفعيل حسابك كصاحب فرصة أيضاً لتعرض فرصك؟':'تفعيل حسابك كمستثمر أيضاً لتتصفح الفرص وتستقبل العروض؟'))return;const {error}=await sb.rpc('afandi_add_role',{p_role:x.dataset.addrole});if(error)return toast(msgOf(error));await boot();toast('فُعّل الدور الجديد، ويمكنك التبديل بين الدورين من قائمة اسمك');location.hash='home';route();return}
 if(x=T('[data-act]')){if(x.dataset.act==='out'){await sb.auth.signOut();await boot();location.hash='home';route()}else location.href='https://portal.itqanbs.sa/';return}
 if(x=T('[data-fav]')){e.stopPropagation();const id=+x.dataset.fav,on=S.fav.has(id);
  const {error}=on?await sb.from('afandi_favs').delete().eq('opp_id',id).eq('user_id',S.user.id):await sb.from('afandi_favs').insert({opp_id:id});
  if(error)return toast(msgOf(error));on?S.fav.delete(id):S.fav.add(id);toast(on?'أُزيلت من المفضلة':'حُفظت في المفضلة');route();return}
 if(x=T('[data-apply]')){applyModal();return}
 if(x=T('[data-iok]')){const {error}=await sb.from('afandi_incub').update({status:'accepted',next_step:'جلسة تعارف وتحديد الأهداف'}).eq('id',x.dataset.iok);if(error)return toast(msgOf(error));toast('قُبل المشروع في الحاضنة');route();return}
 if(x=T('[data-ino]')){const {error}=await sb.from('afandi_incub').update({status:'rejected'}).eq('id',x.dataset.ino);if(error)return toast(msgOf(error));toast('سُجّل الاعتذار');route();return}
 if(x=T('[data-iadv]')){const [id,ph]=x.dataset.iadv.split('|');const {error}=await sb.from('afandi_incub').update({phase:+ph,next_step:['','ورشة بناء نموذج العمل','تجهيز عرض المشروع','لقاء المستثمرين'][+ph]}).eq('id',id);if(error)return toast(msgOf(error));toast('انتقل المشروع إلى: '+PH[+ph]);route();return}
 if(x=T('[data-igrad]')){const {error}=await sb.from('afandi_incub').update({status:'graduated'}).eq('id',x.dataset.igrad);if(error)return toast(msgOf(error));toast('تخرّج المشروع من الحاضنة');route();return}
 if(x=T('[data-iedit]')){incEditModal(+x.dataset.iedit);return}
 if(x=T('[data-edit]')){startEdit(+x.dataset.edit);return}
 if(x=T('[data-st]')){const [id,st]=x.dataset.st.split('|');const {error}=await sb.from('afandi_opps').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast({paused:'أُوقفت الفرصة مؤقتاً',published:'أُعيد نشر الفرصة',closed:'أُغلقت الفرصة'}[st]);route();return}
 if(x=T('[data-ist]')){const [id,st]=x.dataset.ist.split('|');const {error}=await sb.from('afandi_inquiries').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));pushEv('inq_status',+id);toast(st==='مقبول للتواصل'?'قُبل التواصل — تظهر الآن بياناتك المقيدة للمهتم':'سُجّل اعتذارك');route();return}
 if(x=T('[data-ok]')){const {error}=await sb.from('afandi_opps').update({status:'published',reject_note:null}).eq('id',x.dataset.ok);if(error)return toast(msgOf(error));pushEv('opp_review',+x.dataset.ok);toast('اعتُمدت الفرصة ونُشرت');route();return}
 if(x=T('[data-no]')){rejectModal(x.dataset.no);return}
 if(x=T('[data-hide]')){const {error}=await sb.from('afandi_opps').update({status:'paused'}).eq('id',x.dataset.hide);if(error)return toast(msgOf(error));if(S.role==='admin')pushEv('opp_review',+x.dataset.hide);toast('أُوقفت الفرصة');route();return}
 if(x=T('[data-rhide]')){const [rid,oid]=x.dataset.rhide.split('|');await sb.from('afandi_opps').update({status:'paused'}).eq('id',oid);pushEv('opp_review',+oid);await sb.from('afandi_reports').update({status:'closed'}).eq('id',rid);toast('أُوقفت الفرصة وأُغلق البلاغ');route();return}
 if(x=T('[data-rdis]')){await sb.from('afandi_reports').update({status:'closed'}).eq('id',x.dataset.rdis);toast('أُغلق البلاغ');route();return}
 if(x=T('[data-go]')){location.hash=x.dataset.go;return}
 if(x=T('[data-type]')){if(x.dataset.type==='مشروع منزلي'&&S.role!=='investor'){location.hash='rukn';return}F={q:'',type:x.dataset.type,city:'',sec:'',lf:'',sort:'new'};goExplore();return}
 if(x=T('[data-city]')){F={q:'',type:'',city:x.dataset.city,sec:'',lf:'',sort:'new'};goExplore();return}
});
document.addEventListener('submit',e=>{if(e.target.id==='hs'){e.preventDefault();F={q:$('#hq').value,type:'',city:'',sec:'',lf:'',sort:'new'};goExplore()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-go]'))e.target.click();if(e.key==='Escape')closeModal()});
window.addEventListener('hashchange',route);
async function boot(){await loadMe()}
sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY'){location.hash='reset'}});
(async()=>{
 // روابط الاستعادة القديمة كانت بصيغة #reset#access_token فلا تقرؤها المكتبة تلقائياً
 if(OLDHASH&&OLDHASH.get('access_token')){try{await sb.auth.setSession({access_token:OLDHASH.get('access_token'),refresh_token:OLDHASH.get('refresh_token')})}catch(e){}}
 await boot();
 if(RECOVERY||OLDHASH){history.replaceState(null,'',location.pathname+(S.user?'#reset':'#forgot'));if(!S.user)setTimeout(()=>toast('انتهت صلاحية الرابط أو استُخدم من قبل. اطلب رابطاً جديداً'),400)}
 route()})();

// تنظيف حقول البريد من الرموز الخفية (تأتي عند النسخ من واتساب أو الجوال) والمسافات
(function(){var bad=/[\s­؜​-‏‪-‮⁠-⁩﻿]/g;
function clean(el){if(el&&el.type==='email'&&bad.test(el.value)){var v=el.value.replace(bad,'');el.value=v;}bad.lastIndex=0;}
document.addEventListener('input',function(e){clean(e.target)},true);
document.addEventListener('paste',function(e){var t=e.target;if(t&&t.type==='email')setTimeout(function(){clean(t)},0)},true);
document.addEventListener('submit',function(e){e.target.querySelectorAll&&e.target.querySelectorAll('input[type=email]').forEach(clean)},true);
})();

/* ---------- التثبيت كتطبيق ---------- */
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if('serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;showInstall();});
addEventListener('appinstalled',()=>{deferredInstall=null;$('#inst')?.remove();toast('تم تثبيت الأفندي على جهازك');});
function showInstall(){
 if(isStandalone()||$('#inst'))return;
 try{if(Date.now()-(+localStorage.getItem('instHide')||0)<7*864e5)return}catch(e){}
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
 if(!deferredInstall&&!ios)return;
 const d=document.createElement('div');d.id='inst';
 d.innerHTML=`<img src="/assets/icon-192.png" alt=""><div><b>ثبّت الأفندي على جوالك</b><span>${ios?'اضغط زر المشاركة <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> ثم «إضافة إلى الشاشة الرئيسية»':'يفتح أسرع، بملء الشاشة، وتصلك الإشعارات'}</span></div>${ios?'':'<button type="button" data-inst="go">تثبيت</button>'}<button type="button" data-inst="x" aria-label="إغلاق" class="x">✕</button>`;
 document.body.appendChild(d);
 d.onclick=async e=>{const b=e.target.closest('[data-inst]');if(!b)return;
  if(b.dataset.inst==='go'&&deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice.catch(()=>{});deferredInstall=null;}
  try{localStorage.setItem('instHide',Date.now())}catch(e){} d.remove();};
}
setTimeout(showInstall,4000);

/* ---------- إشعارات الجوال ---------- */
const pushEv=(action,id)=>{try{sb.functions.invoke('afandi-push',{body:{action,id}}).catch(()=>{})}catch(e){}};
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const b64u=s=>{const p='='.repeat((4-s.length%4)%4);const b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)))};
async function pushState(){
 if(!pushOK())return /iphone|ipad|ipod/i.test(navigator.userAgent)&&!isStandalone()?'ios-install':'unsupported';
 if(Notification.permission==='denied')return 'denied';
 const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.getSubscription();return sub?'on':'off';
}
async function enablePush(){
 const {data,error}=await sb.functions.invoke('afandi-push',{body:{action:'key'}});
 if(error||!data?.key)throw new Error('خدمة الإشعارات غير متاحة الآن');
 const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('لم يُسمح بالإشعارات من الجهاز');
 const reg=await navigator.serviceWorker.ready;
 const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(data.key)});
 const j=sub.toJSON();
 const {error:e2}=await sb.from('afandi_push').upsert({user_id:S.user.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,user_agent:navigator.userAgent.slice(0,200)},{onConflict:'endpoint'});
 if(e2)throw e2;
}
async function disablePush(){const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.getSubscription();if(sub){await sb.from('afandi_push').delete().eq('endpoint',sub.endpoint);await sub.unsubscribe()}}
const PUSHWHY={owner:'طلبات الاهتمام الجديدة بفرصك، واعتماد فرصك أو ملاحظات الإدارة عليها',investor:'قبول أصحاب الفرص لتواصلك، والعروض التي تُرسل إليك',admin:'الفرص الجديدة للمراجعة، والبلاغات، وطلبات الاحتضان'};
async function pushCard(full){
 if(S.role==='guest'||S.role==='new')return '';
 const st=await Promise.race([pushState(),new Promise(r=>setTimeout(()=>r('unsupported'),1500))]).catch(()=>'unsupported');
 if(st==='unsupported')return full?`<div class="box"><p style="margin:0;color:var(--mut)">هذا المتصفح لا يدعم إشعارات الجوال.</p></div>`:'';
 if(!full&&(st==='on'||(()=>{try{return localStorage.getItem('pushHide')==='1'}catch(e){return false}})()))return '';
 const why=PUSHWHY[S.role]||'';
 const msg={on:`الإشعارات مفعّلة على هذا الجهاز. يصلك فوراً: ${why}.`,off:`فعّل الإشعارات ليصلك على جوالك فوراً: ${why}.`,denied:'الإشعارات محظورة من إعدادات المتصفح لهذا الموقع. اسمح بها من الإعدادات ثم أعد المحاولة.','ios-install':'على الآيفون: ثبّت الأفندي أولاً من زر المشاركة ← «إضافة إلى الشاشة الرئيسية»، ثم افتحه من الأيقونة وفعّل الإشعارات.'}[st];
 const btn=st==='off'?`<button class="btn g s" data-push="on">تفعيل الإشعارات</button>${full?'':'<button class="btn o s" data-push="later">لاحقاً</button>'}`:st==='on'?`<button class="btn o s" data-push="test">إشعار تجريبي</button><button class="btn o s" data-push="off">إيقاف</button>`:'';
 return `<div class="pcard"><span class="ico gd">${IC.mail}</span><div><b>إشعارات الجوال</b><p>${msg}</p></div>${btn?`<div class="pc-b">${btn}</div>`:''}</div>`;
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-push]');if(!b)return;const a=b.dataset.push;
 if(a==='later'){try{localStorage.setItem('pushHide','1')}catch(_){}b.closest('.pcard')?.remove();toast('يمكنك تفعيلها لاحقاً من «الإشعارات» في قائمة حسابك');return}
 b.disabled=true;
 try{if(a==='on'){await enablePush();toast('فُعّلت الإشعارات ✅');pushEv('test');}
  else if(a==='off'){await disablePush();toast('أُوقفت الإشعارات على هذا الجهاز')}
  else if(a==='test'){const {data}=await sb.functions.invoke('afandi-push',{body:{action:'test'}});toast(data?.sent?'أُرسل إشعار تجريبي، تحقق من جوالك':'لم يصل الإشعار، فعّل الإشعارات من جديد')}
  route();}catch(err){toast(err.message||'تعذّر تنفيذ الطلب');b.disabled=false}
});
async function notifyPage(){app.innerHTML=`<div class="wrap"><section class="phead"><h1>الإشعارات</h1><p>تحكّم في تنبيهات هذا الجهاز.</p></section>${await pushCard(true)}</div>`}
