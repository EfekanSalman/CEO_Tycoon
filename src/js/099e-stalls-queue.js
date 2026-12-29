/* ============================== DEPO YETENEĞİ, DURAN PROJE, ARAŞTIRMA SIRASI, HALKA ARZ YOLU (v205) ============================== */

/* ---------- 1: projenin yeteneği ---------- */
/* depodaki hazır parçalar işi tek başına bitirirse projede kişi emeği olmaz; parçaları kendi ekibin yaptığı için ekibin yeteneği geçerlidir */
function projSk(pr){if(pr.pts)return pr.sk/pr.pts;let a=0,b=0;
  for(const t in pr.req||{}){let w=0,s=0;for(const e of G.emps)if(e.role===t){const k=e.skill*effMult(e);w+=k;s+=k*e.skill;}if(w){a+=pr.req[t]*s/w;b+=pr.req[t];}}
  return b?a/b:3;}

/* ---------- 2: duran proje ---------- */
/* işi kalmış ama üzerinde kimse çalışmayan, oysa uygun kişilerin boşta olduğu projeler */
const projStall=()=>G.projects.filter(pr=>{let left=0;for(const t in pr.req)if((pr.prog[t]||0)<pr.req[t]){left++;if(G.emps.some(e=>e.proj===pr.id&&e.role===t))return false;}return left>0&&G.emps.some(e=>idleFit(pr,e));});
const STALL_D=14;
/* iki hafta süren duruş oyunu durdurur; çözülmezse 90 günde bir hatırlatır */
function stallStop(){const L=projStall(),A=AP.stA||(AP.stA={}),S=AP.stS||(AP.stS={});for(const id in A)if(!L.some(p=>String(p.id)===id)){delete A[id];delete S[id];}
  for(const p of L)if(A[p.id]==null)A[p.id]=G.day;
  const due=L.filter(p=>G.day-A[p.id]>=STALL_D&&(S[p.id]==null||G.day-S[p.id]>=90));if(!due.length||!apOn('gap'))return false;
  const p=due[0],k=L.length-1,T=LANG_EN,n=daysTxt(G.day-A[p.id]);
  if(!apPause((T?`Stuck project: ${p.name}`:`Duran proje: ${p.name}`)+(k?(T?` (+${k} more)`:` (+${k} proje daha)`):'')+(T?`. Nobody has worked on it for ${n}`:`. ${n+(/gün$/.test(n)?'dür':'dır')} üzerinde çalışan yok`)+'.','@ata',1))return false;
  for(const q of L)S[q.id]=G.day;return true;}
const stallBtn=()=>{const n=idleFitN();return n?`<button class="btn sm primary" data-act="nmassign">${LANG_EN?`Assign ${n} idle ${n===1?'person':'people'}`:`Boştaki ${n} kişiyi ata`}</button>`:'';};

/* ---------- 3: kazanca bakan öneri ---------- */
/* kategorideki yeni bir ürünün aylık kazancı: orada ürünün varsa gerçek ortalaması, yoksa tahminin üçte biri (tahmin tek ürün varsayar) */
function catGain(c,e){const L=myActive(c).filter(p=>G.day-p.launch>=90),hw=!SW_CATS.includes(c),m=hw&&e&&e.price>0?clamp(1-(e.r.uc||0)/e.price,0,1):1;
  if(L.length)return L.reduce((a,p)=>a+prodRev(p),0)/L.length*m;return e?e.units*e.price*m/3:0;}
/* on kat fazla kazandıran kategori 1,5 puan öne geçer */
const gainPts=g=>1.5*Math.log10(Math.max(g,1e3)/1e3);

