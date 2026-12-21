// Görsel pazarlama ve sosyal medya (v184): tam metin sayfasındaki her eylem ve ayar görsel sayfada da (gerekirse bir dokunuşla) bulunmalı;
// bütçe, hedef kitle, yanıt, topluluk ekibi ve süzgeçler çalışmalı; segment payları tabloyla aynı olmalı.
const {open,startScn}=require('../tools/page');
(async()=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m);}};const {b,pg,errs}=await open({seed:3,w:1440,h:900});await startScn(pg,'global');
  const r=await pg.evaluate(()=>{for(let i=0;i<120;i++){step();G.pending=null;}G.speed=0;G.cash=9e7;closeModal();const r={},Q=s=>document.querySelectorAll(s).length,$1=s=>document.querySelector(s);
    const mainT=()=>$1('#main').innerText,wc=()=>mainT().split(/\s+/).length;
    const grab=S=>{for(const e of document.querySelectorAll('#main [data-act]'))if(/^(mk|soc(re|team|f|more)|help)/.test(e.dataset.act)&&!e.closest('.subbar')){const d=e.dataset;S.add([d.act,d.id||'',d.k||'',d.ch||'',d.v||'',d.i||''].join('|'));}for(const e of document.querySelectorAll('#main input'))if(e.dataset.bind)S.add('in|'+e.dataset.bind);};
    const cmp=(leaf,opens)=>{const A=new Set(),B=new Set();PREF.read='full';act('tab',{tab:leaf});render();grab(A);const w0=wc();PREF.read='visual';render();grab(B);const w1=wc();for(const f of opens){f();render();grab(B);}return {full:A.size,miss:[...A].filter(x=>!B.has(x)),w:[w0,w1]};};
    // yanıt bekleyen, viral ve yanıtlanmış birer paylaşım
    while(G.soc.posts.length<20){const p=myActive()[0];socPost(socAuthor('user'),'deneme #test',G.soc.posts.length%2?1:-1,{pid:p&&p.id,why:'bug'});}for(const p of G.soc.posts.slice(0,3))p.d=G.day;const P0=G.soc.posts[0];P0.q=true;P0.r=null;P0.s=-1;P0.a.t='user';
    UI.socN=null;r.soc=cmp('market:sosyal',[()=>UI.socN=100,...G.soc.posts.slice(0,20).map(p=>()=>UI.scSel=p.id)]);UI.socN=null;UI.scSel=null;
    r.mk=cmp('market:pazarlama',CH_ORDER.map(c=>()=>UI.chSel=c));
    // bütçe: önerilen, kaydırıcı, kapat; hedef kitle
    UI.chSel=null;render();$1('.cht[data-k="tv"]').click();render();$1('.tmw-d [data-act="mkset"]:not([data-v="0"])').click();render();r.sug=G.mkt.b.tv===chSug('tv');const R=$1('.tmw-d input[type=range]');R.value=0;R.dispatchEvent(new Event('input',{bubbles:true}));render();r.zero=G.mkt.b.tv===0;$1('[data-act="mkfocus"][data-k="pro"]').click();render();r.focus=G.mkt.focus;
    // segment payı tablo ile aynı
    const c=myActive()[0].cat;UI.sgSel=c;render();const D=demand(c)*segW(c,'eco'),u=myActive(c).reduce((a,p)=>a+((p.su&&p.su.eco)||0),0);r.seg=$1('.sgr-d .sgd').innerText.includes(pct(D?u/D:0,1))&&Q('.sgp')===myActive(c).filter(p=>p.su&&p.units>0).length;
    // sosyal: acil yanıt, ekip, ürün süzgeci
    act('tab',{tab:'market:sosyal'});render();r.urg=Q('.sc-feed .sc-post');$1('.sc-feed [data-act="socre"]').click();render();r.rep=!!P0.r&&Q('.sc-feed .sc-post')<r.urg;$1('[data-act="socteam"][data-i="1"]').click();render();r.team=G.soc.team;G.soc.team=0;
    const t=$1('.smp');if(t){const id=+t.dataset.id;t.click();render();r.pf=UI.socP===id&&[...document.querySelectorAll('.sct')].every(e=>G.soc.posts.find(p=>p.id===+e.dataset.id).pid===id);UI.socP=null;}
    act('socf',{k:'neg'});render();r.neg=[...document.querySelectorAll('.sct')].every(e=>G.soc.posts.find(p=>p.id===+e.dataset.id).s<0);act('socf',{k:'all'});return r;});
  console.log(JSON.stringify(r));for(const k of ['mk','soc'])ok(!r[k].miss.length&&r[k].full>5&&r[k].w[1]<r[k].w[0],k+' keeps every action '+r[k].miss.slice(0,6));
  ok(r.sug&&r.zero&&r.focus==='pro','budget and audience');ok(r.seg,'segment shares match');ok(r.rep&&r.team===1&&r.pf!==false&&r.neg,'social actions and filters');
  console.log('ERRS',errs.length,JSON.stringify(errs.slice(0,3)));if(fail||errs.length)process.exitCode=1;await b.close();})();
