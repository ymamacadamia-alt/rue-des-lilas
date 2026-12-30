const $=i=>document.getElementById(i),KEY='rue-des-lilas-1';
const fresh=()=>({v:2,look:0,scene:'home',x:640,day:1,ch:1,done:[],t:0,money:2500,energy:80,words:{},phr:[],bag:{},zh:true,won:0,on:0,path:'',
 seeds:{carotte:2},plots:Array(8).fill(null),trees:[{k:'pecher',age:4,ripe:true},null,null,null],beasts:[],hearts:{},gifts:[],talk:{},last:{},rec:[],cooked:{},visited:[],req:null,buys:0,mini:false,lv:'',g:'m',ask:[],tipd:0,am:{who:null,st:0,ep:{},dates:{},day:0,wed:0,talk:0,jt:0},kids:[],sk:{},toiles:[],mur:null,expo:[],vern:0,gr:{},b1:{},choix:{}});
let S=fresh(),target=null,after=null,busy=false,moving=false,reject=null,cur=null,playing=false,last=0,camX=0,shift=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
// Saves from the first version keep words, phrases, money and story progress.
function migrate(o){delete o.art;if(o.v)return{...fresh(),...o};const OLD={1:['notes','moreau1','baker1'],2:['cafe1'],3:['pharma1','market1','moreau2'],4:['sms','agent1'],5:['bakery2','market2']};
 const n={...fresh(),...o,v:2,ch:Math.min(6,o.day||1)};n.done=(OLD[n.ch]||[]).slice(0,o.q||0);if(o.won)n.ch=Math.max(6,n.ch);if(o.day>6||o.won&&o.day==5){n.done=[]}delete n.q;return n}
const phase=()=>S.t<4?0:S.t<9?1:S.t<14?2:3;
const hots=()=>[...SC[S.scene].hot.filter(h=>(!h.ch||S.ch>=h.ch)&&!(h.n&&(h.n==duo||S.am.st==3&&h.n==S.am.who))),...extras()];

