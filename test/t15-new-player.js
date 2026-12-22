// Yeni oyuncu akışı (v188): öğretici hep yapılabilir, araştırma boşa para almaz, takılan adım oyunu susturmaz, şerit düğme örtmez,
// kutlama kartı kararın üstüne binmez, ortak seçiminden sonra hız geri gelir, viral/haber/kurul/süre düzeltmeleri.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(async()=>{const r={},$1=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],zz=ms=>new Promise(f=>setTimeout(f,ms)),day=n=>{for(let i=0;i<n;i++){step();G.pending=null;if(UI.modal)closeModal();}};
    const cover=()=>{const c=$1('.coach').getBoundingClientRect();return all('#main button').filter(e=>{const q=e.getBoundingClientRect();return q.width&&q.bottom>c.top+1&&q.top<c.bottom-1&&q.right>c.left&&q.left<c.right;}).length;};
    closeModal();act('scnstart',{s:'garage'});closeModal();G.tut={on:true,step:0,seen:{}};G.cands=G.cands.map(c=>({...c,role:'hw'}));G.speed=1;render();r.s1=G.tut.step===1&&G.cands.some(c=>c.role==='design');G.speed=0;
    act('tab',{tab:'team:ekip'});render();const first=$1('#main .cd');r.pick=first.classList.contains('tut-pick')&&all('#main .panel h2')[0].textContent.match(/Aday|Candidates/)!=null;r.cov=[cover()];r.sum1=!$1('#main .psum');
    // her ay yenilense de istenen rol bulunur
    r.months=0;for(let i=0;i<12;i++){day(30);render();if(G.cands.some(c=>c.role==='design'&&c.skill>=2.5))r.months++;}
    act('hire',{id:G.cands.find(c=>c.role==='design').id});render();r.s2=G.tut.step===2;act('tab',{tab:'dev'});render();r.cov.push(cover());UI.draft=defaultDraft('app');const E=devEst(UI.draft).eta;act('startproj',{});const pr=G.projects[0];r.stock=G.dep?invTot():0;
    render();act('tab',{tab:'office'});render();const d0=G.day;while(G.projects.includes(pr)&&G.day-d0<200)day(1);r.real=E/(G.day-d0);
    render();act('tab',{tab:'prod'});render();render();r.s6=G.tut.step===6;r.busy=!tutBusy();
    // araştırmacısız başlatma: para gitmez, düğme kapalı, arama düğmesi var
    G.emps=G.emps.filter(e=>e.role!=='res');G.cands=G.cands.map(c=>({...c,role:'hw'}));render();r.res6=G.cands.some(c=>c.role==='res')&&tutTab()==='team:ekip';act('tab',{tab:'res:arastirma'});render();const c0=G.cash;act('research',{rid:'fw'});r.trap=G.cash===c0&&!G.res.active&&all('#main [data-act="research"]').every(e=>e.disabled);
    G.tut.on=false;G.cands=G.cands.map(c=>({...c,role:'hw'}));render();const bt=$1('#main [data-act="candgo"]');r.find=!!bt;G.cash=1e5;const c1=G.cash;bt.click();render();r.find2=G.cash<c1&&G.cash>c1-3000&&G.cands[0].role==='res'&&$1('#main .cd').classList.contains('tut-pick');
    const n0=G.emps.length;if(n0>=officeCap())G.emps.pop();act('hire',{id:G.cands.find(c=>c.role==='res').id});G.cash=2e4;act('tab',{tab:'res:arastirma'});render();const B=all('#main [data-act="research"]');r.aff=B.length>2&&B.every(e=>e.disabled===(resCostOf(RESD[e.dataset.rid])>G.cash));
    // takılan öğretici: yeni özellik ve otomatik duraklatma çalışır
    G.tut={on:true,step:6,seen:{}};r.ap=!apSkip();G.grad.last={k:'quest',ks:['quest'],d:G.day};act('tab',{tab:'fin:genel'});render();r.grc=!!$1('.grc');act('tab',{tab:tutTab()});render();r.grc=r.grc&&!$1('.grc');G.grad.last=null;G.tut.on=false;render();
    // kutlama kartı: pencere açılınca kalkar, kapanınca döner; ortak seçimi hızı geri verir
    all('#lmom,#mscard').forEach(e=>e.remove());clearTimeout(UI.msWait);UI.msWait=null;UI.modal=null;UI.msQ=[{k:'val',t:'KART',s:'x'}];G.speed=1;msShow();r.ms1=!!$1('#mscard');G.speed=2;G.cof=null;UI.cofC=cofCands();UI.cofSp=G.speed;G.speed=0;openModal('cofpick');r.ms2=!$1('#mscard')&&UI.msQ.length===1;act('cofsolo',{});r.sp=G.speed===2;for(let i=0;i<30&&!$1('#mscard');i++){G.pending=null;if(UI.modal)closeModal();if(!G.speed)G.speed=1;await zz(200);}r.ms3=!!$1('#mscard');G.speed=0;
    // sosyal medya: küçük paylaşım viral haberi olmaz; büyük olan 60 günde en çok bir kez önemli
    const R0=Math.random;Math.random=()=>0.001;const nw=()=>G.news.filter(n=>/viral/.test(n.t));G.news=[];navState().un['market:sosyal']=1;G.soc.vd=undefined;const post=f=>socPost({t:'user',n:'a',h:'a',f},'x',-1);post(100);r.v0=nw().length;post(1e7);post(1e7);r.v1=nw().length===2&&nw().filter(n=>n.imp).length===1;G.day+=61;post(1e7);r.v2=nw().filter(n=>n.imp).length===2;delete navState().un['market:sosyal'];G.day+=61;post(1e7);r.v3=!nw()[0].imp;Math.random=R0;
    // haber: kapalı bölümü tarif etmez ama bağlantısı durur
    G.news=[];delete navState().un['team:egitim'];const p=HUBS.find(h=>h.id==='ekip').n+' → '+leafName('team:egitim');news('Bir şey oldu. '+p+' bölümüne bak.','good');r.nw=G.news[0].t==='Bir şey oldu.'&&G.news[0].go==='team:egitim';navState().un['team:egitim']=1;news('Bir şey oldu. '+p+' bölümüne bak.','good');r.nw2=G.news[0].t.includes(p);
    // kurul: yalnızca kurucu ortakla açılmaz; yatırım turuyla açılır
    act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.equity=0.8;G.day=200;const k0=gradUse('fin:kurul');G.rounds.seed=1;r.board=!k0&&gradUse('fin:kurul');
    r.msn=[1e5,1e6,1e9,1e10].map(msN).join();r.left=[2914,364,365,729,400].map(fmtLeft);return r;});
  console.log(id,JSON.stringify(r));for(const k of ['s1','pick','sum1','s2','s6','busy','res6','trap','find','find2','aff','ap','grc','ms1','ms2','sp','ms3','v1','v2','v3','nw','nw2','board'])ok(r[k],k);
  ok(r.cov.every(x=>x===0),'coach covers buttons');ok(r.months===12,'designer every month');ok(!/[.,]0/.test(r.msn),'milestone number '+r.msn);ok(r.v0===0,'small post viral');ok(r.real>0.85&&r.real<1.25,'estimate '+r.real);ok(!r.left.some(t=>/\b12 (ay|mo)\b/.test(t)),'12 months');await b.close();return [fail,errs];};
(async()=>{const R=await Promise.all([one(1,'tr',1366,768),one(4,'tr',390,844),one(6,'en',390,844)]);const f=R.reduce((a,x)=>a+x[0],0),E=R.flatMap(x=>x[1]);console.log('ERRS',E.length,E.slice(0,3).join(' | '));process.exit(f||E.length?1:0);})();
