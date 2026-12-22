// Görsel CEO yetenekleri ve üst yönetim (v185): tam metin sayfasındaki her eylem görsel sayfada da (gerekirse bir dokunuşla) bulunmalı;
// düğümlerdeki kısa sayılar açıklamayla aynı olmalı; öğrenme, sıfırlama, işe alma, kural ve işten çıkarma çalışmalı.
const {open,startScn}=require('../tools/page');
const one=async lang=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',lang,m);}};const {b,pg,errs}=await open({seed:5,w:1440,h:900,lang});await startScn(pg,'global');
  const r=await pg.evaluate(()=>{for(let i=0;i<60;i++){step();G.pending=null;}G.speed=0;G.cash=9e7;closeModal();const r={},Q=s=>document.querySelectorAll(s).length,$1=s=>document.querySelector(s),wc=()=>$1('#main').innerText.split(/\s+/).length;
    const grab=S=>{for(const e of document.querySelectorAll('#main [data-act]'))if(/^(cs(learn|reset)|x(hire|fire|rule)|help)/.test(e.dataset.act)&&!e.closest('.subbar')){const d=e.dataset;S.add([d.act,d.k||'',d.x||'',d.r||'',d.i||'',e.disabled?'kapalı':''].join('|'));}};
    const cmp=(leaf,opens)=>{const A=new Set(),B=new Set();PREF.read='full';act('tab',{tab:leaf});render();grab(A);const w0=wc();PREF.read='visual';render();grab(B);const w1=wc();for(const f of opens){f();render();grab(B);}return {full:A.size,miss:[...A].filter(x=>!B.has(x)),w:[w0,w1]};};
    const nodes=CS_BR.flatMap(B=>B.nodes.map(n=>n.id));
    // sayılar açıklamada geçiyor; her düğümün ve kuralın simgesi var
    r.fx=nodes.filter(id=>{const m=CS_FX[id]&&CS_FX[id][1].match(/[\d.,]+/);return !CS_FX[id]||!CS_FX[id][0]||(m&&CS_FX[id][1][0]!=='÷'&&!CSN[id].d.includes(m[0]));});r.ric=X_ORDER.flatMap(k=>Object.keys(EXECS[k].rules)).filter(x=>!X_RIC[x]);r.noXp=XP_T.filter(x=>!x[1]).length;
    // yetenekler: biraz öğrenilmiş, biraz kilitli
    G.cs.pts=4;G.cs.own={v1:1,f1:1,f2:1,f3:1};UI.csSel=null;r.cs=cmp('skill',nodes.map(id=>()=>UI.csSel=id));
    UI.csSel=null;render();r.nodes=Q('.csv-n')===20&&Q('.csv-n.own')===4;$1('.csv-n[data-k="v4"]').click();render();$1('.tmw-d [data-act="cssel"][data-k="v3"]').click();render();r.jump=UI.csSel==='v3';
    $1('.csv-n[data-k="v2"]').click();render();$1('.tmw-d [data-act="cslearn"]').click();render();r.learn=!!G.cs.own.v2&&G.cs.pts===3&&!!$1('.csv-n.own[data-k="v2"]');
    const sp=Object.keys(G.cs.own).length;$1('[data-act="csreset"]').click();render();r.reset=!Object.keys(G.cs.own).length&&G.cs.pts===3+sp;
    // yöneticiler: üç dolu, iki boş
    while(G.emps.length<X_MIN+2){const e=JSON.parse(JSON.stringify(G.emps[G.emps.length-1]));e.id=90000+G.emps.length;e.founder=false;G.emps.push(e);}
    G.execs={};xPool();for(const k of ['cpo','cfo','cmo'])act('xhire',{x:k,i:'0'});xlog('cfo','deneme');UI.xSel=null;r.ex=cmp('team:ust',X_ORDER.map(k=>()=>UI.xSel=k));
    UI.xSel=null;render();$1('.xct[data-k="coo"]').click();render();r.cand=Q('.xcd')===2;$1('.xcd [data-act="xhire"]').click();render();r.hire=!!G.execs.coo&&!$1('.xct.vac[data-k="coo"]');
    const v=G.execs.coo.rules.line;$1('.xrl[data-r="line"]').click();render();r.rule=G.execs.coo.rules.line===!v&&$1('.xrl[data-r="line"]').getAttribute('aria-pressed')===String(!v);
    $1('.tmw-d [data-act="xfire"]').click();render();r.fire=!G.execs.coo&&Q('.xcd')===2;
    const tm=[...document.querySelectorAll('[data-act="xlf"]')].find(e=>e.dataset.k==='cfo');tm.click();render();r.flt=UI.xlF==='cfo'&&$1('#main').innerText.includes('deneme');UI.xlF=null;
    // çalışan yetmiyorsa uyarı ve kapalı düğme
    const E=G.emps;G.emps=E.slice(0,3);UI.xSel='coo';render();r.few=!!$1('.xct-q')&&$1('.xcd .btn').disabled;G.emps=E;return r;});
  console.log(lang,JSON.stringify(r));for(const k of ['cs','ex'])ok(!r[k].miss.length&&r[k].full>5&&r[k].w[1]<r[k].w[0],k+' keeps every action '+r[k].miss.slice(0,6));
  ok(!r.fx.length&&!r.ric.length&&!r.noXp,'effect numbers and icons '+r.fx+r.ric);ok(r.nodes&&r.jump&&r.learn&&r.reset,'skill tree');ok(r.cand&&r.hire&&r.rule&&r.fire&&r.flt&&r.few,'executives');await b.close();return [fail,errs];};
(async()=>{const R=await Promise.all(['tr','en'].map(one)),E=R.flatMap(x=>x[1]);console.log('ERRS',E.length,JSON.stringify(E.slice(0,3)));if(E.length||R.some(x=>x[0]))process.exitCode=1;})();