// voice
let voice=null;
const pick=()=>{try{const v=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));voice=v.find(v=>/fr.FR/i.test(v.lang)&&/google|amélie|audrey|thomas|natural|denise/i.test(v.name))||v.find(v=>/fr.FR/i.test(v.lang))||v[0]||null}catch{}};
pick();try{speechSynthesis.addEventListener('voiceschanged',pick)}catch{}
function speak(t,slow){t=gg(t);try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(voice)u.voice=voice;u.rate=slow?.6:S.lv=='B1'?1:.88;speechSynthesis.speak(u)}catch{}}
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const spk=t=>`<button class="say" data-say="${esc(t)}" aria-label="朗读">${SPK}</button><button class="say" data-say="${esc(t)}" data-slow="1">慢速</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say,b.dataset.slow)});

// panel
const pn=$('panel');
function show(html,who,x=true){html=gg(html);pn.hidden=false;pn.scrollTop=0;pn.innerHTML=`<div class="top">${who?`<span class="who" lang="fr">${CAST[who].name}</span>`:''}${/lang="fr"/.test(html)?'<button class="x q" id="ask1">不懂</button>':''}${x?'<button class="x" id="leave">离开</button>':''}</div>`+html;$('ask1')?.addEventListener('click',()=>{const f=[...pn.querySelectorAll('.fr[lang=fr],.fr [lang=fr],.opts [lang=fr],.opts[lang=fr] button')].filter(e=>e.offsetParent&&!e.querySelector('input'))[0],t=f&&f.textContent.replace(/\s+/g,' ').trim();t?openAsk(t):toast('按住想问的法语半秒')});if(x)$('leave').onclick=()=>reject?.('bye')}
const wait=f=>new Promise((ok,no)=>{reject=no;f(ok)});
const zhP=z=>`<p class="zh">${S.zh?z:'<button class="say" onclick="this.parentNode.textContent=this.dataset.z" data-z="'+esc(z)+'">看中文</button>'}</p>`;
async function say(who,fr,zh){tr(fr,zh);show(`<p class="fr" lang="fr">${fr}</p>${zhP(zh)}<div class="row"><button class="go" id="next">继续</button>${spk(fr)}</div>`,who);speak(fr);await wait(ok=>{$('next').onclick=ok;$('next').focus({preventScroll:true})})}
function phrase(fr,zh){fr=gg(fr);tr(fr,zh);if(!S.phr.some(p=>p[0]==fr)){S.phr.push([fr,zh]);save()}}
async function choose(who,ctx,opts){opts.forEach(o=>tr(o[0],o[1]));show(`<p class="ctx">${ctx}</p><div class="opts">${opts.map((o,i)=>`<button data-i="${i}"><span lang="fr">${o[0]}</span>${S.zh?`<br><small>${o[1]}</small>`:''}</button>`).join('')}</div>`,who);const i=await wait(ok=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>ok(+b.dataset.i))),o=opts[i];phrase(o[0],o[1]);await say('me',o[0],o[1]);if(o[5])o[5]();if(o[4])gain(who,o[4]);if(o[2])await say(who,o[2],o[3]);save();return i}
async function screen(html,...btn){show(html+'<div class="row">'+btn.map((b,i)=>`<button class="${i?'':'go'}" data-b="${i}">${b}</button>`).join('')+'</div>',null,false);return wait(ok=>pn.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>ok(+b.dataset.b)))}
async function ask(who,ctx,right,zh,wrong,reply){right=gg(right);tr(right,zh);wrong.forEach(o=>tr(o[0],'这一句用在这里不对。'+o[1]));
 show(`<p class="ctx">${ctx}</p><div class="opts" lang="fr">${shuf([[right,''],...wrong]).map(o=>`<button data-t="${esc(o[1])}">${o[0]}</button>`).join('')}</div><div id="fb"></div>`,who);cur=right;
 await wait(ok=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{
  if(b.dataset.t){b.className='bad';b.disabled=true;$('fb').innerHTML=`<p class="tip">${b.dataset.t}</p>`;speak('Pardon ?');$('fb').scrollIntoView({block:'nearest'})}
  else{b.className='good';pn.querySelectorAll('.opts button').forEach(x=>x.disabled=true);speak(right);phrase(right,zh);$('fb').innerHTML=`<p class="tip">${zh}</p><div class="row" style="margin-top:10px"><button class="go" id="next">继续</button>${spk(right)}</div>`;$('next').onclick=ok;$('next').focus();$('next').scrollIntoView({block:'nearest'})}}));
 if(reply)await say(who,reply,{'Bonjour !':'您好！'}[reply]||REPLY[reply]||'')}
const REPLY={'À demain !':'明天见！','Bonjour ! Alors, une baguette ?':'您好！那么，来根法棍？','Super ! On peut se tutoyer. Moi, c’est Léa.':'太好了！我们可以互称“你”。我叫 Léa。','Venez prendre un café un jour !':'改天来喝杯咖啡吧！','Bisous !':'亲亲！（朋友间短信常用的结尾）','Ça va super bien, et toi ?':'我好极了，你呢？','Bonjour ! Qu’est-ce que je vous sers ?':'您好！给您拿点什么？','Bonjour ! Vous désirez ?':'您好！您想要什么？'};
async function build(ctx,fr,extra,zh){fr=gg(fr);tr(fr,zh);
 const ans=fr.replace(/,/g,'').split(' '),tiles=shuf([...ans,...extra]);let got=[];cur=ans;
 show(`<p class="ctx">${ctx}</p><p class="zh">按顺序点单词，拼成一句法语。有几个词用不上。</p><div class="line" id="ln" lang="fr"></div><div class="tiles" lang="fr">${tiles.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('')}</div><div id="fb"><div class="row"><button class="go" id="chk">说出来</button><button id="hint">提示下一个词</button></div></div><p class="tip" id="tip" hidden></p>`,hereNpc||'me');
 const draw=()=>{$('ln').innerHTML=got.map((i,n)=>`<button data-n="${n}">${tiles[i]}</button>`).join('');pn.querySelectorAll('.tiles button').forEach((b,i)=>b.disabled=got.includes(i))};
 const good=()=>{let n=0;while(n<got.length&&tiles[got[n]]==ans[n])n++;return n};
 await wait(ok=>{pn.querySelector('.tiles').onclick=e=>{const b=e.target.closest('button');if(b){got.push(+b.dataset.i);draw()}};
  $('ln').onclick=e=>{const b=e.target.closest('button');if(b){got.splice(+b.dataset.n,1);draw()}};
  $('hint').onclick=()=>{got=got.slice(0,good());if(got.length<ans.length){got.push(tiles.findIndex((t,i)=>t==ans[got.length]&&!got.includes(i)))}draw()};
  $('chk').onclick=()=>{const n=good();if(n==ans.length&&got.length==n){speak(fr);phrase(fr+'.',zh);$('ln').className='line good';$('ln').onclick=pn.querySelector('.tiles').onclick=null;$('tip').hidden=false;$('tip').textContent=zh;$('fb').innerHTML=`<div class="row"><button class="go" id="next">继续</button>${spk(fr)}</div>`;$('next').onclick=ok;$('next').focus()}
   else{speak('Pardon ?');$('tip').hidden=false;$('tip').textContent=n?`前 ${n} 个词对了，后面再想想。`:'第一个词就不对，换一个试试。'}}})}
const plain=s=>s.toLowerCase().replace(/[’`´]/g,"'").replace(/œ/g,'oe').replace(/[.!?…,]+$/,'').replace(/\s+/g,' ').trim(),bareAcc=s=>plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Typed gap. text has ___ for the gap; ans is one answer or several.
async function fill(who,ctx,text,ans,zh,tip){text=gg(text);tr(text.replace('___',' ___ ').replace(/\s+/g,' ').trim(),zh+'　'+tip);
 const A0=[].concat(ans),full=text.replace('___',A0[0]).replace(/ \([^)]*\)/g,'');cur=A0[0];let miss=0;
 show(`<p class="ctx">${ctx}</p><form id="ff"><p class="fr" lang="fr">${text.replace('___','<input id="gap" lang="fr" aria-label="填空" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" size="'+(A0[0].length+4)+'">')}</p><div class="row" id="fb"><button class="go" id="fchk">确定</button><button type="button" id="help">提示</button></div></form><p class="tip" id="tip" hidden></p>`,who);
 const inp=$('gap');inp.focus({preventScroll:true});
 const good=await wait(ok=>{const t=m=>{$('tip').hidden=false;$('tip').textContent=m};$('help').onclick=()=>{miss++;t(miss>1?'答案是 '+A0[0]+'。照着写一遍。':'开头是 “'+A0[0].slice(0,Math.ceil(A0[0].length/3))+'…”，一共 '+A0[0].length+' 个字符。');inp.focus()};
  $('ff').onsubmit=e=>{e.preventDefault();const v=inp.value;if(!plain(v))return;const hit=A0.find(a=>bareAcc(a)==bareAcc(v));
   if(!hit){miss++;return t(miss>2?'答案是 '+A0[0]+'。'+tip:miss>1?tip:'还不对，再想想。')}
   speak(full);phrase(full,zh);inp.value=hit;inp.readOnly=true;inp.className='ok';t((plain(hit)!=plain(v)?'对了，但注意拼写：'+hit+'。':'')+tip+' '+zh);$('fb').innerHTML=`<button class="go" type="button" id="next">继续</button>${spk(full)}`;$('ff').onsubmit=e=>e.preventDefault();$('next').onclick=()=>ok(!miss);$('next').focus()}});return good}
