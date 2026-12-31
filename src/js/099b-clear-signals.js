/* ============================== AÇIK SİNYALLER (v201) ==============================
   Geri dönüşü olmayan kararda ikinci onay, boşta kalan rol açıklaması, turların gerçek değerle fiyatlanması, uzayan zarar ve
   ani değer düşüşü uyarısı, aynı olayın üst üste gelmesini önleyen dinlenme süresi. */

/* ---------- 1: geri dönüşü olmayan seçenek (o.sure) önce sorulur ---------- */
const evSureI=()=>{const S=UI.evSure;return S&&G&&S.P===G.pending?S.i:-1;};
/* seçenek onay istiyorsa onay ekranını açar ve true döner */
function evAsk(P,i,ok){if(UI.quiet||ok||!P||!EVD[P.id])return false;let o=null;try{o=EVD[P.id].view(P.d).o[i];}catch(e){}if(!o||!o.sure)return false;UI.evSure={P,i};openModal('event');return true;}
function vEvSure(){const i=evSureI(),o=EVD[G.pending.id].view(G.pending.d).o[i],S=o.sure,T=LANG_EN;
  return `<div class="ev-h ev-sure"><span class="ev-i">${icP(EV_IC.no)}</span><div><div class="eyebrow">${T?'No way back':'Geri dönüşü yok'}</div><h2>${esc(S.t)}</h2></div></div>
    <div class="kv">${S.kv.map(([k,v])=>`<span>${esc(k)}</span><b>${esc(v)}</b>`).join('')}</div>
    <div class="col" style="margin-top:14px"><button class="btn primary" data-act="evback">${esc(S.no)}</button><button class="btn danger" data-act="evpick" data-i="${i}" data-ok="1">${esc(S.yes)}</button></div>`;}

/* ---------- 2: yatırım turu ---------- */
/* melek yatırım en az sabit tutarı verir; büyümüş şirkette öteki turlar gibi hissenin gerçek değerini öder */
const roundAmt=r=>Math.max(r.fixed||0,valuation()*rndPct(r))*roundMult();
/* melek yatırımcının cebi sınırlıdır: büyük şirkete üst sınır kadar koyar, karşılığında o kadar az hisse alır */
const rndPct=r=>r.cap?Math.min(r.pct,r.cap*infl()/Math.max(1,valuation())):r.pct;
const rndPctTxt=r=>{const p=rndPct(r);return pct(p,p<0.1&&p<r.pct?1:0);};
/* iki tur arasında en az 6 ay geçer; reddedilen fonların küslüğü de beklenir. Kalan gün, yoksa 0 */
const RND_GAP=180;
const rndLast=()=>Object.values(G.rounds||{}).reduce((a,x)=>Math.max(a,x&&x.d||0),0);
const rndWait=id=>{const l=rndLast();return Math.max(0,l>0?l+RND_GAP-G.day:0,((G.pitch&&G.pitch.lock[id])||0)-G.day);};
/* nakit bir yıllık gideri karşılıyor ve küçük şirket eşiğini aşmış: tur acil değil */
const cashRich=()=>{const m=monthlyEst();return G.cash>1e6*infl()&&G.cash>12*Math.max(1,m.rev-m.profit);};

/* ---------- 3: boşta kalanlar ---------- */
const idleFit=(pr,e)=>idle(e)&&!!pr.req[e.role]&&(pr.prog[e.role]||0)<pr.req[e.role];
const idleFitN=()=>G.emps.filter(e=>G.projects.some(pr=>idleFit(pr,e))).length;
/* boştaki rollerin hiçbirini isteyen açık kategori yoksa önce araştırma gerekir */
const idleLocked=()=>{const R=[...new Set(G.emps.filter(idle).map(e=>e.role))];return R.length>0&&!okCats().some(c=>(REQ_ROLES[c]||[]).some(r=>R.includes(r)));};
function idleWho(){const C={};for(const e of G.emps)if(idle(e))C[e.role]=(C[e.role]||0)+1;return Object.entries(C).sort((a,b)=>b[1]-a[1]).map(([r,n])=>`${ROLES[r].n} (${n})`).join(', ');}
const idleNote=()=>roleGap().length?gapTxt(roleGap()[0])+'.':startGap()?startGapTxt(startGap())+'.':idleLocked()?idleResTxt()||(LANG_EN?`${idleWho()}: no unlocked category needs them yet. Research a hardware category.`:`${idleWho()}: açık kategorilerin hiçbirinde onlara iş yok. Donanım açan bir araştırma başlat.`)
  :(LANG_EN?`${idleWho()}: current projects have no work for them.`:`${idleWho()}: süren projelerde onlara iş yok.`);
