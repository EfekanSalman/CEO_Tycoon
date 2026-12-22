// Görsel haber arşivi ve başarımlar (v186): eski sayfadaki her haber, bağlantı, süzgeç ve başarım görsel sayfada da (gerekirse bir dokunuşla) bulunmalı;
// her başarım tek bir rafta olmalı; ilerleme sayısı hedefe ulaşmışsa başarımın koşulu da sağlanmalı, tersi de doğru olmalı.
const {open,startScn}=require('../tools/page');
const one=async lang=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',lang,m);}};const {b,pg,errs}=await open({seed:4,w:1440,h:900,lang});await startScn(pg,'global');
  const r=await pg.evaluate(()=>{for(let i=0;i<150;i++){step();G.pending=null;}G.speed=0;closeModal();const r={},all=s=>[...document.querySelectorAll('#main '+s)],$1=s=>document.querySelector('#main '+s),wc=()=>$1('.panel').innerText.split(/\s+/).length;
    news('Deneme haberi zam','good',true,'team:ekip');news('Deneme kötü','bad',true);
    // haberler
    UI.nf={c:'all',tone:'all',q:''};UI.nwAll=false;UI.nwK=null;PREF.read='full';act('tab',{tab:'stats:haber'});render();const old=all('.news li').map(l=>[...l.children[1].childNodes].filter(n=>n.nodeName!=='BUTTON').map(n=>n.textContent).join('').trim()),go=all('.news [data-act="tab"]').map(e=>e.dataset.tab),w0=wc(),F0=all('[data-act="nfc"],[data-act="nft"]').map(e=>e.dataset.act+e.dataset.k);
    PREF.read='visual';render();const w1=wc(),F1=all('[data-act="nfc"],[data-act="nft"]').map(e=>e.dataset.act+e.dataset.k),seen=new Set(),gs=[];r.old3=!!$1('[data-act="nwall"]');UI.nwAll=true;
    const take=()=>{for(const e of all('.nwr')){seen.add(e.querySelector('.nwr-t').textContent.trim());if(e.dataset.tab)gs.push(e.dataset.tab);}};render();take();for(const k of all('[data-act="nwk"]').map(e=>e.dataset.k)){UI.nwK=k;render();take();}UI.nwK=null;
    r.news={n:G.news.length,old:old.length,miss:old.filter(t=>!seen.has(t)).slice(0,3),all:G.news.every(n=>seen.has(n.t.trim())),go:go.every(g=>gs.includes(g)),flt:F0.every(f=>F1.includes(f)),w:[w0,w1]};
    render();const c0=all('.nwf').filter(e=>e.dataset.k!=='all').reduce((a,e)=>a+ +e.querySelector('b').textContent,0);r.sum=c0===G.news.length;
    const k=$1('[data-act="nwk"]'),kn=+k.querySelector('b').textContent;k.click();render();r.open=all('.nwm-o .nwr').length===kn;
    $1('[data-act="nft"][data-k="bad"]').click();render();r.bad=all('.nwr').length===G.news.filter(n=>n.k==='bad').length;$1('[data-act="nft"][data-k="all"]').click();render();
    const I=$1('input[type=search]');I.value='deneme';I.dispatchEvent(new Event('input',{bubbles:true}));render();r.q=all('.nwr').length===2;UI.nf.q='';render();$1('.nwr[data-tab="team:ekip"]')&&(r.nav=true);
    // başarımlar
    const ids=ACH.map(a=>a[0]),sh=AC_G.flatMap(g=>Object.keys(g.a));r.shelf={miss:ids.filter(i=>!sh.includes(i)),extra:sh.filter((i,x)=>!ids.includes(i)||sh.indexOf(i)!==x),noIc:sh.filter(i=>{const x=AC_OF[i].a[i];return !x||(x.startsWith('cat:')&&!CAT_ICON[x.slice(4)]);})};
    const bad=[],thr=[];const chk=()=>{for(const id in AC_P){let p;try{p=AC_P[id]();}catch(e){thr.push(id);continue;}const c=!!ACH.find(a=>a[0]===id)[3]();if((p[0]>=p[1])!==c)bad.push(id);}};
    chk();G.cash=2e6;for(const e of [55,120]){while(G.emps.length<e){const x=JSON.parse(JSON.stringify(G.emps[G.emps.length-1]));x.id=80000+G.emps.length;x.founder=false;G.emps.push(x);}chk();}
    if(G.cs){G.cs.lvl=6;for(const n of CS_BR[0].nodes)G.cs.own[n.id]=1;}G.flags=G.flags||{};G.flags.beta=3;G.flags.photo=4;G.flags.shops=20;G.flags.bmWin=10;if(G.soc){G.soc.s=61;G.soc.f=2e6;}if(G.quest)G.quest.done=5;if(G.adv)G.adv.done=11;if(G.bi)G.bi.rec=81;if(G.ar)G.ar.cred=91;if(G.dp)G.dp.trust=86;if(G.esg)G.esg.score=82;for(const x of REG_ORDER)G.regions[x].in=true;for(const c of CH_ORDER)G.mkt.b[c]=1000;chk();r.prog={bad:[...new Set(bad)],thr:[...new Set(thr)],n:Object.keys(AC_P).length};
    G.ach={first_prod:90,million:120};try{localStorage.setItem(ACH_KEY,JSON.stringify({first_prod:1,million:1,ipo:1}));}catch(e){}UI.acSel=null;
    PREF.read='full';act('tab',{tab:'stats:basarim'});render();const n0=all('.ach').length,a0=wc();PREF.read='visual';render();const a1=wc();r.ach={n:[n0,all('.acb').length],own:all('.acb.own').length,ever:all('.acb.ever').length,w:[a0,a1]};
    r.desc=ACH.every(a=>{UI.acSel=a[0];return acDetail(a[0],G.ach,achGlobal()).includes(a[2]);});UI.acSel=null;render();$1('.acb.ever').click();render();r.sel=UI.acSel==='ipo'&&$1('.tmw-d').textContent.includes(ACH.find(a=>a[0]==='ipo')[2])&&!!$1('.tmw-d .st-mute');$1('.tmw-x').click();render();r.close=!$1('.tmw-d');
    return r;});
  console.log(lang,JSON.stringify(r));const N=r.news;ok(!N.miss.length&&N.all&&N.go&&N.flt&&N.w[1]<N.w[0],'news archive complete');ok(r.sum&&r.open&&r.bad&&r.q&&r.nav,'news filters');
  ok(!r.shelf.miss.length&&!r.shelf.extra.length&&!r.shelf.noIc.length,'every achievement on one shelf');ok(!r.prog.bad.length&&!r.prog.thr.length,'progress matches condition '+r.prog.bad+' '+r.prog.thr);
  ok(r.ach.n[0]===r.ach.n[1]&&r.ach.own===2&&r.ach.ever===1&&r.ach.w[1]<r.ach.w[0]&&r.desc&&r.sel&&r.close,'achievement wall');await b.close();return [fail,errs];};
(async()=>{const R=await Promise.all(['tr','en'].map(one)),E=R.flatMap(x=>x[1]);console.log('ERRS',E.length,JSON.stringify(E.slice(0,3)));if(E.length||R.some(x=>x[0]))process.exitCode=1;})();