// Listen to a longer passage, then answer in French. The text can be opened.
async function story(who,fr,zh){fr=gg(fr);tr(fr,zh);show(`<p class="ctx">先听，听不懂再看文字。</p><div class="row">${spk(fr)}<button class="say" id="txt">看文字</button></div><div id="tx" hidden><p class="fr long" lang="fr">${fr}</p>${zhP(zh)}</div><div class="row" style="margin-top:12px"><button class="go" id="next">听懂了</button></div>`,who);speak(fr);await wait(ok=>{$('txt').onclick=()=>{$('tx').hidden=false};$('next').onclick=ok})}
async function pay(who,c){
 let t=0,change=0;cur=c;const fr='Ça fait '+priceFr(c)+", s'il vous plaît.",cs=[2000,1000,500,200,100,50,20,10];
 show(`<p class="fr" lang="fr">${fr}</p><p class="zh">听价格付现金，给多了会找零。也可以刷卡。</p><div class="coins">${cs.map(v=>`<button data-v="${v}" class="${v>=500?'n':v<100?'c':''}">${v>=100?v/100+' €':v+' c'}</button>`).join('')}</div><div class="row"><span class="total" id="tot">0,00 €</span><button class="go" id="give">付现金</button><button id="clr">拿回来</button><button id="card">刷卡</button>${spk(fr)}</div><p class="tip" id="tip" hidden></p>`,who);speak(fr);
 let miss=0;const how=await wait(ok=>{pn.querySelectorAll('.coins button').forEach(b=>b.onclick=()=>{t+=+b.dataset.v;$('tot').textContent=euro(t)});$('clr').onclick=()=>{t=0;$('tot').textContent=euro(0)};$('card').onclick=()=>ok('card');
  $('give').onclick=()=>{if(t>=c){change=t-c;return ok('cash')}miss++;$('tip').hidden=false;$('tip').textContent='还不够。'+(miss>1?'价格是 '+euro(c)+'。':'再听一遍价格。');speak(fr)}});
 S.money=Math.max(0,S.money-c);save();hud();
 if(how=='card'){speak("Par carte, s'il vous plaît.");phrase("Par carte, s'il vous plaît.",'刷卡，谢谢。');toast("Par carte, s'il vous plaît."+(S.zh?'　刷卡，谢谢。':''))}
 else if(change)await say(who,'Et voici votre monnaie : '+priceFr(change)+'.','这是找您的钱：'+euro(change)+'。')}
async function order(ks,i){
 const fr=shuf(['Bonjour ! ','Bonjour, je voudrais ','Pour moi, '])[0]+joinFr(ks.map(k=>qf(...k)))+", s'il vous plaît.",f=S.lv=='B1'?hardOrder(ks):fr.replace(/! (.)/,(m,a)=>'! '+a.toUpperCase());let c={},first=true;cur=ks;
 const its=['cafe','the','jus','eau','croissant','gateau'];
 show(`<p class="ctx">第 ${i} 位客人，共 3 位。听他点了什么，放进托盘。</p><div class="row">${spk(f)}<button class="say" id="txt">看文字</button></div><p class="fr" lang="fr" id="ot" hidden>${f}</p><div class="items">${its.map(k=>`<button data-k="${k}" aria-label="${N[k][4]}">${icon(k)}<em hidden></em></button>`).join('')}</div><div class="row"><button class="go" id="serve">上菜</button><button id="clr">清空托盘</button></div><p class="tip" id="tip" hidden></p>`,'client');speak(f);
 const dr=()=>pn.querySelectorAll('.items button').forEach(b=>{const e=b.querySelector('em'),n=c[b.dataset.k];e.hidden=!n;e.textContent=n||''});
 await wait(ok=>{$('txt').onclick=()=>$('ot').hidden=false;$('clr').onclick=()=>{c={};dr()};pn.querySelectorAll('.items button').forEach(b=>b.onclick=()=>{c[b.dataset.k]=(c[b.dataset.k]||0)+1;dr()});
  $('serve').onclick=()=>{if(its.every(k=>(c[k]||0)==(ks.find(x=>x[0]==k)?.[1]||0))){speak('Merci !');ks.forEach(k=>learnQuiet(k[0]));return ok()}first=false;$('ot').hidden=false;$('tip').hidden=false;$('tip').textContent='“Euh… ce n’est pas ça.” 客人说不对。对照文字再看看数量和种类。';speak('Euh… ce n\'est pas ça.')}});
 return first}