const idleGo=()=>roleGap().length?['team:ekip',roleLab(roleGap()[0].r)]:startGap()?['team:ekip',roleLab(startGap())]:idleLocked()?['res:arastirma',G.res.active?(LANG_EN?'See research':'Araştırmayı gör'):(LANG_EN?'Go to research':'Araştırmaya git')]:['dev',LANG_EN?'Start new project':'Yeni proje başlat'];

/* ---------- 4: uzayan zarar ---------- */
/* son üç ayın toplamı ekside, en az ikisi ve sonuncusu zararda. İlk ürünün ilk 90 günü ve nakdin %1'inden küçük zarar sayılmaz */
function lossInfo(){const A=myActive(),H=G.hist.slice(-3);if(H.length<3||!A.length||!A.some(p=>p.launch<G.day-90))return null;const P=H.map(h=>h.profit),sum=P[0]+P[1]+P[2];
  if(sum>=0||P[2]>=0||P.filter(x=>x<0).length<2||-sum<Math.max(0,G.cash)*0.01)return null;
  const avg=-sum/3,m=monthlyEst();if(m.profit>=0)return null;/* bu ay kâra dönmüş */
  const idl=G.emps.filter(idle),ic=idl.reduce((a,e)=>a+e.salary,0);let n=0;for(let i=G.hist.length-1;i>=0&&G.hist[i].profit<0;i--)n++;
  const C=[[LANG_EN?'salaries':'maaşlar',m.salary],[LANG_EN?'office rent':'ofis kirası',m.rent-m.reg],[LANG_EN?'regional costs':'bölge giderleri',m.reg,1],[LANG_EN?'servers and infrastructure':'sunucu ve altyapı',m.infra],[LANG_EN?'factories':'fabrikalar',m.fact],[LANG_EN?'interest':'faiz',m.interest],[LANG_EN?'marketing':'pazarlama',m.mkt],[LANG_EN?'product costs':'ürün maliyetleri',m.cost]].sort((a,b)=>b[1]-a[1])[0];
  const byIdle=idl.length>=2&&ic>avg*0.15,left=G.cash/avg,gp=roleGap()[0],rw=C[2]?regWeak()[0]:null;
  return {n,avg,left,sev:left<24||n>=6?'bad':'warn',go:gp||byIdle&&!C[2]?'team:ekip':C[2]?'market:bolge':'fin:genel',why:gp?gapTxt(gp)+'.'+(C[2]?(LANG_EN?` Regional costs: ${money(m.reg)} a month.`:` Bölge giderleri ayda ${money(m.reg)}.`):''):C[2]?(LANG_EN?`Biggest expense: regional costs, ${money(m.reg)} a month.${rw?' '+regWeakTxt(rw)+'.':''}`:`En büyük gider: bölge giderleri, ayda ${money(m.reg)}.${rw?' '+regWeakTxt(rw)+'.':''}`):byIdle?(LANG_EN?`${idl.length} idle employees cost ${money(ic)} a month.`:`Boştaki ${idl.length} kişinin maaşı ayda ${money(ic)}.`):(LANG_EN?`Biggest expense: ${C[0]}, ${money(C[1])} a month.`:`En büyük gider: ${C[0]}, ayda ${money(C[1])}.`)};}
const lossTxt=L=>LANG_EN?`You are losing money: ${money(L.avg)} a month on average (last 3 months)`:`Şirket zarar ediyor: ayda ortalama ${money(L.avg)} (son 3 ay)`;

