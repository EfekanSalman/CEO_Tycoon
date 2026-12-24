// v199: açık her pencerede takvim bekler. Karar penceresi (v198): kutu açıkken takvim bekler, "Karar ver" her zaman pencere açar; açılamayan karar nedenini söyler.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h,sp)=>{let fail=0;const id=`${seed}/${lang}/${w}/${sp}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  await pg.evaluate(full=>{PREF.read=full?'full':'visual';closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.cofW=null;G.pending=null;UI.modal=null;PREF.decide='urgent';renderModal();},seed===2);
  const put=(ids,left)=>pg.evaluate(({ids,left,sp})=>{G.pending=null;G.cofW=null;if(UI.modal)closeModal();UI.apWhy=null;G.inbox=[];for(const i of ids)ibAdd(i,{});for(const x of G.inbox){x.until=G.day+left;x.ap=1;}G.speed=sp;UI.force=true;render();document.querySelectorAll('#lmom,#mscard').forEach(e=>e.remove());},{ids,left,sp});
  const st=()=>pg.evaluate(()=>({d:G.day,n:G.inbox.length,k:UI.modal&&UI.modal.kind,s:G.speed,p:!!G.pending}));
  // gerçek tıklama, kutu açıkken okuma süresi
  await put(['leak'],40);await pg.locator('.tk-dec').first().click({timeout:5000});await pg.evaluate(()=>{G.inbox[0].until=G.day+2;});const a=await st();await pg.waitForTimeout(2500);const c=await st();ok(a.k==='inbox'&&c.d===a.d&&c.n===1&&c.s===sp,'calendar waits '+JSON.stringify([a,c]));
  await pg.locator('#modal [data-act="ibopen"]').first().click();let e=await st();ok(e.k==='event'&&e.p&&await pg.locator('#modal .opt').count()>1,'opens '+JSON.stringify(e));
  await pg.locator('#modal .opt').last().click();await pg.waitForTimeout(sp===1?2300:900);const f=await st();ok(f.s===sp&&f.d>c.d&&!f.n,'resumes '+JSON.stringify(f));
  // kapatınca da akar
  await put(['leak'],30);await pg.evaluate(()=>act('ibbox',{}));await pg.waitForTimeout(300);const g=await st();await pg.locator('#modal [data-act="close"]').first().click();await pg.waitForTimeout(sp===1?2300:900);const i=await st();ok(i.d>g.d&&!i.k,'runs after close '+JSON.stringify([g,i]));
  // okuma pencereleri: gerçek işlemle açılır, gün geçmez; Escape ile kapanınca aynı hızda sürer
  const W=await pg.evaluate(async sp=>{const out=[],zz=ms=>new Promise(f=>setTimeout(f,ms)),clr=()=>{G.pending=null;G.cofW=null;G.inbox=[];UI.apWhy=null;if(UI.modal)closeModal();document.querySelectorAll('#lmom,#mscard').forEach(e=>e.remove());};clr();G.cash=5e7;
    const c=genCand();c.role='design';G.cands=[c];act('hire',{id:c.id});UI.draft=defaultDraft('app');act('startproj',{});const q=G.projects[0];q.pts=100;q.sk=300;for(const t in q.req)q.prog[t]=q.req[t];finishProject(q);const p=myActive()[0];
    for(const [n,a,d] of [['help','help',{}],['feed','feed',{}],['cmd','cmd',{}],['pdet','pdet',{id:p.id}],['upd','updopen',{id:p.id}],['adv','advopen',{}]]){clr();UI.msQ=[];G.speed=sp;act(a,d);const k=UI.modal&&UI.modal.kind,d0=G.day,s0=G.speed;await zz(sp===1?1300:700);const held=G.day===d0&&UI.modal&&UI.modal.kind===k;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const shut=!UI.modal;for(let i=0;i<30&&G.day===d0;i++){await zz(100);G.pending=null;document.querySelectorAll('#lmom,#mscard').forEach(e=>e.remove());}if(k!==n||!held||!shut||(s0&&G.day===d0)||s0!==sp)out.push([n,k,held,shut,s0,G.speed,G.day-d0].join('/'));}
    clr();G.speed=0;return out;},sp);ok(!W.length,'reading windows '+W.join(' '));
  const r=await pg.evaluate(()=>{const r={},say=()=>[...document.querySelectorAll('#toast,.toast')].map(e=>e.textContent).join(' ');G.speed=0;
    const set=ids=>{G.pending=null;if(UI.modal)closeModal();G.inbox=[];for(const i of ids)ibAdd(i,{});};
    // süresi dolmuş karar: neden yazar, kalan varsa kutu açılır
    set(['leak']);act('ibopen',{k:'99999'});r.gone=UI.modal&&UI.modal.kind==='inbox'&&/süresi doldu|expired/.test(say());
    set([]);act('ibopen',{k:'99999'});r.none=!UI.modal;
    // konusu kalkmış karar: kutudan düşer
    const o=EVD.leak.view;set(['leak']);EVD.leak.view=()=>{throw new Error('x');};act('ibopen',{k:String(G.inbox[0].key)});r.inv=!G.inbox.length&&!UI.modal&&/geçerli değil|no longer applies/.test(say());
    EVD.leak.view=o;set(['leak']);EVD.leak.view=()=>null;const n=G.day;ibDaily();r.drop=!G.inbox.length&&ibCount()===0;EVD.leak.view=o;
    // başka karar açıkken basılırsa o karar görünür
    set(['leak']);G.pending={id:'leak',d:{}};act('ibopen',{k:String(G.inbox[0].key)});r.pend=!!UI.modal&&UI.modal.kind==='event';G.pending=null;closeModal();
    set(['leak']);act('ibbox',{});r.txt=/takvim bekler|calendar waits/.test(document.querySelector('#modal').textContent);closeModal();return r;});
  for(const k of ['gone','none','inv','drop','pend','txt'])ok(r[k]===true,k+' '+r[k]);ok(!errs.length,'errors '+errs.slice(0,3).join('|'));await b.close();return fail;};
Promise.all([one(1,'tr',390,844,3),one(2,'en',1366,768,2),one(3,'en',360,740,1),one(4,'tr',1366,768,3)]).then(f=>{const n=f.reduce((a,b)=>a+b,0);console.log('ERRS',n,'[]');process.exit(n?1:0);}).catch(e=>{console.log('ERRS 1',e.message.slice(0,600));process.exit(1);});
