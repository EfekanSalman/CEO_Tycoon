/* ============================== PUAN İPUÇLARI (v191) ============================== */
/* Geliştirme ekranında "puanı yükselt" satırları: her olası değişiklik taslağın kopyasında oyunun kendi tahminiyle denenir,
   en çok kazandıran üçü bedeliyle birlikte gösterilir. Tasarım ipuçları dokununca uygulanır; ekip ve araştırma ipuçları ilgili sayfaya götürür. */
const DT_PARTS={phone:['screen','camera','battery'],wear:['sensor','wbat'],console:['gpu','ram','storage'],xr:['optic','battery'],robo:['actuator','rsense'],iot:['sensor','radio'],qc:['qubit','cryo'],pc:['ram','storage']};
const DT_PN={screen:LANG_EN?'Display':'Ekran',camera:LANG_EN?'Camera':'Kamera',battery:LANG_EN?'Battery':'Batarya',sensor:LANG_EN?'Sensor':'Sensör',wbat:LANG_EN?'Battery':'Pil',gpu:LANG_EN?'Graphics':'Grafik',ram:'RAM',storage:LANG_EN?'Storage':'Depolama',optic:LANG_EN?'Optics':'Optik',actuator:LANG_EN?'Motion':'Hareket',rsense:LANG_EN?'Sensing':'Algılama',radio:LANG_EN?'Connectivity':'Bağlantı',qubit:LANG_EN?'Qubits':'Kübit',cryo:LANG_EN?'Cooling':'Soğutma'};
const DT_RES=['fw','ml','sec1','adas','llm','ai'];
const DT_IC={fo:'M12 3v18M3 12h18M7 7l-4 5 4 5M17 7l4 5-4 5',ft:'M12 5v14M5 12h14',pt:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',pr:'M12 3v18M16 7c-1-2-8-2-8 1.500S16 11 16 15s-7 3.500-8 1',hr:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-9 14-9 14 0M19 8v6M16 11h6',rs:'M9 3h6M10 3v6l-6 11h16L14 9V3'};
/* projenin beklenen yeteneği: gerçekte puanı düz ortalama değil, işi kimin yaptığı belirler (yetenekli çalışan daha çok iş çıkarır).
   Rol payı ürünün iş yükünden, rol içi pay yetenek × verimden gelir. ad: denenecek ek çalışan */
function devSk(d,ad){const q=spec(d,3).req,w={},s={};const F=freeTeam(d.cat).T;for(const e of ad?[...F,ad]:F){if(q[e.role]==null)continue;const k=e.skill*(e===ad?1:effMult(e));w[e.role]=(w[e.role]||0)+k;s[e.role]=(s[e.role]||0)+k*e.skill;}
  let a=0,b=0;for(const t in q)if(w[t]){a+=q[t]*s[t]/w[t];b+=q[t];}return b?a/b:3;}
/* basın puanının beklenen değeri (rastgelelik ve hoşgörü hariç); finishProject ile aynı terimler */
function devRev(d,avg){const r=spec(d,avg||3);if(r.err)return {r,err:r.err};const price=d.cat==='app'?CATS.app.arpu:(d.price>0?d.price:r.fair),ref=CATS[d.cat].ref,fairP=ref?ref*Math.pow(r.v,1.2)/Math.max(price,0.01):1;
  return {r,price,fairP,c:5.5+(r.v-1)*10+(fairP-1)*3+(cofOn()&&G.cof.t==='design'?0.4:0)+biRev()+(ceoSk('v1')?0.2:0)+(d.focus?faFx(d.cat,d.focus).rv:0)+(Array.isArray(d.feats)?ftEff(d.cat,d.feats).rv:0)};}
