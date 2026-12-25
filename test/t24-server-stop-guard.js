/* v200: sunucu tuzağı, iflas uyarısı, pencere koruması, tek duraklı lansman, kart yeri, para yazısı, toplu raf */
const {open}=require('../tools/page');
let bad=0;const ok=(c,n,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+n+(c?'':' '+JSON.stringify(x)));};
const base=()=>{closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.cofW=null;UI.cofC=null;G.pending=null;PREF.decide='urgent';const c=genCand();c.role='design';G.cands=[c];act('hire',{id:c.id});AP.g=null;apDaily();G.speed=0;UI.force=true;render();};
const clr=()=>{G.pending=null;G.cofW=null;G.inbox=[];UI.apWhy=null;UI.msQ=[];if(UI.modal)closeModal();document.querySelectorAll('#lmom,#mscard').forEach(e=>e.remove());};
const fin=cat=>{UI.draft=defaultDraft(cat);act('startproj',{});const q=G.projects[G.projects.length-1];q.pts=100;q.sk=300;for(const t in q.req)q.prog[t]=q.req[t];};
(async()=>{
 for(const [w,h,lang] of [[390,844,'tr'],[1366,768,'en']]){
  const {b,pg,errs}=await open({seed:7,w,h,lang}),N=w<600?'telefon ':'masaüstü ';
  await pg.evaluate(`window.clr=${clr};window.fin=${fin};window.base=${base};base()`);
  // 1 sihirbaz
  const wz=await pg.evaluate(()=>{const o={};for(const c of ['app','saas']){act('tab',{tab:'dev'});act('pickcat',{cat:c});o[c]=[1,2,3].map(k=>{act('devstep',{k});return !!document.querySelector('#main .srv-n');});}return o;});
  ok(wz.saas.every(Boolean)&&!wz.app.some(Boolean),N+'geliştirme adımları sunucuyu söylüyor',wz);
  // 1+4 lansman: tek durak, kartta raf düğmesi
  await pg.evaluate(()=>{clr();fin('saas');G.speed=1;});await pg.waitForSelector('#lmom',{timeout:5000});await pg.waitForTimeout(300);
  const l=await pg.evaluate(()=>({sv:!!document.querySelector('#lmom .srv-n'),btn:!!document.querySelector('#lmom [data-act=rack]'),lm:!!(UI.apWhy&&UI.apWhy.lm),sp:G.speed,open:navOk('infra:ofis'),n:+(document.querySelector('#lmom [data-act=rack]')||{dataset:{}}).dataset.n,tk:+(document.querySelector('.ap-note [data-act=rack]')||{dataset:{}}).dataset.n}));
  ok(l.sv&&l.btn&&l.lm&&l.sp===0&&l.n>=1&&l.n===l.tk,N+'lansman kartı raf ekletiyor, oyun tek nedenle durdu',l);ok(l.open,N+'sunucu bölümü açık',l);
  await pg.click('#lmom [data-act=rack]');
  const l2=await pg.evaluate(()=>({r:G.racks,card:!!document.getElementById('lmom'),sp:G.speed}));ok(l2.r===l.n&&!l2.card&&l2.sp===1,N+'tek dokunuş: raf eklendi, oyun sürüyor',l2);
  const sub=await pg.evaluate(()=>{G.speed=0;for(let i=0;i<40;i++){step();clr();}return G.products.find(p=>p.owner==='P'&&p.cat==='saas').units;});ok(sub>0,N+'abone geliyor',sub);
  // 4 uygulama lansmanı: haber şeridindeki Devam ilk basışta çalışır; boş yere dokunmak da
  for(const how of ['devam','bos','kart']){
   await pg.evaluate(()=>{clr();G.racks=500;fin('app');G.speed=1;});await pg.waitForSelector('#lmom',{timeout:5000});await pg.waitForSelector('.ap-note');
   if(how==='devam')await pg.click('.ap-note [data-act=apgo]');else if(how==='bos')await pg.mouse.click(4,h/2);else await pg.click('#lmom .lm-act .btn');
   const r=await pg.evaluate(()=>({card:!!document.getElementById('lmom'),sp:G.speed,why:UI.apWhy}));ok(!r.card&&r.sp===1,N+'lansman tek dokunuşla geçiliyor: '+how,r);}
  // 1 sayfa, kart, pencere
  const pr=await pg.evaluate(()=>{G.speed=0;clr();G.racks=0;step();clr();act('tab',{tab:'prod'});const m=document.querySelector('#main'),p=G.products.find(p=>p.owner==='P'&&p.cat==='saas'),o={u:p.units,sum:!!m.querySelector('.psum [data-act=rack]'),tile:!!m.querySelector('.pst-sv')};act('pdet',{id:p.id});o.det=!!document.querySelector('#modal .srv-n.bad [data-act=rack]');closeModal();o.nm=nmItems().top.filter(x=>x.go==='infra:ofis').map(x=>(nmQuick(x)||{}).act);return o;});
  ok(pr.u===0&&pr.sum&&pr.tile&&pr.det&&pr.nm.length===1&&pr.nm[0]==='rack',N+'ürün sayfası, kart, pencere ve sıradaki hamle nedeni söylüyor',pr);
  // 7 toplu raf
  const bulk=await pg.evaluate(()=>{G.cash=5e8;const n=srvNeed(),c=rackCost();act('tab',{tab:'infra:ofis'});const e=[...document.querySelectorAll('#main [data-act=rack]')].map(x=>+x.dataset.n||1),c0=G.cash;act('rack',{n});const r={n,e,r:G.racks,cost:Math.abs(c0-G.cash-c*n)<1,full:G.capFull,short:srvShort()};G.cash=c*1.5;const k=G.racks;act('rack',{n:5});r.no=G.racks===k;r.plan=srvPlan(50);return r;});
  ok(bulk.n>1&&bulk.e.includes(bulk.n)&&bulk.e.includes(1)&&bulk.r===bulk.n&&bulk.cost&&!bulk.full&&!bulk.short&&bulk.no&&bulk.plan===1,N+'gereken raf tek seferde ekleniyor',bulk);
  // 2 iflas uyarısı
  const cr=await pg.evaluate(()=>{const o={},say=()=>critNews(()=>news('IFLAS','bad',true));clr();G.cash=5e6;G.day=400;AP.g=null;apDaily();
   G.speed=3;news('Baska kotu','bad',true);say();o.same=UI.apWhy&&UI.apWhy.t;clr();G.speed=3;AP.cd={};news('Nakit once','bad',true);UI.apWhy=null;G.speed=3;G.day+=10;say();o.cd=UI.apWhy&&UI.apWhy.t;
   clr();G.speed=0;UI.apWhy=null;say();o.win0=UI.apWhy;G.speed=3;G.day++;apDaily();o.win=UI.apWhy&&UI.apWhy.t;
   clr();G.speed=3;UI.apWhy={t:'KARAR',go:'@karar',d:G.day};G.speed=0;say();const a=UI.apWhy.t;G.speed=3;G.day++;apDaily();o.dec=a+'>'+UI.apWhy.t;
   /* nakit eşiği karar penceresinin açık olduğu gün aşılırsa unutulmaz */clr();AP.g=null;apDaily();G.cash=10;G.speed=0;apDaily();o.c0=!!UI.apWhy;G.speed=3;G.day++;apDaily();o.c1=UI.apWhy&&UI.apWhy.go;act('apgo',{});G.speed=3;G.day++;apDaily();o.c2=!!UI.apWhy;
   /* uyarıdan sonra aynı gün karar penceresi açılır, cevap verilince oyun sürer: uyarı ertesi gün yine durdurur; Devam denince bir daha gelmez */
   G.cash=5e6;clr();AP.g=null;apDaily();G.speed=2;say();triggerChoice('crunchx' in EVD?'crunchx':'ceofeud',{},true);const sp0=G.speed;G.pending=null;UI.modal=null;renderModal();G.speed=G.prevSpeed||1;G.day++;apDaily();o.after=[sp0,G.speed,UI.apWhy&&UI.apWhy.t];act('apgo',{});G.day++;apDaily();o.once=[G.speed>0,!!UI.apWhy];
   PREF.ap={off:true};clr();G.speed=3;say();o.off=G.speed;PREF.ap={};G.cash=5e6;clr();G.speed=0;return o;});
  ok(cr.same==='IFLAS'&&cr.cd==='IFLAS'&&!cr.win0&&cr.win==='IFLAS'&&cr.dec==='IFLAS>KARAR'&&cr.after.join()==='0,0,IFLAS'&&cr.once.join()==='true,false',N+'iflas uyarısı kaybolmuyor',cr);ok(!cr.c0&&cr.c1==='fin:genel'&&!cr.c2,N+'nakit eşiği unutulmuyor, bir kez durduruyor',cr);ok(cr.off===3,N+'kapalı duraklatmaya saygı',cr);
  // 3 pencere koruması
  await pg.evaluate(()=>{clr();G.speed=0;setTimeout(()=>triggerChoice('leak',EVD.leak.make(),true),30);});await pg.waitForSelector('#modal .opt',{timeout:3000});
  const bx=await pg.locator('#modal .opt').first().boundingBox();await pg.mouse.click(bx.x+20,bx.y+10);const g1=await pg.evaluate(()=>!!G.pending);await pg.keyboard.press('Enter');const g2=await pg.evaluate(()=>!!G.pending);await pg.waitForTimeout(700);
  const bx2=await pg.locator('#modal .opt').first().boundingBox();await pg.mouse.click(bx2.x+20,bx2.y+10);const g3=await pg.evaluate(()=>!!G.pending);ok(g1&&g2&&!g3,N+'yeni açılan pencere ilk an seçim almıyor, sonra alıyor',{g1,g2,g3});
  await pg.evaluate(()=>{/* boş veriyle açılan karar tutar taşımaz */G.cash=5e6;G.month=newMonth();clr();act('tab',{tab:'prod'});UI.force=true;render();});await pg.click('#main .pst');const ar=await pg.evaluate(()=>({m:UI.modal&&UI.modal.kind,arm:!!document.querySelector('.modal.arm')}));ok(ar.m==='pdet'&&!ar.arm,N+'oyuncunun açtığı pencere hemen kullanılıyor',ar);
  // 5 kart öğreticiyi örtmez (şerit karttan sonra çıkar)
  const ms=await pg.evaluate(async()=>{clr();clearTimeout(UI.msWait);UI.msWait=null;act('tab',{tab:'prod'});G.speed=1;UI.msQ=[{k:'val',t:'KART',s:'x'}];msShow();const E=()=>document.getElementById('mscard'),was=E().offsetTop;const co=document.querySelector('#coach');const hit=()=>{const a=E().getBoundingClientRect(),c=document.querySelector('.coach').getBoundingClientRect();return a.top<c.bottom-1&&a.bottom>c.top+1;};
   E().style.top='';G.tut={on:true,step:6,seen:{dash:true,team:true,dev:true,office:true}};act('tab',{tab:'dash'});window.scrollTo(0,0);UI.force=true;render();const c=document.querySelector('.coach');if(!c)return{no:1};const r=c.getBoundingClientRect();E().style.top=Math.round(r.top+10)+'px';E().style.animation='none';const h0=hit();msPlace();const h1=hit();render();const o={h0,h1,h2:hit()};E().remove();G.tut.on=false;G.speed=0;return o;});
  ok(ms.h0&&!ms.h1&&!ms.h2,N+'kilometre taşı kartı öğreticiyi örtmüyor',ms);
  // 6 para yazısı
  const fl=await pg.evaluate(()=>{clr();G.speed=1;feelMonth(1,-8893);feelMonth(1,-8894);const L=[...document.querySelectorAll('.fly')],e=L[0],s=document.querySelector('#stats .stat').getBoundingClientRect();if(!e)return{};e.style.animation='none';const r=e.getBoundingClientRect();const o={n:L.length,in:r.left>=s.left&&r.right<=s.right&&r.top>=s.top&&r.bottom<=s.bottom,fit:e.scrollWidth<=e.clientWidth};e.remove();openModal('help');feelMonth(1,5);o.mod=document.querySelectorAll('.fly').length;closeModal();G.speed=0;return o;});
  ok(fl.n===1&&fl.in&&fl.fit&&fl.mod===0,N+'para yazısı nakit kutusunun içinde',fl);
  ok(!errs.length,N+'sayfa hatası yok',errs.slice(0,3));bad+=errs.length;await b.close();}
 console.log('ERRS '+bad);process.exit(bad?1:0);
})();
