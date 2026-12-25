/* ============================== KADEMELİ AÇILIŞ (v180) ==============================
   Hiçbir özellik silinmez: yeni oyun 9 sayfayla başlar, diğer bölümler sırayla ve tek tek açılır.
   Açılma koşulu: bölüm işe yarar hale gelmiş olmalı (NAV_UNL ya da GRAD'daki gün/koşul), son açılıştan en az GRAD_GAP gün geçmeli ve
   oyuncu son açılan bölüme bakmış olmalı (bakmazsa GRAD_WAIT gün beklenir). Kullanımda olan, kırmızı uyarısı çıkan ya da
   bir düğmeyle gidilen bölüm sırayı beklemeden açılır. Eski kayıtlarda G.grad yoktur: her şey eskisi gibi kalır.
   Yalnızca menü görünürlüğünü etkiler; benzetimi ve dengeyi değiştirmez. */
const GRAD_START=['dash','office','dev','prod','team:ekip','res:arastirma','market:pay','fin:genel','fin:kayit'];
const GRAD_GAP=60,GRAD_WAIT=150;
const gEmp=n=>()=>G.emps.length>=n,gProd=n=>()=>G.products.filter(p=>p.owner==='P').length>=n;
/* [bölümler, en erken gün, ek koşul]; sıra = öncelik */
const GRAD=[
  [['market:pazarlama'],30,gProd(1)],[['infra:ofis'],45,gEmp(3)],[['quest'],60],[['skill'],60],[['map'],90],[['team:ortam'],90,gEmp(4)],
  [['mfg','supply:satin'],0],[['fin:hissedar','fin:kurul'],0,()=>bmBase()],[['res:sokum'],150],[['fin:tablo'],180],[['team:egitim'],180],
  [['stats:grafik','stats:rakip','stats:zaman','stats:haber','stats:odul','stats:basarim','stats:lider','stats:karne'],240],
  [['market:marka'],240,gProd(2)],[['market:bolge'],300,gProd(2)],[['team:yonetim','team:ust'],300,gEmp(8)],[['market:sosyal'],330],[['infra:guvenlik'],330,gEmp(8)],
  [['market:fuar'],360],[['team:kultur'],400,gEmp(10)],[['dpol'],420],[['res:patent'],450],[['market:hi'],480],[['fin:ekonomi'],480],[['res:acik'],540],[['team:yetenek'],540],
  [['market:magaza','market:sehir'],540],[['supply:dikey','supply:ham'],600],[['market:sezon'],600],[['fin:rapor'],365],[['market:ihale'],650],[['market:ortak'],700,gProd(3)],
  [['res:yz','team:yz'],0],[['infra:veri'],0],[['bundle'],700],[['refurb'],700],[['market:altmarka'],760],[['team:sendika'],760],[['team:fikir'],800],[['fin:kur'],0],
  [['fin:kurucu'],850],[['market:ceo'],900],[['fin:devlet'],900],[['fin:girisim','fin:portfoy'],950],[['market:toptan'],1000],[['res:lisans'],1000],[['fin:surdur'],1050],
  [['mega'],1100],[['space'],0],[['market:medya'],1200,gProd(4)],[['fin:dusmanca'],0],[['team:mezun'],900],[['team:devralma'],0,()=>(G.acqs||[]).length>0]];
