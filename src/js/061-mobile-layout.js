/* ============================== MOBILE LAYOUT ============================== */
const isMob=()=>window.matchMedia&&window.matchMedia('(max-width:700px)').matches;
function mctaSync(){mctaDraw();const b=document.getElementById('mcta');document.body.classList.toggle('has-mcta',!!b&&!b.hidden);}
function mctaDraw(){const bar=document.getElementById('mcta');if(!bar)return;const el=isMob()&&!UI.modal?document.querySelector('#main [data-cta]'):null;
  if(!el){bar.hidden=true;return;}const vh=window.innerHeight,bn=document.querySelector('.bnav'),bh=bn?bn.offsetHeight:0,th=(document.getElementById('top')||{offsetHeight:0}).offsetHeight,nav=el.closest('.dv-nav');
  /* sihirbaz: telefonda düğmeler yalnızca bu çubukta; sihirbaz ekrandan çıkınca çubuk da gider */
  if(nav){const r=(nav.closest('.panel')||nav).getBoundingClientRect();if(r.bottom<th+40||r.top>vh-bh-140||!r.height){bar.hidden=true;return;}}
  else{const r=el.getBoundingClientRect();if(r.bottom<=vh-bh&&r.top>=th){bar.hidden=true;return;}}
  const [b,b2]=bar.children,s2=nav&&nav.querySelector('[data-cta2]'),set=(x,e)=>{const t=(e.textContent||'').trim();if(x.textContent!==t)x.textContent=t;x.disabled=!!e.disabled;};
  set(b,el);b2.hidden=!s2;if(s2)set(b2,s2);bar.hidden=false;}
/* sihirbaz adımı ya da yeni proje: ilgili bölüm baştan görünsün */
function dvTop(sel){if(UI.quiet)return;requestAnimationFrame(()=>{const e=document.querySelector('#main '+sel),s=e&&(e.closest('.panel')||e),t=document.getElementById('top');if(!s)return;/* öğretici şeridi sayfanın başında: yeni proje başlayınca sıradaki adım görünür kalsın */if(sel==='.pj-now'&&document.querySelector('.coach')){window.scrollTo(0,0);mctaSync();return;}const y=s.getBoundingClientRect().top+window.scrollY-(t?t.offsetHeight:0)-10;window.scrollTo(0,Math.max(0,y));mctaSync();});}
window.addEventListener('scroll',()=>{if(G)mctaSync();},{passive:true});
window.addEventListener('resize',()=>{if(G)mctaSync();});
document.addEventListener('click',e=>{const b=e.target.closest('#mcta button');if(!b)return;const el=document.querySelector(b.dataset.m==='2'?'#main [data-cta2]':'#main [data-cta]');if(el&&!el.disabled){if(!el.closest('.dv-nav'))el.scrollIntoView({block:'center',behavior:reduceMotion()?'auto':'smooth'});el.click();}});
/* alttan açılan pencere: aşağı kaydırınca kapat */
const SHEET_CLOSE={feed:()=>closeModal(),inbox:()=>closeModal(),adv:()=>closeModal(),help:()=>closeModal(),cmd:()=>closeModal(),event:()=>{if(G.pending&&G.pending.ib)act('evlater',{});},pitch:()=>pitchQuit()};
(function(){let y0=null,el=null,dy=0;
  document.addEventListener('touchstart',e=>{const m=e.target.closest('#modal .modal');if(!m||!isMob()||!UI.modal||!SHEET_CLOSE[UI.modal.kind]||m.scrollTop>0){y0=null;return;}y0=e.touches[0].clientY;el=m;dy=0;},{passive:true});
  document.addEventListener('touchmove',e=>{if(y0==null||!el)return;dy=Math.max(0,e.touches[0].clientY-y0);el.style.transform=dy?`translateY(${dy}px)`:'';},{passive:true});
  document.addEventListener('touchend',()=>{if(y0==null||!el)return;const m=el;y0=null;el=null;m.style.transform='';if(dy>90&&UI.modal){const f=SHEET_CLOSE[UI.modal.kind];if(f)f();}dy=0;},{passive:true});})();
