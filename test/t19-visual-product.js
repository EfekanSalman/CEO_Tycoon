// Görsel ürün detayı (v194): bütün bilgiler durur, sekmeler ve rakip seçimi oyunu değiştirmez, yazılı mod eski pencereyi açar.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(()=>{const r={bad:[]},$1=s=>document.querySelector('#modal '+s),all=s=>[...document.querySelectorAll('#modal '+s)],txt=()=>$1('.modal').textContent,tab=k=>$1(`.up-tab[data-k="${k}"]`).click();
    const fit=n=>{const M=$1('.modal');if(M.scrollWidth>M.clientWidth||document.documentElement.scrollWidth>innerWidth)r.bad.push(n+' taşma');if(/undefined|NaN|\[object/.test(txt()))r.bad.push(n+' yazı');if(!all('.up-tab,.pd-qb,.pd-cx .btn,.up-go button').every(e=>e.offsetHeight>=(innerWidth<760?40:32)))r.bad.push(n+' dokunma '+all('.up-tab,.pd-qb,.pd-cx .btn,.up-go button').map(e=>e.offsetHeight));all('.up-tab,.pd-d').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)r.bad.push(n+' sığmıyor '+e.textContent);});};
    closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.cash=5e6;const c=genCand();c.role='design';c.skill=4;G.cands=[c];act('hire',{id:c.id});UI.draft=defaultDraft('app');act('startproj',{});const q=G.projects[0];q.pts=100;q.sk=300;for(const t in q.req)q.prog[t]=q.req[t];finishProject(q);for(let i=0;i<40;i++){step();G.pending=null;UI.modal=null;}
    const p=G.products.filter(p=>p.owner==='P').pop();p.bugs=30;p.wait=6;G.day++;act('pdet',{id:p.id});r.sale=!!$1('.pd-ks');fit('satış');tab('cmp');const g0=JSON.stringify(G),L=G.products.filter(q=>q.active&&q.cat===p.cat&&q!==p).sort((a,b)=>b.share-a.share).slice(0,4);
    r.head=[p.name,verStr(p),money(p.price),fmtDate(p.launch),pct(p.score/S(p.cat),0),fx(rvOf(p),1),String(Math.round(p.sat))].filter(x=>!txt().includes(x));fit('rakip');
    // her rakip seçilince tam alt puanları, payı ve fiyatı yazar
    r.riv=all('.pd-qb').length===L.length&&L.length>0&&L.every(q=>{$1(`.pd-qb[data-id="${q.id}"]`).click();const s=faSub(q),v=all('.pd-v small').map(e=>e.textContent),m=all('.pd-v b').map(e=>e.textContent),A=faSet(p.cat);return $1('.pd-qb.on').dataset.id===String(q.id)&&A.every((a,i)=>v[i]===fx(s[a],1)&&m[i]===fx(faSub(p)[a],1))&&$1('.pd-qb.on').textContent.includes(money(q.price))&&$1('.pd-qb.on').textContent.includes(pct(q.share,0));});
    r.seg=all('.pd-s').length===3;const k=$1('.pd-qb:last-child');k.focus();k.click();r.foc=document.activeElement===$1('.pd-qb.on');
    tab('voice');const C=cmpList(p).slice(0,4);r.voice=C.length>1&&all('.pd-cx').length===C.length&&C.every(x=>txt().includes(x.t)&&txt().includes(x.fix));fit('müşteri');
    tab('feat');const f=all('.pd-f').length;r.feat=f===p.feats.length+ftEff(p.cat,p.feats).miss.length&&p.feats.every(k=>txt().includes(FT[k].n));fit('özellik');
    tab('log');r.log=all('.pd-vl li').length===p.vlog.length&&p.vlog.every(x=>x.n.every(n=>txt().includes(n)));fit('sürüm');r.pure=JSON.stringify(G)===g0;
    $1('.up-go .primary').click();r.upd=UI.modal.kind==='upd'&&!!$1('.up-ks');
    // rakip ürün: başlat düğmesi yok; bulunamayan ve emekli ürün bozulmaz
    act('pdet',{id:L[0].id});r.their=!$1('.up-go .primary')&&txt().includes(ownerName(L[0].owner))&&!$1('.up-tab[data-k="voice"]');fit('onların');
    p.active=false;act('pdet',{id:p.id});r.old=!$1('.up-go .primary')&&!$1('.up-tab[data-k="voice"]')&&!!$1('.up-tab[data-k="log"]');fit('emekli');p.active=true;
    const v0=PREF.read;PREF.read='full';act('pdet',{id:p.id});r.txt=!$1('.pd-ds')&&!!$1('.kv')&&!!$1('table.rt');PREF.read=v0;closeModal();
    // her kategori açılır
    let n=0;for(const c in CATS){const q=G.products.find(x=>x.active&&x.cat===c);if(q){n++;act('pdet',{id:q.id});fit(c);}}r.n=n;closeModal();return r;});
  for(const k of ['riv','seg','foc','voice','feat','log','pure','upd','their','old','txt'])ok(r[k],k);ok(!r.head.length,'başlık '+r.head);ok(!r.bad.length,r.bad.join(' ; '));ok(r.n>0,'kategori');
  console.log(id,JSON.stringify(r));await b.close();return fail+errs.length;};
Promise.all([one(3,'tr',390,844),one(5,'en',390,844),one(8,'tr',1366,768),one(9,'tr',360,740)]).then(a=>{const n=a.reduce((x,y)=>x+y,0);console.log('ERRS',n);process.exit(n?1:0);});