const gradOn=()=>!!(G&&G.grad&&G.grad.on);
const gradLeaves=()=>HUBS.flatMap(h=>h.sec.map(s=>s[0]));
function gradOpen(k){if(GRAD_START.includes(k))return true;const N=navState();if(N.un[k]!=null)return true;return !!(G.story&&G.story.on&&storyShown(k));}
const newGrad=()=>({on:PREF.gradOff!==true,at:0,last:null,n:0});
/* sunucu isteyen ürün varken raf bölümü sırayı beklemez */
const GRAD_USE={'infra:guvenlik':()=>ddosLeft()>0||cyberDown(),'infra:ofis':()=>G.products.some(p=>p.owner==='P'&&isSrv(p))||G.projects.some(isSrv)};
const gradUse=k=>{const u=FOCUS_USE[k]||GRAD_USE[k];if(!u)return false;try{return !!u();}catch(e){return false;}};
/* bir grubun koşulu sağlanıyor mu */
function gradReady(g){if(G.day<g[1])return false;try{if(g[2]&&!g[2]())return false;}catch(e){return false;}return g[0].some(k=>!gradOpen(k)&&navNow(k));}
function gradUnlock(ks,quiet){const N=navState(),D=G.grad,nw=ks.filter(k=>!gradOpen(k)&&navNow(k));if(!nw.length)return false;
  for(const k of nw)N.un[k]=Math.max(1,G.day);D.at=G.day;D.n++;if(!quiet)D.last={k:nw[0],ks:nw,d:G.day};
  if(!quiet){const h=HUBS.find(x=>x.sec.some(s=>s[0]===nw[0]));news((LANG_EN?`New section unlocked: ${h?h.n+' → ':''}${leafName(nw[0])}.`:`Yeni bölüm açıldı: ${h?h.n+' → ':''}${leafName(nw[0])}.`),'good');}return true;}
const gradNext=()=>GRAD.filter(g=>g[0].some(k=>!gradOpen(k)));
function gradDaily(){const N=navState(),D=G.grad;
  /* başlangıç: senaryonun hazır verdiği (kullanımda olan) sistemler baştan açık */
  if(!N.init){N.init=true;for(const k of gradLeaves())if(!GRAD_START.includes(k)&&navNow(k)&&gradUse(k)&&k!=='map')N.un[k]=-1;return;}
  /* kullanımda olan bölüm hemen açılır; bir günde en çok bir grup */
  for(const g of GRAD)if(g[0].some(k=>!gradOpen(k)&&navNow(k)&&gradUse(k))){gradUnlock(g[0]);return;}
  if(tutBusy())return;
  const wait=D.last&&!N.seen[D.last.k]?GRAD_WAIT:GRAD_GAP;if(G.day-D.at<wait)return;
  const g=gradNext().find(gradReady);if(g)gradUnlock(g[0]);}
/* çizimde: gidilen ya da kırmızı uyarılı kapalı bölüm açılır */
function gradTouch(leaf){if(!gradOn()||!leaf)return;const N=navState();if(!gradOpen(leaf)){N.un[leaf]=Math.max(1,G.day);N.seen[leaf]=1;}if(G.grad.last&&G.grad.last.ks.includes(leaf))G.grad.last=null;}
function gradBadges(B){if(!gradOn()||UI.quiet)return;for(const k in B)if(B[k].bad&&!gradOpen(k)&&leafOk(k)){const N=navState();N.un[k]=Math.max(1,G.day);}}
function gradAll(){const N=navState();G.grad.on=false;for(const k of gradLeaves())if(navNow(k)&&N.un[k]==null){N.un[k]=-1;N.seen[k]=1;}}
const firstS=t=>{const m=String(t).match(/^.*?[.!?;:](\s|$)/);return (m?m[0]:String(t)).trim().replace(/[;:]$/,'.');};
const gradLine=k=>TIPS[k]?firstS(TIPS[k][1]):'';
/* köşe kartı: yeni açılan bölüm; bakılana ya da kapatılana kadar durur */
function vGradCard(){if(!gradOn()||UI.modal||G.over||!G.grad.last||feelHold()||tutBusy()||(tutTab()&&leafIs(tutTab())))return '';const L=G.grad.last,k=L.k,more=L.ks.length-1;
  return `<div class="grc" role="status"><span class="grc-ic">${leafIc(k)}</span><div class="grc-b"><span class="eyebrow">${LANG_EN?'New feature':'Yeni özellik'}</span><b>${esc(leafName(k))}${more>0?` <small class="muted">+${more}</small>`:''}</b><span class="small">${esc(gradLine(k))}</span>
    <span class="row"><button class="btn sm primary" data-act="tab" data-tab="${k}">${LANG_EN?'Take a look':'Göster'}</button><button class="btn sm ghost" data-act="gradlater">${LANG_EN?'Later':'Sonra'}</button></span></div></div>`;}