const art=(k)=>`<b class="${W[k][3]}" lang="fr">${W[k][0]}</b>`;
function learnQuiet(k){if(!(k in S.words)){S.words[k]=0;save();hud()}}
async function word(k){tr(W[k][4],W[k][5]);tr(W[k][0],W[k][1]);
 const w=W[k],n=!(k in S.words);if(n){S.words[k]=0;save()}
 const act={lit:'睡觉，结束这一天',frigo:'找点吃的',train:'上车',plan:'看地图',cuisiniere:'开始做菜',puits:'给菜园浇水',chevalet:'画画',bague:S.scene=='quai'?'看看戒指':'',berceau:'抱抱宝宝'}[k];
 show(`<div class="card">${icon(k)}<div><p class="fr ${w[3]}" lang="fr">${w[0]}</p><p class="ipa">[${w[2]}] ${w[3]=='m'?'阳性':'阴性'}</p><p class="ctx">${w[1]}</p></div></div><p class="ctx" lang="fr" style="margin-top:12px">${w[4]}</p>${zhP(w[5])}<div class="row"><button class="go" id="next">${n?'贴上标签':'好'}</button>${act&&(k!='berceau'||S.scene=='home')?`<button id="act">${act}</button>`:''}${spk(w[0]+'. '+w[4])}</div>`,null);speak(w[0]);hud();
 return wait(ok=>{$('next').onclick=()=>ok(0);if($('act'))$('act').onclick=()=>ok(1);$('next').focus({preventScroll:true})})}
async function eat(){const f=Object.keys(S.bag).filter(k=>S.bag[k]>0&&N[k][6]);
 if(!f.length)return screen('<p class="fr" lang="fr">Le frigo est vide.</p><p class="zh">冰箱是空的。去买点吃的，或者自己种、自己做。</p>','好');
 const i=await screen('<p class="fr" lang="fr">J’ai faim ! Je mange…</p><p class="zh">我饿了！我要吃……</p>',...f.map(k=>`<span lang="fr">${qf(k,1)}</span>（${N[k][4]}，剩 ${S.bag[k]}）`),'不吃了');
 if(f[i]){S.bag[f[i]]--;S.energy=Math.min(100,S.energy+N[f[i]][6]);save();hud();toast('Miam ! 体力恢复了')}}
async function night(){
 const go=await screen('<p class="fr" lang="fr">On va dormir ?</p><p class="zh">睡觉吗？没做完的事明天还能继续。睡前复习更容易记住。'+(S.lv=='B1'?'今晚有 3 道语法日记。':'')+'</p>','复习后睡觉','直接睡','还不困');if(go==2)return;
 const all=go?[]:shuf(Object.keys(S.words)).sort((a,b)=>S.words[a]-S.words[b]).slice(0,S.lv=='B1'?4:5);let ok=0;
 for(let i=0;i<all.length;i++){const k=all[i],listen=i%2,o=shuf([k,...shuf(Object.keys(W).filter(x=>x!=k)).slice(0,3)]);cur=W[k][0];
  show(`<p class="ctx">睡前复习 ${i+1} / ${all.length}：${listen?'听到的是哪一个？':'这个用法语怎么说？'}</p>${listen?`<div class="row" style="margin-bottom:10px">${spk(W[k][0])}<button class="say" id="txt">看文字</button> <b id="ot" lang="fr" hidden>${W[k][0]}</b></div>`:`<div class="card" style="margin-bottom:10px">${icon(k)}<p class="fr">${W[k][1]}</p></div>`}<div class="opts">${o.map(x=>`<button data-k="${x}">${listen?W[x][1]:`<span lang="fr">${W[x][0]}</span>`}</button>`).join('')}</div><div id="fb"></div>`,null,false);
  if(listen){speak(W[k][0]);$('txt').onclick=()=>$('ot').hidden=false}
  await wait(done=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const g=b.dataset.k==k;if(g)ok++;S.words[k]=g?Math.min(3,S.words[k]+1):0;pn.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.k==k)x.className='good'});if(!g)b.className='bad';speak(W[k][0]);$('fb').innerHTML=`<p class="tip">${art(k)} ${W[k][1]}。${W[k][4]}</p><button class="go" id="next" style="margin-top:10px">继续</button>`;$('next').onclick=done;$('next').focus();$('next').scrollIntoView({block:'nearest'})}))}
 if(!go&&S.lv=='B1')await journal();
 const ch=newDay();S.x=250;draw();hud();const ripe=S.plots.filter(p=>p&&p.age>=CROPS[p.k][0]).length;
 const CT={2:'找点事做',3:'头疼的一天',4:'朋友的短信',5:'铁塔下的野餐',6:'出发去远方',7:'请大家吃饭',8:'桃树下的晚餐',9:'一封市政府来信',10:'收集回忆',11:'居民大会',12:'墙的节日'};
 await screen(`<p class="fr" lang="fr">Bonjour ! Nous sommes ${DAYS[(S.day-1)%7]}.</p><p class="ctx">第 ${S.day} 天。${all.length?`复习答对 ${ok} / ${all.length}。`:''}${ch&&CT[S.ch]?'新的一章：'+CT[S.ch]+'。':''}</p><p class="zh">${ripe?'菜园里有 '+ripe+' 块地可以收了。':''}${S.beasts.some(b=>b.out)?'动物们有东西给你。':''}${S.req?'委托：'+CAST[S.req.who].name+' 想要'+qz(S.req.k,S.req.n)+'。':''}</p>`,'起床')}

