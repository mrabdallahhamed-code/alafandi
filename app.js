'use strict';
const SB_URL='https://fpjaupjwikaaxehcqprk.supabase.co',SB_KEY='sb_publishable_b_EiVWdAwTJDk-IGufOEBw_AzUMObDT',TS_KEY='0x4AAAAAAFRT2YVtaGHaOlpq';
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
 {k:'مشروع منزلي',i:'home',d:'أسر منتجة تبحث عن توسع'},
 {k:'توسع',i:'building',d:'منشآت قائمة تبحث عن نمو'},
 {k:'مقدم خدمات',i:'tools',d:'محاسبة وقانون وتسويق'}
];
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
const WM='<span class="wm"><span class="b">ال</span><span class="n">أفن</span><span class="d">د</span><span class="n">ي</span></span>';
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
 <div class="ctop"><span class="ico">${ic(o.type)}</span><div><div class="ctype">${esc(o.type)}</div><div class="ccity">${esc(o.city)} · ${esc(o.sector)}</div></div></div>
 <h4>${esc(o.title)}</h4><p>${esc(o.summary)}</p>
 <div class="cfoot"><span class="badge">${esc(LF[o.lf]||'')}</span><span>${esc(o.stage)}</span></div></article>`;
const mini=o=>`<div class="mini" data-go="opp-${o.id}"><span class="ico">${ic(o.type)}</span><span style="flex:1"><b>${esc(o.title)}</b><small>${esc(o.type)} · ${esc(o.city)}</small></span></div>`;

/* ===== الواجهة العامة ===== */
async function landing(){
 const p=await pubOpps();
 app.innerHTML=`<section class="hero"><div class="wrap hgrid">
  <div><h1 style="margin:0"><span class="plate">${WM}</span></h1><div class="tagl">سوق الأفندي للفرص والشراكات</div>
   <p class="lead">اكتشف الشركات والمشاريع والفرص التجارية في المملكة، وتواصل مع أصحابها، وافتح آفاقاً جديدة للأعمال والشراكات.</p>
   <form class="hs" id="hs">${IC.search}<input id="hq" placeholder="ابحث عن نشاط، قطاع، أو مدينة..." aria-label="بحث"><button class="btn p">ابحث</button></form>
   <div class="qc"><button data-type="شراكة">ابحث عن شريك</button><button data-type="بيع وتخارج">شركات للبيع</button><button data-type="مشروع منزلي">أسر منتجة</button><button data-city="الرياض">فرص الرياض</button></div></div>
  <div class="panel"><h3>أحدث الفرص</h3>${p.length?p.slice(0,4).map(mini).join(''):'<p style="color:var(--mut);font-size:14px">كن أول من يعرض فرصته في الأفندي.</p>'}
   <a class="btn g" href="${S.role==='owner'?'#publish':'#signup'}" style="width:100%;margin-top:8px">اعرض شركتك أو مشروعك</a></div>
 </div></section>
 <section><div class="wrap tgrid">${TYPES.map(t=>`<button class="type" data-type="${esc(t.k)}"><span class="ico ${t.k==='مشروع منزلي'||t.k==='بيع وتخارج'?'gd':''}">${IC[t.i]}</span><b>${esc(t.k)}</b><small>${p.filter(o=>o.type===t.k).length} فرصة · ${esc(t.d)}</small></button>`).join('')}</div></section>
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
async function explore(){
 app.innerHTML=`<section class="phead"><div class="wrap"><h1>اكتشف الفرص</h1><p>ابحث بين الشركات والمشاريع وفرص الشراكة في المملكة.</p>
  <form class="hs" id="es">${IC.search}<input id="fQ" placeholder="ابحث باسم الفرصة أو النشاط أو المدينة..." value="${esc(F.q)}" aria-label="بحث"></form></div></section>
 <div class="wrap"><div class="fbar">
  <div class="chips" id="chips"><button data-ft="" class="${!F.type?'on':''}">الكل</button>${TYPES.map(t=>`<button data-ft="${esc(t.k)}" class="${F.type===t.k?'on':''}">${esc(t.k)}</button>`).join('')}</div>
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
  <div class="meta" style="margin:0"><span class="badge gd">${esc(o.type)}</span>${o.status!=='published'?`<span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span>`:''}</div>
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
  const {error}=await sb.from('afandi_inquiries').insert({opp_id:o.id,role_label:$('#iR').value,kind:$('#iK').value,msg:$('#iM').value.trim()});busy(b,0);
  if(error)return toast(msgOf(error));
  closeModal();toast('أُرسل طلب الاهتمام إلى صاحب الفرصة');detail(o.id)};
}
function repModal(o){
 $('#mbox').innerHTML=`<h3>الإبلاغ عن الفرصة</h3><p style="color:var(--mut);font-size:14px;margin:0 0 6px">${esc(o.title)}</p>
 <form id="repF"><label class="l" for="rR">سبب البلاغ</label><textarea id="rR" required minlength="5" maxlength="500"></textarea>
 <div class="wnav"><button class="btn o" type="button" data-close>إلغاء</button><button class="btn badb" type="submit">إرسال البلاغ</button></div></form>`;
 $('#modal').classList.add('on');
 $('#repF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('afandi_reports').insert({opp_id:o.id,reason:$('#rR').value.trim()});if(error)return toast(msgOf(error));closeModal();toast('وصل البلاغ إلى فريق المراجعة')};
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
 if(mode==='signup')f=`<form id="aF"><label class="l">أسجل بصفتي</label><div class="roles"><button type="button" class="opt on" data-role="owner"><span class="ico gd">${IC.building}</span><b>صاحب منشأة أو مشروع</b></button><button type="button" class="opt" data-role="investor"><span class="ico">${IC.star}</span><b>مستثمر أو شريك</b></button></div>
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
 document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;document.querySelectorAll('[data-role]').forEach(x=>x.classList.toggle('on',x===b));$('#soL').firstChild.textContent=role==='owner'?'اسم المنشأة أو المشروع ':'جهتك (اختياري) '});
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
    const {error}=await sb.auth.resetPasswordForEmail($('#ae').value.trim(),{redirectTo:location.origin+'/#reset',captchaToken:capTok});capReset();
    if(error)throw error;toast('أرسلنا الرابط إلى بريدك');location.hash='login';
   }else{
    const {error}=await sb.auth.updateUser({password:$('#np').value});if(error)throw error;toast('حُفظت كلمة المرور');await boot();location.hash='home';
   }
  }catch(err){E(msgOf(err))}finally{busy(b,0)}};
}
function completeProfile(){
 app.innerHTML=`<div class="wrap"><div class="auth"><div class="box"><h2 style="margin:0 0 6px">أهلاً بك في الأفندي</h2><p style="color:var(--mut);margin:0">حسابك من منصات إتقان. اختر صفتك لنجهّز لوحتك.</p>
 <form id="cF"><label class="l">أنا</label><div class="roles"><button type="button" class="opt on" data-role="owner"><span class="ico gd">${IC.building}</span><b>صاحب منشأة أو مشروع</b></button><button type="button" class="opt" data-role="investor"><span class="ico">${IC.star}</span><b>مستثمر أو شريك</b></button></div>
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
 <div class="welcome"><span class="av owner">${esc(myName()[0]||'')}</span><div><h1>أهلاً ${esc(myName())}</h1><p>${esc(S.prof.org_name||'لوحة منشأتك')} — تابع فرصك ومن يهتم بها.</p></div>
  <div class="acts"><a class="btn g" href="#publish">${IC.plus} أضف فرصة</a></div></div>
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
const W0=()=>({step:1,id:null,conv:false,lf:0,title:'',type:'شراكة',sector:SECTORS[0],city:CITIES[0],stage:STAGES[3],summary:'',details:'',info:'',contact:''});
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
  <div class="opts">${TYPES.map(t=>`<button type="button" class="opt ${W.type===t.k?'on':''}" data-wt="${esc(t.k)}"><span class="ico">${IC[t.i]}</span><b>${esc(t.k)}</b></button>`).join('')}</div>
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
 if(W.step===1){document.querySelectorAll('[data-wt]').forEach(b=>b.onclick=()=>{W.type=b.dataset.wt;publish()});$('#wS').onchange=e=>{W.sector=e.target.value;publish()};$('#wC').onchange=e=>{W.city=e.target.value;publish()};$('#wG').onchange=e=>{W.stage=e.target.value;publish()};$('#wL').onchange=e=>{W.lf=+e.target.value;publish()};const wc=$('#wConv');if(wc)wc.onchange=e=>{W.conv=e.target.checked}}
 if(W.step===2){const chk=()=>{$('#hT').textContent=W.title.trim().length>=5?'✓ مناسب':'5 أحرف على الأقل';$('#hM').textContent=W.summary.trim().length>=20?`✓ ${W.summary.length}/500`:`${W.summary.trim().length}/20 حرفاً على الأقل`};
  $('#wT').oninput=e=>{W.title=e.target.value;chk();$('#pv').innerHTML=pv()};$('#wM').oninput=e=>{W.summary=e.target.value;chk();$('#pv').innerHTML=pv()};$('#wD').oninput=e=>{W.details=e.target.value};chk()}
 if(W.step===3){$('#wI').oninput=e=>{W.info=e.target.value};$('#wN').oninput=e=>{W.contact=e.target.value}}
 const bk=$('#wBack');if(bk)bk.onclick=()=>{W.step--;publish()};
 $('#wF').onsubmit=async e=>{e.preventDefault();
  if(W.step===1&&needConv(W.lf,W.type)&&!W.conv)return toast('يلزم الموافقة على تأسيس شركة عند دخول شريك');
  if(W.step===2&&(W.title.trim().length<5||W.summary.trim().length<20))return toast('أكمل العنوان والملخص أولاً');
  if(W.step<3){W.step++;publish();window.scrollTo(0,0);return}
  if(!$('#wOk').checked)return toast('يلزم الإقرار قبل الإرسال');
  const b=e.submitter;busy(b,1);
  const row={title:W.title.trim(),type:W.type,sector:W.sector,city:W.city,stage:W.stage,lf:W.lf,conv:needConv(W.lf,W.type)?W.conv:false,summary:W.summary.trim(),details:W.details.trim()||null};
  let id=W.id,error;
  if(id)({error}=await sb.from('afandi_opps').update(row).eq('id',id));
  else{const r=await sb.from('afandi_opps').insert(row).select('id').single();error=r.error;id=r.data&&r.data.id}
  if(!error){const r=await sb.from('afandi_opp_private').upsert({opp_id:id,info:W.info.trim()||null,contact:W.contact.trim()||null});error=r.error}
  busy(b,0);
  if(error)return toast(msgOf(error));
  W=W0();toast('أُرسلت الفرصة للمراجعة، وستظهر بعد اعتمادها');location.hash='my-opps'};
}

/* ===== المستثمر ===== */
const reqItem=i=>`<div class="item"><span class="ico">${ic(i.opp&&i.opp.type)}</span><div class="main"><h4><a href="#opp-${i.opp_id}">${esc(i.opp&&i.opp.title)}</a></h4><div class="meta"><span class="badge ${INQ[i.status]}">${esc(i.status)}</span><span>${esc(i.kind||'')} · ${fmt(i.created_at)}</span></div></div>${i.status==='مقبول للتواصل'?`<a class="btn okb s" href="#opp-${i.opp_id}">${IC.lock} عرض البيانات وطريقة التواصل</a>`:''}</div>`;
async function myReqData(){const {data}=await sb.from('afandi_inquiries').select('*,opp:afandi_opps(title,type)').eq('investor',S.user.id).order('created_at',{ascending:false});return data||[]}
async function invHome(){
 const [p,rq]=await Promise.all([pubOpps(),myReqData()]);
 app.innerHTML=`<div class="wrap">
 <div class="welcome"><span class="av investor">${esc(myName()[0]||'')}</span><div><h1>أهلاً ${esc(myName())}</h1><p>أحدث الفرص في السوق وحالة طلباتك.</p></div><div class="acts"><a class="btn n" href="#explore">${IC.search} اكتشف الفرص</a></div></div>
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

/* ===== المشرف ===== */
let CNT={p:0,r:0,i:0};
async function counts(){const [a,b,c]=await Promise.all([sb.from('afandi_opps').select('id',{count:'exact',head:true}).eq('status','pending'),sb.from('afandi_reports').select('id',{count:'exact',head:true}).eq('status','open'),sb.from('afandi_incub').select('id',{count:'exact',head:true}).eq('status','pending')]);CNT={p:a.count||0,r:b.count||0,i:c.count||0}}
const alay=(k,h)=>{app.innerHTML=`<div class="wrap alay"><aside class="aside"><div class="ttl">لوحة الإدارة</div>${[['home','نظرة عامة','grid',0],['review','مراجعة الفرص','clock',CNT.p],['reports','البلاغات','flag',CNT.r],['incubation','الحاضنة','rocket',CNT.i],['explore','عرض السوق','search',0]].map(([h,l,i,n])=>`<a href="#${h}" class="${k===h?'on':''}">${IC[i]}${l}${n?`<span class="cnt">${n}</span>`:''}</a>`).join('')}</aside><div>${h}</div></div>`};
const revItem=o=>`<div class="item"><span class="ico">${ic(o.type)}</span><div class="main"><h4><a href="#opp-${o.id}">${esc(o.title)}</a></h4><p>${esc(o.summary)}</p><div class="meta"><span class="badge gd">${esc(o.type)}</span><span class="badge">${esc(LF[o.lf])}</span>${needConv(o.lf,o.type)?'<span class="badge v">موافق على التحول لشركة</span>':''}<span>${esc(o.city)} · ${fmt(o.created_at)}</span></div></div><div class="acts"><button class="btn okb s" data-ok="${o.id}">${IC.check} اعتماد ونشر</button><button class="btn badb s" data-no="${o.id}">رفض</button></div></div>`;
async function adminHome(){
 await counts();
 const [{data:pend},{count:pc},{count:ic2},{count:uc}]=await Promise.all([
  sb.from('afandi_opps').select('*').eq('status','pending').order('created_at').limit(3),
  sb.from('afandi_opps').select('id',{count:'exact',head:true}).eq('status','published'),
  sb.from('afandi_inquiries').select('id',{count:'exact',head:true}),
  sb.from('afandi_profiles').select('id',{count:'exact',head:true})]);
 alay('home',`<div class="welcome" style="padding-top:0"><span class="av admin">${IC.shield.replace('<svg','<svg width="28" height="28"')}</span><div><h1>لوحة الإدارة</h1><p>ما يحتاج قرارك اليوم.</p></div></div>
 <div class="stats">${stat('clock','فرص للمراجعة',CNT.p,1)}${stat('flag','بلاغات مفتوحة',CNT.r,1)}${stat('check','فرص منشورة',pc||0)}${stat('mail','طلبات اهتمام',ic2||0)}</div>
 <p style="color:var(--mut);margin-top:-8px">المسجلون: ${uc||0}</p>
 <div class="sh"><h2 style="font-size:22px">بانتظار المراجعة</h2><a class="more" href="#review">الكل ←</a></div><div class="list">${(pend||[]).length?pend.map(revItem).join(''):empty('لا توجد فرص بانتظار المراجعة','كل شيء محدّث.')}</div>`);
}
async function review(){
 await counts();
 const [{data:pend},{data:done}]=await Promise.all([sb.from('afandi_opps').select('*').eq('status','pending').order('created_at'),sb.from('afandi_opps').select('*').neq('status','pending').order('created_at',{ascending:false}).limit(15)]);
 alay('review',`<section class="phead" style="padding-top:0"><h1>مراجعة الفرص</h1><p>لا تُنشر أي فرصة إلا بعد اعتمادك.</p></section>
 <div class="list" style="margin:16px 0 30px">${(pend||[]).length?pend.map(revItem).join(''):empty('لا توجد فرص بانتظار المراجعة','كل شيء محدّث.')}</div>
 <div class="box"><h3>آخر الفرص</h3><div style="overflow-x:auto"><table><thead><tr><th>الفرصة</th><th>الحالة</th><th>المشاهدات</th></tr></thead><tbody>${(done||[]).map(o=>`<tr><td><a href="#opp-${o.id}">${esc(o.title)}</a></td><td><span class="badge ${ST[o.status][1]}">${ST[o.status][0]}</span></td><td>${o.views}</td></tr>`).join('')}</tbody></table></div></div>`);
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
 $('#rjF').onsubmit=async e=>{e.preventDefault();const {error}=await sb.from('afandi_opps').update({status:'rejected',reject_note:$('#rjN').value.trim()}).eq('id',id);if(error)return toast(msgOf(error));closeModal();toast('رُفضت الفرصة');route()};
}


/* ===== الحاضنة ===== */
const PH=['القبول والتهيئة','الإرشاد وبناء النموذج','الجاهزية للعرض','العرض على المستثمرين'];
const INS={pending:['قيد التقييم مع الحاضنة الشريكة','gd'],accepted:['محتضَن','v'],rejected:['معتذر عنه','bad'],graduated:['تخرّج','bl']};
const SERV=[['grid','إرشاد متخصص','جلسات عن بعد مع مرشدين في الإدارة والمالية والتقنية.'],['list','برامج وورش افتراضية','لبناء نموذج العمل والتحقق من السوق.'],['star','الجاهزية للعرض','تجهيز الملف التعريفي وعرض المشروع أمام المستثمرين.'],['hand','ربط بالمستثمرين والشركاء','عرض المشاريع الجاهزة على مستثمري الأفندي.'],['tools','خدمات شركاء','محاسبة وقانون وتأسيس عبر مقدمي خدمات معتمدين.'],['shield','حاضنات مرخّصة','نتعاون مع حاضنات أعمال حاصلة على ترخيص الجهات المختصة، حضورياً أو عن بعد.']];
async function incubator(){
 let mine=[];
 if(S.user&&S.role!=='admin'){const {data}=await sb.from('afandi_incub').select('*').eq('applicant',S.user.id).order('created_at',{ascending:false});mine=data||[]}
 app.innerHTML=`<div class="wrap"><section class="hero" style="padding-bottom:30px"><div class="hgrid"><div><span class="badge gd">بالشراكة مع حاضنات أعمال مرخّصة</span>
  <h1 style="font-size:clamp(32px,4.4vw,52px);margin:14px 0 10px">الاحتضان في الأفندي</h1>
  <p class="lead">الأفندي لا يحتضن المشاريع بنفسه، بل يعمل شريكَ نجاح مع حاضنات أعمال مرخّصة: تقدّم طلبك هنا، فيُحال إلى حاضنة شريكة تتولى الإرشاد والبرامج والجاهزية، ثم يعود مشروعك إلى سوق الأفندي ليلتقي بالمستثمرين والشركاء.</p>
  <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn g" data-apply="1">قدّم على الاحتضان</button><a class="btn w" href="#partners">لديك حاضنة أعمال؟ شاركنا</a></div></div>
  <div class="panel"><h3>رحلة المحتضَن</h3>${PH.map((x,i)=>`<div class="mini" style="cursor:default"><span class="ico gd" style="font-weight:700">${i+1}</span><span style="flex:1"><b>${x}</b></span></div>`).join('')}</div></div></section>
 ${mine.length?`<div class="sh"><div><h2>طلباتي في الحاضنة</h2></div></div><div class="list" style="margin-bottom:30px">${mine.map(a=>`<div class="item"><span class="ico gd">${IC.rocket}</span><div class="main"><h4>${esc(a.name)}</h4><div class="meta"><span class="badge ${INS[a.status][1]}">${INS[a.status][0]}</span>${a.status==='accepted'?`<span class="badge bl">المرحلة ${a.phase+1} من 4: ${PH[a.phase]}</span>`:''}<span>${fmt(a.created_at)}</span></div>${a.mentor?`<p style="margin-top:6px">المرشد: ${esc(a.mentor)}</p>`:''}${a.next_step?`<p>الخطوة التالية: ${esc(a.next_step)}</p>`:''}${a.admin_note?`<p>ملاحظة الحاضنة: ${esc(a.admin_note)}</p>`:''}</div></div>`).join('')}</div>`:''}
 <div class="sh"><div><h2>ماذا تحصل عليه؟</h2><p>الحاضنة الشريكة تحتضن، والأفندي يربطك بالمستثمرين.</p></div></div>
 <div class="cards">${SERV.map(([i,t,d])=>`<div class="box" style="margin:0"><span class="ico">${IC[i]}</span><b style="display:block;margin:12px 0 4px">${t}</b><p style="margin:0;color:var(--mut);font-size:14px">${d}</p></div>`).join('')}</div>
 <p class="note" style="margin-top:30px">تستقبل الحاضنات الشريكة الشركات ذات المسؤولية المحدودة والمؤسسات الفردية وشركات التوصية البسيطة والتضامن والمشاريع غير المسجلة بعد، ولا تستقبل الشركات المساهمة. الأفندي لا يتلقى أموالاً ولا ينفّذ صفقات، وأي عرض لحصص أو استثمار يخضع لأنظمة الجهات المختصة.</p></div>`;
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
  const {error}=await sb.from('afandi_incub').insert({name:$('#aN').value.trim(),sector:$('#aS').value,stage:$('#aG').value,lf:+$('#aL').value,conv:$('#aC').checked,need:$('#aD').value.trim()});busy(b,0);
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

/* ===== شراكة الحاضنات: عرض لأصحاب حاضنات الأعمال، مع لوحة تجريبية ===== */
const DEMO_COH=[
 {n:'منصة توصيل وجبات صحية',s:'الأغذية',ph:3,r:88,inv:4,m:'مرشد مالي'},
 {n:'تطبيق إدارة صيانة المباني',s:'التقنية',ph:2,r:74,inv:2,m:'مرشد تقني'},
 {n:'مشغل خياطة وتصميم عبايات',s:'التجزئة',ph:2,r:69,inv:1,m:'مرشدة تسويق'},
 {n:'مكتب استشارات سلامة مهنية',s:'الخدمات المهنية',ph:1,r:52,inv:0,m:'مرشد إداري'},
 {n:'مطبخ منزلي للحلويات',s:'الأغذية',ph:0,r:35,inv:0,m:'لم يُحدَّد'}];
function partners(){
 const by=[0,1,2,3].map(i=>DEMO_COH.filter(c=>c.ph===i).length);
 const bar=v=>`<div style="height:8px;background:var(--soft);border-radius:6px;overflow:hidden"><div style="width:${v}%;height:100%;background:${v>=70?'var(--ok)':v>=50?'var(--gold)':'var(--blue)'}"></div></div>`;
 app.innerHTML=`<div class="wrap">
 <section class="hero" style="padding-bottom:26px"><div class="hgrid"><div>
  <span class="badge gd">لحاضنات ومسرّعات الأعمال</span>
  <h1 style="font-size:clamp(30px,4.2vw,50px);margin:14px 0 10px">شركاء نجاح: حاضنتك والأفندي</h1>
  <p class="lead">الأفندي لا ينافس الحاضنات، بل يكمّلها: حاضنتك تحتضن، والأفندي يجلب لها المشاريع ويعرض خرّيجيها على المستثمرين. أكبر تحدٍّ لأي حاضنة هو ما بعد الاحتضان: أين يجد المشروع المتخرّج شريكه أو مستثمره؟ الأفندي يعطي حاضنتك مساراً خاصاً بها داخل سوق فيه مستثمرون وأصحاب منشآت يبحثون عن فرص، فتدير محتضَنيك عن بعد، وتعرضهم على المستثمرين بضغطة.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn g" href="#partner-demo">شاهدي اللوحة التجريبية</a><a class="btn w" href="https://wa.me/966569051686?text=${encodeURIComponent('مرحباً، أرغب في الشراكة بين حاضنتنا وسوق الأفندي')}" target="_blank" rel="noopener">تواصلي معنا</a></div></div>
  <div class="panel"><h3>ما تحصل عليه حاضنتك</h3>${[
   ['grid','مسار باسم حاضنتك','صفحة وشعار ومحتضَنون يظهرون تحت اسمك.'],
   ['rocket','إدارة الاحتضان عن بعد','طلبات، ومراحل، ومرشدون، وخطوات تالية لكل مشروع.'],
   ['hand','عرض على المستثمرين','المشروع الجاهز يُنشر فرصةً في السوق ويستقبل اهتمام المستثمرين.'],
   ['building','مشاريع تصلك من السوق','طلبات الاحتضان التي تصل الأفندي تُحال إلى الحاضنات الشريكة.'],
   ['star','تقرير أثر جاهز','أرقام حاضنتك للجهات الداعمة والممولة دون إعداد يدوي.']
  ].map(([i,t,d])=>`<div class="mini" style="cursor:default"><span class="ico">${IC[i]}</span><span style="flex:1"><b>${t}</b><small style="display:block;color:var(--mut)">${d}</small></span></div>`).join('')}</div>
 </div></section>

 <div class="sh"><div><h2>لماذا تشترك حاضنتك مع الأفندي؟</h2></div></div>
 <div class="cards">${[
  ['search','قناة مستثمرين بلا تكلفة تسويق','بدل البحث عن مستثمر لكل مشروع، يصل مشروعك الجاهز إلى المستثمرين المسجّلين في السوق.'],
  ['building','تدفّق مشاريع جديدة','أصحاب المشاريع في الأفندي يكتشفون حاضنتك ويتقدمون لها مباشرة.'],
  ['shield','امتداد لحاضنتك خارج مدينتك','مقرّك يخدم مشاريع مدينتك، والأفندي يفتح لحاضنتك مشاريع ومستثمرين من كل مدن المملكة عن بعد.'],
  ['list','كل شيء موثّق','مراحل كل مشروع، وملاحظات المرشدين، واهتمامات المستثمرين، في سجل واحد.'],
  ['star','يوم عرض افتراضي','دفعة كاملة من مشاريعك تُعرض على المستثمرين في وقت واحد داخل السوق.'],
  ['tools','منظومة إتقان لمحتضَنيك','دراسات الجدوى، والتأسيس، والحوكمة، والأنظمة، والتحصيل، من منصات إتقان بعروض خاصة.']
 ].map(([i,t,d])=>`<div class="box" style="margin:0"><span class="ico">${IC[i]}</span><b style="display:block;margin:12px 0 4px">${t}</b><p style="margin:0;color:var(--mut);font-size:14px">${d}</p></div>`).join('')}</div>

 <section style="margin-top:40px">
 <div class="sh"><div><h2>خدمات إتقان لحاضنتك ومحتضَنيها</h2><p>الأفندي من إتقان لخدمات الأعمال، ومعه منظومة منصات تخدم المشروع في كل مرحلة، بعروض خاصة يُتفق عليها مع كل حاضنة شريكة.</p></div></div>
 <div class="cards">${[
  ['star','متجر إتقان','دراسات الجدوى وخطط العمل والاستشارات الإدارية للمشاريع قبل عرضها على المستثمرين.','https://store.itqanbs.sa'],
  ['building','مبتدأ','تأسيس الشركات وتحويل المؤسسة الفردية إلى شركة عند دخول شريك أو مستثمر.','https://start.itqanbs.sa'],
  ['shield','حوكم','الحوكمة والامتثال وتنظيم مجلس الإدارة والشركاء بعد الاستثمار.','https://hwkm.net'],
  ['grid','محور','نظام ERP سعودي لإدارة الحسابات والعمليات حين يكبر المشروع.','https://itqanbs.sa/mehwar/'],
  ['list','صمّام','متابعة طلبات العملاء وخدمتهم باحترافية من اليوم الأول.','https://simam.itqanbs.sa'],
  ['hand','استرداد','تحصيل مستحقات المشروع المتأخرة عبر مكاتب تحصيل معتمدة.','https://estirdad.itqanbs.sa'],
  ['rocket','ركن','سوق للأسر المنتجة والعمل الحر، لمحتضَني المشاريع المنزلية.','https://rukn.itqanbs.sa']
 ].map(([i,t,d,u])=>`<a class="box" style="margin:0;display:block;color:inherit;text-decoration:none" href="${u}" target="_blank" rel="noopener"><span class="ico">${IC[i]}</span><b style="display:block;margin:12px 0 4px">${t}</b><p style="margin:0;color:var(--mut);font-size:14px">${d}</p></a>`).join('')}</div>
 <p style="color:var(--mut);margin-top:14px">والحاضنة نفسها تستفيد أيضاً: حوكم لتنظيم حوكمتها، وصمّام لمتابعة طلبات روّادها، ومتجر إتقان لدراسات برامجها.</p>
 </section>

 <section id="partner-demo" style="margin-top:40px">
 <div class="sh"><div><h2>لوحة الحاضنة — نسخة تجريبية</h2><p>هكذا ترين دفعتك داخل الأفندي.</p></div><span class="badge gd">بيانات توضيحية للعرض فقط</span></div>
 <div class="stats">${stat('rocket','محتضَنون في الدفعة',DEMO_COH.length)}${stat('star','جاهزون للعرض',DEMO_COH.filter(c=>c.ph>=2).length)}${stat('hand','اهتمامات مستثمرين',DEMO_COH.reduce((a,c)=>a+c.inv,0))}${stat('check','متوسط الجاهزية',Math.round(DEMO_COH.reduce((a,c)=>a+c.r,0)/DEMO_COH.length)+'%')}</div>
 <div class="box"><b style="display:block;margin-bottom:12px">مسار الدفعة</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${PH.map((p,i)=>`<div style="background:var(--soft);border-radius:12px;padding:12px;text-align:center"><b style="font-size:26px;display:block">${by[i]}</b><small style="color:var(--mut)">${p}</small></div>`).join('')}</div></div>
 <div class="list">${DEMO_COH.map(c=>`<div class="item"><span class="ico gd">${IC.rocket}</span><div class="main" style="flex:1;min-width:220px"><h4 style="margin:0 0 6px">${c.n}</h4><div class="meta"><span class="badge">${c.s}</span><span class="badge bl">المرحلة ${c.ph+1} من 4: ${PH[c.ph]}</span><span>المرشد: ${c.m}</span></div></div><div style="width:200px"><small style="color:var(--mut)">الجاهزية للاستثمار ${c.r}%</small>${bar(c.r)}</div><div style="text-align:center;min-width:110px"><b style="font-size:22px">${c.inv}</b><small style="display:block;color:var(--mut)">اهتمام مستثمر</small></div></div>`).join('')}</div>
 <div class="box" style="margin-top:18px"><b>تقرير الأثر الشهري</b><p style="color:var(--mut);margin:6px 0 0">يُولَّد تلقائياً من بيانات الدفعة: عدد المحتضَنين، وتقدّمهم بين المراحل، واهتمامات المستثمرين، والمشاريع التي تحوّلت إلى شراكة أو استثمار. جاهز لتقديمه للجهات الداعمة.</p></div>
 </section>

 <div class="box" style="margin-top:30px;text-align:center"><h2 style="margin:0 0 8px">لنبدأ بدفعة تجريبية</h2><p style="color:var(--mut);margin:0 0 16px">نفتح لحاضنتك مسارها في الأفندي، ونضيف أول دفعة من مشاريعك، ونتابع النتائج معاً.</p><a class="btn g" href="https://wa.me/966569051686?text=${encodeURIComponent('مرحباً، أرغب في الشراكة بين حاضنتنا وسوق الأفندي')}" target="_blank" rel="noopener">تواصلي معنا</a></div>
 <p class="note" style="margin-top:22px">الأفندي منصة ربط واكتشاف، لا تستلم أموالاً ولا تنفّذ صفقات ولا تقدّم توصيات استثمارية، وأي عرض لحصص أو استثمار يخضع لأنظمة الجهات المختصة.</p>
 </div>`;
}

/* ===== التنقل ===== */
const NAV={
 guest:[['home','الرئيسية','home'],['explore','اكتشف الفرص','search'],['incubator','الاحتضان','rocket'],['login','الدخول','login']],
 owner:[['home','لوحتي','building'],['my-opps','فرصي','list'],['inbox','الطلبات الواردة','mail'],['publish','أضف فرصة','plus'],['incubator','الاحتضان','rocket']],
 investor:[['home','لوحتي','star'],['explore','اكتشف الفرص','search'],['saved','المفضلة','heart'],['requests','طلباتي','mail'],['incubator','الاحتضان','rocket']],
 admin:[['home','نظرة عامة','grid'],['review','المراجعة','clock'],['incubation','الحاضنة','rocket'],['reports','البلاغات','flag'],['explore','السوق','search']],
 new:[['home','إكمال الملف','home'],['explore','اكتشف الفرص','search']]
};
const PAGES={guest:{home:landing},owner:{home:ownerHome,'my-opps':myOpps,inbox,publish},investor:{home:invHome,saved,requests},admin:{home:adminHome,review,reports,incubation},new:{home:completeProfile}};
const LABEL={owner:'صاحب منشأة',investor:'مستثمر',admin:'إدارة الأفندي',new:'حساب جديد'};
function chrome(h){
 const R=S.role,items=NAV[R];
 $('#links').innerHTML=R==='admin'?'':items.filter(x=>x[0]!=='login').map(([k,l])=>`<a href="#${k}" class="${h===k?'on':''}">${l}</a>`).join('');
 $('#bnav').innerHTML=items.map(([k,l,i])=>`<a href="#${k}" class="${h===k?'on':''}">${IC[i]}${l}</a>`).join('');
 $('#hright').innerHTML=R==='guest'?`<a class="btn w s" href="#login">دخول</a><a class="btn g s" href="#signup">حساب جديد</a>`:
  `<div class="uchip" id="uchip" tabindex="0"><span><b>${esc(myName())}</b><small>${LABEL[R]}</small></span><span class="av ${R==='new'?'investor':R}">${esc(myName()[0]||'')}</span>
  <div class="umenu" id="umenu"><div style="padding:8px 12px 10px;border-bottom:1px solid var(--line);margin-bottom:6px;font-size:13px;color:var(--mut);direction:ltr;text-align:right">${esc(S.user.email)}</div>
  <button data-act="apps">${IC.apps} منصات إتقان</button><button data-act="out" style="color:var(--bad)">${IC.out} تسجيل الخروج</button></div></div>`;
}
const ROLE_OF={'my-opps':'owner',inbox:'owner',publish:'owner',saved:'investor',requests:'investor',review:'admin',reports:'admin',incubation:'admin'};
async function route(){
 const h=location.hash.slice(1)||'home';
 chrome(h);closeModal();
 const R=S.role;
 try{
  if(h.startsWith('opp-'))await detail(+h.slice(4));
  else if(h==='explore')await explore();
  else if(h==='incubator')await incubator();
  else if(h==='partners'||h==='partner-demo'){partners();if(h==='partner-demo')setTimeout(()=>document.getElementById('partner-demo').scrollIntoView(),50);return}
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
 if(x=T('[data-act]')){if(x.dataset.act==='out'){await sb.auth.signOut();await boot();location.hash='home';route()}else location.href='https://apps.itqanbs.sa';return}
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
 if(x=T('[data-ist]')){const [id,st]=x.dataset.ist.split('|');const {error}=await sb.from('afandi_inquiries').update({status:st}).eq('id',id);if(error)return toast(msgOf(error));toast(st==='مقبول للتواصل'?'قُبل التواصل — تظهر الآن بياناتك المقيدة للمهتم':'سُجّل اعتذارك');route();return}
 if(x=T('[data-ok]')){const {error}=await sb.from('afandi_opps').update({status:'published',reject_note:null}).eq('id',x.dataset.ok);if(error)return toast(msgOf(error));toast('اعتُمدت الفرصة ونُشرت');route();return}
 if(x=T('[data-no]')){rejectModal(x.dataset.no);return}
 if(x=T('[data-hide]')){const {error}=await sb.from('afandi_opps').update({status:'paused'}).eq('id',x.dataset.hide);if(error)return toast(msgOf(error));toast('أُوقفت الفرصة');route();return}
 if(x=T('[data-rhide]')){const [rid,oid]=x.dataset.rhide.split('|');await sb.from('afandi_opps').update({status:'paused'}).eq('id',oid);await sb.from('afandi_reports').update({status:'closed'}).eq('id',rid);toast('أُوقفت الفرصة وأُغلق البلاغ');route();return}
 if(x=T('[data-rdis]')){await sb.from('afandi_reports').update({status:'closed'}).eq('id',x.dataset.rdis);toast('أُغلق البلاغ');route();return}
 if(x=T('[data-go]')){location.hash=x.dataset.go;return}
 if(x=T('[data-type]')){F={q:'',type:x.dataset.type,city:'',sec:'',lf:'',sort:'new'};goExplore();return}
 if(x=T('[data-city]')){F={q:'',type:'',city:x.dataset.city,sec:'',lf:'',sort:'new'};goExplore();return}
});
document.addEventListener('submit',e=>{if(e.target.id==='hs'){e.preventDefault();F={q:$('#hq').value,type:'',city:'',sec:'',lf:'',sort:'new'};goExplore()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-go]'))e.target.click();if(e.key==='Escape')closeModal()});
window.addEventListener('hashchange',route);
async function boot(){await loadMe()}
sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY'){location.hash='reset'}});
(async()=>{await boot();route()})();
