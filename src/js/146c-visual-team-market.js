/* ============================== GÖRSEL EKİP VE PAZAR (v181) ==============================
   İlke: önce resim, dokununca ayrıntı. Kart ve tablo görünümleri durur; hiçbir bilgi ya da eylem kaldırılmadı. */
const teamV=()=>PREF.teamView||(visOn()?'wall':'cards');
const ROLE_ICP={soft:'M8 7l-5 5 5 5M16 7l5 5-5 5',design:'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',hw:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',res:'M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2L14 9V3M7.5 15h9',
  mkt:'M4 10v4h3l9 5V5l-9 5zM19 9v6',ops:'M2 7h11v9H2zM13 10h5l3 3v3h-8M6 18.5h.01M17 18.5h.01',sup:'M4 14a8 8 0 0 1 16 0M4 14v5h4v-5zM16 14v5h4v-5z',sec:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'};
const TM_IC={promo:'M12 20V5M5 12l7-7 7 7',tired:'M3 8h15v8H3zM21 11v2M6 11v2',sad:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8.5 16c2-2.5 5-2.5 7 0M9 9.5h.01M15 9.5h.01',idle:'M5 6h7l-7 8h7M14 12h5l-5 6h5',leave:'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z',ok:'M5 12l5 5 9-10'};
/* ilgi isteyenler: süzgeç + toplu eylem */
const TM_F={promo:e=>!e.founder&&canPromote(e).ok,tired:e=>!e.leave&&!e.founder&&e.energy<30,sad:e=>!e.founder&&e.morale<35,idle:e=>!e.leave&&idle(e)};
const tmN=()=>LANG_EN?{promo:'Ready to promote',tired:'Exhausted',sad:'Unhappy',idle:'Idle'}:{promo:'Terfiye hazır',tired:'Bitkin',sad:'Mutsuz',idle:'Boşta'};
const tmMoral=m=>m>=65?'var(--ok)':m>=45?'var(--ch1)':m>=35?'var(--warn)':'var(--bad)';
function tmJob(e){if(e.leave)return `<i class="tmp-j lv">${icP(TM_IC.leave)}</i>`;if(idle(e))return `<i class="tmp-j id">${icP(TM_IC.idle)}</i>`;
  const s=String(e.proj==null?'':e.proj),x=s[0]==='m'?prod(+s.slice(1)):G.projects.find(p=>String(p.id)===s);return x&&CAT_ICON[x.cat]?`<i class="tmp-j" style="color:${deskCC(x.cat)}">${CAT_ICON[x.cat]}</i>`:'';}
function tmTile(e,f){const m=Math.max(0,Math.min(100,e.morale)),en=Math.max(0,Math.min(100,e.energy)),C=2*Math.PI*29,pr=TM_F.promo(e),dim=f&&!TM_F[f](e),on=UI.tmSel===e.id;
  return `<button class="tmp${on?' on':''}${dim?' dim':''}" data-act="tmsel" data-id="${e.id}" aria-pressed="${on}" title="${esc(e.name)} · ${levelTitle(e)} · ${LANG_EN?'morale':'moral'} ${Math.round(m)} · ${LANG_EN?'energy':'enerji'} ${Math.round(en)}">
    <span class="tmp-a"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="var(--soft)" stroke-width="4"/><circle cx="32" cy="32" r="29" fill="none" stroke="${tmMoral(m)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C*m/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 32 32)"/></svg>${empAvatar(e,48)}${tmJob(e)}${pr?`<i class="tmp-u">${icP(TM_IC.promo)}</i>`:''}</span>
    <b>${esc(e.founder&&!e.cof?(LANG_EN?'You':'Sen'):e.name.split(' ')[0])}</b><span class="tmp-e"><i style="width:${en}%;background:${en<30?'var(--bad)':en<50?'var(--warn)':'var(--ok)'}"></i></span></button>`;}
function vTeamWall(emps,detail){const f=TM_F[UI.tmF]?UI.tmF:null,N=tmN(),cnt=k=>emps.filter(TM_F[k]).length,CAP=UI.teamN>=1e6?1e6:24;
  const bulk=f==='promo'?`<button class="btn sm primary" data-act="nmpromo">${LANG_EN?'Promote all':'Hepsini terfi ettir'}</button>`:f==='tired'?`<button class="btn sm primary" data-act="nmrest">${LANG_EN?'Send all on leave':'Hepsini izne gönder'}</button>`:f==='idle'?`<button class="btn sm primary" data-act="tab" data-tab="dev">${LANG_EN?'Start a project':'Proje başlat'}</button>`:f==='sad'?`<button class="btn sm primary" data-act="tab" data-tab="team:ortam">${LANG_EN?'Improve workplace':'Ortamı iyileştir'}</button>`:'';
  const chips=Object.keys(TM_F).map(k=>{const n=cnt(k);return `<button class="tmf k-${k}${f===k?' on':''}${n?'':' z'}" data-act="tmfilt" data-k="${k}" aria-pressed="${f===k}" ${n?'':'disabled'}>${icP(TM_IC[k])}<b class="num">${n}</b><span>${N[k]}</span></button>`;}).join('');
  const deps=Object.keys(ROLES).map(r=>{const L=emps.filter(e=>e.role===r);if(!L.length)return '';const sk=L.reduce((a,e)=>a+e.skill,0)/L.length,P=L.slice().sort((a,b)=>(b.founder?1:0)-(a.founder?1:0)||(f?(TM_F[f](b)?1:0)-(TM_F[f](a)?1:0):0)||b.level-a.level||b.skill-a.skill),S=P.slice(0,CAP);
    return `<div class="tmd" style="--cc:${roleCC(r)};--n:${Math.max(2,S.length+(P.length>S.length?1:0))}"><div class="tmd-h"><span class="tmd-i">${icP(ROLE_ICP[r])}</span><b>${esc(ROLES[r].n)}</b><span class="num tmd-c">${L.length}</span><span class="tmd-s" title="${LANG_EN?'Average skill':'Ortalama yetenek'} ${fx(sk,1)}/10">${pips(Math.round(sk/2),5,'')}</span></div><div class="tmd-p">${S.map(e=>tmTile(e,f)).join('')}${P.length>S.length?`<button class="tmp more" data-act="teammore" data-k="all"><b>+${P.length-S.length}</b></button>`:''}</div></div>`;}).join('');
  return `<div class="tmw${detail?' has':''}"><div class="tmw-m"><div class="tmf-r">${chips}${bulk}</div><div class="tmds">${deps}</div>
    <div class="tmw-l small muted"><span><i class="lg-r"></i>${LANG_EN?'ring: morale':'halka: moral'}</span><span><i class="lg-b"></i>${LANG_EN?'bar: energy':'çubuk: enerji'}</span></div></div>
    ${detail?`<aside class="tmw-d"><button class="btn sm ghost tmw-x" data-act="tmsel" aria-label="${LANG_EN?'Close':'Kapat'}">✕</button>${detail}</aside>`:''}</div>`;}
function candAv(c){return visOn()?`<span class="cd-av">${empAvatar(c,44)}</span>`:'';}

/* ---------- pazar: halka grafikler ---------- */
function mkDonut(cat){const by={};for(const p of G.products)if(p.active&&p.cat===cat)by[p.owner]=(by[p.owner]||0)+p.share;const L=Object.entries(by).sort((a,b)=>b[1]-a[1]),me=by.P||0,k=mkMyRank(cat),on=UI.mkSel===cat,R=40,C=2*Math.PI*R;let a=0;
  const seg=L.map(([o,s])=>{const x=`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${ownerColor(o)}" stroke-width="${o==='P'?17:12}" stroke-dasharray="${Math.max(2,C*s-1.5).toFixed(2)} ${C.toFixed(2)}" transform="rotate(${(a*360-90).toFixed(2)} 50 50)"/>`;a+=s;return x;}).join('');
  const top=L[0],lead=top?(top[0]==='P'?'':`<span class="mkd-l"><i class="dot" style="background:${ownerColor(top[0])}"></i>${esc(ownerName(top[0]).split(' ')[0])} ${pct(top[1],0)}</span>`):'';
  return `<button class="mkd${on?' on':''}${me?' in':''}" style="--cc:${deskCC(cat)}" data-act="mksel" data-k="${cat}" aria-pressed="${on}" aria-label="${CATS[cat].n}: ${LANG_EN?'your share':'payın'} ${pct(me,0)}">
    <span class="mkd-r"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="none" stroke="var(--soft)" stroke-width="12"/>${seg}</svg><span class="mkd-c">${me?`<b class="num">${pct(me,0)}</b>`:''}<i>${CAT_ICON[cat]||''}</i></span>${k&&k.r===1?`<em class="mkd-k" title="${LANG_EN?'Market leader':'Pazar lideri'}">${icP(LEAF_IC['team:ust'])}</em>`:''}</span><b class="mkd-n">${CATS[cat].n}</b>${lead||(me?`<span class="mkd-l pos">${LANG_EN?'You lead':'Lider sensin'}</span>`:'')}</button>`;}
/* şirket rozeti: renk + baş harfler */
const rvLogo=(id,name,d=34)=>id==='P'?(G.bi&&G.bi.lg?`<span class="rvl me">${biSVG(G.bi.lg,G.name,d,false,'')}</span>`:`<span class="rvl" style="background:var(--accent)">${esc(name.split(' ').map(x=>x[0]).join('').slice(0,2))}</span>`):`<span class="rvl" style="background:${ownerColor(id)}">${esc(name.split(' ').map(x=>x[0]).join('').slice(0,2).toLocaleUpperCase(LOC))}</span>`;
/* değer ligi: satıra dokununca rakibin bütün bilgisi ve eylemleri açılır (eski rakip tablosunun içeriği) */
function visLeague(){const live=liveComps(),me={id:'P',name:G.name,v:valuation(),cats:[...new Set(myActive().map(p=>p.cat))]};
  const L=[me,...live.map(c=>({id:c.id,name:c.name,v:compVal(c),cats:c.focus,c}))].sort((a,b)=>b.v-a.v),mx=Math.max(1,L[0].v),my=L.indexOf(me)+1,lim=UI.mlAll?L.length:8;
  const show=L.slice(0,lim);if(my>lim)show.push(me);
  const row=x=>{const c=x.c,on=c&&UI.rvSel===c.id,rk=L.indexOf(x)+1,ic=x.cats.slice(0,5).map(k=>`<i style="color:${deskCC(k)}" title="${CATS[k].n}">${CAT_ICON[k]||''}</i>`).join('')+(x.cats.length>5?`<small>+${x.cats.length-5}</small>`:'');
    const top=`<span class="num vl-r">${rk}</span>${rvLogo(x.id,x.name)}<span class="vl-n"><b>${esc(x.name)}</b><span class="vl-c">${ic}</span></span><span class="vl-b"><i style="width:${Math.max(1.5,x.v/mx*100).toFixed(1)}%;background:${ownerColor(x.id)}"></i></span><span class="num vl-v">${money(x.v)}</span>`;
    if(!c)return `<div class="vl me">${top}<span></span></div>`;
    const [st,cl]=compStatus(c),price=x.v*1.2,k=(n,v,q='')=>`<div><span>${n}</span><b class="num ${q}">${v}</b></div>`;
    return `<div class="vlw${on?' on':''}"><button class="vl" data-act="rvsel" data-id="${c.id}" aria-expanded="${on}">${top}<span class="vl-a" aria-hidden="true">›</span></button>${on?`<div class="vl-d"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip ${cl}">${st}</span>${stratChip(c)} ${aggrChip(c)} ${relChip(c)}</div>
      <div class="vl-k">${k(LANG_EN?'Monthly profit':'Aylık kâr',money(c.profit),c.profit>=0?'pos':'neg')}${k(LANG_EN?'Cash':'Nakit',money(c.cash),c.cash<0?'neg':'')}${k(LANG_EN?'Team':'Çalışan',num(c.emp))}${k(LANG_EN?'Brand':'Marka',fx(c.brand,0))}${k(LANG_EN?'Regions':'Bölge',(c.reg||['tr']).length+'/5')}</div>
      <div class="row" style="gap:6px"><button class="btn sm" data-act="rival" data-id="${c.id}">${LANG_EN?'See office':'Ofisini gör'}</button><button class="btn sm" data-act="buy" data-id="${c.id}" ${G.cash<price?'disabled':''}>${LANG_EN?'Acquire':'Satın al'} ${money(price)}</button></div></div>`:''}</div>`;};
  return `<section class="panel"><div class="ph"><h2>${LANG_EN?'Value league':'Değer ligi'}${helpBtn('rival')}</h2><span class="sub">${LANG_EN?`You are #${my} of ${L.length}`:`${L.length} şirket içinde ${my}. sıradasın`}</span></div><div class="pb"><div class="vll">${show.map(row).join('')}</div>${L.length>8?`<button class="btn sm ghost" style="margin-top:8px" data-act="mlall">${UI.mlAll?(LANG_EN?'Show fewer':'Daha az'):(LANG_EN?`${L.length-8} more companies`:`${L.length-8} şirket daha`)}</button>`:''}</div></section>`;}
/* rakip hamleleri: son 3 hamle, kalanı tıkla */
function visMoves(){const L=(G.rlog||[]).slice(0,12).map(x=>({x,c:comp(x.c)})).filter(o=>o.c);if(!L.length)return '';
  const li=({x,c})=>`<li>${rvLogo(c.id,c.name,28)}<span>${esc(x.t)}</span><time class="num">${G.day-x.d}${LANG_EN?'d':'g'}</time></li>`;
  return `<ul class="rvm">${L.slice(0,3).map(li).join('')}</ul>${L.length>3?`<details class="dmore rvm-d"><summary>${LANG_EN?`${L.length-3} more`:`${L.length-3} hamle daha`}</summary><ul class="rvm">${L.slice(3).map(li).join('')}</ul></details>`:''}`;}
function tmAct(a,ds){if(a==='tmsel'){const id=ds.id==null?null:+ds.id;UI.tmSel=UI.tmSel===id?null:id;}
  else if(a==='tmfilt')UI.tmF=UI.tmF===ds.k?null:ds.k;
  else if(a==='mksel')UI.mkSel=UI.mkSel===ds.k?null:ds.k;
  else if(a==='rvsel')UI.rvSel=UI.rvSel===ds.id?null:ds.id;
  else if(a==='mlall')UI.mlAll=!UI.mlAll;}
