/* ============================== KÂR İŞARETLERİ (v211) ==============================
   Büyük tek seferlik kayıp, maliyetinin altında satılan ürün ve sert kâr düşüşü oyuncuya söylenir. Benzetimin kurallarını değiştirmez. */

/* ---------- 1: büyük tek seferlik kayıp ---------- */
/* günlük adımda (oyuncunun kendi kararı dışında) çıkan, nakdin en az %5'i kadar ceza ve tazminatlar */
const LS={on:0,L:[]};
const lsAdd=a=>{if(LS.on&&a>=Math.max(20e3*infl(),(Math.max(0,G.cash)+a)*0.05))LS.L.push(a);};
const lsNews=t=>LS.L.some(a=>t.includes(money(a)));

/* ---------- 2: zararına satılan ürün ---------- */
const prodUC=p=>isHW(p)?(p.fg>1?p.fgv/p.fg:estUC(p.cat,p.spec,p.plan.site)):p.unitCost;
const PL={g:null,k:'',L:[]};
/* en çok kaybettiren önce; yeni çıkan ürünün ilk haftası ve gelirin yüzde birinden küçük kayıp sayılmaz */
function lossProds(){const A=myActive(),k=G.day+'|'+A.map(p=>p.id+':'+p.price+':'+Math.round(p.fg||0)).join();if(PL.g===G&&PL.k===k)return PL.L;
  const rev=A.reduce((a,p)=>a+prodRev(p),0),lim=Math.max(3e3*infl(),rev*0.01);
  PL.g=G;PL.k=k;PL.L=A.filter(p=>G.day-p.launch>=7).map(p=>({p,mp:deskProdMp(p)})).filter(x=>-x.mp>=lim).sort((a,b)=>a.mp-b.mp);return PL.L;}
function prodLoss(){const L=lossProds(),x=L[0];if(!x)return null;const T=LANG_EN,p=x.p,l=-x.mp,uc=prodUC(p),hw=isHW(p),all=L.reduce((a,y)=>a-y.mp,0),n=L.length-1,lock=p.priceLock>G.day,
    need=Math.max(roundP(p.cat,uc*1.1),SUBP(p.cat)?0:Math.ceil(uc)),rev=myActive().reduce((a,q)=>a+prodRev(q),0),more=n?(T?` ${n} more product${n>1?'s':''} sell${n>1?'':'s'} at a loss too (${money(all)} a month in total).`:` ${n} ürün daha zararına satılıyor (toplam ayda ${money(all)}).`):'';
  const d=(hw?(T?`It costs ${money(uc)} to make and sells for ${money(p.price)}.`:`Birim maliyeti ${money(uc)}, satış fiyatı ${money(p.price)}.`):(T?`Each user costs ${money(uc)} a month and brings in ${money(revPerUser(p))}.`:`Kullanıcı başına ayda maliyet ${money(uc)}, gelir ${money(revPerUser(p))}.`))
    +(lock?(T?` You can't raise prices until ${fmtDate(p.priceLock)}; consider withdrawing it.`:` ${fmtDate(p.priceLock)} tarihine kadar zam yasak; satıştan çekmeyi düşün.`):hw?(T?` Raise the price to at least ${money(need)} or withdraw it.`:` Fiyatı en az ${money(need)} yap ya da satıştan çek.`):(T?' Raise the price, change the pricing model or withdraw it.':' Fiyatı ya da fiyat modelini değiştir, olmazsa satıştan çek.'))+more;
  return {id:p.id,p,l,all,bad:all>=rev*0.08||all>=Math.max(0,monthlyEst().profit)*0.15,t:T?`${p.name} sells at a loss: ${money(l)} a month`:`${p.name} zararına satılıyor: ayda ${money(l)}`,d};}
const plossQ=x=>({act:'pdet',id:x.id,lab:LANG_EN?'Adjust price':'Fiyatı ayarla'});
const plossCard=x=>psumCard(esc(x.t),esc(x.d),qBtn(plossQ(x)),x.bad?'bad':'warn');

/* ---------- 3: sert kâr düşüşü ---------- */
/* geçen ayın kârı önceki altı ayın ortalamasının %60'ının altında ve bu ay da toparlanmamış; en çok kötüleşen kalem nedeni verir */
const PD_KEYS=[['salary','team:ekip','salaries','maaşlar'],['rent','fin:genel','rent and regional costs','kira ve bölge giderleri'],['infra','infra:ofis','servers and infrastructure','sunucu ve altyapı'],['fact','mfg','factories','fabrikalar'],['interest','fin:genel','interest','faiz'],['other','fin:genel','other costs (tax, fines, marketing)','diğer giderler (vergi, ceza, pazarlama)']];
function profDrop(){const H=G.hist;if(H.length<5)return null;const z=H[H.length-1],B=H.slice(-7,-1),av=f=>B.reduce((a,h)=>a+(f(h)||0),0)/B.length,base=av(h=>h.profit),now=z.profit;
  if(base<20e3*infl()||now>base*0.6||monthlyEst().profit>base*0.75)return null;
  const T=LANG_EN,M=h=>h.m||{},C=PD_KEYS.map(([k,go,e,t])=>({k,go,n:T?e:t,a:av(h=>M(h)[k]),b:M(z)[k]||0})),pc=h=>(M(h).supply||0)+(M(h).prod||0);
  C.push({k:'cost',go:'prod',n:T?'product and parts costs':'üretim ve parça giderleri',a:av(pc),b:pc(z)},{k:'rev',go:'prod',n:T?'revenue':'satış geliri',a:z.rev,b:av(h=>h.rev)});
  for(const c of C)c.x=c.b-c.a;const w=C.sort((a,b)=>b.x-a.x)[0],r=w.k==='rev',mo=dateOf(z.d-15).getMonth();
  const why=r?(T?`Main reason: revenue fell from ${money(w.b)} to ${money(w.a)}.`:`Asıl neden: satış geliri ${money(w.b)} → ${money(w.a)}.`)+(mo<2?(T?' Demand is always weaker after the holidays.':' Yılbaşından sonra talep her yıl düşer.'):'')
    :(T?`Main reason: ${w.n} rose from ${money(w.a)} to ${money(w.b)}.`:`Asıl neden: ${w.n} ${money(w.a)} → ${money(w.b)}.`);
  return {base,now,p:1-now/base,k:w.k,go:w.go,why,t:T?`Monthly profit dropped: ${money(base)} → ${money(now)}`:`Aylık kâr düştü: ${money(base)} → ${money(now)}`};}