/* ekranda görünen aralığın ortası: ilk iki ürünün hoşgörüsü dahil */
const dtMid=c=>{const g=prodGrace();return (graceRv(clamp(c-0.7,1,10),g)+graceRv(clamp(c+0.7,1,10),g))/2;};
function dtApply(d,k){const [t,a,b,n]=k.split('|'),x={...d};
  if(t==='fo'){const f={...(d.focus||faDef(d.cat))};f[a]=(f[a]||0)+ +n;if(b)f[b]-=+n;x.focus=f;}
  else if(t==='ft')x.feats=[...(d.feats||[]),a];
  else if(t==='pt')x[a]=+b;
  else if(t==='pr')x.price=+a;
  return x;}
function dtCands(d){const L=[],f=d.focus||faDef(d.cat),S=faSet(d.cat),free=FA_PTS-faSum(f);
  for(const a of S)for(const n of [1,2]){if((f[a]||0)+n>FA_MAX)continue;if(free>=n)L.push(`fo|${a}||${n}`);else for(const b of S)if(b!==a&&(f[b]||0)>=n)L.push(`fo|${a}|${b}|${n}`);}
  for(const k of ftList(d.cat))if(ftOpen(FT[k])&&!(d.feats||[]).includes(k))L.push('ft|'+k);
  for(const p of DT_PARTS[d.cat]||[])PARTS[p].forEach((x,i)=>{if(i!==d[p]&&(!x.r||has(x.r)))L.push(`pt|${p}|${i}`);});
  const best=(cat,cur)=>{const l=G.products.filter(p=>p.cat===cat&&p.active&&alive(p.owner)).sort((a,b)=>b.score-a.score);for(const p of l.slice(0,3))if(p.id!==cur)L.push(`pt|${cat}|${p.id}`);};
  if(DEVICE.includes(d.cat)){best('cpu',d.cpu);if(!NO_OS.includes(d.cat))best('os',d.os);}
  if(d.cat==='cpu'){const n=nodeOf(d.node)||NODES[0];for(const c of [d.cores+2,d.cores+4,n.cores])if(c>d.cores&&c<=n.cores)L.push('pt|cores|'+c);if(d.clock<n.clk-0.05)L.push('pt|clock|'+n.clk);}
  return L;}
function dtLabel(d,k){const [t,a,b,n]=k.split('|');
  if(t==='fo')return `${esc(faName(d.cat,a))} +${n}${b?`, ${esc(faName(d.cat,b))} −${n}`:''}`;
  if(t==='ft')return `${LANG_EN?'Add':'Ekle'}: ${esc(FT[a].n)}`;
  if(t==='pr')return `${LANG_EN?'Price':'Fiyat'}: ${money(+a>0?+a:spec(d,devSk(d)).fair)}`;
  if(a==='cpu'||a==='os')return `${a==='cpu'?(LANG_EN?'Processor':'İşlemci'):(LANG_EN?'Operating system':'İşletim sistemi')}: ${esc(prod(+b).name)}`;
  if(a==='cores')return `${LANG_EN?'Cores':'Çekirdek'}: ${b}`;if(a==='clock')return `${LANG_EN?'Clock speed':'Saat hızı'}: ${fx(+b,1)} GHz`;
  return `${DT_PN[a]}: ${esc(PARTS[a][+b].n)}`;}