/* ---------- 5: ani değer düşüşü ---------- */
/* son 7 günün en yüksek değeriyle bugünkünü karşılaştırır; kayda yazılmaz, yalnızca ekranda gösterilir */
const VW={g:null,L:[],at:-999};
const vwOff=()=>!G||G.over||(typeof WI!=='undefined'&&WI.on)||UI.quiet;
/* oyuncunun kendi kararıyla büyüyen aylık gider: maaşlar ve pazarlama bütçesi */
const vwOwn=()=>G.emps.reduce((a,e)=>a+(e.salary||0),0)+mktBudget();
const vwSnap=()=>({d:G.day,v:marketCap(),c:G.cash,o:vwOwn(),pe:macPE(),u:Object.fromEntries(myActive().map(p=>[p.id,isHW(p)?p.sr*p.price:p.units*revPerUser(p)])),h:G.hist.length});
function valDrop(min){if(!G||VW.g!==G||VW.L.length<2)return null;const top=VW.L.reduce((a,x)=>x.v>a.v?x:a),v=marketCap();if(top.v<1e6||v>=top.v*(1-(min||0.1)))return null;return {top,v,p:1-v/top.v,days:Math.max(1,G.day-top.d)};}
const ddosLeft=()=>G.cyber&&G.cyber.ddos>G.day?G.cyber.ddos-G.day:0;
function valWhy(D){const T=LANG_EN,n=ddosLeft(),top=D.top;
  if(n&&myActive('saas').length)return [T?`DDoS attack; your web services are down for ${n} more days`:`DDoS saldırısı, web servislerin ${n} gün daha kapalı`,'infra:guvenlik'];
  if(cyberDown())return [`${G.cyber.downKind}: ${T?'systems are down':'sistemler kapalı'}`,'infra:guvenlik'];
  if(strikeOn())return [T?'strike':'grev sürüyor','team:sendika'];
  const lost=top.v-D.v;if(top.c-G.cash>lost*0.5)return [T?`you spent ${money(top.c-G.cash)} of cash`:`kasadan ${money(top.c-G.cash)} çıktı`,'fin:genel',1];
  const own=vwOwn()-(top.o==null?vwOwn():top.o);if(own>0&&top.c-G.cash+own*12*6*macPE()>lost*0.4)return [T?`your monthly costs grew by ${money(own)} (pay and marketing)`:`maaş ve pazarlama giderin ayda ${money(own)} arttı`,'team:ekip',1];
  if(macPE()<top.pe*0.92)return [T?'investors are paying less for every company':'yatırımcılar bütün şirketlere daha düşük değer biçiyor','fin:ekonomi'];
  let w=null;for(const p of G.products.filter(p=>p.owner==='P'&&top.u[p.id]>0)){const now=!p.active?0:isHW(p)?p.sr*p.price:p.units*revPerUser(p),x=top.u[p.id]-now;if(x>0&&(!w||x>w.x))w={p,x};}
  if(w&&w.x*12*6>lost*0.3)return [T?`${w.p.name} is earning ${money(w.x)} less a month`:`${w.p.name} ayda ${money(w.x)} daha az kazandırıyor`,'prod'];
  return [T?'monthly profit fell':'aylık kâr düştü','fin:genel'];}
function vwDaily(){if(vwOff())return;if(VW.g!==G){VW.g=G;VW.L=[];VW.at=-999;}VW.L.push(vwSnap());while(VW.L.length&&VW.L[0].d<G.day-7)VW.L.shift();}
/* küçük şirkette tek bir maaş bile değeri oynatır: 5 milyon doların altında durdurmaz, üst çubuktaki etiket yine gösterir */
const VW_MIN=5e6;
function vwStop(){const D=valDrop(0.25);if(!D||D.top.v<VW_MIN||G.day-VW.at<60||!apOn('bad')||apSkip())return false;const [w,go,own]=valWhy(D);if(own)return false;/* kendi harcaması: oyuncu zaten biliyor */
  if(apPause(LANG_EN?`Company value fell ${Math.round(D.p*100)}% in ${D.days} day${D.days===1?'':'s'}: ${w}.`:`Şirket değeri ${D.days} günde %${Math.round(D.p*100)} düştü: ${w}.`,go,1)){VW.at=G.day;return true;}return false;}
/* üst çubuktaki değer kutusunun etiketi */
function valLab(n){const D=vwOff()?null:valDrop();if(!D)return G.pub?`<span><i class="vdl">${n}</i><i class="vds">${LANG_EN?'Value':'Değer'}</i></span>`:`<span>${n}</span>`;const w=valWhy(D)[0];return `<span class="vd" title="${esc(w)}"><i class="vdl">${n}</i><i class="vds">${LANG_EN?'Value':'Değer'}</i> <b>▼${LANG_EN?Math.round(D.p*100)+'%':'%'+Math.round(D.p*100)}</b></span>`;}

/* ---------- 6: aynı olay üst üste gelmesin ---------- */
const evRest=(id,days)=>!!(G.evAt&&G.evAt[id]!=null&&G.day-G.evAt[id]<days);
/* maaşı piyasanın belirgin altında kalan öteki çalışanlar */
const payLow=x=>G.emps.filter(e=>e.id!==x&&!e.founder&&!e.intern&&!e.leave&&e.salary<marketSal(e)*0.92);
const payFix=e=>Math.max(e.salary,Math.round(marketSal(e)/100)*100);
