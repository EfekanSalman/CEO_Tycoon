/* ============================== UMUTSUZ BAŞLANGIÇ, BOŞ EKİP, DOLU OFİS (v203) ============================== */
/* 1) önerilen ayarlar zayıf parça seçmez; yine de düşük puan bekleniyorsa nedeni ve çözümü başlamadan önce söylenir,
   v204: uyarıdan başka ürüne geçilir, araştırmanın yetişip yetişmeyeceği ve kaç araştırmacı gerektiği yazılır, eksik rol proje yokken de söylenir.
   2) ekibin büyük bölümü boştaysa ve 3) ofis doluyken para bolsa öneri listesinin başına çıkar. */

/* ---------- 1: düşük puan beklentisi ---------- */
const DV_LOW=4,DV_OK=6.5;
/* parça, yonga, işletim sistemi, çekirdek ve saat hızını sırayla en çok kazandıranla değiştirir; birim kâr %10'un altına inmez */
function draftFix(d,goal){const avg=devSk(d),R0=devRev(d,avg);if(R0.err)return {d,c:null,c0:null};let x=d,cur=R0.c;
  for(let i=0;i<10&&cur<goal;i++){let b=null;for(const k of dtCands(x)){if(!k.startsWith('pt|'))continue;const y=dtApply(x,k),R=devRev(y,avg);if(R.err||(d.cat!=='app'&&R.r.uc>R.price*0.9))continue;if(R.c>cur+0.05&&(!b||R.c>b.c))b={c:R.c,y};}
    if(!b)break;x=b.y;cur=b.c;}
  return {d:x,c:cur,c0:R0.c};}
/* önerilen taslak: ancak işe yarar bir puana çıkıyorsa değişir */
function draftGood(d){try{if(!DEVICE.includes(d.cat)&&d.cat!=='cpu')return d;const F=draftFix(d,DV_OK+1);return F.c!=null&&F.c0<DV_OK&&F.c>=DV_LOW+0.5&&F.c>F.c0+0.5?F.d:d;}catch(e){return d;}}
/* işlemcide yeterli puana ulaşan ilk üretim süreci ve ona giden yolda sıradaki araştırma */
function nodeNeed(d){const avg=devSk(d);for(const n of NODES){if(has(n.r))continue;const R=devRev({...d,node:n.id,cores:n.cores,clock:n.clk},avg);if(!R.err&&R.c>=DV_LOW+0.5)return n;}return null;}
function resNext(id){const seen=new Set(),f=i=>{const r=RESD[i];if(!r||has(i)||seen.has(i))return null;seen.add(i);for(const p of r.pre||[])if(!has(p)){const x=f(p);if(x)return x;}return r;};return f(id);}
/* null: beklenti makul. Yoksa {c,t,s,btn}: neden ve çare */
function dvLow(d){const avg=devSk(d),R=devRev(d,avg);if(R.err)return null;const E=devEst(d),mid=(E.rev[0]+E.rev[1])/2;if(mid>=DV_LOW)return null;const T=LANG_EN,cn=CATS[d.cat].n.toLocaleLowerCase(LOC);
  const t=T?`Expected press score about ${fx(mid,1)}`:`Beklenen basın puanı yaklaşık ${fx(mid,1)}`,st=Math.round(S(d.cat)),mine=Math.round(R.r.score),gap=T?`Product power ${mine}, market level ${st}.`:`Ürün gücü ${mine}, pazar düzeyi ${st}.`;
  const F=draftFix(d,DV_OK+1);if(F.c>=DV_LOW+0.5)return {mid,t,s:gap+(T?' The chosen parts are too weak.':' Seçili parçalar zayıf.'),btn:`<button class="btn primary" data-act="dvfix">${T?'Pick better parts':'Daha iyi parça seç'}</button>`,fix:1};
  if(devRev(d,10).c>=DV_LOW+0.5)return {mid,t,s:gap+(T?` Your team's skill (${fx(avg,1)}) is too low for this.`:` Ekibin yeteneği (${fx(avg,1)}) buna yetmiyor.`),btn:`<button class="btn primary" data-act="tab" data-tab="team:ekip">${T?'View candidates':'Adaylara bak'}</button>`};
  const rb=(r,cls='primary')=>{const nq=G.res.active&&resAfter(r.id);if(nq&&rqCan(nq.id))return rqBtn(nq,cls);const k=resCostOf(r),go=!G.res.active&&resHas()&&G.cash>=k;return go?`<button class="btn ${cls}" data-act="research" data-rid="${r.id}">${T?'Research':'Araştır'}: ${esc(r.n)} (${money(k)})</button>`:`<button class="btn ${cls}" data-act="tab" data-tab="res:arastirma">${T?'Go to research':'Araştırmaya git'}</button>`;};
  if(d.cat==='cpu'){const n=nodeNeed(d),r=n&&resNext(n.r);if(r){const rn=G.res.active?RESD[n.r]:r,W=resWay();
    return {mid,t,s:(T?`You need the ${n.id} nm process.`:`${n.id} nm üretim süreci gerekiyor.`)+resWayTxt(W),need:W&&W.k>W.n?W.k-W.n:0,far:W&&W.far,btn:W&&W.far?'':W&&W.k>W.n?resMore()+(!resHas()?'':rb(rn,'')):rb(rn)};}}
  return {mid,t,s:gap+(T?` Your technology is not ready for this ${cn} yet; better parts come from research.`:` Teknolojin bu ürüne henüz hazır değil (${cn}); daha iyi parçalar araştırmayla açılır.`),btn:`<button class="btn primary" data-act="tab" data-tab="res:arastirma">${T?'Go to research':'Araştırmaya git'}</button>`};}
