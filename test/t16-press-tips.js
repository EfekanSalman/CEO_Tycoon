// Puan ipuçları (v191): tahmin gerçek puanla tutar, her ipucu söylediği kadar kazandırır, dokununca uygulanır, oyunu değiştirmez.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(()=>{const r={},all=s=>[...document.querySelectorAll(s)];const mid=d=>{const E=devEst(d);return (E.rev[0]+E.rev[1])/2;};
    closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.flags=G.flags||{};G.flags.p1=2;for(const [ro,sk] of [['design',3],['hw',4]]){const c=genCand();c.role=ro;c.skill=sk;c.id=c.id||nid();G.cands.unshift(c);act('hire',{id:c.id});}
    for(const x of ['chip','phone1','pc','os'])if(RESD[x])G.res.done[x]=1;
    // hesap oyunu ve taslağı değiştirmez; araştırma denemesi geri alınır
    r.bad=[];r.kinds={};for(const cat of ['app','saas','os','cpu','phone','pc']){const d=defaultDraft(cat);if(devEst(d).err){r.bad.push(cat+' err');continue;}
      const g0=JSON.stringify(G),d0=JSON.stringify(d),L=devTips(d);if(JSON.stringify(G)!==g0||JSON.stringify(d)!==d0)r.bad.push(cat+' yan etki');
      if(!L.length||L.length>3)r.bad.push(cat+' sayı '+L.length);for(const o of L){r.kinds[o.t]=1;if(!o.n||!o.s||/undefined|NaN/.test(o.n+o.s))r.bad.push(cat+' yazı '+o.n+'/'+o.s);
        if(o.x&&Math.abs(mid(o.x)-mid(d)-o.g)>0.051)r.bad.push(cat+' '+o.k+' '+(mid(o.x)-mid(d))+' '+o.g);}}
    // dokununca uygulanır; ipuçları biter (döngüye girmez)
    act('tab',{tab:'dev'});UI.draft=defaultDraft('phone');UI.devStep=2;render();const m0=mid(UI.draft);let n=0;const sel='.dv-t:not([data-k^="hr"]):not([data-k^="rs"])';while(all(sel).length&&n<20){const m=mid(UI.draft);all(sel)[0].click();render();n++;if(mid(UI.draft)<=m)r.bad.push('artmadı');}
    r.n=n;r.up=mid(UI.draft)-m0;r.sum=faSum(UI.draft.focus);r.tap=all('.dv-t').every(e=>e.getBoundingClientRect().height>=44);r.ov=document.documentElement.scrollWidth-innerWidth;
    // ekip ve araştırma ipuçları: ilgili sayfaya götürür, para harcamaz
    const c=genCand();c.role='soft';c.skill=9.5;G.cands.push(c);UI.draft=defaultDraft('app');render();const c0=G.cash,h=document.querySelector('.dv-t[data-k^="hr"]');r.hr=!!h;if(h){h.click();render();r.hr=UI.tab==='team'&&G.cash===c0&&!!document.querySelector('#main .cd.tut-pick')&&document.querySelector('#main .cd').textContent.includes(c.name);}
    act('tab',{tab:'dev'});G.cands=[];UI.devStep=3;UI.force=true;render();const q=document.querySelector('.dv-t[data-k="rs|fw"]');r.rs=!!q;if(q){q.click();render();r.rs=UI.tab==='res'&&G.cash===c0&&!has('fw');}
    // tahmin gerçek çıkışla tutar
    r.d=[];for(let i=0;i<4;i++){closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;const z=genCand();z.role='design';z.skill=2.5+i;G.cands=[z];act('hire',{id:z.id});const d=UI.draft=defaultDraft(i%2?'saas':'app');for(let k=0;k<3;k++){const t=devTips(UI.draft).find(o=>o.x);if(t)UI.draft=dtApply(UI.draft,t.k);}
      const e=mid(UI.draft);act('startproj',{});const pr=G.projects[0];let k=0;while(G.projects.includes(pr)&&k++<500){step();G.pending=null;UI.modal=null;}r.d.push(+(G.products.filter(p=>p.owner==='P').pop().review-e).toFixed(2));}
    r.avg=r.d.reduce((a,x)=>a+x,0)/r.d.length;return r;});
  for(const k of ['tap','hr','rs'])ok(r[k],k);ok(!r.bad.length,'bad '+r.bad.join(' ; '));ok(r.n>=2&&r.n<20&&r.up>=0.5,'uygula '+r.n+' '+r.up);ok(r.sum===8,'odak '+r.sum);ok(r.ov<=0,'taşma '+r.ov);ok(Math.abs(r.avg)<=0.8,'sapma '+r.d);
  console.log(id,JSON.stringify(r));await b.close();return fail+errs.length;};
Promise.all([one(3,'tr',390,844),one(5,'en',390,844),one(8,'tr',1366,768)]).then(a=>{const n=a.reduce((x,y)=>x+y,0);console.log('ERRS',n);process.exit(n?1:0);});