// flow
let hereNpc=null;
async function act(h){
 if(busy)return;busy=true;$('toast').classList.remove('on');hereNpc=h.n||null;fit();
 try{
  if(h.o)await oeuvre(h.o);
  else if(h.toile)await galerie(false);
  else if(h.to)go(h.to,h.at);
  else if(h.travel)await mapPanel();
  else if(h.n)await menu(h.n);
  else if(h.info)await say('me',h.info[1],h.info[2]);
  else if('plot' in h)await plot(h.plot);
  else if('tree' in h)pickTree(h.tree);
  else if('beast' in h)await beast(h.beast);
  else if(h.w=='telephone'&&pend().some(q=>q[0]=='sms')){learnQuiet('telephone');hereNpc='telephone';await Q.sms();if(S.lv=='B1')await EXTRA.sms();complete('sms')}
  else{const known=h.w in S.words,r=known&&h.act||await word(h.w);
   if(S.ch==1&&SC.home.hot.filter(x=>x.w in S.words).length>=4)complete('notes');
   if(r&&h.act){hereNpc=null;await{eat,sleep:night,map:mapPanel,cook:cookbook,peindre,bague:acheterBague,enfant:kidPanel,water:async()=>waterAll()}[h.act]()}}
 }catch(e){if(e!='bye')throw e}
 finally{duo=null;busy=false;reject=null;pn.classList.remove('tall');hereNpc=null;pn.hidden=true;pn.innerHTML='';save();draw(1);hud()}}
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),3200)}
function go(s,x){S.scene=s;S.x=x??SC[s].start;target=null;save();draw();hud();camX=null}
function hud(){
 $('place').textContent=SC[S.scene].fr;$('when').textContent=DAYS[(S.day-1)%7]+', '+['8 h','12 h','17 h','21 h'][phase()];
 $('money').textContent=euro(S.money);$('energy').firstChild.style.width=S.energy+'%';$('cnt').textContent=Object.keys(S.words).length;$('bZh').setAttribute('aria-pressed',S.zh);
 const p=pend(),r=S.req,l=p.map(q=>`<li class="${ready(q)?'':'later'}">${q[1]}${q[0]=='notes'?`（${Math.min(4,SC.home.hot.filter(x=>x.w in S.words).length)}/4）`:''}</li>`);if(!p.length&&PLAN[S.ch])l.push('<li>这一章完成了。想睡时回家点床。</li>');
 if(r)l.push(`<li class="req">委托：${CAST[r.who].name} 想要${qz(r.k,r.n)}（有 ${Math.min(r.n,S.bag[r.k]||0)}）</li>`);
 const lh=lifeHint();if(lh)l.push('<li class="life">'+lh+'</li>');
 $('todo').innerHTML=`<button id="tg" aria-expanded="${!S.mini}">想做的事 ${l.length}</button>`+(S.mini?'':`<ul>${l.join('')||'<li>今天没有安排，随便逛逛。</li>'}</ul>`);$('tg').onclick=()=>{S.mini=!S.mini;save();hud()}}

// stage
const st=$('stage'),world=$('world'),shell=$('layer');
const size=h=>{if(h.n)return[90*(h.s||1),186*(h.s||1)];if(h.o)return A['o_'+h.o];if(h.toile)return[138,110];if(h.to)return[h.wd,h.hg];if(h.travel)return[120,190];if(h.info)return[h.wd,h.hg];if('plot' in h)return[104,80];if('tree' in h)return[130,170];if('beast' in h)return[100,95];const s=h.s||1;return h.crate?[104,90]:[A[h.w][0]*s,A[h.w][1]*s]};
const tag=(x,y,t,bg,fg,w)=>`<g pointer-events="none">${R(x-w/2,y,w,26,bg,5)+T(x,y+19,t,16,fg)}</g>`;
function farmArt(h){
 if('plot' in h){const p=S.plots[h.plot];let a=E(0,-6,50,15,p&&p.wet?'#5d4636':'#8a674b')+L('M-34-8q8-6 16 0M2-4q8-6 16 0M-10-12q8-5 16 0',1.8,.4);if(!p)return a;
  const d=CROPS[p.k][0],leaf=(x,s)=>L(`M${x}-8v${-16*s}`,2.4,.7)+E(x-7*s,-10-14*s,8*s,5*s,'#7ba35a')+E(x+7*s,-12-16*s,8*s,5*s,'#8fb56a');
  if(p.age>=d)return a+leaf(-26,1.2)+leaf(26,1.2)+G(-14,-8,.66,A[p.k][2])+G(16,-10,.66,A[p.k][2])+G(0,-2,.62,A[p.k][2]);
  return a+[-26,0,26].map(x=>leaf(x,.55+p.age/d*1.1)).join('')}
 if('tree' in h){const t=S.trees[h.tree];if(!t)return E(0,-4,34,9,'#8a674b')+R(-4,-56,8,52,'#a98262')+R(-22,-60,44,22,'#e6d8bb',3)+T(0,-43,'arbre',16,'#3b3644');return t.age<4?tree(0,0,.24+t.age*.12,'#8fae6a'):t.ripe?A[t.k][2]:tree(0,0,.8,'#6d9a5c')}
 const b=S.beasts[h.beast];if(!b)return E(0,-4,40,10,'#d9c78f')+tuft(-16,-4)+tuft(6,-6)+tuft(20,-3);return A[b.k][2]+(b.out?C(30,-84,17,'#fffaf0')+G(30,-73,.36,A[BEASTS[b.k][0]][2]):'')}
