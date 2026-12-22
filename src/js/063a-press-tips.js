/* ============================== PUAN İPUÇLARI (v191) ============================== */
/* Geliştirme ekranında "puanı yükselt" satırları: her olası değişiklik taslağın kopyasında oyunun kendi tahminiyle denenir,
   en çok kazandıran üçü bedeliyle birlikte gösterilir. Tasarım ipuçları dokununca uygulanır; ekip ve araştırma ipuçları ilgili sayfaya götürür. */
const DT_PARTS={phone:['screen','camera','battery'],wear:['sensor','wbat'],console:['gpu','ram','storage'],xr:['optic','battery'],robo:['actuator','rsense'],iot:['sensor','radio'],qc:['qubit','cryo'],pc:['ram','storage']};
const DT_PN={screen:LANG_EN?'Display':'Ekran',camera:LANG_EN?'Camera':'Kamera',battery:LANG_EN?'Battery':'Batarya',sensor:LANG_EN?'Sensor':'Sensör',wbat:LANG_EN?'Battery':'Pil',gpu:LANG_EN?'Graphics':'Grafik',ram:'RAM',storage:LANG_EN?'Storage':'Depolama',optic:LANG_EN?'Optics':'Optik',actuator:LANG_EN?'Motion':'Hareket',rsense:LANG_EN?'Sensing':'Algılama',radio:LANG_EN?'Connectivity':'Bağlantı',qubit:LANG_EN?'Qubits':'Kübit',cryo:LANG_EN?'Cooling':'Soğutma'};
const DT_RES=['fw','ml','sec1','adas','llm','ai'];
const DT_IC={fo:'M12 3v18M3 12h18M7 7l-4 5 4 5M17 7l4 5-4 5',ft:'M12 5v14M5 12h14',pt:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',pr:'M12 3v18M16 7c-1-2-8-2-8 1.500S16 11 16 15s-7 3.500-8 1',hr:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-9 14-9 14 0M19 8v6M16 11h6',rs:'M9 3h6M10 3v6l-6 11h16L14 9V3'};
/* projenin beklenen yeteneği: gerçekte puanı düz ortalama değil, işi kimin yaptığı belirler (yetenekli çalışan daha çok iş çıkarır).
   Rol payı ürünün iş yükünden, rol içi pay yetenek × verimden gelir. ad: denenecek ek çalışan */
function devSk(d,ad){const q=spec(d,3).req,w={},s={};for(const e of ad?[...G.emps,ad]:G.emps){if(q[e.role]==null)continue;const k=e.skill*(e===ad?1:effMult(e));w[e.role]=(w[e.role]||0)+k;s[e.role]=(s[e.role]||0)+k*e.skill;}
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
/* bedel: uzayan süre, düşen birim kâr, artan hata riski, düşen talep */
function dtCost(d,x,E0,E){const o=[];const dd=isFinite(E.eta)&&isFinite(E0.eta)?Math.ceil(E.eta)-Math.ceil(E0.eta):0;
  const wk=r=>Object.values(r.req).reduce((a,b)=>a+b,0),wq=wk(E.r)/Math.max(1,wk(E0.r))-1;
  if(dd>0)o.push(`+${dd} ${LANG_EN?(dd===1?'day':'days'):'gün'}`);else if(!isFinite(E0.eta)&&wq>0.004)o.push(`${LANG_EN?'work':'iş'} +${pctN(Math.max(1,Math.round(wq*100)))}`);
  if(d.cat!=='app'){const u0=E0.price-E0.r.uc,u1=E.price-E.r.uc;if(u1<u0-Math.max(0.01,Math.abs(u0)*0.01))o.push(`${LANG_EN?'unit profit':'birim kâr'} −${money(u0-u1)}`);else if(E.r.uc>E0.r.uc*1.01)o.push(`${LANG_EN?'unit cost':'birim maliyet'} +${money(E.r.uc-E0.r.uc)}`);}
  const r0=d.focus?faFx(d.cat,d.focus).risk:1,r1=x.focus?faFx(x.cat,x.focus).risk:1;if(r1>r0+0.005)o.push(`${LANG_EN?'bug risk':'hata riski'} +${pctN(Math.round((r1/r0-1)*100))}`);
  const q=E.units/Math.max(1,E0.units)-1;if(q<-0.01)o.push(`${LANG_EN?'demand':'talep'} −${pctN(Math.round(-q*100))}`);
  return o.slice(0,2).join(' · ');}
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
    if(t==='hr'){const c=G.cands.find(x=>String(x.id)===a);o.n=`${LANG_EN?'Hire':'İşe al'}: ${esc(c.name)}`;o.s=`${ROLES[c.role].n} ${fx(c.skill,1)} · ${money(c.salary)}${LANG_EN?'/mo':'/ay'}`;}
    else if(t==='rs'){o.n=`${LANG_EN?'Research':'Araştır'}: ${esc(RESD[a].n)}`;o.s=money(resCostOf(RESD[a]))+(LANG_EN?' · before you start':' · başlamadan önce');}
    else{const E=devEst(o.x);o.g=Math.round(((E.rev[0]+E.rev[1])-(E0.rev[0]+E0.rev[1]))*5)/10;o.n=dtLabel(d,o.k);o.s=dtCost(d,o.x,E0,E)||(LANG_EN?'no extra cost':'ek bedeli yok');}}
  return L.filter(o=>o.g>=0.1).sort((a,b)=>b.g-a.g);}
let DTM={k:'',g:null,L:null};
function devTipBox(d){let L;const key=G.day+'|'+ACTV+'|'+JSON.stringify(d);if(DTM.k===key&&DTM.g===G)L=DTM.L;else{try{L=devTips(d);}catch(e){return '';}DTM={k:key,g:G,L};}
  return `<div class="dv-tp"><b class="dv-tt">${LANG_EN?'Raise the press score':'Basın puanını yükselt'}</b>${L.length?`<div class="dv-tl">${L.map(o=>`<button class="dv-t" data-act="devtip" data-k="${esc(o.k)}">${icP(DT_IC[o.t])}<span><b>${o.n}</b><small>${o.s}</small></span><em>+${fx(o.g,1)}</em>${o.t==='hr'||o.t==='rs'?'<i aria-hidden="true">›</i>':''}</button>`).join('')}</div>`:`<span class="small muted">${LANG_EN?'No quick change would raise the score right now.':'Şu an puanı artıracak hızlı bir değişiklik yok.'}</span>`}</div>`;}
function devTipGo(k){const [t,a]=String(k||'').split('|');
  if(t==='hr'){UI.candHi={id:a,d:G.day};return act('tab',{tab:'team:ekip'});}
  if(t==='rs')return act('resgo',{});
  if(!UI.draft||!devTips(UI.draft).some(o=>o.k===k))return;UI.draft=dtApply(UI.draft,k);UI.force=true;render();}
const candHi=c=>!!UI.candHi&&UI.candHi.id===String(c.id)&&G.day-UI.candHi.d<30;
