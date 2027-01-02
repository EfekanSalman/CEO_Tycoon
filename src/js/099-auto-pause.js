/* ============================== AUTO-PAUSE ============================== */
/* Otomatik duraklatma: oyun akarken seçili kurallardan biri gerçekleşince oyun durur ve nedeni haber şeridinde görünür (Git / Devam).
   "Olaya kadar" düğmesi en yüksek hızda oynatır; açık kurallardan biri ya da herhangi bir önemli haber gelince durur (en çok 180 gün).
   Kurallar oyuncu tercihidir (PREF.ap), bütün şirketlerde geçerlidir. Durum değişimleri kenar olarak izlenir: bir sorun başladığında bir kez durur,
   düzelip yeniden başlarsa yine durur. Kopya simülasyonda (Ne olur?), botta ve yöneticilerin otomatik işlerinde çalışmaz. */
const AP_RULES=[
  ['bad',(LANG_EN?"Important bad news":'Kötü önemli haber'),(LANG_EN?`Red notifications such as a crisis, lawsuit, loss or a harsh rival move.`:`Kriz, dava, kayıp, sert rakip hamlesi gibi kırmızı bildirimler.`),true],
  ['dec',(LANG_EN?"Decision about to expire":'Süresi dolan karar'),(LANG_EN?"Once per decision, when 3 days are left.":'Bekleyen kararın bitmesine 3 gün kala, karar başına bir kez.'),true],
  ['cash',(LANG_EN?"Cash running low":'Nakit azaldı'),(LANG_EN?"When cash falls below 3 months of fixed costs.":'Nakit 3 aylık sabit giderin altına indiğinde.'),true],
  ['loss',(LANG_EN?"Company losing money":'Uzayan zarar'),(LANG_EN?"When the last 3 months add up to a loss; reminds you every 6 months while it lasts.":'Son 3 ayın toplamı zarar olduğunda; sürerse 6 ayda bir hatırlatır.'),true],
  ['cap',(LANG_EN?"Production or server shortage":'Üretim ya da sunucu sıkıntısı'),(LANG_EN?"When a hardware product runs short of capacity or parts, or your servers can't carry your subscribers.":'Bir donanım ürününde kapasite ya da parça, web servislerinde sunucu yetmemeye başladığında.'),true],
  ['gap',(LANG_EN?"Project stuck":'Duran proje'),(LANG_EN?"When a project cannot finish because nobody on your team has the role, or when nobody has worked on it for two weeks while suitable people are idle; reminds you every 3 months.":'Ekipte o rolde kimse olmadığı için bir proje bitemiyorsa ya da uygun kişiler boştayken iki haftadır üzerinde çalışan yoksa; sürerse 3 ayda bir hatırlatır.'),true],
  ['launch',(LANG_EN?"New product launched":'Yeni ürün çıktı'),(LANG_EN?"When one of your products launches.":'Bir ürünün piyasaya çıktığında.'),true],
  ['rival',(LANG_EN?"Rival move":'Rakip hamlesi'),(LANG_EN?"When a rival starts tearing down your product, bids for an alumni startup or goes into crisis in your market.":'Bir rakip ürününü sökmeye başladığında, mezun girişimine teklif verdiğinde ya da senin pazarında krize girdiğinde.'),true],
  ['good',(LANG_EN?"Important good news":'İyi önemli haber'),(LANG_EN?"Green notifications such as an award, a record, research or a grand goal.":'Ödül, rekor, araştırma ya da büyük hedef gibi yeşil bildirimler.'),false],
  ['idle',(LANG_EN?"Idle team":'Boşta kalan ekip'),(LANG_EN?"When employees are left idle or researchers are waiting.":'Boşta çalışan kaldığında ya da araştırmacılar beklerken.'),false],
  ['offer',(LANG_EN?"New offer":'Yeni teklif'),(LANG_EN?"When a new quest offer or a new wholesale offer arrives.":'Yeni görev teklifi ya da toptan pazarda yeni teklif geldiğinde.'),false],
  ['month',(LANG_EN?"Month end":'Ay sonu'),(LANG_EN?"At every month close.":'Her ay kapanışında.'),false]];