function draw(stay){
 const s=SC[S.scene],p=phase(),pq=pend().filter(ready);let bg=s.bg(p),o='',lab='';const parts=[];const texts=(bg.match(/<text[^>]*>[^<]*<\/text>/g)||[]).join('');bg=bg.replace(/<text[^>]*>[^<]*<\/text>/g,'');
 hots().forEach((h,i)=>{const[w,hh]=size(h),k=h.w;let a,name;
  if(h.n){a=G(h.x,h.y,h.s||1,npc(h.n));name=CAST[h.n].name}
  else if(h.o){a=G(h.x,h.y,1,A['o_'+h.o][2]);name='名画 '+TAB[h.o].t}
  else if(h.toile){a=G(h.x,h.y,1,cadre(120,90,`<image x="-60" y="-99" width="120" height="90" href="${S.toiles[S.mur].d}"/>`));name='我的画'}
  else if(h.to){a=G(h.x,h.y,1,h.art||'');name='去 '+h.fr}
  else if(h.travel){a=G(h.x,h.y,1,R(-5,-150,10,150,'#4b4a55')+R(-62,-186,124,52,'#5f86a0',8)+T(0,-153,'La gare',26,'#fff')+R(-44,-124,88,30,'#fbf4e2',4)+T(0,-103,'TGV',20,'#b4534b'));name='火车站'}
  else if(h.info){a=R(h.x-w/2,h.y-hh,w,hh,'#3f5f8c',5)+R(h.x-w/2+4,h.y-hh+4,w-8,hh-8,'none',3,'stroke="#f6ecd4" stroke-width="1.6"');name='路牌 '+h.info[0]}
  else if(!k){a=G(h.x,h.y,1,farmArt(h));name='plot' in h?'菜地 '+(h.plot+1):'tree' in h?'果树 '+(h.tree+1):'动物 '+(h.beast+1)}
  else{a=h.ghost?'':h.crate?crate(h.x,k):G(h.x,h.y,h.s||1,A[k][2]);name=W[k][1]}
  const hit=Math.max(w,56),hv=Math.max(h.h||hh,56),ty=h.crate?h.y-58:h.y-hh;
   if(h.pre)parts.push(h.pre);if(a)parts.push(a);if(h.info)lab+=T(h.x,h.y-14,h.info[0],18,'#fff','pointer-events="none"');o+=`<g class="hot" data-i="${i}" tabindex="0" role="button" aria-label="${name}"><rect class="hit" x="${h.x-hit/2}" y="${h.y-(h.h||hh)/2-hv/2}" width="${hit}" height="${hv}" fill="transparent"/></g>`;
  if(k&&k in S.words)lab+=tag(h.x,ty-30,W[k][0],'#f3dc95',W[k][3]=='m'?'#2f5a9c':'#a8323f',W[k][0].length*8+20);
  else if(k)lab+=`<g class="dot" data-x="${h.x}" data-y="${ty-14}" pointer-events="none">${C(h.x,ty-14,8,'#fffaf0')+`<circle cx="${h.x}" cy="${ty-14}" r="4" fill="#b4534b"/>`}</g>`;
  if(h.o&&!S.expo.includes(h.o))lab+=`<g class="dot" data-x="${h.x}" data-y="${ty-14}" pointer-events="none">${C(h.x,ty-14,8,'#fffaf0')}<circle cx="${h.x}" cy="${ty-14}" r="4" fill="#4d6b85"/></g>`;
  if(h.to&&!['Marché','Métro'].includes(h.fr))lab+=tag(h.x,h.y-hh+(h.wd<90?-30:14),h.fr,'#3f5f8c','#fff',h.fr.length*8.6+22);
  if('beast' in h&&S.beasts[h.beast])lab+=tag(h.x,h.y+4,S.beasts[h.beast].name,'#fbf4e2','#3b3644',S.beasts[h.beast].name.length*8.6+20);
  const R0=S.req,want=pq.some(q=>q[2]&&(q[2]==h.n||q[2]==h.w)||q[0]=='cook1'&&k=='cuisiniere'||q[0]=='trip1'&&k=='train')||h.n&&R0&&R0.who==h.n&&(S.bag[R0.k]||0)>=R0.n;
  if(want)lab+=`<g pointer-events="none">${blob(h.x,h.y-hh-(k?56:34),17,17,7,'#e9c46a')+T(h.x,h.y-hh-(k?49:27),'!',22,'#3b3644')}</g>`});
 world.innerHTML=((p==3||p==2)&&!['home','boul','cafe','pharm','metro','orsay'].includes(S.scene)?`<rect x="-900" y="-900" width="${s.w+1800}" height="2600" fill="${p==3?'#1d2750':'#d9704a'}" opacity="${p==3?.3:.09}" pointer-events="none"/>`:'')+`<g pointer-events="none">${texts}</g>`+o+lab;
 const nw=shown!=S.scene;if(!stay)camX=null;place();renderLayer(bg,parts,nw)}
