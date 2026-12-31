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
  const due=L.filter(p=>G.day-A[p.id]>=STALL_D&&(S[p.id]==null||G.day-S[p.id]>=90));if(!due.length||!apOn('gap'))return tightStop();if(tightStop(due))return true;
  const p=due[0],k=L.length-1,T=LANG_EN,n=daysTxt(G.day-A[p.id]);
  if(!apPause((T?`Stuck project: ${p.name}`:`Duran proje: ${p.name}`)+(k?(T?` (+${k} more)`:` (+${k} proje daha)`):'')+(T?`. Nobody has worked on it for ${n}`:`. ${n+(/gün$/.test(n)?'dür':'dır')} üzerinde çalışan yok`)+'.','@ata',1))return false;
  for(const q of L)S[q.id]=G.day;return true;}
const stallBtn=()=>{const n=idleFitN();return n?`<button class="btn sm primary" data-act="nmassign">${LANG_EN?`Assign ${n} idle ${n===1?'person':'people'}`:`Boştaki ${n} kişiyi ata`}</button>`:'';};

/* işi biten ya da boşta kalan kişi, kendi rolünü bekleyen projeye geçer: önce o rolde kimsenin olmadığı proje, sonra kişi başına en çok işi kalan.
   Oyuncunun elle Boşta yaptığı (e.hold) kişiye dokunmaz; Kayıt sayfasından kapatılabilir */
function autoMove(){if(PREF.moveOff||!G.projects.length)return 0;let n=0;const C={},by={};
  for(const e of G.emps){if(e.hold||!idle(e))continue;const r=e.role,L=G.projects.filter(p=>idleFit(p,e));if(!L.length)continue;
    const cnt=p=>{const k=p.id+'|'+r;return k in C?C[k]:C[k]=G.emps.filter(x=>x.proj===p.id&&x.role===r&&!x.leave).length;},left=p=>(p.req[r]-(p.prog[r]||0))/Math.max(1,cnt(p));
    const O=L.filter(p=>!cnt(p)),p=(O.length?O:L).reduce((a,b)=>left(b)>left(a)?b:a);e.proj=p.id;C[p.id+'|'+r]++;n++;(by[p.id]=by[p.id]||{p,n:0}).n++;}
  for(const k in by){const {p,n:m}=by[k];if(p.mv)continue;p.mv=1;news(LANG_EN?`${m} ${m===1?'person':'people'} moved to ${p.name}.`:`${m} kişi ${p.name} projesine geçti.`);}
  return n;}

/* ---------- 3: kazanca bakan öneri ---------- */
/* kategorideki yeni bir ürünün aylık kazancı: orada ürünün varsa gerçek ortalaması, yoksa tahminin üçte biri (tahmin tek ürün varsayar) */
function catGain(c,e){const L=myActive(c).filter(p=>G.day-p.launch>=90),hw=!SW_CATS.includes(c),m=hw&&e&&e.price>0?clamp(1-(e.r.uc||0)/e.price,0,1):1;
  if(L.length)return L.reduce((a,p)=>a+prodRev(p),0)/L.length*m;return e?e.units*e.price*m/3:0;}
/* on kat fazla kazandıran kategori 1,5 puan öne geçer */
const gainPts=g=>1.5*Math.log10(Math.max(g,1e3)/1e3);