/* çipe giden yol: pazar her gün yükselir, bu yüzden araştırma yavaşsa hedef hep kaçar. Bugünkü hızla ve daha kalabalık bir ekiple kaç günde yetişilir */
const resRate=k=>{const R=G.emps.filter(e=>e.role==='res'),n=R.length,sum=R.reduce((a,e)=>a+e.skill*effMult(e),0),one=n?sum/n:4.5;
  return (sum+(k-n)*one+brRP()+divRP()+devRP()+aiwRP())*(ceoSk('v3')?1.1:1)*(ceoRD()?1.15:1)*cofRes()*(hasTool('resx')?1.08:1)*(1+0.12*cvK('yenilik'));};
const WAY_DEV=180;
function wayDays(rate,max){const D0=G.day,H0=G.res.done,A=G.res.active;if(!(rate>0))return null;let t=0;G.res.done={...H0};
  try{if(A){t=Math.ceil(Math.max(0,actRP()-A.p)/rate);G.res.done[A.id]=D0+t;}
    for(let i=0;i<10&&t<=max;i++){G.day=D0+t;G.day+=WAY_DEV;const d=defaultDraft('cpu'),R=devRev(d,devSk(d));if(!R.err&&R.c>=DV_LOW+0.5)return t;const n=nodeNeed(d),r=n&&resNext(n.r);if(!r)return null;t+=Math.ceil(resRP(r)/rate);G.res.done[r.id]=D0+t;}
    return null;}finally{G.day=D0;G.res.done=H0;}}
/* çip geliştirilirken geçen süre: pazar o sırada da yükselir */
const RWY={k:'',g:null,v:null};
/* {n: araştırmacı, days: bugünkü hızla, k: gereken araştırmacı, kd: onlarla} */
function resWay(){const n=G.emps.filter(e=>e.role==='res').length,k=Math.floor(G.day/7)+'|'+n+'|'+Object.keys(G.res.done).length+'|'+(G.res.active&&G.res.active.id);if(RWY.g===G&&RWY.k===k)return RWY.v;
  let v=null;try{const days=wayDays(resRate(n),1825);v={n,days,k:n,kd:days};if(days==null||days>450){for(let m=n+1;m<=n+8;m++){const x=wayDays(resRate(m),1825);if(x!=null&&(x<=365||m===n+8)){v.k=m;v.kd=x;break;}}v.far=v.k===n&&days==null;}}catch(e){}
  RWY.g=G;RWY.k=k;RWY.v=v;return v;}
const daysTxt=n=>{const T=LANG_EN;if(n<45)return T?`${n} days`:`${n} gün`;const m=Math.round(n/30);if(m<24)return T?`${m} months`:`${m} ay`;const y=fx(n/365,1).replace(/[.,]0$/,'');return T?`${y} years`:`${y} yıl`;};
function resWayTxt(W){if(!W)return '';const T=LANG_EN;
  if(W.far)return T?' The market is too far ahead for now: grow with other products first.':' Pazar şimdilik çok ileride: önce başka ürünlerle büyü.';
  if(W.k>W.n){const now=W.n?(W.days==null?(T?` With ${W.n} researcher${W.n===1?'':'s'} you never catch up with the market`:` ${W.n} araştırmacıyla pazara yetişemezsin`):(T?` With ${W.n} researcher${W.n===1?'':'s'} the research takes about ${daysTxt(W.days)}`:` ${W.n} araştırmacıyla araştırma yaklaşık ${daysTxt(W.days)} sürer`)):(T?' You have no researchers':' Araştırmacın yok');
    return now+(T?`; with ${W.k}, ${daysTxt(W.kd)}.`:`; ${W.k} araştırmacıyla ${daysTxt(W.kd)}.`);}
  return W.days!=null?(T?` At the current pace: about ${daysTxt(Math.max(1,W.days))}.`:` Bu hızla yaklaşık ${daysTxt(Math.max(1,W.days))}.`):'';}