/* ---------- 4: araştırma sırası ---------- */
const RQ_MAX=3;
const resQ=()=>(G.res.q||[]).filter(i=>RESD[i]&&!has(i));
const rqSoon=i=>has(i)||(G.res.active&&G.res.active.id===i)||resQ().includes(i);
const rqCan=id=>{const r=RESD[id];return !!r&&!!G.res.active&&!rqSoon(id)&&resQ().length<RQ_MAX&&(r.pre||[]).every(rqSoon);};
/* sıradan çıkan araştırmaya bağlı olanlar da çıkar */
function resQSet(id){const T=LANG_EN;if(resQ().includes(id)){let q=resQ().filter(x=>x!==id);for(let i=0;i<RQ_MAX;i++)q=q.filter((x,j)=>(RESD[x].pre||[]).every(p=>has(p)||(G.res.active&&G.res.active.id===p)||q.slice(0,j).includes(p)));G.res.q=q;return;}
  if(!rqCan(id)){if(resQ().length>=RQ_MAX)showToast(T?`The queue holds ${RQ_MAX} items at most.`:`Sıraya en fazla ${RQ_MAX} araştırma konur.`,'bad');return;}
  G.res.q=[...resQ(),id];showToast(T?`Queued: ${RESD[id].n}. It starts by itself when the current research ends.`:`Sıraya alındı: ${RESD[id].n}. Süren araştırma bitince kendiliğinden başlar.`,'good');}
/* süren araştırma yokken sıradaki başlar; nakit yetmezse bekler ve bir kez haber verir */
function resQNext(){if(G.res.active||!G.res.q||!G.res.q.length)return;G.res.q=resQ();const r=RESD[G.res.q[0]];if(!r)return;const T=LANG_EN;
  if(!(r.pre||[]).every(has)){G.res.q.shift();return;}if(!resHas())return;const c=resCostOf(r);
  if(G.cash<c){if(G.res.qw!==r.id){G.res.qw=r.id;news(T?`Queued research is waiting: ${r.n} needs ${money(c)}.`:`Sıradaki araştırma bekliyor: ${r.n} için ${money(c)} gerekiyor.`,'');}return;}
  G.res.q.shift();delete G.res.qw;spend(c,'other');G.res.active={id:r.id,p:0,rp:resRP(r)};news(T?`Research started from the queue: ${r.n} (${money(c)}).`:`Sıradaki araştırma başladı: ${r.n} (${money(c)}).`);}
/* hedefe giden yolda, süren ve sıradakilerden sonra gelen ilk araştırma */
function resAfter(id){const seen=new Set(),f=i=>{const r=RESD[i];if(!r||rqSoon(i)||seen.has(i))return null;seen.add(i);for(const p of r.pre||[]){const x=f(p);if(x)return x;}return r;};return f(id);}
const rqBtn=(r,cls)=>`<button class="btn ${cls||'primary'}" data-act="resq" data-rid="${r.id}">${LANG_EN?'Queue':'Sıraya al'}: ${esc(r.n)}</button>`;
/* araştırma sayfasındaki sıra şeridi */
const rqStrip=()=>{const q=resQ();return q.length?`<div class="rq"><span class="small muted">${LANG_EN?'Up next':'Sırada'}:</span>${q.map((i,n)=>`<button class="rq-c" data-act="resq" data-rid="${i}" title="${LANG_EN?'Remove from queue':'Sıradan çıkar'}" aria-label="${LANG_EN?`Remove ${esc(RESD[i].n)} from queue`:`${esc(RESD[i].n)} araştırmasını sıradan çıkar`}"><b class="num">${n+1}</b>${esc(RESD[i].n)}<span aria-hidden="true">✕</span></button>`).join('')}</div>`:'';};
/* boştaki rollere iş açacak kategori araştırması: {c,id,st:'run'|'start'|'queue',r} */
function idleRes(){const R=new Set(G.emps.filter(idle).map(e=>e.role)),L=Object.keys(CAT_RES).filter(c=>!has(CAT_RES[c])&&(REQ_ROLES[c]||[]).some(r=>R.has(r)));if(!L.length)return null;
  const on=L.find(c=>rqSoon(CAT_RES[c]));if(on)return {c:on,id:CAT_RES[on],st:'run'};
  let b=null;for(const c of L){const r=G.res.active?resAfter(CAT_RES[c]):resNext(CAT_RES[c]);if(!r||resEarly(r)>1.5)continue;const w=resRP(r)+(r.id===CAT_RES[c]?0:resRP(RESD[CAT_RES[c]]));if(!b||w<b.w)b={c,id:CAT_RES[c],r,w};}
  return b?{...b,st:G.res.active?'queue':'start'}:null;}