const AP_MAX=180;
const AP={g:null,cash:false,cap:false,idle:false,n:0,offers:''};
const apPref=()=>PREF.ap||{};
const apOn=k=>{const P=apPref();if(P.off)return false;if(k in P)return !!P[k];const r=AP_RULES.find(x=>x[0]===k);return !!(r&&r[3]);};
const apSkip=()=>!G||G.over||(typeof WI!=='undefined'&&WI.on)||UI.quiet||tutBusy();
/* keep: oyuncu görmeden (aynı gün açılan karar penceresi kapanınca) oyun sürerse ertesi gün yeniden durdurur */
function apPause(why,go,keep){if(apSkip())return false;if(!G.speed&&!UI.apRun)return false;apStop(why,go,keep);return true;}
function apStop(why,go,keep){G.prevSpeed=G.speed||G.prevSpeed||1;G.speed=0;G.runTo=null;UI.apRun=null;UI.apWhy={t:why,go:go||null,d:G.day};if(keep||go==='@raf')UI.apWhy.k=1;UI.force=true;try{sfx('click');}catch(e){}}
/* haberler: kötü/iyi önemli haber kuralı; "olaya kadar" modunda her önemli haber durdurur */
/* aynı türden haber (kategori + renk) için 30 gün bekleme: örneğin art arda gelen transfer teklifleri oyunu her seferinde durdurmasın */
const AP_CD=30;
/* yalnızca parça, fabrika ve ham maddeyi etkileyen haber: donanım işi olmayan şirkette oyunu durdurmaz (haber yine akışa düşer) */
let AP_HW=0;const hwNews=f=>{AP_HW=1;try{return f();}finally{AP_HW=0;}};
const hwBiz=()=>G.products.some(p=>p.owner==='P'&&HW.includes(p.cat)&&(p.active||p.waitLaunch||p.fg>1))||G.projects.some(p=>HW.includes(p.cat))||G.factories.length>0||Object.keys(G.plants||{}).length>0||!!(G.raw&&(Object.keys(G.raw.mine||{}).length||Object.keys(G.raw.fut||{}).length));
/* hayati uyarı (iflas): bekleme süresine takılmaz. Oyun o gün başka nedenle durduysa öne geçer; karar penceresi açıksa ertesi gün durdurur */
let AP_CR=0;const critNews=(f,go)=>{AP_CR=go||'fin:genel';try{return f();}finally{AP_CR=0;}};
function apCrit(t,go){if(!G||G.over||(typeof WI!=='undefined'&&WI.on)||UI.quiet||!(apOn('bad')||apOn('cash')))return;const W=UI.apWhy;
  if(G.speed||UI.apRun){apStop(t,go,1);return;}
  if(W&&W.d===G.day){/* yerini aldığı kalıcı uyarı ertesi gün gelir */if(W.k||W.go==='@karar')AP.due={t:W.t,go:W.go};UI.apWhy={t,go,d:G.day,k:1};UI.force=true;return;}
  AP.due={t,go};}
function apNews(n){if(AP_CR&&n&&n.imp){apCrit(n.t,AP_CR);return;}
  /* büyük ceza ya da tazminat: bekleme süresine takılmaz, o günkü küçük durağın önüne geçer */if(n&&n.imp&&n.k==='bad'&&apOn('bad')&&!apSkip()&&lsNews(n.t)){apCrit(n.t,n.go||navFind(n.t)||'fin:genel');return;}
  if(apSkip()||!n||!n.imp||(AP_HW&&!hwBiz()))return;const run=!!UI.apRun;
  if(!((n.k==='bad'&&apOn('bad'))||(n.k==='good'&&apOn('good'))||run))return;
  const key=(n.c||newsCat(n))+'|'+n.k,cd=AP.cd||(AP.cd={});if(!run&&cd[key]!=null&&G.day-cd[key]<AP_CD&&AP.g===G)return;
  if(!G.speed&&!UI.apRun)return;cd[key]=G.day;const L=document.getElementById('lmom');/* lansmanın kendi haberi (kötü basın puanı) kartla aynı duraktır */if(apPause(n.t,n.go||navFind(n.t))&&L&&L._n&&n.t.startsWith(L._n))UI.apWhy.lm=1;}
