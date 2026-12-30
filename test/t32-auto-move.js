/* v208: işi biten kişi bekleyen projeye geçiyor, boşta uygun biri varken işe alım önerilmiyor, kurul gündemi değişiyor, ürün adları tekrarlanmıyor */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(ad,w,h,lang)=>{const {b,pg,errs}=await open({seed:5,w,h,lang});
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e7;G.office=2;G.floors=1;G.day=1200;G.res.active=null;
  window.add=(r,sk,id)=>{const e=Object.assign(genCand(),{id,role:r,skill:sk,salary:5000,morale:75,energy:85,proj:null,leave:null,founder:false});G.emps.push(e);return e;};
  window.prj=(id,req,prog)=>{const p={id,cat:'app',name:'P'+id,d:defaultDraft('app'),ap:'bal',req,prog:Object.assign(Object.fromEntries(Object.keys(req).map(t=>[t,0])),prog||{}),sk:0,pts:0,start:G.day};G.projects.push(p);return p;};});
 /* 1: geçiş */
 const m=await pg.evaluate(()=>{const o={},E=i=>G.emps.find(e=>e.id===i);G.emps=[];G.projects=[];for(let i=0;i<4;i++)add('soft',6,71000+i);add('design',6,71010);
  const A=prj(91001,{soft:900,design:1},{soft:1}),B=prj(91002,{soft:300,design:900}),C=prj(91003,{soft:200});
  /* herkes A'da; A'nın yazılımı bitince boşta kalmazlar, önce kimsesiz projelere dağılırlar */for(const e of G.emps)e.proj=A.id;A.prog.soft=A.req.soft;const n0=G.news.length;G.inbox=[];step();step();
  o.idle=G.emps.filter(idle).length;o.b=G.emps.filter(e=>e.proj===B.id&&e.role==='soft').length;o.c=G.emps.filter(e=>e.proj===C.id).length;o.des=E(71010).proj===B.id;o.news=G.news.filter(n=>/geçti\.|moved to/.test(n.t)).length;
  /* oyuncunun boşa aldığı kişi yerinde kalır, "ata" düğmesi onu da götürür */
  act('tab',{tab:'team:ekip'});E(71000).proj=null;E(71000).hold=1;step();o.hold=E(71000).proj===null;act('nmassign',{});o.back=!!E(71000).proj&&!E(71000).hold;
  /* ayar kapalıysa eskisi gibi */PREF.moveOff=true;E(71001).proj=null;step();o.off=E(71001).proj===null;PREF.moveOff=false;step();o.on=!!E(71001).proj;
  /* iş yoksa kimse bir yere gitmez */G.projects=[];for(const e of G.emps)e.proj=null;step();o.none=G.emps.every(e=>!e.proj);
  o.pref=/moveOff/.test(vPrefs());return o;});
 ok(ad+' geçiş',!m.idle&&m.b===2&&m.c===2&&m.des&&m.news===2&&m.hold&&m.back&&m.off&&m.on&&m.none&&m.pref,m);
 /* çalışan listesindeki seçim gerçekten sabitler */
 const s=await pg.evaluate(()=>{const e=G.emps[0],p=prj(91020,{soft:500}),x=document.createElement('select');x.dataset.assign=e.id;x.innerHTML=`<option value=""></option><option value="${p.id}"></option>`;
  const go=v=>{document.getElementById('main').append(x);x.value=v;x.dispatchEvent(new Event('change',{bubbles:true}));return [e.proj,!!e.hold];};const a=go(String(p.id)),b=go('');return [a,b,p.id];});
 ok(ad+' elle seçim',s[0][0]===s[2]&&!s[0][1]&&s[1][0]===null&&s[1][1],s);
 /* 2: darboğaz */
 const t=await pg.evaluate(()=>{const o={};G.emps=[];G.projects=[];add('soft',4,72000);add('design',4,72001);const A=prj(91005,{soft:4000,design:10}),B=prj(91006,{soft:4000});G.emps[0].proj=A.id;G.emps[1].proj=A.id;o.real=roleTight();
  const e=add('soft',4,72002);e.hold=1;o.idle=roleTight();e.proj=B.id;prj(91007,{soft:4000});o.again=!!roleTight();return o;});
 ok(ad+' darboğaz',t.real&&t.real.r==='soft'&&t.idle===null&&t.again,t);
 /* 3: kurul: 24 toplantı */
 const k=await pg.evaluate(()=>{const o={L:[]};G.projects=[];G.emps=[];for(let i=0;i<8;i++)add(i<2?'res':'soft',6,73000+i);G.rounds={seed:{d:1,amt:1}};const h0=G.hist;G.hist=[1,2,3].map(i=>({d:G.day-30*i,profit:3e6,rev:5e6,cash:1e8,m:{}}));G.speed=0;G.pub=G.pub||{shares:1e8,price:10,sent:1,hist:[]};G.equity=0.6;bmSync();G.bm.hist=[];o.on=[boardOn(),G.bm.mem.length,bmPool()];
  for(let i=0;i<24;i++){G.day+=90;G.cash=1e8;G.bm.cur=null;bmOpen();const C=G.bm.cur;if(!C)return Object.assign(o,{D:[],bos:i,p:bmPool()});o.L.push(C.items.map(x=>x.k));if(i%2)for(const m of G.bm.mem)m.p='cash';else for(const m of G.bm.mem)m.p='growth';const c0=G.cash;bmVote(false);const d=C.res.find(r=>r.k==='div');if(d&&d.pass&&!o.dt){o.dt=[d.dt.includes(money(c0*0.1)),G.news.some(n=>/special dividend|özel temettü/.test(n.t)&&n.t.includes(money(c0*0.1)))||G.news.slice(0,3).map(n=>n.t)];}o.D=(o.D||[]).concat(d&&d.pass?[i]:[]);bmClose();}
  G.hist=h0;G.pub=null;return o;});
 const rep=k.L.slice(1).filter((x,i)=>x.some(q=>k.L[i].includes(q))).length,gap=k.D.slice(1).map((x,i)=>x-k.D[i]);
 ok(ad+' kurul gündemi',!rep&&k.L.every(x=>x.length>=1&&x.length<=3)&&k.D.length>=2&&gap.every(g=>g>=5)&&k.dt&&k.dt[0]===true&&k.dt[1]===true&&new Set(k.L.flat()).size>=4,k);
 /* 4: adlar */
 const n=await pg.evaluate(()=>{const o={};G.projects=[];const q=G.products.find(p=>p.cat==='app'),mk=x=>G.products.push({...JSON.parse(JSON.stringify(q)),id:nid(),owner:'P',name:x,cat:'app'});G.products=G.products.filter(p=>p.owner!=='P');
  const num=x=>+/ (\d+)$/.exec(x)[1];o.a=num(autoName('app'));mk(autoName('app'));mk(autoName('app'));mk('Benim App');o.b=num(autoName('app'));
  /* süren güncelleme numarayı kaydırmaz, büyük numara geri dönmez */G.projects.push({id:nid(),cat:'app',upd:{kind:'minor'},name:'x',req:{soft:9},prog:{soft:0}});o.c=num(autoName('app'));mk(autoName('app').replace(/\d+$/,'9'));o.d=num(autoName('app'));
  /* iki taslak aynı numarayla beklerse ikincisi yeni numara alır; oyuncunun adı değişmez */const d1=defaultDraft('app'),d2={...d1};UI.draft=d1;G.projects=[];const T=()=>{act('startproj',{ok:'1'});act('startproj',{ok:'1'});};T();UI.draft=d2;T();o.names=G.projects.map(p=>p.name);o.own=freshName('app','Benim App');return o;});
 ok(ad+' adlar',n.a===1&&n.b===4&&n.c===4&&n.d===10&&n.names.length>=2&&new Set(n.names).size===n.names.length&&n.own==='Benim App',n);
 /* ayar satırı görünür ve taşmaz */
 const v=await pg.evaluate(async()=>{act('tab',{tab:'infra:kayit'});for(const t in SUBTABS)for(const x of SUBTABS[t]){act('tab',{tab:t+':'+x[0]});UI.force=true;render();if(document.querySelector('#main [data-k=moveOff]'))break;}const e=document.querySelector('#main [data-k=moveOff]');if(!e)return {no:1};const a=e.getAttribute('aria-pressed');e.click();await new Promise(f=>setTimeout(f,150));const r={a,b:document.querySelector('#main [data-k=moveOff]').getAttribute('aria-pressed'),ov:document.documentElement.scrollWidth-innerWidth};PREF.moveOff=false;prefSave();return r;});
 ok(ad+' ayar',!v.no&&v.a==='true'&&v.b==='false'&&v.ov<=0,v);
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await Promise.all([run('telefon',390,844,'tr'),run('masaüstü',1366,768,'en')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