/* işe alma düğmesi: ofis doluysa önce yer açılır */
const roomBtn=cls=>`<button class="btn ${cls}" data-act="tab" data-tab="infra:ofis">${LANG_EN?'Office full: make room':'Ofis dolu: yer aç'}</button>`;
const resMore=()=>offFull()?roomBtn('primary'):`<button class="btn primary" data-act="candgo" data-r="res">${roleLab('res')}</button>`;

/* ---------- 1b: umutsuz formdan çıkış ---------- */
const okCats=()=>CAT_ORDER.filter(c=>catUnlocked(c)&&catLow(c)==null);
/* ekibin yapabileceği, umutlu, iyi kazandıran, uzun süredir çıkmamış ve boştakilere iş veren kategori */
function devBest(not){const R=new Set(G.emps.map(e=>e.role)),I=new Set(G.emps.filter(idle).map(e=>e.role));let b=null;
  for(const c of okCats()){if(c===not)continue;const q=REQ_ROLES[c]||[];if(!q.every(r=>R.has(r)))continue;/* son bir yılda aynı kategoriden çıkanlar */const ny=G.products.filter(p=>p.owner==='P'&&p.cat===c&&G.day-p.launch<365).length;
    let s=0;try{const e=devEst(defaultDraft(c));s=(e.rev[0]+e.rev[1])/2+gainPts(catGain(c,e));}catch(e){}s+=q.filter(r=>I.has(r)).length*1.5-(G.projects.some(p=>p.cat===c)?4:0)-(ny?0.5+1.5*ny:0);if(!b||s>b.s)b={c,s};}
  return b?b.c:null;}
/* öneriden ya da başka sayfadan gelince: form umutsuz bir üründe kaldıysa yapılabilir olana döner. Oyuncunun değiştirdiği taslağa, öneriden gelmedikçe dokunulmaz */
function dvFresh(sug){const d=UI.draft;if(!d)return;if(!sug&&UI.dv0&&UI.dv0!==JSON.stringify(d))return;let L=null;try{L=catUnlocked(d.cat)?dvLow(d):null;}catch(e){}
  if(!L&&!(sug&&(REQ_ROLES[d.cat]||[]).some(r=>!G.emps.some(e=>e.role===r))))return;dvOther();}
/* öneriden gelen "Yeni proje başlat": oyuncunun kendi değiştirdiği taslak korunur; öyle değilse formda kalan eski tür değil, bugün en iyi olan kategori açılır */
const dvTouched=()=>{const d=UI.draft;return !!d&&JSON.stringify(d)!==(UI.dv0||JSON.stringify(defaultDraft(d.cat)));};
function dvNew(){if(dvTouched()){dvFresh(1);return;}const b=devBest();if(b){UI.dvAsk=null;UI.devStep=1;UI.draft=defaultDraft(b);UI.dv0=JSON.stringify(UI.draft);}else if(!UI.draft)UI.draft=defaultDraft('app');}
function dvOther(){const b=devBest(UI.draft&&UI.draft.cat);UI.dvAsk=null;UI.devStep=1;if(b){UI.draft=defaultDraft(b);UI.dv0=JSON.stringify(UI.draft);}}
const dvAsked=d=>!!UI.dvAsk&&UI.dvAsk.g===G&&UI.dvAsk.c===d.cat;
function dvLowCard(d){let L=null;try{L=dvLow(d);}catch(e){}if(!L)return '';const T=LANG_EN;
  return `<div class="dv-low${dvAsked(d)?' ask':''}" role="${dvAsked(d)?'alert':'note'}"><span class="dv-li" aria-hidden="true">!</span><div><b>${L.t}</b><span>${L.s}</span><div class="row">${L.btn}${L.fix?'':`<button class="btn ${L.far?'primary':''}" data-act="dvother">${T?'Choose another product':'Başka ürün seç'}</button>`}${dvAsked(d)?`<button class="btn ghost" data-act="startproj" data-ok="1">${T?'Start anyway':'Yine de başlat'}</button>`:''}</div></div></div>`;}
/* oyuncunun kendi dokunuşuyla başlayan umutsuz proje önce sorulur; yöneticiler ve bot etkilenmez */
function dvHold(d,ok){if(ok||UI.quiet||!inInput){UI.dvAsk=null;return false;}let L=null;try{L=dvLow(d);}catch(e){}if(!L){UI.dvAsk=null;return false;}
  UI.dvAsk={g:G,c:d.cat};requestAnimationFrame(()=>{const e=document.querySelector('#main .dv-low');if(e)e.scrollIntoView({block:'center',behavior:reduceMotion()?'auto':'smooth'});});return true;}