/* odak değişince en çok uzaklaşan alıcı kesimi */
const DT_SEG={eco:LANG_EN?'budget buyers':'fiyat odaklı alıcı',main:LANG_EN?'mainstream buyers':'ana akım alıcı',pro:LANG_EN?'discerning buyers':'seçici alıcı'};
function dtSeg(cat,f0,f1){if(!f1)return '';const a=faFx(cat,f0).seg,b=faFx(cat,f1).seg;let k='',m=-0.01;for(const s in b){const x=b[s]/a[s]-1;if(x<m){m=x;k=s;}}return k?`${DT_SEG[k]} −${pctN(Math.round(-m*100))}`:'';}
/* bedel: uzayan süre, düşen birim kâr, artan hata riski, düşen talep */
const dtLess=x=>LANG_EN?`unit profit drops by ${money(x)}`:`birim kâr ${money(x)} azalır`;
function dtCost(d,x,E0,E){const o=[];const dd=isFinite(E.eta)&&isFinite(E0.eta)?Math.ceil(E.eta)-Math.ceil(E0.eta):0;
  const wk=r=>Object.values(r.req).reduce((a,b)=>a+b,0),wq=wk(E.r)/Math.max(1,wk(E0.r))-1;
  if(dd>0)o.push(`+${dd} ${LANG_EN?(dd===1?'day':'days'):'gün'}`);else if(!isFinite(E0.eta)&&wq>0.004)o.push(`${LANG_EN?'work':'iş'} +${pctN(Math.max(1,Math.round(wq*100)))}`);
  if(d.cat!=='app'){const u0=E0.price-E0.r.uc,u1=E.price-E.r.uc;if(u1<u0-Math.max(0.01,Math.abs(u0)*0.01))o.push(dtLess(u0-u1));else if(E.r.uc>E0.r.uc*1.01)o.push(`${LANG_EN?'unit cost':'birim maliyet'} +${money(E.r.uc-E0.r.uc)}`);}
  const r0=d.focus?faFx(d.cat,d.focus).risk:1,r1=x.focus?faFx(x.cat,x.focus).risk:1;if(r1>r0+0.005)o.push(`${LANG_EN?'bug risk':'hata riski'} +${pctN(Math.round((r1/r0-1)*100))}`);
  const q=E.units/Math.max(1,E0.units)-1;if(q<-0.01)o.push(`${LANG_EN?'demand':'talep'} −${pctN(Math.round(-q*100))}`);
  const sg=dtSeg(d.cat,d.focus,x.focus);if(sg)o.push(sg);return o.slice(0,2).join(' · ');}
function dtGoTxt(o,a){
  if(o.t==='hr'){const c=G.cands.find(x=>String(x.id)===a);o.n=`${LANG_EN?'Hire':'İşe al'}: ${esc(c.name)}`;o.s=`${ROLES[c.role].n} ${fx(c.skill,1)} · ${money(c.salary)}${LANG_EN?'/mo':'/ay'}`;}
  else{o.n=`${LANG_EN?'Research':'Araştır'}: ${esc(RESD[a].n)}`;o.s=money(resCostOf(RESD[a]))+(LANG_EN?' · before you start':' · başlamadan önce');}}
function devTips(d){const roles=REQ_ROLES[d.cat],avg=devSk(d),B=devRev(d,avg);if(B.err)return [];const m0=dtMid(B.c),T={};
  const rk=x=>x&&x.focus?faFx(d.cat,x.focus).risk:1,r0=rk(d);
  /* w: hata riskini artıran değişiklik, kazancı riske değmiyorsa önerilmez */
  const put=(k,c,x)=>{const g=Math.round((dtMid(c)-m0)*10)/10,t=k.split('|')[0],w=c-(x?Math.max(0,rk(x)/r0-1)*0.6:0);if(g>=0.1&&w-B.c>=0.1&&(!T[t]||w>T[t].w))T[t]={k,g,w,x};};
  for(const k of dtCands(d)){const x=dtApply(d,k),R=devRev(x,avg);if(!R.err)put(k,R.c,x);}
  if(d.cat!=='app'){const fair=B.r.fair,cur=B.price;if(cur>fair*1.02)put('pr|0',devRev({...d,price:0},avg).c,{...d,price:0});
    else if(cur>=fair*0.98){const p=SUBP(d.cat)?Math.round(fair*90)/100:Math.round(fair*0.9);if(p>B.r.uc)put('pr|'+p,devRev({...d,price:p},avg).c,{...d,price:p});}}
  if(G.emps.length<officeCap()){for(const c of G.cands)if(roles.includes(c.role))put('hr|'+c.id,devRev(d,devSk(d,c)).c);}
  const A=G.res.active&&G.res.active.id;for(const id of DT_RES){const r=RESD[id];if(!r||has(id)||id===A||!(r.pre||[]).every(has))continue;let c=null;G.res.done[id]=G.day;try{const R=devRev(d,avg);if(!R.err)c=R.c;}finally{delete G.res.done[id];}if(c!=null)put('rs|'+id,c);}
  const L=Object.values(T).sort((a,b)=>b.g-a.g).slice(0,3);if(!L.length)return L;const E0=devEst(d);
  for(const o of L){const [t,a]=o.k.split('|');o.t=t;
    if(t==='hr'||t==='rs')dtGoTxt(o,a);
    else{const E=devEst(o.x);o.g=Math.round(((E.rev[0]+E.rev[1])-(E0.rev[0]+E0.rev[1]))*5)/10;o.n=dtLabel(d,o.k);o.s=dtCost(d,o.x,E0,E)||(LANG_EN?'no extra cost':'ek bedeli yok');}}
  return L.filter(o=>o.g>=0.1).sort((a,b)=>b.g-a.g);}
