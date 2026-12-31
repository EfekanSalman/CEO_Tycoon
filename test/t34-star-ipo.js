/* v210: halka arz hatırlatması yıldız süresini bilir, üst çubuk halka arzdan sonra büyümez, finans grafiği telefonda kesilmez, eksen yazıları üst üste binmez */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(w,h,lang)=>{const ad=w+lang,{b,pg,errs}=await open({seed:5,w,h,lang});const E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e7;});
 /* 1: yıldız */
 const s=await pg.evaluate(()=>{const o={},v0=valuation,e=G.scn.end;let V=9e8;valuation=()=>V;const clr=()=>{delete G.scn.ipw;delete G.scn.ipr;delete G.scn.ips;UI.apWhy=null;AP.g=G;G.speed=1;},stop=()=>{UI.apWhy=null;G.speed=1;const r=ipoStop(),t=UI.apWhy&&UI.apWhy.t;G.speed=0;return r?t:null;};
   G.rounds={seed:{d:1,amt:1}};const L2=e*0.75-3*RND_GAP;
   G.day=L2-400;clr();o.erken=[stop(),ipoStar()];G.day=L2-365;o.ilk=stop();o.tekrar=stop();o.satir=ipoLine().includes(fmtDate(L2));o.ipucu=[ipoTip().pri,ipoTip().d.includes(fmtDate(L2))];G.day=L2-200;o.ara=stop();G.day=L2-60;o.son=stop();o.son2=stop();G.day=L2+1;o.gecti=[stop(),ipoStar()];
   /* tur alınınca sıradaki için: bekleme bitmeden susar, bitince o turun son günü */
   G.day=L2-300;clr();stop();G.rounds.a={d:G.day,amt:1};o.bekle=stop();G.day+=RND_GAP;o.b=stop();o.bGun=fmtDate(L2+RND_GAP);
   /* şirket küçükken yıldız baskısı yok; ama süre sonu hatırlatması durur */
   G.rounds={seed:{d:1,amt:1}};V=1e8;G.day=L2-300;clr();o.kucuk=stop();G.day=e-1095;clr();o.sure=stop();
   /* bütün takvim yetişiyor mu: her tur son gününde alınsa bile 2 yıldız */
   V=2e9;let d=L2;for(let i=0;i<3;i++)d+=RND_GAP;o.yildiz=starsFor(d,e);
   G.rounds={};for(const r of ROUNDS)if(r.id!=='ipo')G.rounds[r.id]={d:1,amt:1};G.day=e*0.75-30;clr();o.arz=stop();o.arzGun=fmtDate(e*0.75);
   const sc=G.scn;G.scn=null;o.serbest=[ipoStar(),stop()];G.scn=sc;clr();delete sc.ips;delete sc.ipw;G.speed=0;G.rounds={};valuation=v0;return o;});
 const rx=E?/^For 2 stars, take Series A by /:/^2 yıldız için Seri A turunun son günü /;
 ok(ad+' yıldız durağı',!s.erken[0]&&s.erken[1]&&!s.erken[1].near&&rx.test(s.ilk)&&!s.tekrar&&!s.ara&&rx.test(s.son)&&!s.son2&&!s.gecti[0]&&!s.gecti[1],s);
 ok(ad+' satır ve ipucu',s.satir&&s.ipucu[0]===84&&s.ipucu[1],s);
 ok(ad+' sıradaki tur',!s.bekle&&s.b&&s.b.includes(s.bGun)&&(E?/Series B/:/Seri B/).test(s.b)&&s.yildiz===2,s);
 ok(ad+' küçük şirket',!s.kucuk&&s.sure&&!(/yıldız|star/).test(s.sure)&&s.serbest.every(x=>!x)&&s.arz.includes(s.arzGun)&&(E?/go public/:/halka arz/).test(s.arz),s);
 /* 2: üst çubuk */
 const u=await pg.evaluate(async()=>{const o=[],m=()=>{const S=document.getElementById('stats'),r=S.getBoundingClientRect(),T=[...S.children],B=T.map(e=>e.getBoundingClientRect());const tas=[];T.forEach((e,i)=>{for(const c of e.querySelectorAll('b,span,small')){const q=c.getBoundingClientRect();if(q.width&&q.right>B[i].right+1)tas.push(c.textContent);}});
    return {h:document.getElementById('top').offsetHeight,n:T.length,satir:new Set(B.map(q=>Math.round(q.top))).size,tas,sag:Math.max(...B.map(q=>q.right))<=innerWidth,t:S.innerText.replace(/\s+/g,' ')};};
   const R=async()=>{UI.force=true;act('tab',{tab:'dash'});render();await new Promise(f=>setTimeout(f,60));return m();};
   G.pub=null;o.push(await R());G.pub={price:47.27,hist:[47.36,47.27],shares:1e8,div:0,own:0.4,conf:1,inst:0.4};const cap=marketCap;for(const [c,p] of [[1.22e9,47.27],[1.2288e11,1482.35]]){G.cash=c;G.pub.price=p;G.pub.hist=[p*1.1,p];o.push(await R());}G.pub=null;G.cash=5e7;return o;}).catch(e=>[String(e)]);
 if(w<=700)ok(ad+' üst çubuk',u.length===3&&u.every(x=>x.satir===1&&x.sag&&!x.tas.length)&&u[1].n===5&&u[1].h<=u[0].h+2&&/▼/.test(u[1].t),u);else ok(ad+' üst çubuk',u.length===3&&u[1].n===5&&/▼/.test(u[1].t)&&!u[1].tas.length,u);
 /* 3 ve 4: grafikler */
 const g=await pg.evaluate(async()=>{const o={};G.pub=null;const M={rev:106.25e6,supply:44.33e6,prod:3.78e6,salary:926600,rent:2.67e6,infra:0,fact:0,interest:151200,other:42.82e6,pas:0};
   const mk=(d,p,m)=>({d,rev:m.rev,cost:m.rev-p,supply:0,salary:0,profit:p,capex:0,cash:1e8,debt:0,m});G.hist=[0,1,2,3,4,5].map(i=>mk(30*(i+1),i?11.73e6:-29700,M));act('tab',{tab:'fin:genel'});UI.force=true;render();await new Promise(f=>setTimeout(f,500));
   const W=document.querySelector('.wf'),P=W.closest('.panel').getBoundingClientRect(),V=[...W.querySelectorAll('.wf-v')].map(e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect();});o.kol=V.length;o.kes=V.filter(q=>q.right>P.right-4||q.left<P.left).length;o.bin=0;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(Math.min(V[i].right,V[j].right)-Math.max(V[i].left,V[j].left)>0&&Math.min(V[i].bottom,V[j].bottom)-Math.max(V[i].top,V[j].top)>1)o.bin++;
   const I=[...W.querySelectorAll('.wf-plot')].map(e=>{const a=e.getBoundingClientRect(),i=e.firstElementChild.getBoundingClientRect(),y=innerWidth<=600;return y?[(i.left-a.left)/a.width,i.width/a.width]:[(a.bottom-i.bottom)/a.height,i.height/a.height];});o.cub=I.map(x=>x.map(v=>+v.toFixed(2)));
   o.eks=[];for(const v of [[-29700,3.99e6],[-3.9e6,20000],[-2e6,2e6],[5,9]]){const D=document.createElement('div');D.style.width='500px';D.innerHTML=lineChart('tst',['a','b'],[{n:'x',c:'red',v}])+arSvgLine(['a','b'],[{n:'x',c:'red',v}],500,220);document.body.append(D);const S=q=>[...D.querySelectorAll(q)].map(e=>e.getBoundingClientRect()).sort((a,b)=>a.top-b.top);for(const L of [S('.chy span'),S('svg text[text-anchor=end]')]){let k=99;for(let i=1;i<L.length;i++)k=Math.min(k,L[i].top-L[i-1].top);o.eks.push([L.length,Math.round(k)]);}D.remove();}return o;});
 ok(ad+' finans grafiği',g.kol===8&&!g.kes&&!g.bin&&Math.abs(g.cub[0][1]-1)<0.03&&Math.abs(g.cub[1][0]-0.58)<0.03&&Math.abs(g.cub[1][1]-0.42)<0.03,g);
 ok(ad+' eksen yazıları',g.eks.every(x=>x[0]>=2&&x[1]>=13),g.eks);
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await Promise.all([run(360,740,'tr'),run(390,844,'en'),run(430,932,'tr')]);await Promise.all([run(680,900,'tr'),run(1366,768,'en')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
