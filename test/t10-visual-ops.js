// Görsel CEO masası, üretim ve satın alma (v183): tam metin sayfasındaki her eylem, seçim kutusu ve ayar görsel sayfada da
// (gerekirse bir dokunuşla) bulunmalı; tedarikçi / fabrika / sipariş düğmeleri çalışmalı; açıklamalar geri dönülmez biçimde gizlenmemeli.
const {open,startScn}=require('../tools/page');
(async()=>{let fail=0;const ok=(c,m)=>{if(!c){fail++;console.log('FAIL',m);}};const {b,pg,errs}=await open({seed:3,w:1440,h:900});await startScn(pg,'global');
  const r=await pg.evaluate(()=>{for(let i=0;i<60;i++){step();G.pending=null;}G.speed=0;G.cash=9e7;closeModal();const r={},Q=s=>document.querySelectorAll(s).length,go=l=>{act('tab',{tab:l});render();};
    // sihirbazdan telefon ve bilgisayar başlatıp bitir: gerçek donanım ürünü
    for(const c of ['phone','pc']){if(CAT_RES[c])G.res.done[CAT_RES[c]]=G.day;act('tab',{tab:'dev'});act('pickcat',{cat:c});render();act('startproj',{});const pr=G.projects.find(x=>x.cat===c);if(pr){for(const k in pr.req)pr.prog[k]=pr.req[k];pr.beta=null;finishProject(pr);}closeModal();}G.pending=null;
    UI.fdraft={type:'asm',region:'vietnam'};go('mfg');UI.facNew=true;render();document.querySelector('.fnw-b[data-v="turkiye"]').click();render();r.reg=UI.fdraft.region;const n0=G.factories.length;document.querySelector('.fnw [data-act="build"]').click();r.built=G.factories.length-n0;closeModal();for(const f of G.factories)f.ready=G.day;for(let i=0;i<25;i++){step();G.pending=null;}G.speed=0;closeModal();
    // sayfadaki eylemler: act + kimlik; yalnızca görünüm değiştirenler hariç
    const skip=new Set(['pcol','rtopen','visi','vistoggle','mfsel','fcsel','facnew','fdset','prsel','prfilt','pxsel','deskprod','nmd','pjsel','pssel']);
    const grab=S=>{for(const e of document.querySelectorAll('#main [data-act]'))if(!skip.has(e.dataset.act)&&!(e.dataset.act==='sup'&&e.getAttribute('aria-pressed')==='true')){const d=e.dataset;S.add([d.act,d.id||'',d.k||'',d.sid||'',d.tab||'',d.rid||''].join('|'));}
      for(const e of document.querySelectorAll('#main select,#main input')){const d=e.dataset;S.add('in|'+(d.bind||(d.planSite&&'site'+d.planSite)||(d.planMode&&'mode'+d.planMode)||(d.planRate&&'rate'+d.planRate)||e.id));}};
    const cmp=(leaf,opens)=>{const A=new Set(),B=new Set();PREF.read='full';go(leaf);grab(A);const w0=document.querySelector('#main').innerText.split(/\s+/).length;PREF.read='visual';render();grab(B);const w1=document.querySelector('#main').innerText.split(/\s+/).length;for(const f of opens){f();render();grab(B);}
      return {full:A.size,vis:B.size,miss:[...A].filter(x=>!B.has(x)),w:[w0,w1]};};
    const hw=G.products.filter(p=>isHW(p)&&(p.active||p.fg>1));r.hw=hw.length;if(hw[0]){hw[0].plan.mode='manual';hw[0].plan.rate=50;}
    r.mfg=cmp('mfg',[...hw.map(p=>()=>UI.mfSel=p.id),...G.factories.map(f=>()=>UI.fcSel=f.id)]);
    r.mfg.miss=r.mfg.miss.filter(x=>x!=='in|fdraft.type'&&x!=='in|fdraft.region');/* seçim kutusu yerine resimli düğme */
    for(const k of ['screen:1','camera:1','ram:1']){placeOrder(k,500,true);G.stock[k]=G.stock[k]||{q:300,v:3000};}G.orders[0].late=true;
    const keys=[...new Set([...Object.keys(G.use||{}),...Object.keys(G.stock),...G.orders.map(o=>o.k)])];
    r.sup=cmp('supply:satin',[...keys.map(k=>()=>UI.prSel=k),...Object.keys(CCATS).map(c=>()=>UI.pxSel=c)]);
    r.dash=cmp('dash',G.projects.map(p=>()=>UI.pjSel=p.id));
    // tedarikçi seçimi ve sipariş
    go('supply:satin');UI.pxSel='screen';render();const o0=G.sup.screen;document.querySelector('.pxd [data-act="sup"]').click();r.sw=G.sup.screen!==o0;const k=document.querySelector('.prt').dataset.k;UI.prSel=null;render();document.querySelector('.prt').click();render();const q0=G.orders.length;document.querySelector('.tmw-d [data-act="order"]').click();r.ord=G.orders.length-q0;render();r.otl=Q('.otl-i')===G.orders.length;
    // masadan ürüne geçiş; hamle açıklaması dokununca
    PREF.prodView='shelf';go('dash');const t=document.querySelector('.pst-g.dsk .pst');if(t){const id=+t.dataset.id;t.click();render();r.jump=UI.tab==='prod'&&UI.psSel===id&&Q('.tmw-d')>0;}
    go('dash');const h=document.querySelector('.nm-t');if(h){h.click();render();r.nmd=Q('.nm-d')===1;}else r.nmd=true;
    // açıklaması kalıcı gizlenen kart kalmasın (tempo, yan hak, mobilya)
    go('team:ortam');r.cat=[...document.querySelectorAll('#main .cat small')].map(e=>getComputedStyle(e).display).filter(x=>x==='none').length+'/'+Q('#main .cat small');return r;});
  console.log(JSON.stringify(r));ok(r.reg==='turkiye'&&r.built===1,'factory form');ok(r.hw>0,'has hardware');for(const k of ['mfg','sup','dash'])ok(!r[k].miss.length&&r[k].w[1]<r[k].w[0],k+' keeps every action '+r[k].miss.slice(0,6));
  ok(r.sw&&r.ord>=1&&r.otl,'supplier, order, timeline');ok(r.jump!==false&&r.nmd,'desk links');ok(r.cat.startsWith('0/')&&r.cat!=='0/0','card descriptions visible '+r.cat);
  console.log('ERRS',errs.length,JSON.stringify(errs.slice(0,3)));if(fail||errs.length)process.exitCode=1;await b.close();})();