let face=1,VW=1000,VH=600;
function fit(){const r=st.getBoundingClientRect(),a=r.width/Math.max(1,r.height);VW=Math.max(480,600*a);VH=VW/a;if(VW>1240){VW=1240;VH=VW/a}}
function place(dt=0){
 const s=SC[S.scene],y=S.scene=='parc'?566:548;for(const d of world.querySelectorAll('.dot'))d.style.opacity=Math.abs(d.dataset.x-S.x)<52&&d.dataset.y>y-175?0:1;const mb=$('me');if(mb){const f=moving?1+(performance.now()/140|0)%2:0;mb.style.transform=`translate(${S.x}px,${y-(f==1?3:0)}px) scaleX(${face})`;for(let i=0;i<3;i++)mb.children[i].style.visibility=i==f?'visible':'hidden'}
 const ty=!playing?0:busy&&!pn.hidden?Math.min(290,pn.offsetHeight/st.clientHeight*VH*.72):0;shift+= (ty-shift)*(dt?Math.min(1,dt*9):1);
 const f=playing?S.x:Math.min(S.x,520);let cx=s.w<=VW?(s.w-VW)/2:Math.max(0,Math.min(s.w-VW,f-VW/2));
 camX=camX==null||!dt?cx:camX+(cx-camX)*Math.min(1,dt*7);
 const cy=(600-VH)*(VH>600?.55:.85)+shift,k=st.clientWidth/VW;st.setAttribute('viewBox',`${camX.toFixed(1)} ${cy.toFixed(1)} ${VW.toFixed(1)} ${VH.toFixed(1)}`);shell.style.transform=`scale(${k.toFixed(4)}) translate(${(-camX).toFixed(1)}px,${(-cy).toFixed(1)}px)`}
const keys={};
function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;
 if(playing&&!busy&&$('book').hidden&&sheet.hidden){let d=0;if(keys.ArrowLeft||keys.a)d=-1;if(keys.ArrowRight||keys.d)d=1;if(d){target=null;after=null}else if(target!=null){d=Math.sign(target-S.x);if(Math.abs(target-S.x)<=360*dt){S.x=target;target=null;d=0;const f=after;after=null;if(f){save();f()}}}
  if(d){S.x=Math.max(40,Math.min(SC[S.scene].w-40,S.x+d*360*dt));face=d}
  moving=!!d}
 else moving=false
 place(dt);requestAnimationFrame(tick)}
const goto=h=>{const nx=h.n&&!h.stand?h.x+(S.x<h.x?-96:96):h.stand?h.stand-70:h.x;after=()=>{if(h.n)face=h.x>S.x?1:-1;act(h)};target=Math.max(40,Math.min(SC[S.scene].w-40,nx))};
st.addEventListener('click',e=>{if(!playing||busy)return;const g=e.target.closest('.hot');if(g)return goto(hots()[g.dataset.i]);const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(st.getScreenCTM().inverse());after=null;target=Math.max(40,Math.min(SC[S.scene].w-40,p.x))});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(!sheet.hidden)return $('shx').click();if(!$('book').hidden)return closeBook();if(busy&&$('leave'))reject?.('bye')}
 if(!playing||busy||!$('book').hidden||!sheet.hidden)return;if(e.key.startsWith('Arrow'))e.preventDefault();keys[e.key]=1;
 if(e.key=='Enter'||e.key==' '||e.key=='e'){const g=document.activeElement?.closest?.('.hot');if(g){e.preventDefault();goto(hots()[g.dataset.i])}else if(document.activeElement==document.body){const h=[...hots()].sort((a,b)=>Math.abs(a.x-S.x)-Math.abs(b.x-S.x))[0];if(Math.abs(h.x-S.x)<130){e.preventDefault();goto(h)}}}});
addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>{for(const k in keys)delete keys[k]});

