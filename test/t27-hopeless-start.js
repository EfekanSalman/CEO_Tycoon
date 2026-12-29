/* v203: umutsuz projeye uyarı ve çare, boş ekip ve dolu ofis önerisi, kalıcı onay, pencere arkasında bekleyen lansman kartı, puanlı durak, dokunulabilir düğmeler */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(ad,w,h,lang)=>{const {b,pg,errs}=await open({seed:5,w,h,lang});const E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e7;G.office=2;G.floors=1;for(let i=0;i<400;i++)G.day++;
  window.add=(r,sk,id)=>{const e=Object.assign(genCand(),{id,role:r,skill:sk,salary:5000,morale:75,energy:85,proj:null,leave:null});G.emps.push(e);return e;};
  ['soft','soft','design','hw','hw'].forEach((r,i)=>add(r,6,70000+i));for(const id of ['chip','pc'])if(RESD[id])G.res.done[id]=1;for(const c of ['cpu','pc'])if(!catUnlocked(c))for(const r of RES)if((r.unlock||r.cat)===c)G.res.done[r.id]=1;closeModal();});
 /* 1: bilgisayar. Önerilen parçalar kendi zayıf çipini seçmez */
 const a=await pg.evaluate(()=>{const o={pc:catUnlocked('pc'),cpu:catUnlocked('cpu')};G.day=2400;const R=G.products.filter(p=>p.cat==='cpu'&&p.active).sort((x,y)=>y.score-x.score);for(const p of G.products)if(p.owner!=='P'&&p.active)p.score=S(p.cat)*(0.95+(p.id%5)*0.03);
   const own={...JSON.parse(JSON.stringify(R[0])),id:88001,owner:'P',name:'Zayıf Çip',score:40,active:true};G.products.push(own);const d=defaultDraft('pc'),mid=x=>{const e=devEst(x);return e.err?null:(e.rev[0]+e.rev[1])/2;};o.pick=d.cpu!==88001;o.mid=mid(d);o.weak=mid({...d,cpu:88001});
   own.score=S('cpu')*1.1;o.ownOk=defaultDraft('pc').cpu===88001;own.score=40;
   act('tab',{tab:'dev'});act('pickcat',{cat:'pc'});UI.draft.cpu=88001;UI.draft.ram=0;UI.force=true;render();const L=dvLow(UI.draft);o.fix=!!(L&&L.fix);o.card=!!document.querySelector('.dv-low [data-act=dvfix]');return o;});
 let q={};if(a.card){await pg.locator('.dv-low [data-act=dvfix]').first().click();await pg.waitForTimeout(150);q=await pg.evaluate(()=>{const e=devEst(UI.draft);return {m:(e.rev[0]+e.rev[1])/2,card:!!document.querySelector('.dv-low'),pr:e.price>e.r.uc};});}
 ok(ad+' önerilen parçalar işe yarıyor, zayıf seçim tek dokunuşla düzeliyor',a.pc&&a.cpu&&a.pick&&a.mid>=5&&a.weak<4&&a.ownOk&&a.fix&&a.card&&q.m>=5&&!q.card&&q.pr,{a,q});
 /* işlemci: neden, sıradaki araştırma ve onay */
 const c=await pg.evaluate(()=>{act('pickcat',{cat:'cpu'});UI.force=true;render();const L=dvLow(UI.draft);return {t:L&&L.t+' '+L.s,b:L&&L.btn,tile:catLow('cpu')!=null&&catLow('app')==null};});
 const start=async()=>{const m=pg.locator('#mcta button:visible').filter({hasText:E?'Quick start':'Hemen başlat'}),n=pg.locator('#main button:visible').filter({hasText:E?'Quick start':'Hemen başlat'});await ((await m.count())?m:n).first().click();await pg.waitForTimeout(700);};
 await start();const c1=await pg.evaluate(()=>{const e=document.querySelector('.dv-low.ask'),r=e&&e.getBoundingClientRect();return {n:G.projects.length,ask:!!e,vis:!!r&&r.top>=0&&r.bottom<=innerHeight};});
 if(c1.ask)await pg.locator('.dv-low [data-act=startproj]').click();await pg.waitForTimeout(150);const c2=await pg.evaluate(()=>{const n=G.projects.length;G.projects=[];for(const e of G.emps)e.proj=null;xDo('pickcat',{cat:'cpu'});xDo('startproj',{});const x=G.projects.length;G.projects=[];for(const e of G.emps)e.proj=null;act('tab',{tab:'dev'});act('pickcat',{cat:'app'});UI.force=true;render();return {n,x};});
 await start();const c3=await pg.evaluate(()=>{const n=G.projects.length;return n;});
 ok(ad+' umutsuz işlemci başlamadan soruluyor; iyi proje ve yönetici beklemiyor',/nm/.test(c.t||'')&&/research|araştır/i.test(c.b||'')&&c.tile&&c1.n===0&&c1.ask&&c1.vis&&c2.n===1&&c2.x===1&&c3===1,{c,c1,c2,c3});
 /* 2-3: boş ekip ve dolu ofis */
 const i=await pg.evaluate(()=>{const o={};G.adv&&(G.adv.off=false);G.inbox=[];G.projects=[{id:9001,cat:'cpu',name:'X',d:defaultDraft('cpu'),ap:'bal',req:{hw:500},prog:{hw:0},sk:0,pts:0,start:G.day}];for(const e of G.emps)e.proj=e.role==='hw'?9001:null;const L=nmItems().top,x=L.find(y=>y.q==='idle'),k=x&&nmQuick(x);o.t=x&&x.t;o.k=k&&k.act+':'+(k.tab||'');act('tab',{tab:'dash'});o.btn=!!document.querySelector('.nm-panel [data-act=tab][data-tab=dev].primary');
   let id=71000;while(G.emps.length<officeCap())add('hw',5,id++);for(const e of G.emps)if(e.role!=='res')e.proj=9001;G.hist=[1,2,3].map(()=>({rev:9e6,profit:5e6}));const p=G.products.find(p=>p.owner==='P')||null;const me=monthlyEst;window.monthlyEst0=me;monthlyEst=()=>({...me(),profit:1e6});G.projects[0].prog={hw:0};G.day++;
   const y=nmItems().top.find(z=>z.id==='office'),kk=y&&nmQuick(y);o.off=kk&&kk.act;o.full=offFull();act('tab',{tab:'infra:ofis'});const pb=document.querySelector('#main .psum [data-act=addfloor],#main .psum [data-act=office]');o.pb=!!pb;const c0=officeCap();if(pb)pb.click();o.grow=officeCap()>c0;o.gone=!nmItems().top.concat(nmItems().rest).some(z=>z.id==='office');monthlyEst=me;return o;});
 ok(ad+' boş ekip ve dolu ofis öne çıkıyor, düğmesi çalışıyor',i.t&&i.k==='tab:dev'&&i.btn&&i.full&&i.off&&i.pb&&i.grow&&i.gone,i);
 /* 4: onay gün geçince silinmiyor */
 const w0=await pg.evaluate(()=>{G.projects=[];const app=G.products.find(p=>p.cat==='app'&&p.active);const mk=(n,u,sat)=>({...JSON.parse(JSON.stringify(app)),id:80000+n,owner:'P',name:'P'+n,active:true,units:u,price:1,pm:'ads',sat,score:50,launch:100,bugs:0,review:6});G.products=G.products.filter(p=>p.owner!=='P');for(let n=0;n<2;n++)G.products.push(mk(n,2e6,80));for(let n=2;n<7;n++)G.products.push(mk(n,2000,10));UI.wkAsk=null;act('tab',{tab:'prod'});const b=document.querySelector('#main .psum [data-act=weakask]');if(b)b.click();return !!b;});
 const wk=await pg.evaluate(()=>{const n=myActive().length;G.day+=3;ACTV++;UI.force=true;render();const b=document.querySelector('#main .psum [data-act=weakdo]');if(b)b.click();return {n,b:!!b,k:myActive().length};});
 ok(ad+' satıştan çekme onayı gün değişince kaybolmuyor',w0&&wk.b&&wk.n-wk.k===5,{w0,wk});
 /* 5: lansman kartı pencerenin arkasında bekler */
 await pg.evaluate(()=>{document.querySelectorAll('#lmom,#mscard').forEach(e=>e.remove());closeModal();G.pending=null;G.speed=1;launchMoment(myActive()[0]);G.speed=0;openModal('help');});await pg.waitForTimeout(150);
 const l=await pg.evaluate(()=>{const e=document.getElementById('lmom');return {in:!!e,hid:!!e&&getComputedStyle(e).display==='none'};});await pg.mouse.click(5,5);await pg.evaluate(()=>closeModal());await pg.waitForTimeout(100);
 const l2=await pg.evaluate(()=>{const e=document.getElementById('lmom'),v=!!e&&getComputedStyle(e).display!=='none';if(e)e.remove();return v;});
 ok(ad+' lansman kartı pencereyi örtmüyor, kapanınca geri geliyor',l.in&&l.hid&&l2,{l,l2});
 /* 6: durakta puan */
 const s=await pg.evaluate(()=>{PREF.ap={};G.inbox=[];UI.apWhy=null;G.speed=1;AP.g=null;apDaily();const p={...JSON.parse(JSON.stringify(myActive()[0])),id:89000,name:'Yeni P',review:7.3,launch:G.day+1};G.products.push(p);G.day++;AP.n=G.products.filter(p=>p.owner==='P'&&!p.waitLaunch).length-1;apDaily();const t=(UI.apWhy||{}).t||'';G.speed=0;return t;});
 ok(ad+' lansman durağında basın puanı yazıyor',/Yeni P.*7[.,]3\/10/.test(s),s);
 /* 7: telefonda düğme yüksekliği */
 if(w<700){const z=await pg.evaluate(()=>{const o=[];for(const t of ['dash','team:ekip','prod','market:pay','fin:genel']){act('tab',{tab:t});for(const x of document.querySelectorAll('#main .btn.sm'))if(x.offsetParent&&x.getBoundingClientRect().height<36){o.push(t+' '+x.textContent.trim().slice(0,20)+' '+Math.round(x.getBoundingClientRect().height));break;}if(document.documentElement.scrollWidth>innerWidth+1)o.push(t+' taşma');}return o;});ok(ad+' küçük düğmeler rahat dokunuluyor',!z.length,z);}
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await run('telefon',390,844,'tr');await run('masaüstü',1366,768,'en');console.log('ERRS',bad);process.exit(bad?1:0);})();