/* ---------- 4: araştırma sırası ---------- */
const RQ_MAX=3;
const resQ=()=>(G.res.q||[]).filter(i=>RESD[i]&&!has(i)&&!(G.res.active&&G.res.active.id===i));
/* kendiliğinden başlayan araştırma, kasada 3 aylık sabit gider bırakır ("nakit azaldı" uyarısının eşiği) */
const rqNeed=r=>resCostOf(r)+3*fixedMonthly();
const rqSoon=i=>has(i)||(G.res.active&&G.res.active.id===i)||resQ().includes(i);
const rqCan=id=>{const r=RESD[id];return !!r&&!!G.res.active&&!rqSoon(id)&&resQ().length<RQ_MAX&&(r.pre||[]).every(rqSoon);};
/* sıradan çıkan araştırmaya bağlı olanlar da çıkar */
function resQSet(id){const T=LANG_EN;if(resQ().includes(id)){let q=resQ().filter(x=>x!==id);for(let i=0;i<RQ_MAX;i++)q=q.filter((x,j)=>(RESD[x].pre||[]).every(p=>has(p)||(G.res.active&&G.res.active.id===p)||q.slice(0,j).includes(p)));G.res.q=q;return;}
  if(!rqCan(id)){if(resQ().length>=RQ_MAX)showToast(T?`The queue holds ${RQ_MAX} items at most.`:`Sıraya en fazla ${RQ_MAX} araştırma konur.`,'bad');return;}
  G.res.q=[...resQ(),id];const nd=rqNeed(RESD[id]),lo=G.cash<nd;showToast((T?`Queued: ${RESD[id].n}. It starts by itself when the current research ends`:`Sıraya alındı: ${RESD[id].n}. Süren araştırma bitince kendiliğinden başlar`)+(lo?(T?`, once you have ${money(nd)} in cash.`:`; bunun için kasada ${money(nd)} olmalı.`):'.'),'good');}
/* süren araştırma yokken sırada parası yeten ilk araştırma başlar; hiçbirine yetmezse bekler ve bir kez haber verir */
function resQNext(){if(G.res.active||!G.res.q||!G.res.q.length)return;const T=LANG_EN;let q=resQ();q=q.filter((x,i)=>(RESD[x].pre||[]).every(p=>has(p)||q.slice(0,i).includes(p)));G.res.q=q;if(!q.length||!resHas())return;
  const L=q.map(i=>RESD[i]).filter(r=>(r.pre||[]).every(has)),r=L.find(r=>G.cash>=rqNeed(r));
  if(!r){const w=L[0];if(w&&G.res.qw!==w.id){G.res.qw=w.id;news(T?`Queued research is waiting for cash: ${w.n} starts when you have ${money(rqNeed(w))}. You can start a cheaper one meanwhile.`:`Sıradaki araştırma nakit bekliyor: ${w.n}, kasada ${money(rqNeed(w))} olunca başlar. Bu arada daha ucuz bir araştırma başlatabilirsin.`,'',false,'res:arastirma');}return;}
  const c=resCostOf(r);G.res.q=q.filter(i=>i!==r.id);delete G.res.qw;spend(c,'other');G.res.active={id:r.id,p:0,rp:resRP(r)};news(T?`Research started from the queue: ${r.n} (${money(c)}).`:`Sıradaki araştırma başladı: ${r.n} (${money(c)}).`);}
/* hedefe giden yolda, süren ve sıradakilerden sonra gelen ilk araştırma */
function resAfter(id){const seen=new Set(),f=i=>{const r=RESD[i];if(!r||rqSoon(i)||seen.has(i))return null;seen.add(i);for(const p of r.pre||[]){const x=f(p);if(x)return x;}return r;};return f(id);}
const rqBtn=(r,cls)=>`<button class="btn ${cls||'primary'}" data-act="resq" data-rid="${r.id}">${LANG_EN?'Queue':'Sıraya al'}: ${esc(r.n)}</button>`;
/* araştırma sayfasındaki sıra şeridi */
const rqStrip=()=>{const q=resQ();return q.length?`<div class="rq"><span class="small muted">${LANG_EN?'Up next':'Sırada'}:</span>${q.map((i,n)=>`<button class="rq-c" data-act="resq" data-rid="${i}" title="${LANG_EN?'Remove from queue':'Sıradan çıkar'}" aria-label="${LANG_EN?`Remove ${esc(RESD[i].n)} from queue`:`${esc(RESD[i].n)} araştırmasını sıradan çıkar`}"><b class="num">${n+1}</b>${esc(RESD[i].n)}<span aria-hidden="true">✕</span></button>`).join('')}${!G.res.active&&resHas()?`<span class="small warn">${LANG_EN?`Waiting for cash: starts at ${money(rqNeed(RESD[q[0]]))}.`:`Nakit bekliyor: kasada ${money(rqNeed(RESD[q[0]]))} olunca başlar.`}</span>`:''}</div>`:'';};
/* süren araştırma mevcut ekiple 8 aydan uzun sürecekse: {nm, left, n: araştırmacı, k: önerilen sayı, kd: o sayıyla gün, hot: bir yıldan uzun ve para bol} */
function resSlow(){const a=G.res.active;if(!a||!RESD[a.id])return null;const n=G.emps.filter(e=>e.role==='res').length,L=actRP()-a.p,left=L/Math.max(resRate(n),0.01);if(!n||left<=240||G.cash<=12*12*12e3*infl())return null;
  let k=n+1;while(k<n+8&&L/resRate(k)>120)k++;return {nm:RESD[a.id].n,left:Math.ceil(left),n,k,kd:Math.ceil(L/resRate(k)),hot:left>365&&n<4&&cashRich()};}