function dvFix(){const d=UI.draft;if(!d)return;const F=draftFix(d,DV_OK+1);if(F.c!=null&&F.c>F.c0)UI.draft=F.d;UI.dvAsk=null;}
/* kategori karosundaki işaret: önerilen ayarlarla bile düşük puan beklenen kategori */
const CLO={k:'',g:null,m:null};
function catLow(c){const k=Math.floor(G.day/7)+'|'+G.emps.length+'|'+Object.keys(G.res.done).length;if(CLO.g!==G||CLO.k!==k){CLO.g=G;CLO.k=k;CLO.m={};}
  if(!(c in CLO.m)){let v=null;try{const L=dvLow(defaultDraft(c));v=L?L.mid:null;}catch(e){}CLO.m[c]=v;}return CLO.m[c];}

/* ---------- 2: ekibin büyük bölümü boşta ---------- */
const idleHeavy=()=>{const n=G.emps.filter(idle).length;return n>=3&&n>=G.emps.length*0.3?n:0;};
/* boştakilere iş verecek her üründe eksik olan rol: önce o işe alınır */
function startGap(){const I=new Set(G.emps.filter(idle).map(e=>e.role));if(!I.size)return null;const R=new Set(G.emps.map(e=>e.role));let b=null;
  for(const c of okCats()){const q=REQ_ROLES[c]||[];if(!q.some(r=>I.has(r)))continue;const m=q.filter(r=>!R.has(r));if(!m.length)return null;if(!b||m.length<b.length)b=m;}
  return b?b[0]:null;}
const startGapTxt=r=>LANG_EN?`A new project needs a ${roleLc(r)}; there is none on your team`:`Yeni proje için ${roleLc(r)} gerekiyor; ekibinde yok`;
/* boştakiler için tek dokunuşluk çözüm */
const hireQ=r=>offFull()?{act:'tab',tab:'infra:ofis',lab:LANG_EN?'Expand office':'Ofisi büyüt'}:{act:'candgo',r,lab:roleLab(r)};
function idleQ(){const g=roleGap()[0],r=g?g.r:startGap(),n=idleFitN();if(n)return {act:'nmassign',lab:LANG_EN?`Assign ${n} to projects`:`${n} kişiyi ata`};
  if(r)return hireQ(r);const tg=roleTight();if(tg)return hireQ(tg.r);const ir=G.res.active&&idleLocked()?idleRes():null;if(ir&&ir.st==='queue'&&rqCan(ir.r.id))return {act:'resq',rid:ir.r.id,lab:(LANG_EN?'Queue: ':'Sıraya al: ')+ir.r.n};const k=idleGo();return k[0]==='dev'?{act:'devnew',lab:k[1]}:{act:'tab',tab:k[0],lab:k[1]};}
const qBtn=(q,cls)=>`<button class="btn sm ${cls||'primary'}" data-act="${q.act}"${q.r?` data-r="${q.r}"`:''}${q.id!=null?` data-id="${q.id}"`:''}${q.rid?` data-rid="${q.rid}"`:''}${q.tab?` data-tab="${q.tab}"`:''}>${esc(q.lab)}</button>`;
const idlePay=()=>G.emps.filter(idle).reduce((a,e)=>a+e.salary,0);

/* ---------- 3: dolu ofis ---------- */
/* önce kat, yoksa bir sonraki bina */
function offNext(){const o=OFFICES[G.office],nx=OFFICES[G.office+1];return G.floors<o.maxF?{a:'addfloor',c:o.floorCost*infl(),lab:LANG_EN?'Add floor':'Kat ekle'}:nx?{a:'office',c:nx.cost*infl(),lab:LANG_EN?'Move':'Taşın'}:null;}
const offFull=()=>G.emps.length>=officeCap();
const offBtn=()=>{const o=offNext();return o&&G.cash>=o.c?`<button class="btn sm primary" data-act="${o.a}">${o.lab} ${money(o.c)}</button>`:'';};
/* bir iki kişinin iki proje arasında boş kalması olağandır; dörtte birden azı boştaysa ekip meşgul sayılır */
const offBusy=()=>{const n=G.emps.filter(idle).length;return n<3||n<G.emps.length*0.25;};
/* para bol, şirket kârda ve ekip meşgul: büyümenin önündeki tek engel ofis */
const offRich=()=>{const o=offNext();return !!o&&offFull()&&G.cash>o.c*10&&offBusy()&&monthlyEst().profit>0;};