/* "yakında" listesi: kapalı bölümler simge olarak, sıradaki üçü belirgin */
function vGradSoon(H){const nx=gradNext(),first=nx.slice(0,3).map(g=>g[0].find(k=>!gradOpen(k))),here=H.sec.filter(s=>!gradOpen(s[0])&&leafOk(s[0]));
  return `<div class="grs"><b>${LANG_EN?'Coming next':'Sırada'}</b><div class="grs-n">${first.map(k=>`<span class="grs-c on">${leafIc(k)}<b>${esc(leafName(k))}</b></span>`).join('')}</div>
    ${here.length?`<b>${LANG_EN?`Later in ${H.n}`:`${H.n} bölümünde ileride`}</b><div class="grs-n">${here.map(s=>`<span class="grs-c" title="${esc(NAV_UNL[s[0]]?NAV_UNL[s[0]][1]:(LANG_EN?'Unlocks as you play':'Oynadıkça açılır'))}">${leafIc(s[0])}<span>${esc(s[1])}</span></span>`).join('')}</div>`:''}
    <button class="btn sm ghost" data-act="gradall">${LANG_EN?'Unlock everything now':'Hepsini şimdi aç'}</button></div>`;}
function vGradToggle(){const on=gradOn();return `<div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm ${on?'primary':''}" data-act="gradtoggle" aria-pressed="${on}">${LANG_EN?`Features: ${on?'one by one':'all open'}`:`Özellikler: ${on?'yavaş yavaş açılır':'hepsi açık'}`}</button><button class="btn sm ${visOn()?'primary':''}" data-act="vistoggle" aria-pressed="${visOn()}">${LANG_EN?`Text: ${visOn()?'short, visual':'full explanations'}`:`Yazılar: ${visOn()?'kısa, görsel':'tüm açıklamalar'}`}</button></div>`;}
function gradAct(a){if(a==='gradlater'){if(G.grad&&G.grad.last){navState().seen[G.grad.last.k]=1;G.grad.last=null;}}
  else if(a==='gradall'){gradAll();UI.navMore=null;PREF.gradOff=true;prefSave();}
  else if(a==='gradtoggle'){if(gradOn()){gradAll();PREF.gradOff=true;}else{const N=navState();PREF.gradOff=false;G.grad=newGrad();G.grad.on=true;G.grad.at=G.day;for(const k of gradLeaves())if(!GRAD_START.includes(k)&&!gradUse(k)&&!navPin(k)&&!(N.vis&&N.vis[k]!=null&&G.day-N.vis[k]<180))delete N.un[k];else if(!GRAD_START.includes(k))N.un[k]=-1;N.init=true;}prefSave();}
  else if(a==='vistoggle'){PREF.read=visOn()?'full':'visual';prefSave();}}

