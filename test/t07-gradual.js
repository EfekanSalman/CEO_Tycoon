// Kademeli açılış ve görsel mod (v180): yeni oyun 9 sayfayla başlar; bölümler tek tek açılır; hiçbir bölüm kaybolmaz;
// düğmeyle gidilen bölüm hemen açılır; "hepsini aç" ve eski kayıt (G.grad yok) her şeyi gösterir; ortak seçimi ilk üründen sonra gelir.
const {open}=require('../tools/page');
(async()=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m);}};const {b,pg,errs}=await open({seed:4,w:1440,h:900});
  const menu=await pg.evaluate(()=>{const m=document.querySelector('#modal');return {w:m.innerText.trim().split(/\s+/).length,go:!!m.querySelector('.mn-go')};});
  ok(menu.go&&menu.w<40,'visual menu');
  await pg.click('.mn-go');await pg.waitForTimeout(200);
  const r=await pg.evaluate(()=>{const cnt=()=>gradLeaves().filter(k=>navOk(k)&&leafOk(k)).length,out={modal:!!UI.modal,cofW:(G.cofW||[]).length,start:cnt(),by:{},maxDay:0};
    G.tut.on=false;UI.quiet=true;G.products.push({id:nid(),owner:'P',cat:'app',name:'T',score:S('app'),price:5,unitCost:0,launch:G.day,active:true,units:100,share:0.1,total:0,camp:0,h:[]});
    const all=gradLeaves();let prev=cnt();const N=navState();
    for(let d=1;d<=365*8&&!G.over;d++){G.cash=Math.max(G.cash,2e6);step();G.pending=null;G.inbox=[];if(G.grad.last)N.seen[G.grad.last.k]=1;const c=cnt();if(c-prev>8)out.maxDay=c-prev;prev=c;if(d%365===0)out.by[d/365]=c;}
    {const L=GRAD.flatMap(g=>g[0]).concat(GRAD_START);out.unreachable=L.filter((k,i)=>!all.includes(k)||L.indexOf(k)!==i);}out.missing=all.filter(k=>!GRAD_START.includes(k)&&!GRAD.some(g=>g[0].includes(k)));out.noicon=all.filter(k=>!LEAF_IC[k]);out.notext=all.filter(k=>!TIPS[k]);out.over=G.over;return out;});
  console.log('açılış temposu:',JSON.stringify(r));
  ok(!r.modal&&r.cofW>0,'co-founder deferred');ok(r.start===9,'starts with 9');ok(r.by[1]<=22&&r.by[1]>=11,'year 1 pace');ok(!r.missing.length&&!r.unreachable.length,'every section has a place');ok(!r.noicon.length,'icons');ok(r.maxDay===0,'one group at a time');
  const g=await pg.evaluate(()=>{UI.quiet=false;G.over=false;act('scnstart',{s:'garage'});G.tut.on=false;const lk=!navOk('market:medya');act('tab',{tab:'market:medya'});render();const op=navOk('market:medya');
    act('scnstart',{s:'garage'});G.tut.on=false;const n0=gradLeaves().filter(navOk).length;act('gradall',{});render();const n1=gradLeaves().filter(navOk).length;PREF.gradOff=false;
    act('scnstart',{s:'garage'});G.tut.on=false;delete G.grad;render();const n2=gradLeaves().filter(navOk).length;
    act('scnstart',{s:'garage'});G.tut.on=false;const p={id:nid(),owner:'P',cat:'app',name:'T',score:S('app'),price:5,unitCost:0,launch:G.day,active:true,units:100,share:0.1,total:0,camp:0,h:[]};G.products.push(p);render();const early=!!UI.modal;G.day+=12;render();const cof=UI.modal&&UI.modal.kind;closeModal();render();const again=!!UI.modal;
    G.grad.last={k:'market:pazarlama',ks:['market:pazarlama'],d:G.day};navState().un['market:pazarlama']=G.day;render();const card=!!document.querySelector('.grc [data-tab="market:pazarlama"]');act('tab',{tab:'market:pazarlama'});render();const gone=!document.querySelector('.grc');
    act('tab',{tab:'team:ekip'});render();const i=document.querySelector('.vis-i'),x=document.querySelector('.vis-x'),h0=x&&getComputedStyle(x).display;if(i)i.click();render();const y=document.querySelector('.vis-on .vis-x'),h1=y&&getComputedStyle(y).display;
    act('vistoggle',{});render();const full=!document.querySelector('.vis-x');act('vistoggle',{});render();return {lk,op,n0,n1,n2,early,cof,again,card,gone,h0,h1,full};});
  console.log('davranış:',JSON.stringify(g));
  ok(g.lk&&g.op,'navigating opens');ok(g.n0===9&&g.n1>30&&g.n2>30,'unlock all / old save');ok(!g.early&&g.cof==='cofpick'&&!g.again,'co-founder after first product');ok(g.card&&g.gone,'unlock card');ok(g.h0==='none'&&g.h1!=='none'&&g.full,'explanations behind i');
  // menü bildirimi sosyal medyada paylaşılmaz (v180'e kadar "Yeni bölüm açıldı" gönderi oluyor ve markayı etkiliyordu)
  const so=await pg.evaluate(()=>{let n=0;for(let i=0;i<120;i++){news('Yeni bölüm açıldı: Pazar → Şehirler.','good',true);step();G.pending=null;n+=G.soc.posts.filter(p=>/Yeni bölüm/.test(p.txt)).length;}return n;});
  ok(so===0,'menu notices stay out of social media');
  console.log('ERRS',errs.length,JSON.stringify(errs.slice(0,3)));if(fail||errs.length)process.exitCode=1;await b.close();})();
