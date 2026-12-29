/* ============================== MISSING ROLES, WEAK PRODUCTS, REGION COSTS ============================== */
/* v202: 1) projeyi durduran eksik rol açıkça söylenir ve aday aranır, 2) mutsuz ürünün marka zararı ürünün büyüklüğü kadardır,
   küçük eski ürünler topluca satıştan çekilebilir, 3) bölge giderleri kiradan ayrı gösterilir. */

/* ---------- 1: eksik rol ---------- */
const ROLE_LC=()=>LANG_EN?{soft:'developer',design:'designer',hw:'hardware engineer',res:'researcher'}:{soft:'yazılımcı',design:'tasarımcı',hw:'donanım mühendisi',res:'araştırmacı'};
const roleLc=r=>ROLE_LC()[r]||ROLES[r].n;
const roleCap=r=>{const s=roleLc(r);return s[0].toLocaleUpperCase(LOC)+s.slice(1);};
/* bitmemiş işi olan ama ekipte hiç kimsenin yapamadığı roller: [{r,n}] (n: bekleyen proje) */
function roleGap(){if(!G||!G.projects.length)return [];const has=new Set(G.emps.map(e=>e.role)),C={};
  for(const pr of G.projects)for(const t in pr.req)if((pr.prog[t]||0)<pr.req[t]&&!has.has(t))C[t]=(C[t]||0)+1;
  return Object.entries(C).map(([r,n])=>({r,n})).sort((a,b)=>b.n-a.n);}
const gapTxt=g=>LANG_EN?`${g.n} project${g.n===1?' is':'s are'} waiting: there is no ${roleLc(g.r)} on your team`:`${g.n} proje bekliyor: ekibinde ${roleLc(g.r)} yok`;
const roleLab=r=>G.cands.some(c=>c.role===r)?(LANG_EN?`Hire a ${roleLc(r)}`:`${roleCap(r)} al`):(LANG_EN?`Find a ${roleLc(r)} (${money(2000)})`:`${roleCap(r)} ara (${money(2000)})`);
const roleBtn=(r,cls)=>`<button class="btn sm ${cls==null?'primary':cls}" data-act="candgo" data-r="${r}">${roleLab(r)}</button>`;
/* proje kartı: ne eksik ve hangi düğme işe yarar. miss: o projede kimsenin çalışmadığı roller */
function pjNeed(pr,miss){const T=LANG_EN,gap=miss.find(t=>!G.emps.some(e=>e.role===t)),fit=G.emps.some(e=>idleFit(pr,e));
  const t=gap?(T?`No ${roleLc(gap)}`:`${roleCap(gap)} yok`):fit?(T?'Team missing':'Ekip eksik'):(T?`${roleCap(miss[0])} busy`:`${roleCap(miss[0])} meşgul`);
  const b=fit?`<button class="btn sm primary" data-act="assign" data-id="${pr.id}">${T?'Assign idle':'Boştakileri ata'}</button>`:gap?roleBtn(gap):roleBtn(miss[0],'ghost');
  return {t,b};}

/* ---------- 2: mutsuz ürünlerin markaya etkisi ---------- */
const prodRev=p=>isHW(p)?(p.sr||0)*p.price:p.units*revPerUser(p);
/* gelirin dörtte birini getiren ürün markadan 2 puan götürür; küçük ürünün şikâyeti payı kadar duyulur */
function angryHit(p){const T=myActive().reduce((a,q)=>a+prodRev(q),0);return 2*(T>0?clamp(prodRev(p)/T*4,0.1,1):1);}
/* bir yaşını geçmiş, mutsuz, her biri gelirin %5'inden azını getiren, stoğu ve bağlı cihazı olmayan ürünler */
function weakProds(){const A=myActive(),T=A.reduce((a,q)=>a+prodRev(q),0);if(A.length<4||T<=0)return [];
  return A.filter(p=>p.sat!=null&&p.sat<30&&G.day-p.launch>365&&prodRev(p)<T*0.05&&!(p.fg>0)&&!(p.cat==='cpu'&&G.products.some(q=>isHW(q)&&q.active&&q.spec&&q.spec.cpu===p.id))&&!G.projects.some(x=>x.upd&&x.upd.pid===p.id));}
function weakInfo(){const L=weakProds();return L.length<3?null:weakOf(L);}
function weakOf(L){const T=myActive().reduce((a,q)=>a+prodRev(q),0),rev=L.reduce((a,p)=>a+prodRev(p),0);
  return {L,n:L.length,rev,sh:Math.round(rev/T*100),hit:L.reduce((a,p)=>a+angryHit(p),0)*3};}
const weakTxt=W=>LANG_EN?`${W.n} old products have unhappy users`:`${W.n} eski ürünün kullanıcıları mutsuz`;
const weakSub=W=>LANG_EN?`They cost you about ${fx(W.hit,1)} brand points a year and bring ${W.sh<1?'under 1':W.sh}% of revenue (${money(W.rev)}/mo).`:`Yılda yaklaşık ${fx(W.hit,1)} marka puanı götürüyor, gelirin %${W.sh<1?'1\'inden azını':W.sh+' kadarını'} getiriyorlar (${money(W.rev)}/ay).`;
/* geri alınamaz: ikinci bir onay ister. Onay sorulan liste sabittir; oyun akarken günün değişmesi soruyu silmez (30 gün geçerli) */
function weakAsked(){const A=UI.wkAsk;if(!A)return null;if(A.g!==G||G.day-A.d>30){UI.wkAsk=null;return null;}const L=A.L.filter(p=>p.active);return L.length?weakOf(L):null;}
const weakBtns=W=>weakAsked()?`<button class="btn sm danger" data-act="weakdo">${LANG_EN?`Yes, pull ${W.n} products`:`Evet, ${W.n} ürünü çek`}</button><button class="btn sm ghost" data-act="weakno">${LANG_EN?'Cancel':'Vazgeç'}</button>`
  :`<button class="btn sm primary" data-act="weakask">${LANG_EN?'Pull them from the market':'Satıştan çek'}</button>`;
function weakAct(a){if(a==='weakno'){UI.wkAsk=null;return;}const A=weakAsked(),W=A||weakInfo();
  if(!W||!A||a==='weakask'){UI.wkAsk=W?{g:G,d:G.day,L:W.L}:null;return;}/* sorulmadan gelen onay da önce sorulur */
  UI.wkAsk=null;for(const p of W.L)p.active=false;
  news(LANG_EN?`${W.n} old products pulled from the market: ${W.L.map(p=>p.name).join(', ')}.`:`${W.n} eski ürün satıştan çekildi: ${W.L.map(p=>p.name).join(', ')}.`,'',true);}

/* ---------- 3: bölge giderleri ---------- */
/* tanınırlığı oturmuş ama geçen ayki geliri işletme giderini karşılamayan bölgeler, en zararlısı önce */
function regWeak(){if(!G||!G.regions||!G.hist.length)return [];return REG_ORDER.filter(r=>G.regions[r].in&&!REGS[r].home&&G.regions[r].aw>=0.5).map(r=>({r,rev:(G.rl||{})[r]||0,fee:REGS[r].month*infl()})).filter(x=>x.rev<x.fee).sort((a,b)=>(a.rev-a.fee)-(b.rev-b.fee));}
const regWeakTxt=x=>LANG_EN?`${REGS[x.r].n} brought ${money(x.rev)} last month but costs ${money(x.fee)}`:`${REGS[x.r].n} geçen ay ${money(x.rev)} getirdi, gideri ${money(x.fee)}`;
