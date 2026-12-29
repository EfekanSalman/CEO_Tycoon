/* ============================== UMUTSUZ BAŞLANGIÇ, BOŞ EKİP, DOLU OFİS (v203) ============================== */
/* 1) önerilen ayarlar zayıf parça seçmez; yine de düşük puan bekleniyorsa nedeni ve çözümü başlamadan önce söylenir,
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
  const rb=r=>{const k=resCostOf(r),go=!G.res.active&&resHas()&&G.cash>=k;return go?`<button class="btn primary" data-act="research" data-rid="${r.id}">${T?'Research':'Araştır'}: ${esc(r.n)} (${money(k)})</button>`:`<button class="btn primary" data-act="tab" data-tab="res:arastirma">${T?'Go to research':'Araştırmaya git'}</button>`;};
  if(d.cat==='cpu'){const n=nodeNeed(d),r=n&&resNext(n.r);if(r){const a=G.res.active&&G.res.active.id===r.id;return {mid,t,s:gap+(T?` You need the ${n.id} nm process; ${a?'being researched now':'next research'}: ${esc(r.n)}.`:` ${n.id} nm üretim süreci gerekiyor; ${a?'şu an araştırılan':'sıradaki araştırma'}: ${esc(r.n)}.`),btn:rb(r)};}}
  return {mid,t,s:gap+(T?` Your technology is not ready for this ${cn} yet; better parts come from research.`:` Teknolojin bu ürüne henüz hazır değil (${cn}); daha iyi parçalar araştırmayla açılır.`),btn:`<button class="btn primary" data-act="tab" data-tab="res:arastirma">${T?'Go to research':'Araştırmaya git'}</button>`};}
const dvAsked=d=>!!UI.dvAsk&&UI.dvAsk.g===G&&UI.dvAsk.c===d.cat;
function dvLowCard(d){let L=null;try{L=dvLow(d);}catch(e){}if(!L)return '';const T=LANG_EN;
  return `<div class="dv-low${dvAsked(d)?' ask':''}" role="${dvAsked(d)?'alert':'note'}"><span class="dv-li" aria-hidden="true">!</span><div><b>${L.t}</b><span>${L.s}</span><div class="row">${L.btn}${dvAsked(d)?`<button class="btn" data-act="startproj" data-ok="1">${T?'Start anyway':'Yine de başlat'}</button>`:''}</div></div></div>`;}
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
const idlePay=()=>G.emps.filter(idle).reduce((a,e)=>a+e.salary,0);

/* ---------- 3: dolu ofis ---------- */
/* önce kat, yoksa bir sonraki bina */
function offNext(){const o=OFFICES[G.office],nx=OFFICES[G.office+1];return G.floors<o.maxF?{a:'addfloor',c:o.floorCost*infl(),lab:LANG_EN?'Add floor':'Kat ekle'}:nx?{a:'office',c:nx.cost*infl(),lab:LANG_EN?'Move':'Taşın'}:null;}
const offFull=()=>G.emps.length>=officeCap();
const offBtn=()=>{const o=offNext();return o&&G.cash>=o.c?`<button class="btn sm primary" data-act="${o.a}">${o.lab} ${money(o.c)}</button>`:'';};
/* para bol, şirket kârda ve ekip meşgul: büyümenin önündeki tek engel ofis */
const offRich=()=>{const o=offNext();return !!o&&offFull()&&G.cash>o.c*10&&G.emps.filter(idle).length<=G.emps.length*0.1&&monthlyEst().profit>0;};