let DTM={k:'',g:null,L:null};
function devTipBox(d){let L;const key=G.day+'|'+ACTV+'|'+JSON.stringify(d);if(DTM.k===key&&DTM.g===G)L=DTM.L;else{try{L=devTips(d);}catch(e){return '';}DTM={k:key,g:G,L};}
  return dtBox(L,'devtip','');}
function dtBox(L,act,sub){return `<div class="dv-tp"><b class="dv-tt">${LANG_EN?'Raise the press score':'Basın puanını yükselt'}${sub?` <span class="small muted">· ${sub}</span>`:''}</b>${L.length?`<div class="dv-tl">${L.map(o=>`<button class="dv-t" data-act="${act}" data-k="${esc(o.k)}">${icP(DT_IC[o.t])}<span><b>${o.n}</b><small>${o.s}</small></span><em>+${fx(o.g,1)}</em>${o.t==='hr'||o.t==='rs'||o.go?'<i aria-hidden="true">›</i>':''}</button>`).join('')}</div>`:`<span class="small muted">${LANG_EN?'No quick change would raise the score right now.':'Şu an puanı artıracak hızlı bir değişiklik yok.'}</span>`}</div>`;}
function devTipGo(k){const [t,a]=String(k||'').split('|');
  if(t==='hr'){UI.candHi={id:a,d:G.day};return act('tab',{tab:'team:ekip'});}
  if(t==='rs')return act('resgo',{});
  if(!UI.draft||!devTips(UI.draft).some(o=>o.k===k))return;UI.draft=dtApply(UI.draft,k);UI.force=true;render();}
const candHi=c=>!!UI.candHi&&UI.candHi.id===String(c.id)&&G.day-UI.candHi.d<30;

/* ---- büyük güncelleme (v192): basın eski puanı %30, yeni değerlendirmeyi %70 sayar; finishUpdate ile aynı hesap.
   Güncellemede odağın ve özelliklerin doğrudan basın katkısı yoktur, yalnızca ürün puanı üzerinden etkiler. ---- */
const dtMv=(f,b)=>Object.keys(f).reduce((s,x)=>s+Math.max(0,f[x]-(b[x]||0)),0);
function updRev(p,f,add,avg,price){const d=updDraft(p,'major');if(add&&add.length)d.feats=[...new Set([...(d.feats||[]),...add])];if(f&&dtMv(f,faOf(p)))d.focus={...f};
  const r=spec(d,avg||devSk(d));if(r.err)return {err:r.err};const after=Math.max(updFloor(p,p.feats,d.feats,d.focus),r.score*0.97),v=after/S(p.cat),ref=CATS[p.cat].ref,fairP=ref?ref*Math.pow(v,1.2)/Math.max(price||p.price,0.01):1,c=5.5+(v-1)*10+(fairP-1)*3;
  const mix=x=>{const n=clamp(x,1,10);return (p.review||n)*0.3+n*0.7;};return {d,r,after,c,rev:[mix(c-0.7),mix(c+0.7)],mid:(mix(c-0.7)+mix(c+0.7))/2};}