const apOffers=()=>{const q=G.quest&&G.quest.offer?'q'+(G.quest.offer.id||G.quest.offer.nid||'x'):'',B=G.b2b;if(!B)return q;return q+'|'+[...(B.mo||[]),...(B.so||[]),...(B.fo||[]),...(B.ro||[])].map(o=>o.id).join(',');};
/* her gün: durum kuralları (kenar tetiklemeli) ve "olaya kadar" sınırı */
function apDaily(){if(!G)return;const ls=lossInfo();if(UI.apWhy&&G.speed){const W=UI.apWhy;UI.apWhy=null;if(W.k&&AP.g===G&&!AP.due)AP.due={t:W.t,go:W.go};}
  const mine=G.products.filter(p=>p.owner==='P'&&!p.waitLaunch).length,cash=cashTight()&&G.day>60,cap=myActive().some(p=>isHW(p)&&(p.capShort||(p.short&&p.short.length))),
    idl=G.emps.some(e=>idle(e))||(!G.res.active&&G.emps.some(e=>e.role==='res'&&!e.leave)),of=apOffers();
  if(AP.g!==G){const g0=roleGap();Object.assign(AP,{g:G,gapA:Object.fromEntries(g0.map(g=>[g.r,G.day])),gapS:Object.fromEntries(g0.map(g=>[g.r,G.day])),roles:new Set(G.emps.map(e=>e.role)),cash,cap,idle:idl,n:mine,offers:of,cd:{},pend:{},stA:{},stS:{},tg:{},due:null,srvD:null,loss:!!ls,lossD:ls?G.day:null});vwDaily();return;}
  const was={...AP};Object.assign(AP,{cash,cap,idle:idl,n:mine,offers:of});
  /* başlayan sorun, o gün başka bir nedenle durulsa da unutulmaz; düzelirse düşer */
  const P=AP.pend||(AP.pend={});P.cash=cash&&(!was.cash||P.cash);P.cap=cap&&(!was.cap||P.cap);
  if(AP.due&&G.speed){const q=AP.due;AP.due=null;apStop(q.t,q.go,1);return;}
  vwDaily();if(apSkip())return;
  /* süresi dolan kararlar tek durakta; yalnızca oyun gerçekten durduysa "haber verildi" sayılır, durmadıysa ertesi gün yeniden denenir */
  if(apOn('dec')&&ibOn()){const L=(G.inbox||[]).filter(x=>!x.ap&&x.until-G.day<=3).map(x=>({x,d:x.until-G.day,t:(ibView(x)||{}).t})).filter(q=>q.t);if(ibBm()&&!G.bm.cur.ap&&G.bm.cur.d+14-G.day<=3)L.push({x:G.bm.cur,d:G.bm.cur.d+14-G.day,t:LANG_EN?'Board meeting':'Yönetim kurulu toplantısı'});
    if(L.length){L.sort((a,b)=>a.d-b.d);const d=Math.max(0,L[0].d),k=L.length-1;if(apPause((LANG_EN?`${d} day${d===1?'':'s'} left to decide: ${L[0].t}`:`Karar için ${d} gün kaldı: ${L[0].t}`)+(k?(LANG_EN?` (+${k} more)`:` (+${k} karar daha)`):''),'@karar')){for(const q of L)q.x.ap=1;return;}}}
  if(apOn('dec')){const o=prOwed().find(o=>!o.x.ap&&o.x.due-G.day<=3);if(o){const d=Math.max(0,o.x.due-G.day);if(apPause(LANG_EN?`${d} day${d===1?'':'s'} left to keep your promise: compensation for "${o.c.n}"`:`Telafi sözünü tutmak için ${d} gün kaldı: ${o.c.n}`,'@karar'))o.x.ap=1;return;}}
  /* projeyi durduran eksik rol: son kişi ayrılınca hemen, eksik başlayan projede bir hafta sonra; sürerse 90 günde bir */
  {const gp=roleGap(),A=AP.gapA||(AP.gapA={}),S=AP.gapS||(AP.gapS={}),R=new Set(G.emps.map(e=>e.role));for(const r in A)if(!gp.some(g=>g.r===r)){delete A[r];delete S[r];}
    for(const g of gp)if(A[g.r]==null)A[g.r]=AP.roles&&AP.roles.has(g.r)?G.day-7:G.day;AP.roles=R;
    const g=gp.find(g=>G.day-A[g.r]>=7&&(S[g.r]==null||G.day-S[g.r]>=90));if(g&&apOn('gap')){if(apPause(gapTxt(g)+'.','team:ekip',1))S[g.r]=G.day;return;}}
  if(P.cash&&apOn('cash')){if(apPause((LANG_EN?`Cash fell below 3 months of fixed costs (${money(G.cash)}).`:`Nakit 3 aylık sabit giderin altına indi (${money(G.cash)}).`),'fin:genel',1))P.cash=false;return;}
  if(P.cap&&apOn('cap')){P.cap=false;const p=myActive().find(p=>isHW(p)&&(p.capShort||(p.short&&p.short.length)));return apPause((LANG_EN?`${p?p.name+': ':''}production is short of capacity or parts.`:`${p?p.name+': ':''}üretimde kapasite ya da parça yetmiyor.`),'mfg');}
  if(mine>was.n&&apOn('launch')){const p=G.products.filter(p=>p.owner==='P'&&!p.waitLaunch).sort((a,b)=>(b.launch||0)-(a.launch||0))[0],sv=isSrv(p)&&srvNeed()>0;if(sv)AP.srvD=G.day;
    const ok=apPause((LANG_EN?`${p?p.name:"New products"} launched.${p&&p.review!=null?` Press score ${fx(p.review,1)}/10.`:''}`:`${p?p.name:'Yeni ürün'} piyasaya çıktı.${p&&p.review!=null?` Basın puanı ${fx(p.review,1)}/10.`:''}`)+(sv?' '+srvMsg():''),sv?'@raf':'prod');
    /* lansman kartı ekrandaysa ikisi tek duraktır; raf sayısı ilk günün talebiyle güncellenir */const L=document.getElementById('lmom');if(ok&&L){UI.apWhy.lm=1;const rb=L.querySelector('[data-act=rack]');if(rb)rb.outerHTML=srvBtn('primary');}return;}
  /* sunucu yetmiyor: en çok 90 günde bir hatırlatır */
  if(apOn('cap')&&srvShort()&&(AP.srvD==null||G.day-AP.srvD>=90)){AP.srvD=G.day;return apPause(srvMsg(),'@raf');}
  /* bekleyebilenler lansmandan sonra gelir: o günün lansman durağını yutmasınlar */
  if(stallStop()||ipoStop())return;
  /* uzayan zarar: başladığında ve sürdükçe 180 günde bir */
  if(ls&&apOn('loss')&&(AP.lossD==null||G.day-AP.lossD>=180)){if(apPause(lossTxt(ls)+'. '+ls.why,ls.go,1))AP.lossD=G.day;return;}
  if(vwStop())return;
  if(idl&&!was.idle&&apOn('idle'))return apPause((LANG_EN?"You have idle employees.":'Boşta kalan çalışanların var.'),'team:ekip');
  if(of!==was.offers&&of.length>was.offers.length&&apOn('offer'))return apPause((LANG_EN?"A new offer arrived.":'Yeni bir teklif geldi.'),G.quest&&G.quest.offer&&!was.offers.startsWith('q')?'quest':'market:toptan');
  if(UI.apRun&&G.day-UI.apRun.d0>=AP_MAX)return apPause((LANG_EN?`Nothing important happened for ${AP_MAX} days.`:`${AP_MAX} gün boyunca önemli bir gelişme olmadı.`),null);}