/* ---------- bölüm simgeleri ---------- */
const LEAF_IC={dash:'M4 13a8 8 0 1 1 16 0M12 13l4-4M4 17h16',quest:'M5 21V4h11l-2 4 2 4H5',office:'M4 21V6l8-3 8 3v15M2 21h20M9 21v-5h6v5M8 9h2M14 9h2',map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  skill:'M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L3.4 9.3l6-.7z','infra:ofis':'M3 8l9-5 9 5v12H3zM9 20v-6h6v6',mega:'M12 2l3 6v9l3 4H6l3-4V8zM12 8v3',
  'stats:grafik':'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-7','stats:rakip':'M7 20V10M12 20V4M17 20v-7','stats:zaman':'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18','stats:haber':'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7','stats:odul':'M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10M9 12l-2 9 5-3 5 3-2-9','stats:basarim':'M7 4h10v5a5 5 0 0 1-10 0zM12 14v4M8 21h8','stats:lider':'M3 20v-6h6v6M9 20V8h6v12M15 20v-8h6v8','stats:karne':'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  dev:'M12 5v14M5 12h14',prod:'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9',bundle:'M4 9h16v11H4zM4 9l2-4h12l2 4M12 5v15',refurb:'M5 12a7 7 0 0 1 12-5l2 2M19 5v4h-4M19 12a7 7 0 0 1-12 5l-2-2M5 19v-4h4',mfg:'M3 21V10l6 4v-4l6 4V5h6v16z','supply:satin':'M3 5h3l2 11h10l2-8H7M10 20h.01M17 20h.01','supply:dikey':'M12 3v5M6 13V8h12v5M3 13h6v6H3zM15 13h6v6h-6z','supply:ham':'M3 19l6-11 4 7 2-3 6 7z',space:'M12 3c3 3 4 7 3 11H9C8 10 9 6 12 3zM9 14l-3 4M15 14l3 4M12 17v4',dpol:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3','infra:veri':'M4 4h16v6H4zM4 14h16v6H4zM7 7h.01M7 17h.01',
  'team:ekip':'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 20c.7-4 3-6 6-6s5.300 2 6 6M17 7a2.500 2.500 0 1 1 0 5M17 14c2.500.3 3.700 2 4 5','team:ortam':'M4 18v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6M4 15h16M7 9V6h10v3','team:kultur':'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z','team:yonetim':'M12 3v4M12 7H6v4M12 7h6v4M4 11h4v4H4zM16 11h4v4h-4zM10 3h4','team:egitim':'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5','team:sendika':'M4 10v4h3l8 4V6L7 10zM18 9a4 4 0 0 1 0 6','team:yetenek':'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8','team:fikir':'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0l-1 2H9z','team:ust':'M4 18h16M4 18L3 8l5 4 4-7 4 7 5-4-1 10','team:devralma':'M8 7a4 4 0 1 0 0 8M16 7a4 4 0 1 1 0 8M8 11h8','team:mezun':'M4 12h12M12 7l5 5-5 5M20 4v16','team:yz':'M6 8h12v10H6zM12 8V4M9 12h.01M15 12h.01M10 15h4',
  'res:arastirma':'M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2L14 9V3M7.500 15h9','res:sokum':'M14 4l6 6-3 1-7 7-4-4 7-7zM4 20l3-3','res:yz':'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 6 3 3 0 0 0 4 5h1V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 6 3 3 0 0 1-4 5h-1V4z','res:lisans':'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4','res:patent':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4','res:acik':'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16','infra:guvenlik':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
  'market:pay':'M12 3v9h9A9 9 0 1 1 12 3M15 3a7 7 0 0 1 6 6h-6z','market:pazarlama':'M4 10v4h3l9 5V5l-9 5zM19 9v6','market:marka':'M4 12L12 4h7v7l-8 8zM15.500 8h.01','market:altmarka':'M12 4v6M12 10H6v4M12 10h6v4M4 14h4v5H4zM16 14h4v5h-4z','market:sosyal':'M4 5h16v11H10l-5 4v-4H4z','market:bolge':'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18','market:sehir':'M3 21V9h6v12M9 21V4h7v17M16 21V11h5v10M12 8h1M12 12h1','market:medya':'M3 6h18v12H3zM10 9l5 3-5 3z','market:toptan':'M2 7h11v9H2zM13 10h5l3 3v3h-8M6 18.500h.01M17 18.500h.01','market:magaza':'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6','market:fuar':'M12 3L3 20h18zM12 3v17','market:ortak':'M3 12l4-4 5 3 5-3 4 4-6 6-3-2-3 2z','market:ceo':'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 21c0-5 3-7 7-7s7 2 7 7M12 14v5','market:ihale':'M13 4l7 7M10 7l7 7M12 6l6 6M11 11l-8 8M3 21h9','market:hi':'M5 9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3a7 7 0 0 1-14 0zM12 19v3','market:sezon':'M12 3v18M4 7l16 10M20 7L4 17',
  'fin:genel':'M3 7h18v12H3zM3 11h18M16 15h2','fin:tablo':'M4 4h16v16H4zM4 9h16M4 14h16M10 4v16','fin:ekonomi':'M3 17l5-5 4 3 8-9M15 6h5v5','fin:kur':'M4 8h13l-3-3M20 16H7l3 3','fin:hissedar':'M12 3v9l6 6M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18','fin:portfoy':'M3 8h18v12H3zM9 8V5h6v3M3 13h18','fin:rapor':'M6 3h9l4 4v14H6zM9 12h7M9 16h7','fin:girisim':'M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7M12 10c0-4 3-6 8-6 0 4-3 6-8 6','fin:kurucu':'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 21c0-5 3-7 7-7s7 2 7 7','fin:kurul':'M4 13h16M6 13v6M18 13v6M7 9h.01M12 9h.01M17 9h.01','fin:dusmanca':'M4 4l16 16M20 4L4 20','fin:surdur':'M5 19C5 9 11 5 20 4c0 10-5 15-13 15M5 21c2-6 6-9 10-11','fin:devlet':'M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18','fin:kayit':'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M5.600 18.400l2-2M16.400 7.600l2-2'};
