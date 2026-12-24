// "Tutulmayan söz" döngüsü (v197): söz krizi yeni söz doğurmaz, telafi sözü karar kutusunda bekler, süresi dolmadan bir kez durur,
// halkla ilişkiler bölümü ilk krizde açılır, sözün bedeli cevabın altında yazar.
const {open}=require('../tools/page');
const one=async(seed,lang,w,h)=>{let fail=0;const id=`${seed}/${lang}/${w}`,ok=(c,m)=>{if(!c){fail++;console.log('FAIL',id,m);}};const {b,pg,errs}=await open({seed,w,h,lang});
  const r=await pg.evaluate(async full=>{const r={},$1=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],txt=()=>$1('#modal').textContent,T=LANG_EN;
    PREF.read=full?'full':'visual';closeModal();act('scnstart',{s:'garage'});closeModal();G.tut.on=false;G.speed=0;G.cofW=null;G.cash=5e7;G.life.sal=0;
    const clr=()=>{G.pending=null;G.inbox=[];G.cofW=null;if(G.bm)G.bm.cur=null;if(UI.modal)closeModal();},P=()=>G.prc,day=()=>{G.day++;prDaily();},ans=i=>all('#modal [data-act="psans"]')[i].click();
    // kapalı bölüm ilk krizde açılır
    G.day=230;clr();gradDaily();r.shut=!gradOpen('market:hi');prStart('ceo',{f:{fault:true}});const c=P().cr[0];r.win=!!$1('#modal [data-act="prconf"]')&&!$1('#modal [data-act="prcomp"]');gradDaily();r.open=gradOpen('market:hi');
    // toplantıda söz: bedeli yazar, kutuda kart olur
    act('prconf',{id:c.id});ans(0);r.note=txt().includes(money(prCompCost(c)));ans(0);ans(0);act('psend',{});clr();r.prom=P().prom.length===1&&prOwed().length===1;r.cnt=ibCount()===1&&ibLeft()===30;UI.force=true;render();
    r.btn=!!$1('.tk-dec')&&$1('.tk-dec').textContent.includes('30');act('ibbox',{});r.card=!!$1('#modal [data-act="prcomp"]')&&txt().includes(c.n)&&!$1('#modal [data-act="prcomp"]').disabled;r.fit=$1('#modal .modal').scrollWidth<=$1('#modal .modal').clientWidth+1;
    const cash=G.cash;G.cash=10;renderModal();r.poor=$1('#modal [data-act="prcomp"]').disabled;G.cash=cash;renderModal();
    // öde: söz tutulur, pencere kapanır, yeni kriz yok
    const k=prCompCost(c),h=c.heat;$1('#modal [data-act="prcomp"]').click();r.paid=Math.abs(cash-G.cash-k)<1&&c.heat<h&&!UI.modal&&ibCount()===0;for(let i=0;i<35;i++)day();r.kept=!P().prom.length&&!P().cr.some(x=>x.t==='promise');
    // ödeme yok: bir kez durur, bir söz krizi çıkar, zincir biter
    clr();P().cr=[];P().log=[];prStart('ceo',{f:{fault:true}});clr();const c2=P().cr[0];act('prconf',{id:c2.id});ans(0);ans(0);ans(0);act('psend',{});clr();AP.g=null;G.speed=2;apDaily();let stops=0;
    for(let i=0;i<29;i++){day();G.speed=2;UI.apWhy=null;apDaily();if(UI.apWhy&&UI.apWhy.go==='@karar')stops++;if(P().cr.some(x=>x.t==='promise'))break;}r.stops=stops;
    clr();while(!P().cr.some(x=>x.t==='promise')&&P().prom.length)day();const b=P().cr.find(x=>x.t==='promise');r.one=P().cr.filter(x=>x.t==='promise').length===1;
    r.known=!!$1('#modal [data-act="prcomp"]')&&!/7 gün|7 days/.test(txt());
    act('prconf',{id:b.id});ans(0);r.q=!/30/.test(all('#modal [data-act="psans"]').map(e=>e.textContent).join())&&txt().includes(money(prCompCost(b)));const c0=G.cash,kb=prCompCost(b);ans(0);r.now=Math.abs(c0-G.cash-kb)<1&&!!b.resp.comp;ans(0);r.log=UI.ps.log.length===3;act('psend',{});clr();
    r.noprom=P().prom.length===0;let more=0;const seen=new Set([b.id]);for(let i=0;i<200;i++){day();for(const x of P().cr)if(x.t==='promise'&&!seen.has(x.id)){seen.add(x.id);more++;}clr();}r.more=more;r.quiet=!prAct().some(x=>x.t==='promise');
    // eski kayıt: söz krizinde verilmiş söz bozulunca yeni kriz çıkmaz
    P().cr=[];P().prom=[];prStart('promise',{});clr();const o=P().cr[0];P().prom.push({k:'comp',d:G.day,due:G.day+1,cid:o.id,l:0,txt:'x'});const br=G.brand=30;day();day();r.old=P().cr.length===1&&!P().prom.length&&G.brand<br-0.9;
    // parası yetmeyen, toplantıda ödeyemez ama başka cevap verebilir
    o.resp={};G.cash=2e5;act('prconf',{id:o.id});ans(0);G.cash=10;renderModal();const L=all('#modal [data-act="psans"]');r.dis=L[0].disabled&&!L[1].disabled;L[1].click();r.next=UI.ps.i===2;clr();
    return r;},seed===2);
  for(const k of ['shut','win','open','note','prom','cnt','btn','card','fit','poor','paid','kept','one','known','q','now','log','noprom','quiet','old','dis','next'])ok(r[k]===true,k+' '+r[k]);
  ok(r.stops===1,'one pause '+r.stops);ok(r.more===0,'no chain '+r.more);ok(!errs.length,'errors '+errs.slice(0,3).join('|'));await b.close();return fail;};
Promise.all([one(1,'tr',390,844),one(2,'en',1366,768),one(3,'en',360,740),one(4,'tr',1366,768)]).then(f=>{const n=f.reduce((a,b)=>a+b,0);console.log('ERRS',n,'[]');process.exit(n?1:0);}).catch(e=>{console.log('ERRS 1',e.message.slice(0,600));process.exit(1);});