// notebook
function closeBook(){$('book').hidden=true;$('bBook').focus()}
$('bBook').onclick=()=>{const n=Object.keys(S.words).length,b=$('book');S.phr.forEach(p=>tr(p[0],p[1]));b.setAttribute('aria-label','单词本');b.hidden=false;b.scrollTop=0;
 b.innerHTML=`<header><h2>单词本</h2><button id="cl">回到游戏</button></header><p>已收集 ${n} / ${Object.keys(W).length}。<b class="m">蓝色是阳性</b>，<b class="f">红色是阴性</b>。绿条越多，记得越牢。点一下听发音。</p><div class="words">${Object.keys(W).sort((a,b)=>(b in S.words)-(a in S.words)).map(k=>k in S.words?`<button data-say="${esc(W[k][0])}">${icon(k)}${art(k)}<span>${W[k][1]}</span><span class="lvl">${[1,2,3].map(i=>`<i class="${S.words[k]>=i?'on':''}"></i>`).join('')}</span></button>`:`<button class="no" disabled>${icon(k)}未发现</button>`).join('')}</div><h3>去过的城市</h3><p>${S.visited.length?S.visited.map(c=>CITIES[c][0]).join('、'):'还没有出过巴黎。点“地图”坐火车。'}</p><h3>说过的话</h3>${S.phr.length?`<ul class="phr">${S.phr.map(p=>`<li><button class="say" data-say="${esc(p[0])}" aria-label="朗读">${SPK}</button><div><b lang="fr">${p[0]}</b><br>${p[1]}</div></li>`).join('')}</ul>`:'<p>跟人聊过天以后，学会的句子会记在这里。</p>'}`;$('cl').onclick=closeBook;$('cl').focus()};
$('bBag').onclick=()=>{if(busy)return;busy=true;const ks=Object.keys(S.bag).filter(k=>S.bag[k]>0&&N[k]),sd=Object.keys(S.seeds).filter(k=>S.seeds[k]>0);
 screen(`<p class="fr" lang="fr">Dans mon sac</p>${ks.length?`<p class="zh">点能吃的东西可以直接吃。</p><div class="items shop">${ks.map(k=>cell(k,'× '+S.bag[k]+(N[k][6]?' · 体力 +'+N[k][6]:''))).join('')}</div>`:'<p class="zh">包是空的。</p>'}${sd.length?'<p class="ctx">种子：'+sd.map(k=>zhW(k)+' × '+S.seeds[k]).join('，')+'</p>':''}`,'关上').then(()=>{busy=false;pn.hidden=true});
 pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(!N[k][6])return toast('这个不能直接吃。');S.bag[k]--;S.energy=Math.min(100,S.energy+N[k][6]);save();hud();busy=false;pn.hidden=true;act2('Je mange '+qf(k,1)+'.','我吃'+qz(k,1)+'。')})};
$('bVie').onclick=()=>{if(busy)return;busy=true;viePanel().catch(e=>{if(e!='bye')throw e}).finally(()=>{busy=false;pn.hidden=true;pn.innerHTML='';save();draw(1);hud()})};
$('bAsk').onclick=()=>{askTab=0;$('book').scrollTop=0;askBook()};
$('bMap').onclick=()=>{if(!busy)act({travel:1})};
$('bZh').onclick=()=>{S.zh=!S.zh;save();hud();toast(S.zh?'对话显示中文':'对话只显示法语')};

// title
function looks(){$('looks').innerHTML=LOOKS.map((l,i)=>`<button data-l="${i}" aria-pressed="${S.look==i}" aria-label="角色 ${i+1}"><svg viewBox="-50 -160 100 112">${person(l)}</svg></button>`).join('');$('looks').onclick=e=>{const b=e.target.closest('button');if(b){S.look=+b.dataset.l;looks();draw()}}}
function setLv(l){S.lv=l;S.zh=l!='B1';save();opts();if(playing)hud()}
function opts(){const seg=(id,l,v,f)=>{$(id).innerHTML=l.map(o=>`<button data-v="${o[0]}" aria-pressed="${v==o[0]}">${o[1]}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b)f(b.dataset.v)}};
 seg('level',[['A2','A2 轻松'],['B1','B1 进阶']],S.lv||'B1',setLv);seg('genre',[['f','elle（她）'],['m','il（他）']],S.g,v=>{S.g=v;save();opts()})}
function begin(){if(!S.lv)setLv('B1');$('title').hidden=true;$('hud').hidden=$('todo').hidden=false;playing=true;S.on=1;syncKid();countAsk();save();draw();hud();if(!S.tipd){S.tipd=1;save();setTimeout(()=>toast('看不懂的法语，按住半秒就能看讲解，还会收进问题本'),1200)}}
$('start').onclick=()=>{if(!S.on){S.scene='home';S.x=640}begin();speak('Bonjour !')};
$('reset').onclick=()=>{if($('sure').hidden)return $('sure').hidden=false;const l=S.look,v=S.lv,gn=S.g;S=fresh();S.look=l;S.g=gn;if(v)setLv(v);begin()};
let rz,oh=0;new ResizeObserver(()=>{fit();place();if(Math.abs(VH-oh)>6||S.scene!=shown){oh=VH;clearTimeout(rz);rz=setTimeout(()=>draw(1),120)}}).observe(st);
function boot(d){let old=d?.S;if(!old)try{old=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(old)S=migrate(old);syncKid();if(!SC[S.scene])S.scene='home';looks();fit();oh=VH;opts();
 if(S.on){$('start').textContent=`继续第 ${S.day} 天`;$('reset').hidden=false;draw()}else{S.scene='rue';S.x=430;S.t=10;draw();S.t=0;}
 if(d?.playing)begin();requestAnimationFrame(tick)}