const slowTxt=x=>LANG_EN?`You have ${x.n} researcher${x.n===1?'':'s'}: about ${daysTxt(x.left)} left. With ${x.k} it takes about ${daysTxt(x.kd)}.`:`${x.n} araştırmacıyla yaklaşık ${daysTxt(x.left)} kaldı. ${x.k} araştırmacıyla yaklaşık ${daysTxt(x.kd)} sürer.`;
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
  if(v<Math.max(N.r.min,3e6)||rndWait(N.r.id)>0)return null;const days=s.end-G.day,need=(N.left-1)*RND_GAP;return {...N,days,v,need,late:days<need};}
/* yıldız süresi: sıradaki tur en geç ne zaman alınırsa halka arz 3 ya da 2 yıldızın son gününe yetişir. near: bir yıldan az kaldı ve diğer hedefler de yolunda */
const ipoFit=()=>scnGoals().every((g,i)=>g.pub||goalState(g,i).p>=0.25);
function ipoStar(){const s=G.scn,N=nextRnd();if(!s||!s.end||s.won!=null||s.fail!=null||G.pub||!N||!scnGoals().some(g=>g.pub))return null;
  const fit=ipoFit(),day=G.day+rndWait(N.r.id);for(const [n,f] of [[3,0.5],[2,0.75]]){const last=Math.floor(s.end*f)-(N.left-1)*RND_GAP,left=last-G.day;if(day>last)continue;return {n,r:N.r,last,left,near:fit&&left<=365};}return null;}
const ipoStarTxt=s=>s.r.id==='ipo'?(LANG_EN?`For ${s.n} stars, go public by ${fmtDate(s.last)}.`:`${s.n} yıldız için halka arzın son günü ${fmtDate(s.last)}.`):(LANG_EN?`For ${s.n} stars, take ${s.r.n} by ${fmtDate(s.last)}.`:`${s.n} yıldız için ${s.r.n} turunun son günü ${fmtDate(s.last)}.`);
function ipoTip(){const x=ipoStep();if(!x)return null;const T=LANG_EN,ipo=x.r.id==='ipo',n=x.left-1,st=ipoStar();
  return {pri:x.late?56:x.days<365?97:x.days<=1095||ipo||(st&&st.near)?84:x.v>=ROUNDS[ROUNDS.length-1].min?80:56,t:ipo?(T?'You can go public now':'Artık halka arz olabilirsin'):(T?`Goal "Go public": next step ${x.r.n}`:`Halka arz hedefi: sıradaki adım ${x.r.n}`),
    d:(st?ipoStarTxt(st)+' ':'')+(ipo?(T?'Your scenario goal. ':'Senaryo hedefin. '):(T?`${n} more funding round${n===1?' comes':'s come'} before the IPO${n===1?', including this one':''}. `:`Halka arzdan önce ${n} tur alman gerekiyor. `)+(x.late?(T?`Rounds are at least 6 months apart, so the goal no longer fits: it takes ${daysTxt(x.need)}. `:`Turlar arasında en az 6 ay geçmeli; bunun için ${daysTxt(x.need)} gerekir, hedef artık yetişmiyor. `):(T?'Rounds are at least 6 months apart. ':'Turlar arasında en az 6 ay geçmeli. ')))+(T?`Time left: ${daysTxt(x.days)}. This round sells ${rndPctTxt(x.r)} of the company for about ${money(roundAmt(x.r))}; your stake goes from ${pct(G.equity,0)} to ${pct(G.equity*(1-rndPct(x.r)),0)}.`:`Kalan süre: ${daysTxt(x.days)}. Bu tur ${rndPctTxt(x.r)} hisse karşılığında yaklaşık ${money(roundAmt(x.r))} getirir; payın ${pct(G.equity,0)} yerine ${pct(G.equity*(1-rndPct(x.r)),0)} olur.`)};}
