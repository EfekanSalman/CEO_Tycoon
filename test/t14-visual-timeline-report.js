// Görsel zaman çizelgesi ve faaliyet raporu (v187): eski sayfadaki her olay, eylem ve rakam görsel sayfada da (gerekirse bir dokunuşla) bulunmalı;
// arşivlenmiş, devam eden, zararlı, borsadaki ve hiç raporu olmayan şirkette sayfa bozulmamalı.
const {open,startScn}=require('../tools/page');
const one=async lang=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',lang,m);}};const {b,pg,errs}=await open({seed:4,w:1440,h:900,lang});await startScn(pg,'global');
  const r=await pg.evaluate(()=>{const r={},all=s=>[...document.querySelectorAll('#main '+s)],$1=s=>document.querySelector('#main '+s),txt=()=>all('.panel').map(e=>e.innerText).join('\n'),wc=()=>txt().split(/\s+/).length,go=t=>{act('tab',{tab:t});render();},mode=m=>{PREF.read=m;render();};
    G.ar.auto=false;PREF.read='visual';go('fin:rapor');r.first=!!$1('.arh')&&!txt().includes('NaN')&&!txt().includes('undefined');
    const run=n=>{for(let i=0;i<n;i++){step();G.pending=null;}};run(400);if(G.ar.draft)arPublish(0);run(200);G.speed=0;closeModal();
    // zaman çizelgesi: her tür, birden çok yıl
    const y0=G.day;for(const [i,k] of Object.keys(TL_IC).entries())for(let j=0;j<3;j++)G.tl.push({d:Math.max(1,y0-365*(j%2)-i*9),k,t:`Olay ${k} ${j} <b>`});G.tl.push({d:G.day,k:'yeni',t:'Tanınmayan tür'});G.tl.sort((a,b)=>a.d-b.d);
    UI.tlF='all';UI.tlK=null;UI.tlAll=false;PREF.read='full';go('stats:zaman');const old=all('.tl li:not(.yr)').map(l=>l.lastElementChild.textContent.trim()),w0=wc(),f0=all('[data-act="tlf"]').map(e=>e.dataset.k).join();
    mode('visual');const w1=wc(),f1=all('[data-act="tlf"]').map(e=>e.dataset.k).join(),seen=new Map();let sum=0;
    for(const k of all('[data-act="tlk"]').map(e=>e.dataset.k)){all('[data-act="tlk"]').find(e=>e.dataset.k===k).click();render();const T=all('.tly-o .tle span').map(e=>e.textContent.trim());const u=$1('.tln.on u');if(T.length!==(u?+u.textContent:1))sum++;for(const t of T)seen.set(t,(seen.get(t)||0)+1);}
    r.tl={n:G.tl.length,old:old.length,miss:old.filter(t=>!seen.has(t)).slice(0,3),cnt:[...seen.values()].reduce((a,x)=>a+x,0),sum,flt:f0===f1,w:[w0,w1],ic:Object.keys(TL_IC).filter(k=>!TL_V[k]||!TL_V[k][0]||!(k in TL_W))};
    $1('[data-act="tlf"][data-k="rakip"]').click();render();r.tf=all('.tln').length>0&&all('.tln').every(e=>e.dataset.k.endsWith('|rival'));UI.tlF='all';UI.tlK=null;
    r.top=JSON.stringify(tlTop([{d:1,k:'money',t:'B'},{d:9,k:'money',t:'C'},{d:2,k:'prod',t:'p1'},{d:3,k:'prod',t:'p2'},{d:4,k:'ach',t:'a'}]).map(x=>x.t))===JSON.stringify(['B','p1','a','C']);
    // rapor: gerçek rapor + zararlı/borsa/logolu + arşiv
    const R=G.ar.reps,base=R[R.length-1];r.reps=R.length;Object.assign(base,{launch:[{n:'Yeni <i>',c:'phone',d:base.d0+40,rv:7.2}],res:['Araştırma X'],aw:[{t:'Ödül Y',n:'Ürün Z'}],px0:10,px1:12.5,pub:true,honor:true,slo:'Slogan S',ops:[{k:'Kurul K',ic:'§',v:'Değer V',d:'Detay D'}],port:[{n:'Ürün P',c:'phone',sh:.21,hw:true,u:1234,rv:6.1},{n:'Ürün Q',c:'app',sh:.1,hw:false,u:777,rv:null}],sh0:{phone:.1,app:.12},sh1:{phone:.21,ai:.05}});
    base.hl=G.tl.filter(t=>dateOf(t.d).getFullYear()===base.y).slice(-14).map(t=>({...t}));
    const old2=JSON.parse(JSON.stringify(base));Object.assign(old2,{y:base.y-1,arc:1,nL:3,nR:2,nA:1,launch:[],res:[],aw:[],hl:[],months:[],port:[],ops:[]});old2.tot.profit=-5e5;old2.tot.cost=old2.tot.rev+5e5;R.unshift(old2);
    G.ar.auto=true;const strip=s=>s.replace(/[^\p{L}\p{N}%]/gu,'');r.rep=[];
    for(const k of [base.y,base.y-1,'live']){UI.arY=k;UI.tlK=null;PREF.read='full';go('fin:rapor');const A0=all('[data-act]').filter(e=>/^(ar|wr)/.test(e.dataset.act)).map(e=>JSON.stringify({...e.dataset})),b0=all('.kpi b,.ar-hl span:nth-child(2n),.ar-op b,.ar-op .small,.ar-letter p,table td:first-child').map(e=>e.innerText),w0=wc();
      mode('visual');const w1=wc(),bad=/NaN|undefined|null/.test(txt()),A1=new Set(all('[data-act]').map(e=>JSON.stringify({...e.dataset})));const d=$1('.arl');if(d)d.open=true;let t=strip(all('.panel').map(e=>e.textContent+' '+[...e.querySelectorAll('[title]')].map(x=>x.title).join(' ')).join(' '));
      const keep=!d||(render(),$1('.arl').open);
      const nums=b0.flatMap(s=>s.split(' · ')).filter(s=>strip(s)&&!t.includes(strip(s)));r.rep.push({k,w:[w0,w1],act:A0.filter(a=>!A1.has(a)).slice(0,3),nums,bad,keep,n:b0.length});}
    UI.arY=base.y;UI.tlK=null;render();r.year=all('.tln').reduce((a,e)=>a+(e.querySelector('u')?+e.querySelector('u').textContent:1),0)===G.tl.filter(t=>dateOf(t.d).getFullYear()===base.y).length;const kb=$1('.ary-b[data-y="live"]');kb.click();render();r.sel=UI.arY==='live'&&$1('.ary-b.on').dataset.y==='live';
    $1('[data-act="ardes"][data-k="prem"]').click();render();$1('[data-act="artone"][data-i="2"]').click();render();$1('[data-act="arauto"]').click();render();r.set=G.ar.des==='prem'&&G.ar.autoT===2&&!G.ar.auto&&!$1('[data-act="artone"]');
    G.ar.draft=arBuild(dateOf(G.day).getFullYear());render();r.draft=!!$1('.ard [data-act="arpub"]');$1('[data-act="arpub"]').click();r.pend=!!(G.pending&&G.pending.id==='annrep');
    return r;});
  console.log(lang,JSON.stringify(r));const t=r.tl;ok(r.first,'report page before first report');ok(!t.miss.length&&t.cnt===t.n&&t.old===t.n&&!t.sum&&t.flt&&t.w[1]<t.w[0]&&!t.ic.length,'timeline complete');ok(r.tf&&r.top,'timeline filter/top');
  for(const x of r.rep)ok(!x.act.length&&!x.nums.length&&!x.bad&&x.keep&&x.w[1]<x.w[0],'report '+x.k+' '+JSON.stringify(x));ok(r.reps>=1&&r.sel&&r.year&&r.set&&r.draft&&r.pend,'report controls');await b.close();return [fail,errs];};
(async()=>{const R=await Promise.all(['tr','en'].map(one)),E=R.flatMap(x=>x[1]);console.log('ERRS',E.length,JSON.stringify(E.slice(0,3)));if(E.length||R.some(x=>x[0]))process.exitCode=1;})();
