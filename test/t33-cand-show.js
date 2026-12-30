/* v209: aranan aday ekranda ve vurgulu, küçük şirkette değer durağı çıkmıyor ve kendi giderini suçluyor, bitiş yazısı süreye göre, meşgul ekip kırmızı uyarı vermiyor */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(ad,w,h,lang)=>{const {b,pg,errs}=await open({seed:5,w,h,lang});const E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e7;G.office=2;G.floors=1;G.day=1200;G.res.active=null;
  window.add=(r,sk,id)=>{const e=Object.assign(genCand(),{id,role:r,skill:sk,salary:5000,morale:75,energy:85,proj:null,leave:null,founder:false});G.emps.push(e);return e;};
  G.emps=[];['soft','soft','soft','design','hw','hw','res','mkt','sup','ops'].forEach((r,i)=>add(r,6,70000+i));});
 /* 1: aday: aynı sayfadan, başka sayfadan, bölüm kapalıyken, listede zaten varken */
 const R=[];for(const [r,from,col,have] of [['design','team:ekip',0,0],['res','dash',0,0],['design','team:ekip',1,0],['soft','dash',0,1]]){
  await pg.evaluate(([r,from,col,have])=>{UI.candW=null;PREF.pcol={};G.cands=G.cands.filter(c=>c.role!==r);if(have){while(G.cands.length<5)G.cands.push(genCand());const c=genCand();c.role=r;G.cands.push(c);}
   if(col)for(const t of ['Adaylar','Candidates'])PREF.pcol['team:ekip:'+t]=1;act('tab',{tab:from});UI.force=true;render();document.getElementById('tst')?.remove();const B=document.createElement('button');B.dataset.act='candgo';B.dataset.r=r;B.id='tst';B.style.cssText='position:fixed;left:4px;top:300px;z-index:9999;width:44px;height:44px';document.body.append(B);},[r,from,col,have]);
  await pg.waitForTimeout(100);await pg.click('#tst');await pg.waitForTimeout(350);
  R.push(await pg.evaluate(r=>{document.getElementById('tst').remove();const e=document.querySelector('#main .cd.tut-pick[data-r="'+r+'"]'),b=e&&e.querySelector('[data-act=hire]'),q=b&&b.getBoundingClientRect(),t=document.getElementById('top').getBoundingClientRect().bottom,x=q&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
   const o={r,var:!!e,ust:q&&e.getBoundingClientRect().top>=t-1,alt:q&&q.bottom<=innerHeight,tik:!!(x&&b.contains(x)),n:G.emps.length};if(b)b.click();o.al=G.emps.length===o.n+1;o.bitti=candWant()===null;return o;},r));}
 ok(ad+' aday ekranda',R.every(x=>x.var&&x.ust&&x.alt&&x.tik&&x.al&&x.bitti),R);await pg.evaluate(()=>{PREF.pcol={};prefSave();});
 /* 2: değer */
 const v=await pg.evaluate(()=>{const o={},v0=valuation;let V=0;G.pub=null;valuation=()=>V;const T=(v1,v2,fn)=>{VW.g=null;G.emps=G.emps.filter(e=>e.id<80000);V=v1;UI.apWhy=null;AP.g=G;vwDaily();G.day++;vwDaily();G.day++;V=v2;fn&&fn();G.speed=1;const s=vwStop(),D=valDrop(0.25);G.speed=0;return [s,D&&valWhy(D)[0],valLab('x').includes('▼')];};
   o.small=T(2.6e6,1.9e6);o.own=T(2e7,1.4e7,()=>add('soft',5,80001).salary=8e4);o.real=T(2e7,1.4e7);valuation=v0;return o;});
 ok(ad+' değer durağı',!v.small[0]&&v.small[2]&&!v.own[0]&&(E?/monthly costs grew by \$80/:/ayda \$80.* arttı/).test(v.own[1])&&v.real[0],v);
 /* 3: bitiş yazısı */
 const f=await pg.evaluate(()=>{const g=(won,st)=>{G.scn.won=won;G.scn.stars=st;openModal('scnend');const t=document.querySelector('#modal').innerText;closeModal();return t;},e=G.scn.end;const o=[g(e-548,1),g(e-20,1),g(e*0.4|0,3)];G.scn.won=null;G.scn.stars=null;return o;});
 ok(ad+' bitiş yazısı',(E?/with 18 months to spare/:/Süreye 18 ay kala başardın/).test(f[0])&&!(/last minute|Son dakika/).test(f[0])&&(E?/last minute/:/Son dakikada/).test(f[1])&&(E?/Flawless/:/Kusursuz/).test(f[2]),f);
 /* 4: uyarı */
 const u=await pg.evaluate(()=>{const L=[],f=showToast;showToast=function(t,k){L.push([t,k||'']);return f.apply(this,arguments);};const p=(id,req)=>{const x={id,cat:'app',name:'P'+id,d:defaultDraft('app'),ap:'bal',req,prog:Object.fromEntries(Object.keys(req).map(t=>[t,0])),sk:0,pts:0,start:G.day};G.projects.push(x);return x;};
   G.projects=[];const A=p(91001,{soft:900,design:900}),B=p(91002,{soft:900,design:900});assignIdle(A,true);const o={};assignIdle(B);PREF.moveOff=true;assignIdle(B);PREF.moveOff=false;G.emps=G.emps.filter(e=>e.role!=='hw');assignIdle(p(91003,{hw:50}));showToast=f;o.L=L;return o;});
 ok(ad+' meşgul ekip',u.L.length===3&&u.L[0][1]===''&&(E?/busy/:/meşgul/).test(u.L[0][0])&&u.L[1][1]==='bad'&&u.L[2][1]==='bad',u);
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await Promise.all([run('telefon',390,844,'tr'),run('masaüstü',1366,768,'en'),run('küçük telefon',360,640,'tr')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