/* hedef yakın: iki yıldan az kaldı, eşik aşıldı ya da son adım kaldı. Öncesinde tur düğmesi öne çıkarılmaz */
const ipoSoon=()=>{const t=ipoTip();return !!t&&t.pri>=70;};
/* hedefin altındaki satır: halka arza kaç adım kaldı, sıradaki alınabiliyorsa düğmesi */
function ipoLine(){const s=G.scn;if(!s||s.won!=null||s.fail!=null||G.pub)return '';const N=nextRnd();if(!N)return '';const T=LANG_EN,x=ipoStep(),v=valuation(),lk=rndWait(N.r.id),st=ipoStar();
  return `<div class="small muted">${T?`${N.left} step${N.left===1?'':'s'} left, next: ${esc(N.r.n)}`:`${N.left} adım kaldı, sıradaki: ${esc(N.r.n)}`}${x?'':lk>0?(T?` (in ${daysTxt(lk)})`:` (${daysTxt(lk)} sonra)`):v<N.r.min?(T?` (from ${money(N.r.min)} valuation)`:` (${money(N.r.min)} değerlemeden sonra)`):''}</div>${st&&st.near?`<div class="small"><b>${esc(ipoStarTxt(st))}</b></div>`:''}${x?ipoBtn(x,ipoSoon()?'primary':'ghost'):''}`;}
const ipoBtn=(x,cls)=>x.r.id==='ipo'?`<button class="btn sm ${cls}" data-act="tab" data-tab="fin:genel">${LANG_EN?'Go to IPO':'Halka arz'}</button>`:`<button class="btn sm ${cls}" data-act="pitchopen" data-rid="${x.r.id}">${LANG_EN?'Pitch investors':'Sunum yap'}</button>`;
/* hedefe 3 yıl kala ilk turda, sonra sıradaki tur her açıldığında oyun bir kez durur; ertelenirse 2 yıl, 1 yıl ve 6 ay kala hatırlatır. Yetişmeyecekse durdurmaz.
   Yıldız süresi daha erken dolar: turun son gününe bir yıl kala ve ertelenirse iki ay kala ayrıca durur */
