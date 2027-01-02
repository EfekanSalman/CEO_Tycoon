/* v212: Türkçe ekler okunuşa uyar, ofiste boşta sayısı her yerde aynı, duraklayınca ofis düğmeleri yer değiştirmez,
   dar telefonda durak yazısı okunur */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const EK=[['%15','den',"'ten"],['%20','e',"'ye"],['%2,75','den',"'ten"],['%3,25','e',"'e"],['%2,50','den',"'den"],[40,'e',"'a"],[30,'de',"'da"],[6,'e',"'ya"],[9,'e',"'a"],[3,'i',"'ü"],[100,'e',"'e"],[1000,'e',"'e"],[0,'e',"'a"],['1.000.000','e',"'a"],
 ['12 Kas 2026','e',"'ya"],['5 Oca 2024','e',"'e"],['5 Oca 2030','den',"'dan"],['5 Oca 2023','den',"'ten"],['5 Oca 2020','e',"'ye"],['$50M','i',"'ı"],['$1,5B','i',"'ı"],
 ['Vietnam','i',"'ı"],['Türkiye','i',"'yi"],['Çin','i',"'i"],['Güney Kore','de',"'de"],['Kuzey Amerika','e',"'ya"],['Tayvan','de',"'da"],['Meksika','i',"'yı"],['Las Vegas','de',"'ta"],['Nimbus Bulut','in',"'un"],['Orion Mobil','e',"'e"],['Lumo Labs','e',"'a"],['Garaj Labs','de',"'ta"],['Galaxy','e',"'ye"],['Ümit Gül','i',"'ü"],['XR','e',"'ye"],['Garaj OS 10','in',"'un"],
 [6,'si',"'sı"],[20,'sini',"'sini"],[80,'sini',"'ini"],[75,'sine',"'ine"],[50,'sinin',"'sinin"],[40,'sinden',"'ından"],[3,'si',"'ü"],[9,'sini',"'unu"],['','e',''],['<b>48</b>','si',"'i"]];