const updSel=p=>[UI.uf&&UI.uf.pid===p.id?UI.uf.f:null,UI.uft&&UI.uft.pid===p.id?UI.uft.add:[]];
function updTips(p){const [f1,add]=updSel(p),f=f1||{...faOf(p)},b=faOf(p),roles=REQ_ROLES[p.cat],B=updRev(p,f,add);if(B.err)return [];const T={},avg=devSk(B.d);
  const put=(k,R,o)=>{if(R.err)return;const g=Math.round((R.mid-B.mid)*10)/10,t=k.split('|')[0];if(g>=0.1&&(!T[t]||R.mid>T[t].R.mid))T[t]={k,t,g,R,...o};};
  const free=FA_PTS-faSum(f),S0=faSet(p.cat);
  for(const a of S0)for(const n of [1,2]){if((f[a]||0)+n>FA_MAX)continue;for(const x of free>=n?['']:S0){if(x&&(x===a||(f[x]||0)<n))continue;const g={...f,[a]:(f[a]||0)+n};if(x)g[x]-=n;if(dtMv(g,b)<=2)put(`fo|${a}|${x}|${n}`,updRev(p,g,add),{f:g});}}
  if(add.length<2)for(const k of ftList(p.cat))if(ftOpen(FT[k])&&!(p.feats||[]).includes(k)&&!add.includes(k))put('ft|'+k,updRev(p,f,[...add,k]),{add:[...add,k]});
  if(p.cat!=='app'){const q=SUBP(p.cat)?Math.round(p.price*90)/100:Math.round(p.price*0.9);if(q>(B.r.uc||0))put('pr|'+q,updRev(p,f,add,0,q),{q,go:1});}
  if(G.emps.length<officeCap())for(const c of G.cands)if(roles.includes(c.role))put('hr|'+c.id,updRev(p,f,add,devSk(B.d,c)));
  const A=G.res.active&&G.res.active.id;for(const id of DT_RES){const r=RESD[id];if(!r||has(id)||id===A||!(r.pre||[]).every(has))continue;let R=null;G.res.done[id]=G.day;try{R=updRev(p,f,add,avg);}finally{delete G.res.done[id];}put('rs|'+id,R);}
  const L=Object.values(T).sort((a,b)=>b.R.mid-a.R.mid).slice(0,3),wk=r=>Object.values(r).reduce((a,b)=>a+b,0),w0=wk(updPlan(p,'major',add).req);
  for(const o of L){const a=o.k.split('|')[1];
    if(o.t==='hr'||o.t==='rs')dtGoTxt(o,a);
    else if(o.t==='pr'){o.n=dtLabel(B.d,o.k);o.s=dtLess(p.price-o.q);}
    else{o.n=dtLabel(B.d,o.k);const c=[];if(o.t==='ft'){const w=wk(updPlan(p,'major',o.add).req)/Math.max(1,w0)-1;if(w>0.004)c.push(`${LANG_EN?'work':'iş'} +${pctN(Math.max(1,Math.round(w*100)))}`);}
      if(HW.includes(p.cat)&&o.R.r.uc>B.r.uc*1.01)c.push(`${LANG_EN?'unit cost':'birim maliyet'} +${money(o.R.r.uc-B.r.uc)}`);
      if(o.f){const s=dtSeg(p.cat,f,o.f);if(s)c.push(s);}o.s=c.slice(0,2).join(' · ')||(LANG_EN?'no extra cost':'ek bedeli yok');}}
  return L;}
function updTipBox(p){let L;try{L=updTips(p);}catch(e){return '';}return dtBox(L,'updtip',LANG_EN?'major update only':'yalnızca büyük güncellemede');}
function updTipGo(k){const p=UI.modal&&UI.modal.kind==='upd'?prod(UI.modal.id):null,t=String(k||'').split('|')[0];if(!p)return;
  if(t==='hr'||t==='rs'){closeModal();return devTipGo(k);}
  if(t==='pr'){closeModal();return act('tab',{tab:'prod'});}
  const o=updTips(p).find(x=>x.k===k);if(!o)return;if(o.f)UI.uf.f=o.f;if(o.add)UI.uft.add=o.add;renderModal();}
