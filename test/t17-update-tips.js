// Güncelleme ipuçları (v192): tahmin gerçek puanla tutar, seçim tabanda da sayılır, dokununca uygulanır, sınırlar aşılmaz, oyun değişmez.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(()=>{const r={bad:[],d:[]},all=s=>[...document.querySelectorAll(s)],nx=()=>{step();G.pending=null;UI.modal=null;};
    const fresh=(cat,sk)=>{closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;for(const [ro,k] of [['design',sk],['hw',4]]){const c=genCand();c.role=ro;c.skill=k;G.cands=[c];act('hire',{id:c.id});}G.cands=[];for(const x of ['chip','phone1','pc','os'])if(RESD[x])G.res.done[x]=1;G.cash=5e7;
      UI.draft=defaultDraft(cat);act('startproj',{});const q=G.projects[0];q.pts=100;q.sk=100*devSk(q.d);for(const t in q.req)q.prog[t]=q.req[t];finishProject(q);G.pending=null;UI.modal=null;all('#lmom').forEach(e=>e.remove());return G.products.filter(p=>p.owner==='P').pop();};
    for(const cat of ['app','saas','cpu','phone','pc']){const p=fresh(cat,4);if(!p||!p.active){r.bad.push(cat+' çıkmadı');continue;}act('updopen',{id:p.id});act('upsel',{k:'major'});const g0=JSON.stringify(G),L=updTips(p);if(JSON.stringify(G)!==g0)r.bad.push(cat+' yan etki');if(!L.length||L.length>3)r.bad.push(cat+' sayı '+L.length);
      for(const o of L)if(!o.n||!o.s||/undefined|NaN/.test(o.n+o.s))r.bad.push(cat+' yazı '+o.n+'/'+o.s);
      let n=0;const sel='#modal .dv-t:not([data-k^="hr"]):not([data-k^="rs"]):not([data-k^="pr"])';while(all(sel).length&&n<12){const m=updRev(p,...updSel(p)).mid;all(sel)[0].click();n++;if(updRev(p,...updSel(p)).mid<=m)r.bad.push(cat+' artmadı');}
      const [f,a]=updSel(p);if(!n||n>=12||dtMv(f,faOf(p))>2||a.length>2||faSum(f)!==8)r.bad.push(cat+' sınır '+n+' '+dtMv(f,faOf(p))+' '+a.length);
      if(!/\d–\d/.test(document.querySelector('#modal .up-r').textContent))r.bad.push(cat+' tahmin yok');if(document.documentElement.scrollWidth>innerWidth)r.bad.push(cat+' taşma');}
    // seçim yapılmadıysa taban eskisi gibi; özellik ve odak tabanda sayılır
    const p=fresh('app',4),k=ftList('app').find(k=>ftOpen(FT[k])&&!p.feats.includes(k)&&!ftStd(FT[k])),b=faOf(p),up={...b,perf:b.perf+2,sec:b.sec-2};
    r.floor=updFloor(p,p.feats,p.feats,{...b})===p.score*1.1&&updFloor(p,p.feats,[...p.feats,k])>p.score*1.1&&updFloor(p,p.feats,p.feats,up)>p.score*1.1;
    // fiyat ipucu fiyatı değiştirmez, ürünlere götürür
    const s=fresh('saas',4);act('updopen',{id:s.id});act('upsel',{k:'major'});const c=s.price,e=document.querySelector('#modal [data-k^="pr"]');if(e){e.click();r.pr=s.price===c&&!UI.modal&&UI.tab==='prod';}else r.pr='yok';
    // tahmin gerçek güncellemeyle tutar
    for(let i=0;i<4;i++){const q=fresh(i%2?'saas':'app',3+i);for(let j=0;j<150;j++)nx();if(!q.active)continue;act('updopen',{id:q.id});act('upsel',{k:'major'});for(let j=0;j<3;j++){const o=updTips(q).find(o=>o.f||o.add);if(o)updTipGo(o.k);}const E=updRev(q,...updSel(q)).mid;act('updstart',{id:q.id,k:'major'});const pr=G.projects.find(x=>x.upd);if(!pr){r.bad.push('başlamadı');continue;}let n=0;while(G.projects.includes(pr)&&n++<500)nx();r.d.push(+(q.review-E).toFixed(2));}
    r.avg=r.d.reduce((a,x)=>a+x,0)/Math.max(1,r.d.length);return r;});
  ok(!r.bad.length,'bad '+r.bad.join(' ; '));ok(r.floor,'taban');ok(r.pr===true||r.pr==='yok','fiyat');ok(r.d.length>=3&&Math.abs(r.avg)<=0.6,'sapma '+r.d);
  console.log(id,JSON.stringify(r));await b.close();return fail+errs.length;};
Promise.all([one(3,'tr',390,844),one(5,'en',390,844),one(8,'tr',1366,768)]).then(a=>{const n=a.reduce((x,y)=>x+y,0);console.log('ERRS',n);process.exit(n?1:0);});