const run=async(w,lang)=>{const ad=w+lang,{b,pg,errs}=await open({seed:5,w,h:w<700?740:768,lang}),E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.inbox=[];G.cash=5e7;G.day=800;});
 if(!E&&w===360){const r=await pg.evaluate(L=>L.filter(([x,t,y])=>ek(x,t)!==y).map(([x,t,y])=>[x,t,y,ek(x,t)]),EK);ok('ekler',!r.length,r);
  const n=await pg.evaluate(()=>{const o=[];for(const r of ['vietnam','tayvan','turkiye','cin'])o.push(ekle(REGIONS[r],'i'),ekle(REGIONS[r],'de'));return o;});ok('bölge adları',n.join()==="Vietnam'ı,Vietnam'da,Tayvan'ı,Tayvan'da,Türkiye'yi,Türkiye'de,Çin'i,Çin'de",n);}
 /* boşta sayısı */
 const r=await pg.evaluate(async()=>{const z=ms=>new Promise(f=>setTimeout(f,ms)),mk=(role,x)=>{const e=JSON.parse(JSON.stringify(G.emps.find(y=>y.founder)||G.emps[0]));return Object.assign(e,{id:nid(),founder:false,cof:false,role,proj:null,leave:null,desk:null,name:'Test '+role+(x&&x.leave?' izin':'')},x||{});};
  G.office=3;G.projects=[];G.res.active=null;G.emps.forEach(e=>{e.proj=null;});G.emps.push(mk('hw'),mk('hw'),mk('design'),mk('res'),mk('mkt'),mk('mkt',{leave:{type:'sick',until:G.day+9}}));
  act('tab',{tab:'office'});UI.selEmp=null;UI.force=true;render();await z(80);const t=document.querySelector('#main').innerText.replace(/\s+/g,' ');
  const h=/(\d+) (?:çalışıyor|working) · (\d+) (?:boşta|idle) · (\d+) (?:izinde|on leave)/.exec(t),l=/(?:Boşta|Idle) \((\d+)\)/.exec(t);
  return {t:t.slice(0,200),h:h&&h.slice(1,4).map(Number),l:l&&+l[1],n:G.emps.length,i:G.emps.filter(idle).length,dep:G.emps.filter(depActive).length,tx:/depoya parça|parts for the depot/.test(t)};});
 ok(ad+' başlık ve liste aynı',r.h&&r.h[1]===r.l&&r.l===r.i+1&&r.h[2]===1&&r.h[0]+r.h[1]+r.h[2]===r.n,r);ok(ad+' depo açıklaması',r.tx===(r.dep>0),r);
 /* düğmeler */
 const p=await pg.evaluate(async()=>{const o=[];for(const s of [1,0]){G.speed=s;UI.apWhy=null;UI.force=true;render();await new Promise(f=>setTimeout(f,60));const q=document.querySelector('#main .ph'),y0=q.getBoundingClientRect().y;o.push([...q.querySelectorAll('.btn:not([data-act$=start])')].map(x=>{const c=x.getBoundingClientRect();return x.dataset.act+':'+Math.round(c.x)+','+Math.round(c.y-y0);}).join(' '));}o.push(!!document.querySelector('#main .ph [data-act=start]'));return o;});
 ok(ad+' düğmeler yerinde',p[0]===p[1]&&p[0].includes('tab')&&p[2],p);
 /* şerit */
 const s=await pg.evaluate(async()=>{const sb=srvNeed,o={},z=()=>new Promise(f=>setTimeout(f,60)),T=LANG_EN;const sh=async(k,t,go,load)=>{UI.apWhy={t,go,d:G.day};srvNeed=load?()=>9:sb;UI.force=true;render();await z();const e=document.querySelector('.ap-t'),n=document.querySelector('.ap-note'),R=n.getBoundingClientRect();
   o[k]={w:Math.round(e.getBoundingClientRect().width),kes:e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2,tas:[...n.querySelectorAll('.btn,.tk-dec')].some(x=>x.getBoundingClientRect().right>R.right+1),y:Math.round(R.height),iki:n.classList.contains('ap-two'),b:n.innerText.replace(/\s+/g,' ').slice(-60)};};
  const uz=T?'Garage Service 14 launched. Press score 6.5/10. Your servers are full: new subscribers are being turned away.':'Garaj Servis 14 piyasaya çıktı. Basın puanı 6,5/10. Sunucuların dolu: yeni aboneler geri çevriliyor.';
  triggerChoice('cofdis',{});await sh('karar',uz,'@raf',1);G.inbox=[];await sh('raf',uz,'@raf',1);await sh('ceza',T?'The data leak you hid was uncovered by journalists! Big scandal: brand −10, $75.76M fine.':'Gizlediğin veri sızıntısı gazeteciler tarafından ortaya çıkarıldı! Skandal büyük: marka −10, $75,76M ceza.','infra:guvenlik');await sh('kisa',T?'You went public.':'Halka açıldın.','fin:genel');return o;});
 if(w<700)ok(ad+' durak yazısı tam',Object.values(s).every(x=>!x.kes&&!x.tas)&&s.karar.w>250&&s.raf.w>250&&/raf|rack/.test(s.raf.b),s);else ok(ad+' masaüstü tek satır',Object.values(s).every(x=>!x.iki&&!x.tas),s);
 ok(ad+' kısa yazı tek satır',!s.kisa.iki&&s.kisa.y<50,s.kisa);if(w===360)console.log(JSON.stringify(s));
 if(errs.length)bad++;console.log(ad,'ERR',errs.length,errs.slice(0,3).join(' | '));await b.close();};
(async()=>{await Promise.all([run(360,'tr'),run(360,'en')]);await Promise.all([run(412,'tr'),run(768,'tr'),run(1366,'tr')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