const IPO_AT=[180,365,730,1095];
const ipoStopTxt=x=>{const st=ipoStar();if(st&&st.near)return ipoStarTxt(st);const n=x.left-1,w=daysTxt(x.days);return LANG_EN?(n?`${w} to the IPO goal, ${n} round${n===1?'':'s'} first.`:`${w} left: you can go public now.`):n?`Halka arza ${w} var, önce ${n} tur.`:`Halka arz olabilirsin: ${w} kaldı.`;};
/* durağın şu anki yazısı: tur alındıysa sıradaki tur ne zaman */
function ipoNow(){const T=LANG_EN;if(G.pub)return T?'You are public now.':'Halka açıldın.';const x=ipoStep();if(x)return ipoStopTxt(x);const N=nextRnd(),w=N?rndWait(N.r.id):0;return w?(T?`Next: ${N.r.n}, in ${daysTxt(w)}.`:`Sıradaki: ${N.r.n}, ${daysTxt(w)} sonra.`):'';}
function ipoStop(){const x=ipoStep();if(!x||x.late||!apOn('dec'))return false;const s=G.scn,k=IPO_AT.find(d=>x.days<=d),st=ipoStar(),sk=st&&st.near?[st.n,x.r.id,st.left<=60?1:0].join():null;
  const end=k&&!(s.ipw!=null&&s.ipw<=k&&s.ipr===x.r.id),star=sk&&s.ips!==sk;if(sk&&!star&&k){/* yıldız süresi işliyor: aynı tur için ikinci hatırlatma yok */s.ipw=k;s.ipr=x.r.id;}if(sk?!star:!end)return false;
  if(!apPause(ipoStopTxt(x),'@tur',1))return false;if(k){s.ipw=k;s.ipr=x.r.id;}if(sk)s.ips=sk;return true;}

/* ---------- 6: darboğaz ---------- */
/* biriken işi öteki rollerden kat kat uzun sürecek rol: {r, n: onu bekleyen proje, h: o roldeki kişi, d: gün} */
const RTG={g:null,k:'',v:null};
function roleTight(){if(!G||!G.projects.length||cashTight())return null;const k=G.day+'|'+G.emps.length+'|'+G.projects.length+'|'+G.emps.filter(e=>e.proj).length;if(RTG.g===G&&RTG.k===k)return RTG.v;RTG.g=G;RTG.k=k;RTG.v=null;
  const L={},N={},D={};for(const p of G.projects)for(const t in p.req){const l=p.req[t]-(p.prog[t]||0);if(l>0){L[t]=(L[t]||0)+l;if(!G.emps.some(e=>e.proj===p.id&&e.role===t))N[t]=(N[t]||0)+1;}}
  for(const t in L){const E=G.emps.filter(e=>e.role===t);D[t]=E.length?L[t]/Math.max(0.01,workRate(E,G.projects[0])[t]||0):0;}
  const S=Object.keys(D).sort((a,b)=>D[b]-D[a]),r=S[0];if(r&&N[r]&&D[r]>=60&&D[r]>=3*Math.max(10,S[1]?D[S[1]]:0)&&/* boşta uygun biri varken işe alım değil atama gerekir */!G.emps.some(e=>e.role===r&&G.projects.some(p=>idleFit(p,e))))RTG.v={r,n:N[r],h:G.emps.filter(e=>e.role===r).length,d:Math.round(D[r])};
  return RTG.v;}
const tightTxt=x=>LANG_EN?`${x.n} project${x.n===1?' is':'s are'} waiting for a ${roleLc(x.r)}: ${x.h} can't keep up`:`${x.n} proje ${roleLc(x.r)} bekliyor: ${x.h} kişi yetişemiyor`;
const tightSub=x=>LANG_EN?`About ${daysTxt(x.d)} of work has piled up for that role. Hire before starting a new project.`:`Bu rolde yaklaşık ${(w=>w+(/gün$/.test(w)?'lük':'lık'))(daysTxt(x.d))} iş birikti. Yeni projeden önce birini işe al.`;
const hireBtn=r=>qBtn(hireQ(r));
/* bir aydır süren darboğaz oyunu durdurur, 180 günde bir. Aynı günlerde "duran proje" için ayrıca durmaz */
function tightStop(due){const x=roleTight(),B=AP.tg||(AP.tg={});if(!x){B.r=null;return false;}if(B.r!==x.r){B.r=x.r;B.d=G.day;}if(!apOn('gap')||G.day-B.d<30||(B.at&&B.at[x.r]!=null&&G.day-B.at[x.r]<180))return false;
  if(!apPause(tightTxt(x)+'.','@al',1))return false;(B.at||(B.at={}))[x.r]=G.day;for(const q of due||[])AP.stS[q.id]=G.day-76;return true;}
