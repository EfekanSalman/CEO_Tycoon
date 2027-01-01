/* ============================== SUNUCU YARDIMI (v200) ==============================
   Web servisi ve yapay zekâ hizmeti sunucu rafı olmadan abone alamaz. Eksik raf; geliştirme adımlarında, lansman kartında, ürün sayfasında,
   ürün penceresinde ve otomatik duraklatmada söylenir; gereken sayıda raf tek dokunuşla eklenir. Benzetimin kurallarını değiştirmez. */
const isSrv=p=>!!p&&(p.cat==='saas'||p.cat==='ai');
const srvLoadOf=(cat,units)=>units*(cat==='ai'?AI_LOAD:1);
/* şu anki yükü yüzde 10 payla taşımak için eksik raf */
function srvNeed(extra){const load=(G.capLoad||0)+(extra||0),cap=capacity(),lack=load*1.1-cap;if(lack>0&&load>cap)return Math.max(1,Math.ceil(lack/rackCap()));return cap<=0&&(extra||myActive().some(isSrv))?1:0;}
/* tek seferde önerilen raf: eksik kadar, en çok nakdin yarısı kadar; kasada 4 aylık sabit gider kalır ki öneri "nakit azaldı" uyarısını tetiklemesin */
const srvPlan=need=>Math.max(1,Math.min(500,need||1,Math.floor(Math.min(G.cash*0.5,G.cash-fixedMonthly()*4)/rackCost())));
const srvShort=()=>myActive().some(isSrv)&&(capacity()<=0||(G.capLoad||0)>capacity());
function srvBtn(cls,need){const n=srvPlan(need==null?srvNeed():need),c=rackCost()*n;return `<button class="btn ${cls||'sm primary'}" data-act="rack" data-n="${n}" ${G.cash<c?'disabled':''}>${LANG_EN?`Add ${n>1?n+' racks':'rack'}`:`${n>1?n+' raf':'Raf'} ekle`} ${money(c)}</button>`;}
const srvMsg=()=>capacity()<=0?(LANG_EN?'You have no server racks: nobody can subscribe.':'Sunucu rafın yok: kimse abone olamıyor.'):(LANG_EN?'Your servers are full: new subscribers are turned away.':'Sunucuların dolu: yeni aboneler geri çevriliyor.');
/* geliştirme adımları: ürün çıkınca gereken raf */
function srvDevNote(d){if(!d||!isSrv(d))return '';const T=LANG_EN,L=G.emps.filter(e=>REQ_ROLES[d.cat].includes(e.role)),r=spec(d,L.length?L.reduce((a,e)=>a+e.skill,0)/L.length:3);if(r.err)return '';const u=srvLoadOf(d.cat,estUnits(d.cat,r.score,d.price>0?d.price:r.fair)||0),n=srvNeed(u);if(!n)return '';
  return `<div class="srv-n" role="note">${icP(LEAF_IC['infra:ofis'])}<span><b>${T?'Runs on servers':'Sunucuda çalışır'}</b> ${capacity()<=0?(T?`Without a server rack nobody can subscribe. A rack costs ${money(rackCost())} and carries ${num(rackCap())} units; add your first one at launch.`:`Sunucu rafı olmadan kimse abone olamaz. Bir raf ${money(rackCost())} ve ${num(rackCap())} birim taşır; ilk rafını ürün çıkınca ekle.`):(T?`Your ${G.racks} racks won't be enough for this product; plan for more at launch.`:`${G.racks} rafın bu ürüne yetmeyecek; ürün çıkınca raf ekle.`)}</span></div>`;}