/* araştırma sürerken "araştırmaya git" boş kapıdır: bitişi bekle ya da gerekeni sıraya al */
function idleResTxt(){if(!G.res.active)return null;const x=idleRes(),T=LANG_EN;if(!x)return null;const cn=CATS[x.c].n;
  if(x.st==='run'){const a=G.res.active,left=a.id===x.id&&resHas()?Math.ceil(Math.max(0,actRP()-a.p)/Math.max(0.01,resRate(G.emps.filter(e=>e.role==='res').length))):null;return T?`${idleWho()}: work comes when ${RESD[x.id].n} is finished${left!=null?` (about ${daysTxt(Math.max(1,left))})`:''}. It unlocks ${cn}.`:`${idleWho()}: ${RESD[x.id].n} araştırması bitince iş çıkacak${left!=null?` (yaklaşık ${daysTxt(Math.max(1,left))})`:''}. ${cn} kategorisini açar.`;}
  return T?`${idleWho()}: no unlocked category needs them yet. Queue ${x.r.n} on the way to ${cn}.`:`${idleWho()}: açık kategorilerin hiçbirinde onlara iş yok. ${cn} yolundaki ${x.r.n} araştırmasını sıraya al.`;}

/* ---------- 5: halka arz hedefi ---------- */
const nextRnd=()=>{const i=ROUNDS.findIndex(r=>!G.rounds[r.id]);return i<0?null:{r:ROUNDS[i],left:ROUNDS.length-i};};
/* senaryo halka arz istiyorsa: sıradaki tur alınabilir durumda mı */
function ipoStep(){const s=G.scn;if(!s||!s.end||s.won!=null||s.fail!=null||G.pub||!scnGoals().some(g=>g.pub))return null;const N=nextRnd();if(!N)return null;const v=valuation();
  if(v<Math.max(N.r.min,3e6)||(G.pitch&&(G.pitch.lock[N.r.id]||0)>G.day))return null;return {...N,days:s.end-G.day,v};}
function ipoTip(){const x=ipoStep();if(!x)return null;const T=LANG_EN,ipo=x.r.id==='ipo',n=x.left-1;
  return {pri:x.days<730||ipo?84:x.v>=ROUNDS[ROUNDS.length-1].min?70:56,t:ipo?(T?'You can go public now':'Artık halka arz olabilirsin'):(T?`Goal "Go public": next step ${x.r.n}`:`Halka arz hedefi: sıradaki adım ${x.r.n}`),
    d:(ipo?(T?'Your scenario goal. ':'Senaryo hedefin. '):(T?`${n} more funding round${n===1?' comes':'s come'} before the IPO${n===1?', including this one':''}. `:`Halka arzdan önce ${n} tur alman gerekiyor. `))+(T?`Time left: ${daysTxt(x.days)}. This round sells ${pct(x.r.pct,0)} of the company for about ${money(roundAmt(x.r))}.`:`Kalan süre: ${daysTxt(x.days)}. Bu tur ${pct(x.r.pct,0)} hisse karşılığında yaklaşık ${money(roundAmt(x.r))} getirir.`)};}
/* hedef yakın: iki yıldan az kaldı, eşik aşıldı ya da son adım kaldı. Öncesinde tur düğmesi öne çıkarılmaz */
const ipoSoon=()=>{const t=ipoTip();return !!t&&t.pri>=70;};
