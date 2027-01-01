/* v211: büyük ceza o günkü küçük durağın önüne geçer, zararına satılan ürün ve sert kâr düşüşü söylenir, aktivistin talebi tutarını yazar,
   raf önerisi kendi nakit uyarısını tetiklemez, dar telefonda şirket adı ve tarih sığar */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(w,h,lang)=>{const ad=w+lang,{b,pg,errs}=await open({seed:5,w,h,lang});const E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e8;G.day=800;});
 /* 1: büyük kayıp */
 const k=await pg.evaluate(()=>{const o={},T=LANG_EN,R0=step0;let job=()=>{};step0=()=>job();const clr=()=>{UI.apWhy=null;AP.g=G;AP.cd={};AP.due=null;G.speed=3;G.cash=5e8;G.pending=null;},W=()=>UI.apWhy&&UI.apWhy.t,
   ceza=a=>{spend(a,'other');news((T?'Test fine: ':'Deneme cezası: ')+money(a)+'.','bad',true,'fin:genel');},ist=()=>news('Ada Test istifa etti. Morali uzun süredir çok düşüktü.','bad',true);
   const go=(f)=>{clr();job=f;step();return [W(),G.speed,AP.due&&AP.due.t,UI.apWhy&&UI.apWhy.go];};
   o.istifa=go(()=>{ist();ceza(5e7);});o.lansman=go(()=>{apPause('L çıktı.','prod');ceza(5e7);});o.nakit=go(()=>{apPause('Kalıcı uyarı.','fin:genel',1);ceza(5e7);});o.iki=go(()=>{ceza(6e7);ceza(5e7);});
   clr();AP.cd={};const key=(newsCat({t:'x',go:'fin:genel'}))+'|bad';for(const c of NEWS_C)AP.cd[c[0]+'|bad']=G.day;job=()=>ceza(5e7);step();o.bekleme=W();AP.cd={};
   for(const c of NEWS_C)AP.cd[c[0]+'|bad']=G.day;UI.apWhy=null;G.speed=3;G.cash=5e8;job=()=>ceza(5e6);step();o.kucuk=[W(),G.speed];
   /* kural kapalıysa ve oyuncunun kendi kararında öne geçmez */
   PREF.ap={bad:false};o.kapali=go(()=>{apPause('L çıktı.','prod');ceza(5e7);});PREF.ap={};
   clr();apPause('L çıktı.','prod');job=()=>{};spend(5e7,'other');news(money(5e7),'bad',true);o.karar=W();step0=R0;clr();UI.apWhy=null;G.speed=0;return o;});
 ok(ad+' büyük ceza öne geçer',[k.istifa,k.lansman,k.nakit].every(x=>/50/.test(x[0])&&x[1]===0&&x[3]==='fin:genel')&&!k.istifa[2]&&!k.lansman[2]&&k.nakit[2]==='Kalıcı uyarı.'&&/50/.test(k.iki[0])&&/60/.test(k.iki[2]),k);
 ok(ad+' bekleme süresi ve sınırlar',/50/.test(k.bekleme)&&!k.kucuk[0]&&k.kucuk[1]===3&&k.kapali[0]==='L çıktı.'&&k.karar==='L çıktı.',k);
 /* 2: zararına satılan ürün */
 const z=await pg.evaluate(async()=>{const o={},txt=()=>{UI._advT=null;const n=nmItems();return [...n.top,...n.rest].map(x=>x.t+'|'+x.d+'|'+((nmQuick(x)||{}).act||''));};
   const mk=(id,cat,x)=>({id,cat,owner:'P',name:'Deneme '+id,active:true,score:S(cat),price:10,units:1e5,unitCost:2,share:0.2,bugs:0,sat:80,launch:G.day-200,sr:0,fg:0,fgv:0,lost:0,h:[1,2],camp:0,review:8,...x});
   const a=mk(9001,'saas',{price:10}),p=mk(9002,'phone',{price:200,sr:20000,fg:5000,fgv:5000*240,spec:{os:0,node:28},plan:{site:'x'}});G.products.push(a);const e0=estUC;estUC=()=>240;const sp=siteName;siteName=()=>'x';G.racks=500;G.capLoad=0;
   o.once=!!prodLoss();G.products.push(p);const l=prodLoss();o.l=[l.id,Math.round(l.l),l.bad,l.t,l.d];o.adv=(()=>{UI._advT=null;const L=advTips();return [L.some(t=>t.id==='ploss'),L.some(t=>t.id==='price'&&t.t.includes(p.name))];})();
   o.ust=nmItems().top.some(x=>x.t===l.t);o.liste=txt().filter(t=>t.includes(l.t));UI.quiet=true;for(const s of ['prod','mfg']){act('tab',{tab:s});o[s]=pageSum();}
   act('tab',{tab:'dash'});UI.quiet=false;UI.force=true;render();const B=document.querySelector('#main .nm-act [data-act=pdet]');o.dugme=!!B;if(B){B.click();await new Promise(f=>setTimeout(f,80));const I=document.querySelector('#modal [data-price="9002"]');o.pencere=!!I;if(I){I.value=264;I.dispatchEvent(new Event('change',{bubbles:true}));}closeModal();}
   o.fiyat=p.price;o.sonra=[!!prodLoss(),txt().some(t=>t.includes('Deneme 9002'))];
   p.price=200;p.priceLock=G.day+50;PL.g=null;o.yasak=prodLoss().d.includes(fmtDate(p.priceLock));p.priceLock=0;p.launch=G.day-3;PL.g=null;o.yeni=!!prodLoss();p.launch=G.day-200;p.sr=60;p.fg=10;p.fgv=2400;PL.g=null;o.ufak=!!prodLoss();
   G.products=G.products.filter(q=>q!==p&&q!==a);estUC=e0;siteName=sp;return o;});
 ok(ad+' zararına satış',!z.once&&z.l[0]===9002&&z.l[1]===800000&&z.l[2]&&/264/.test(z.l[4])&&/240/.test(z.l[4])&&z.adv[0]&&!z.adv[1]&&z.liste.length===1&&z.ust&&/\|pdet$/.test(z.liste[0]),z);
 ok(ad+' sayfa özeti ve düğme',['prod','mfg'].every(s=>z[s].includes('data-id="9002"')&&(E?/at a loss/:/zararına/).test(z[s]))&&z.dugme&&z.pencere&&z.fiyat===264&&!z.sonra[0]&&!z.sonra[1],z);
 ok(ad+' sınırlar',z.yasak&&!z.yeni&&!z.ufak,z);
 /* 3: kâr düşüşü */
 const d=await pg.evaluate(()=>{const o={},m0=monthlyEst,h0=G.hist;let P=5e6;monthlyEst=()=>({...m0(),profit:P});const M=(rev,sal,oth)=>({rev,supply:1e7,prod:5e6,salary:sal,rent:1e6,infra:0,fact:0,interest:0,other:oth}),H=(i,p,m)=>({d:200+30*i,rev:m.rev,profit:p,cash:5e8,m});
   const B=n=>Array.from({length:n},(_,i)=>H(i,4e7,M(7e7,8e6,6e6))),R=()=>{act('tab',{tab:'fin:genel'});UI._advT=null;return [pageSum(),(advTips().find(t=>t.id==='pdrop')||{}).d||''];};
   G.hist=[...B(8),H(8,5e6,M(3.5e7,8e6,6e6))];o.gelir=[profDrop(),...R()];G.hist=[...B(8),H(8,5e6,M(7e7,4.3e7,6e6))];o.maas=[profDrop(),...R()];
   G.hist=[...B(8),H(8,3e7,M(6e7,8e6,6e6))];o.az=profDrop();G.hist=[...B(8),H(8,5e6,M(7e7,8e6,4.1e7))];P=4e7;o.toparladi=profDrop();P=5e6;o.diger=profDrop().k;G.hist=B(3);o.kisa=profDrop();G.hist=h0;monthlyEst=m0;return o;});
 const ar=x=>x.includes(E?'$40':'$40')&&x.includes('→');
 ok(ad+' kâr düşüşü',d.gelir[0]&&d.gelir[0].k==='rev'&&ar(d.gelir[1])&&(E?/revenue fell/:/satış geliri/).test(d.gelir[1])&&d.gelir[2]&&d.maas[0].k==='salary'&&(E?/salaries/:/maaşlar/).test(d.maas[1])&&!d.az&&!d.toparladi&&d.diger==='other'&&!d.kisa,d);
 /* 4: aktivist */
 const v=await pg.evaluate(()=>{const o={},p0=G.pub,q=G.products;G.pub={act:{n:'X Fon',stake:0.07},q:[],sent:1,price:1,shares:1e6,hist:[1]};G.cash=8.16e8;const f=shFightP;shFightP=()=>0.5;const t=k=>{const V=ACT_EV.view({dem:k,tsr:-0.1});return [V.b,V.o[0].d,V.o[0].t];};
   o.cash=t('cash');const E0=G.emps;G.emps=[...E0,...Array.from({length:40-E0.length},(_,i)=>({...E0[0],id:5000+i,founder:false,name:'T'+i}))];o.cost=t('cost');G.emps=E0;G.products=[{owner:'P',active:true,cat:'app',share:0.1,units:5,name:'Zayıf 1'},{owner:'P',active:true,cat:'app',share:0.3,units:5,name:'Güçlü'}];o.cut=t('cut');G.products=q;G.pub=p0;shFightP=f;return o;});
 ok(ad+' aktivist tutarı',v.cash.every(x=>/\$24[45]/.test(x))&&v.cost.every(x=>(E?/\(4 people\)/:/\(4 kişi\)/).test(x))&&v.cut.every(x=>x.includes('(Zayıf 1)')),v);
 /* 5: raf önerisi */
 const r=await pg.evaluate(()=>{const o=[],f=fixedMonthly,c=rackCost();let F=1e4;fixedMonthly=()=>F;for(const [n,F1,cash] of [[30,1e4,1.64e5],[30,4e4,2e5],[5,1e3,1e7],[30,5e4,3e5]]){F=F1;G.cash=cash;const k=srvPlan(n);o.push([k,G.cash-k*c>=3*F,k*c<=cash*0.5||k===1,k]);}fixedMonthly=f;G.cash=5e8;return [o,c];});
 ok(ad+' raf önerisi',r[0].every(x=>x[0]>=1&&x[1]&&x[2])&&r[0][2][0]===5&&r[0][0][0]>1,r);
 /* 6: üst çubuk */
 const u=await pg.evaluate(async()=>{const o=[];for(const [n,d] of [['Garaj Labs',0],['Garaj Labs',970]]){G.name=n;G.day=d;UI.force=true;render();await new Promise(f=>setTimeout(f,50));const c=document.getElementById('coName'),t=document.getElementById('date');o.push([c.scrollWidth,c.clientWidth,t.offsetHeight,t.scrollWidth,t.parentElement.clientWidth,document.documentElement.scrollWidth<=innerWidth,t.textContent]);}return o;});
 ok(ad+' ad ve tarih sığar',u.every(x=>x[0]<=x[1]&&x[2]<22&&x[3]<=x[4]+1&&x[5]),u);
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await Promise.all([run(360,740,'tr'),run(390,844,'en'),run(360,740,'en')]);await Promise.all([run(1366,768,'tr'),run(1366,768,'en')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
