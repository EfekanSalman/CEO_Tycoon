/* v207: düğmeler bölümün ana sayfasını açıyor, yavaş araştırma söyleniyor, durak yazısı güncelleniyor, turlar arasında 6 ay var */
const {open}=require('../tools/page');let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x));};
const run=async(ad,w,h,lang)=>{const {b,pg,errs}=await open({seed:5,w,h,lang});const E=lang==='en';
 await pg.evaluate(()=>{act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.pending=null;G.cash=5e7;G.office=2;G.floors=1;G.day=1200;G.adv.off=false;
  window.add=(r,sk,id)=>{const e=Object.assign(genCand(),{id,role:r,skill:sk,salary:5000,morale:75,energy:85,proj:null,leave:null,founder:false});G.emps.push(e);return e;};
  G.emps=[];['soft','soft','design','hw','res'].forEach((r,i)=>add(r,6,70000+i));G.inbox=[];G.projects=[];G.res.active=null;});
 /* 1: düğmeye basınca son bakılan alt sayfa değil doğru sayfa */
 const L=await pg.evaluate(()=>{const o={},go=(from,re,last)=>{act('tab',{tab:last});act('tab',{tab:from});UI.force=true;render();const x=[...document.querySelectorAll('#main button')].filter(e=>re.test(e.textContent.trim()));if(!x.length)return 'düğme yok';x[0].click();return curLeaf().leaf;};
   o.ofis=go('office',/^(Büyük ofise taşın|Move to a bigger office)$/,'infra:guvenlik');o.guv=go('infra:guvenlik',/^(Güvenlik uzmanı işe al|Hire a security specialist)$/,'team:kultur');G.rounds={};o.tur=go('fin:hissedar',/^(Yatırım turlarına git|Go to funding rounds)$/,'fin:kayit');
   for(const t in SUBTABS){act('tab',{tab:t+':'+SUBTABS[t][SUBTABS[t].length-1][0]});act('tab',{tab:t});if(curSub(t)!==SUBTABS[t][0][0])o.kotu=t;}
   /* bölüm düğmesi hâlâ kaldığı yeri açar */act('tab',{tab:'team:kultur'});act('tab',{tab:'dash'});act('hub',{h:'ekip'});o.hub=curLeaf().leaf;return o;});
 ok(ad+' düğmeler doğru sayfayı açıyor',L.ofis==='infra:ofis'&&L.guv==='team:ekip'&&L.tur==='fin:genel'&&!L.kotu,L);
 /* 2: yavaş araştırma: boş ekip uyarısı varken de görünür, düğme araştırmacı getirir */
 await pg.evaluate(()=>{G.products=G.products.filter(p=>p.owner!=='P');const q=G.products.find(p=>p.cat==='saas'&&p.active);G.products.push({...JSON.parse(JSON.stringify(q)),id:88001,owner:'P',name:'S',launch:G.day-500,active:true,units:2e5,price:9,ver:1});G.hist=[1,2,3].map(i=>({d:G.day-i*30,rev:2e6,cost:2e5,profit:18e5,cash:5e7,m:{}}));
   G.cands=G.cands.filter(c=>c.role!=='res');G.res.active={id:'ml',p:0,rp:5000};G.res.q=[];UI._advT=null;G.day++;act('tab',{tab:'dash'});UI.force=true;render();});await pg.waitForTimeout(300);
 const B=pg.locator('.nm-panel [data-act=candgo][data-r=res]:visible').first(),hb=await B.count();if(hb)await B.click();await pg.waitForTimeout(200);
 const r=await pg.evaluate(()=>{const o={c:G.cands.some(c=>c.role==='res'),leaf:curLeaf().leaf,x:resSlow()};act('tab',{tab:'res:arastirma'});UI.force=true;render();const P=document.querySelector('#main .psum');o.sum=P&&P.innerText.replace(/\s+/g,' ');o.day=[...document.querySelector('#main').innerText.matchAll(/[~≈] ?([\d.,]+) (gün(?! \(mevcut)|days(?! with))/g)].map(m=>+m[1].replace(/\D/g,''));o.btn=!!(P&&P.querySelector('[data-act=candgo][data-r=res]'));
   while(G.emps.length<officeCap())add('soft',5,90000+G.emps.length);UI._advT=null;G.day++;o.full=(nmItems().top.concat(nmItems().rest).filter(x=>x.id==='resslow').map(nmQuick)[0]||{}).tab;G.emps=G.emps.filter(e=>e.id<90000);
   for(let i=0;i<4;i++)add('res',9,76001+i);o.ok=resSlow();G.emps=G.emps.filter(e=>e.id<76001);G.cash=1e5;o.poor=resSlow();G.cash=5e7;G.res.active=null;o.none=resSlow();return o;});
 ok(ad+' yavaş araştırma söyleniyor',hb&&r.c&&r.leaf==='team:ekip'&&r.x&&r.x.hot&&r.x.n===1&&r.x.k>1&&r.x.kd<r.x.left&&r.btn&&r.day.length>1&&r.day.every(d=>Math.abs(d-r.x.left)<=1)&&(E?/1 researcher/:/1 araştırmacıyla/).test(r.sum)&&r.full==='infra:ofis'&&!r.ok&&!r.poor&&!r.none,{hb,r});
 /* 3 ve 4: turlar */
 const t=await pg.evaluate(()=>{const o={H:[]},v0=valuation;valuation=()=>6e8;G.projects=[];G.rounds={};G.pub=null;G.equity=1;G.scn.ipw=null;G.scn.ipr=null;AP.g=null;const c0=G.cash;
   const S=ROUNDS[0];o.cap=Math.abs(roundAmt(S)/roundMult()-1e7*infl())<1;o.pct=rndPct(S);act('tab',{tab:'fin:genel'});UI.force=true;render();o.finPct=/(1[.,]\d%|%1[.,]\d|%2[.,]\d|2[.,]\d%)/.test(document.querySelector('#main').innerText);
   for(G.day=G.scn.end-1150;G.day<G.scn.end-5;G.day++){G.speed=1;UI.apWhy=null;AP.due=null;G.inbox=[];apDaily();const W=UI.apWhy;if(!W||W.go!=='@tur')continue;const x=ipoStep(),e=[G.scn.end-G.day,x.r.id,apTxt(W)];
     const eq=G.equity,cs=G.cash,am=roundAmt(x.r),pc=rndPct(x.r);act('round',{rid:x.r.id});e.push(apTxt(W),apGoBtn(W));if(x.r.id==='seed'){o.eq=Math.abs(G.equity-eq*(1-pc))<1e-9;o.am=Math.abs(G.cash-cs-am)<1;/* bekleme */act('round',{rid:'a'});pitchOpen('a');o.blk=!G.rounds.a&&!UI.pitch;o.w=rndWait('a');act('tab',{tab:'fin:genel'});UI.force=true;render();o.dis=[...document.querySelectorAll('#main button[disabled]')].some(b=>/(sonra görüşür|will meet in)/.test(b.textContent));o.line=ipoLine();}
     o.H.push(e);}
   o.pub=!!G.pub;
   /* ertelenirse seyrek hatırlatır; yetişmeyecekse durdurmaz ve söyler */G.pub=null;G.rounds={};G.scn.ipw=null;G.scn.ipr=null;AP.g=null;o.H2=[];for(G.day=G.scn.end-1150;G.day<G.scn.end-5;G.day++){G.speed=1;UI.apWhy=null;AP.due=null;G.inbox=[];apDaily();if(UI.apWhy&&UI.apWhy.go==='@tur')o.H2.push(G.scn.end-G.day);}
   G.day=G.scn.end-400;o.late=ipoTip();valuation=v0;return o;});
 const gun=t.H.map(e=>e[0]);
 ok(ad+' halka arz yolu: beş durak, 6 ay ara, güncel yazı',t.pub&&t.H.length===5&&t.H.map(e=>e[1]).join()==='seed,a,b,c,ipo'&&gun.slice(1).every((d,i)=>gun[i]-d>=180&&gun[i]-d<=184)&&/4/.test(t.H[0][2])&&/3/.test(t.H[1][2])&&t.H.slice(0,4).every(e=>(E?/^Next: .* in /:/^Sıradaki: .* sonra/).test(e[3])&&e[4]==='')&&(E?/now/:/olabilirsin/).test(t.H[4][2])&&(E?/public now/:/açıldın/).test(t.H[4][3]),t);
 ok(ad+' melek sınırı ve bekleme',t.cap&&t.pct<0.03&&t.finPct&&t.eq&&t.am&&t.blk&&t.w===180&&t.dis&&(E?/in 6 months|in 180/:/6 ay sonra|180 gün sonra/).test(t.line),t);
 ok(ad+' ertelenen hedef: seyrek hatırlatma, geç kalınca açık söz',t.H2.length===2&&t.H2[1]<=730&&t.late.pri===56&&(E?/no longer fits/:/yetişmiyor/).test(t.late.d),[t.H2,t.late]);
 /* telefonda durak yazıları kesilmez */
 const cut=await pg.evaluate(async()=>{const out=[];const v0=valuation;valuation=()=>6e8;G.speed=0;const z=()=>new Promise(f=>setTimeout(f,60));
   for(const [d,R] of [[1090,{}],[1090,{seed:{d:1,amt:1}}],[500,{seed:{d:1,amt:1},a:{d:1,amt:1},b:{d:1,amt:1},c:{d:1,amt:1}}]]){G.pub=null;G.rounds=R;G.day=G.scn.end-d;UI.apWhy={t:'x',go:'@tur',d:G.day};UI.force=true;render();await z();const e=document.querySelector('.ap-note .ap-t');if(!e){out.push('yok');continue;}if(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)out.push([e.textContent,e.clientWidth,e.scrollHeight,e.clientHeight]);}
   valuation=v0;UI.apWhy=null;return {out,ov:document.documentElement.scrollWidth-innerWidth};});
 ok(ad+' durak yazısı kesilmiyor',!cut.out.length&&cut.ov<=0,cut);
 console.log('ERRS',errs.length,errs[0]||'');bad+=errs.length;await b.close();};
(async()=>{await Promise.all([run('telefon',390,844,'tr'),run('masaüstü',1366,768,'en'),run('telefon en',360,740,'en')]);console.log('ERRS',bad);process.exit(bad?1:0);})();
