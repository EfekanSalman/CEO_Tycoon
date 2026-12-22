// Görsel güncelleme penceresi (v193): tür seçimi, tür başına sınır ve ayrı seçim, önce → sonra değerleri gerçekle tutar, başlatma, yazılı mod durur.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(()=>{const r={bad:[],day:[]},$1=s=>document.querySelector('#modal '+s),all=s=>[...document.querySelectorAll('#modal '+s)],nx=()=>{step();G.pending=null;UI.modal=null;};
    const mk=()=>{closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;const c=genCand();c.role='design';c.skill=4;G.cands=[c];act('hire',{id:c.id});G.cash=5e6;UI.draft=defaultDraft('saas');act('startproj',{});const q=G.projects[0];q.pts=100;q.sk=100*devSk(q.d);for(const t in q.req)q.prog[t]=q.req[t];finishProject(q);G.pending=null;UI.modal=null;const p=G.products.filter(p=>p.owner==='P').pop();p.debt=30;p.bugs=20;return p;};
    let p=mk();act('updopen',{id:p.id});r.n=all('.up-k').length;const g0=JSON.stringify(G);
    // tür seçimi hiçbir şey başlatmaz; küçükte 1, büyükte 2 hak; seçimler ayrı saklanır
    $1('.up-k[data-k="major"]').click();$1('.up-tab[data-k="feat"]').click();for(let i=0;i<4;i++){const t=all('.vz-t:not(.on):not(:disabled)')[0];if(t)t.click();}r.maj=UI.uft.add.length;
    $1('.up-tab[data-k="focus"]').click();for(let i=0;i<4;i++){const t=all('.vz-m[data-d="1"]:not(:disabled)')[0];if(t)t.click();}r.majF=dtMv(UI.uf.f,UI.uf.b);
    $1('.up-k[data-k="minor"]').click();r.min0=UI.uft.add.length+dtMv(UI.uf.f,UI.uf.b);$1('.up-tab[data-k="feat"]').click();for(let i=0;i<3;i++){const t=all('.vz-t:not(.on):not(:disabled)')[0];if(t)t.click();}$1('.up-tab[data-k="focus"]').click();for(let i=0;i<3;i++){const t=all('.vz-m[data-d="1"]:not(:disabled)')[0];if(t)t.click();}r.min=[UI.uft.add.length,dtMv(UI.uf.f,UI.uf.b)];r.minTip=!$1('.dv-tp');
    $1('.up-k[data-k="refac"]').click();r.ref=!$1('.up-tabs')&&$1('.up-r').textContent.includes('12');$1('.up-k[data-k="major"]').click();r.keep=UI.uft.add.length===r.maj&&dtMv(UI.uf.f,UI.uf.b)===r.majF;r.pure=JSON.stringify(G)===g0;
    // yenilemede kaydırma ve klavye odağı korunur
    const M=$1('.modal');M.scrollTop=60;const s0=M.scrollTop,t=$1('.up-tab[data-k="tip"]');t.focus();t.click();r.scr=$1('.modal').scrollTop===s0&&document.activeElement.dataset.k==='tip';r.tap=all('.up-k,.up-tab,.up-go button').every(e=>e.getBoundingClientRect().height>=40);r.ov=[M.scrollWidth-M.clientWidth,document.documentElement.scrollWidth-innerWidth];r.txt=/undefined|NaN/.test($1('.modal').innerText);
    // her tür: süre ve sonuç tahmini gerçekle tutar
    for(const k of ['minor','major','refac','rewrite']){p=mk();act('updopen',{id:p.id});if(UI.upv.k!==k)$1(`.up-k[data-k="${k}"]`).click();const v=all('.up-t').map(e=>{const b=e.querySelector('b');return b.textContent;}),btn=$1('.up-go .primary'),e=+btn.textContent.replace(/\D/g,'');btn.click();const pr=G.projects.find(x=>x.upd&&x.upd.kind===k);if(!pr||UI.modal){r.bad.push(k+' başlamadı');continue;}
      const b0=p.bugs,d0=p.debt;let n=0;while(G.projects.includes(pr)&&n++<500)nx();r.day.push([k,e,n]);if(Math.abs(n-e)>Math.max(6,e*0.25))r.bad.push(k+' süre '+e+'/'+n);
      if(Math.abs(+v[3]-tdOf(p))>8)r.bad.push(k+' borç '+v[3]+'/'+tdOf(p));}
    // engel: süren güncelleme varken başlatılamaz
    p=mk();act('updopen',{id:p.id});act('updstart',{id:p.id,k:'minor'});act('updopen',{id:p.id});r.why=$1('.up-go .primary').disabled&&!!$1('.neg')&&!$1('.up-tabs');closeModal();
    // yazılı mod: eski pencere aynen durur, iki hak
    p=mk();const v0=PREF.read;PREF.read='full';r.off=!visOn();act('updopen',{id:p.id});r.old=all('.opt').length===4&&!!$1('.dv-tp')&&!!$1('.up-rv')&&updLim()===2;closeModal();PREF.read=v0;return r;});
  for(const k of ['minTip','ref','keep','pure','scr','tap','why','off','old'])ok(r[k],k);ok(r.n===4,'tür '+r.n);ok(r.maj===2&&r.majF===2,'büyük '+r.maj+'/'+r.majF);ok(r.min0===0&&r.min[0]===1&&r.min[1]===1,'küçük '+r.min);ok(r.ov.every(x=>x<=0),'taşma '+r.ov);ok(!r.txt,'yazı');ok(!r.bad.length,'bad '+r.bad.join(' ; '));
  console.log(id,JSON.stringify(r));await b.close();return fail+errs.length;};
Promise.all([one(3,'tr',390,844),one(5,'en',390,844),one(8,'tr',1366,768)]).then(a=>{const n=a.reduce((x,y)=>x+y,0);console.log('ERRS',n);process.exit(n?1:0);});