/* rakip hamlesi: haberden önce çağrılır ki Git düğmesi doğru bölüme gitsin */
function apRival(t,go){if(apOn('rival')&&!apSkip())apPause(t,go);}
function apMonthly(){if(apOn('month')&&!apSkip())apPause((LANG_EN?`Month closed: ${fmtMonth(G.day)}.`:`Ay kapandı: ${fmtMonth(G.day)}.`),'fin:genel');}
function apAct(a,ds){
  if(a==='apgo'){UI.apWhy=null;if(!G.over&&!G.pending)G.speed=G.prevSpeed||1;return;}
  if(a==='apx'){UI.apWhy=null;return;}
  if(a==='runev'){if(G.over)return;if(UI.apRun){UI.apRun=null;G.speed=G.prevSpeed||1;return;}UI.apWhy=null;G.runTo=null;G.prevSpeed=G.speed||G.prevSpeed||1;UI.apRun={d0:G.day};G.speed=3;return;}
  if(a==='apoff'){const P=PREF.ap||(PREF.ap={});P.off=!P.off;prefSave();return;}
  if(a==='aprule'){const k=ds.k;if(!AP_RULES.some(r=>r[0]===k))return;const P=PREF.ap||(PREF.ap={});P[k]=!apOn(k);prefSave();}}