const leafIc=k=>`<svg class="lic" viewBox="0 0 24 24" aria-hidden="true"><path d="${LEAF_IC[k]||'M5 12h.01M12 12h.01M19 12h.01'}"/></svg>`;

/* ---------- görsel mod: açıklama yazıları panel başlığındaki ⓘ düğmesinin arkasında ----------
   Yalnızca durum bilgisi taşımayan (içinde düğme, renkli uyarı, kalın sayı olmayan) açıklamalar gizlenir. */
const visOn=()=>PREF.read!=='full';
const VIS_SKIP='td,th,.kpi,.dkpi,.dcard,label,.tip,button,.bi-mk,.enc,.ar-letter,.empty,.coach,.grc,.tip-card,.opt,.tmw-l';
function visEnhance(root,base){if(!visOn())return;
  for(const sec of root.querySelectorAll('section.panel')){const ph=sec.querySelector(':scope>.ph');if(!ph)continue;const h=ph.querySelector('h2');if(!h)continue;let n=0;
    for(const el of sec.querySelectorAll('div.small.muted,p.small.muted,p.muted,span.small.muted,.ph>.sub')){if(el.closest(VIS_SKIP)||el.parentElement.closest('.vis-x'))continue;
      if(el.closest('section.panel')!==sec||el.querySelector('button,input,select,a,details,table,b,.pos,.neg,.warn,.chip'))continue;
      const tx=(el.textContent||'').trim();if(tx.length<(/\d/.test(tx)?90:34))continue;el.classList.add('vis-x');n++;}
    if(!n)continue;const k=base+':'+(h.textContent||'').trim().slice(0,40),on=!!(UI.visK&&UI.visK[k]);if(on)sec.classList.add('vis-on');
    const b=document.createElement('button');b.className='vis-i';b.setAttribute('data-act','visi');b.setAttribute('data-k',k);b.setAttribute('aria-expanded',String(on));b.setAttribute('aria-label',(LANG_EN?'Explain: ':'Açıklama: ')+(h.textContent||'').trim());b.textContent='i';h.after(b);}}

/* kurucu ortak seçimi: şirketi görmeden değil, ilk ürün çıktıktan sonra sorulur (adaylar ve koşullar oyunun başındakiyle aynı) */
function cofLater(){if(!G||!G.cofW||UI.quiet||UI.modal||G.pending||G.over)return;if(G.cof||G.day>=365){G.cofW=null;return;}
  const p=G.products.find(x=>x.owner==='P'&&x.active);if(!p||G.day-(p.launch||0)<10||document.getElementById('lmom')||document.getElementById('mscard'))return;UI.cofC=G.cofW;G.cofW=null;UI.cofSp=G.speed;G.speed=0;openModal('cofpick');}