/* haber şeridi: otomatik duraklatma nedeni */
const apGoBtn=W=>!W.go?'':W.go==='@raf'?(srvNeed()>0?srvBtn():''):W.go==='@ata'?stallBtn():W.go==='@al'?(roleTight()?hireBtn(roleTight().r):''):W.go==='@tur'?(ipoStep()?ipoBtn(ipoStep(),'primary'):''):W.go==='@karar'?`<button class="btn sm primary" data-act="ibbox">${LANG_EN?'Decide':'Karar ver'}</button>`:`<button class="btn sm ghost" data-act="tab" data-tab="${W.go}">${LANG_EN?'Go':'Git'}</button>`;
/* durak yazısı düğmeyle birlikte güncellenir: iş görüldüyse eski cümle kalmaz */
function apTxt(W){const T=LANG_EN;
  if(W.go==='@tur')return ipoNow()||W.t;
  if(W.go==='@al'){const x=roleTight();return x?tightTxt(x)+'.':T?'The bottleneck is gone.':'Darboğaz kalmadı.';}
  if(W.go==='@ata'&&!projStall().length)return T?'The project is moving again.':'Proje yeniden ilerliyor.';
  return W.t;}
/* dar ekranda yazı düğmelerin yanına en çok üç satırda sığmıyorsa kendi satırına geçer */
function apTwo(txt,go){const w=window.innerWidth;if(w>640)return false;
  const b=go.replace(/<[^>]*>/g,'').length,n=ibCount()?36:0,av=w-32-(b?b*7.2+28:0)-(LANG_EN?86:72)-44-n-6;
  return av<90||txt.length*6.4/av>2.7;}
function vApNote(){const W=UI.apWhy;if(!W||!G||G.speed)return '';const tx=apTxt(W),go=apGoBtn(W),two=apTwo(tx,go)?' ap-two':'';
  return (LANG_EN?`<div class="ap-note${two}" role="status"><span class="tk-chip c-dec">Paused</span><span class="ap-t">${esc(tx)}</span>${W.go==='@karar'?'':decBtn()}${go}<button class="btn sm ${W.go==='@karar'?'ghost':'primary'}" data-act="apgo">Resume</button><button class="btn sm ghost ap-x" data-act="apx" aria-label="Close">✕</button></div>`:`<div class="ap-note${two}" role="status"><span class="tk-chip c-dec">Duraklatıldı</span><span class="ap-t">${esc(tx)}</span>${W.go==='@karar'?'':decBtn()}${go}<button class="btn sm ${W.go==='@karar'?'ghost':'primary'}" data-act="apgo">Devam</button><button class="btn sm ghost ap-x" data-act="apx" aria-label="Kapat">✕</button></div>`);}
function vApPrefs(){const P=apPref(),off=!!P.off;
  return (LANG_EN?`<div class="col" style="gap:6px"><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm ${off?'':'primary'}" data-act="apoff" aria-pressed="${!off}">Auto-pause: ${LANG_EN?(off?'off':'on'):off?"off":"open"}</button><span class="small muted">While the game runs, it pauses when one of the situations you chose happens, and the reason appears in the news strip. The ⏩ Until next event button plays at top speed and stops at the first important development.</span></div>
    ${off?'':`<div class="ap-g">${AP_RULES.map(([k,n,d])=>{const on=apOn(k);return `<label class="ap-r"><input type="checkbox" data-act="aprule" data-k="${k}" ${on?'checked':''}> <span><b>${n}</b><span class="small muted">${d}</span></span></label>`;}).join('')}</div>`}</div>`:`<div class="col" style="gap:6px"><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm ${off?'':'primary'}" data-act="apoff" aria-pressed="${!off}">Otomatik duraklatma: ${LANG_EN?(off?'off':'on'):off?'kapalı':'açık'}</button><span class="small muted">Oyun akarken seçtiğin durumlardan biri olunca oyun durur ve nedeni haber şeridinde görünür. ⏩ Olaya kadar düğmesi en yüksek hızda oynatıp ilk önemli gelişmede durur.</span></div>
    ${off?'':`<div class="ap-g">${AP_RULES.map(([k,n,d])=>{const on=apOn(k);return `<label class="ap-r"><input type="checkbox" data-act="aprule" data-k="${k}" ${on?'checked':''}> <span><b>${n}</b><span class="small muted">${d}</span></span></label>`;}).join('')}</div>`}</div>`);}
