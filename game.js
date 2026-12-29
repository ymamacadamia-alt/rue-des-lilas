const $=i=>document.getElementById(i),KEY='rue-des-lilas-1';
const fresh=()=>({look:0,scene:'home',x:640,day:1,q:0,money:2500,energy:80,words:{},phr:[],bag:{},zh:true,won:0,on:0});
let S=fresh(),target=null,after=null,busy=false,moving=false,reject=null,cur=null,playing=false,last=0,camX=0,shift=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const isDone=id=>{const p=planFor(S.day),i=p.findIndex(q=>q[0]==id);return i>=0&&S.q>i};
const quest=()=>planFor(S.day)[S.q];
const phase=()=>{const q=quest();if(!q||q[0]=='sleep')return 3;const p=S.q/(planFor(S.day).length-1);return p==0?0:p<.6?1:2};

// voice
let voice=null;
const pick=()=>{try{const v=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));voice=v.find(v=>/fr.FR/i.test(v.lang)&&/google|amélie|audrey|thomas|natural|denise/i.test(v.name))||v.find(v=>/fr.FR/i.test(v.lang))||v[0]||null}catch{}};
pick();try{speechSynthesis.addEventListener('voiceschanged',pick)}catch{}
function speak(t,slow){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(voice)u.voice=voice;u.rate=slow?.55:.9;speechSynthesis.speak(u)}catch{}}
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const spk=t=>`<button class="say" data-say="${esc(t)}" aria-label="朗读">${SPK}</button><button class="say" data-say="${esc(t)}" data-slow="1">慢速</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say,b.dataset.slow)});

// panel
const pn=$('panel');
function show(html,who,x=true){pn.hidden=false;pn.scrollTop=0;pn.innerHTML=`<div class="top">${who?`<span class="who" lang="fr">${CAST[who].name}</span>`:''}${x?'<button class="x" id="leave">离开</button>':''}</div>`+html;if(x)$('leave').onclick=()=>reject?.('bye')}
const wait=f=>new Promise((ok,no)=>{reject=no;f(ok)});
const zhP=z=>`<p class="zh">${S.zh?z:'<button class="say" onclick="this.parentNode.textContent=this.dataset.z" data-z="'+esc(z)+'">看中文</button>'}</p>`;
async function say(who,fr,zh){show(`<p class="fr" lang="fr">${fr}</p>${zhP(zh)}<div class="row"><button class="go" id="next">继续</button>${spk(fr)}</div>`,who);speak(fr);await wait(ok=>{$('next').onclick=ok;$('next').focus({preventScroll:true})})}
function phrase(fr,zh){if(!S.phr.some(p=>p[0]==fr)){S.phr.push([fr,zh]);save()}}
async function screen(html,...btn){show(html+'<div class="row">'+btn.map((b,i)=>`<button class="${i?'':'go'}" data-b="${i}">${b}</button>`).join('')+'</div>',null,false);return wait(ok=>pn.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>ok(+b.dataset.b)))}
async function ask(who,ctx,right,zh,wrong,reply){
 show(`<p class="ctx">${ctx}</p><div class="opts" lang="fr">${shuf([[right,''],...wrong]).map(o=>`<button data-t="${esc(o[1])}">${o[0]}</button>`).join('')}</div><div id="fb"></div>`,who);cur=right;
 await wait(ok=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{
  if(b.dataset.t){b.className='bad';b.disabled=true;$('fb').innerHTML=`<p class="tip">${b.dataset.t}</p>`;speak('Pardon ?');$('fb').scrollIntoView({block:'nearest'})}
  else{b.className='good';pn.querySelectorAll('.opts button').forEach(x=>x.disabled=true);speak(right);phrase(right,zh);$('fb').innerHTML=`<p class="tip">${zh}</p><div class="row" style="margin-top:10px"><button class="go" id="next">继续</button>${spk(right)}</div>`;$('next').onclick=ok;$('next').focus();$('next').scrollIntoView({block:'nearest'})}}));
 if(reply)await say(who,reply,{'Bonjour !':'您好！'}[reply]||REPLY[reply]||'')}
const REPLY={'À demain !':'明天见！','Bonjour ! Alors, une baguette ?':'您好！那么，来根法棍？','Super ! On peut se tutoyer. Moi, c’est Léa.':'太好了！我们可以互称“你”。我叫 Léa。','Venez prendre un café un jour !':'改天来喝杯咖啡吧！','Bisous !':'亲亲！（朋友间短信常用的结尾）','Ça va super bien, et toi ?':'我好极了，你呢？','Bonjour ! Qu’est-ce que je vous sers ?':'您好！给您拿点什么？','Bonjour ! Vous désirez ?':'您好！您想要什么？'};
async function build(ctx,fr,extra,zh){
 const ans=fr.replace(/,/g,'').split(' '),tiles=shuf([...ans,...extra]);let got=[];cur=ans;
 show(`<p class="ctx">${ctx}</p><p class="zh">按顺序点单词，拼成一句法语。有几个词用不上。</p><div class="line" id="ln" lang="fr"></div><div class="tiles" lang="fr">${tiles.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('')}</div><div id="fb"><div class="row"><button class="go" id="chk">说出来</button><button id="hint">提示下一个词</button></div></div><p class="tip" id="tip" hidden></p>`,quest()&&hereNpc||'me');
 const draw=()=>{$('ln').innerHTML=got.map((i,n)=>`<button data-n="${n}">${tiles[i]}</button>`).join('');pn.querySelectorAll('.tiles button').forEach((b,i)=>b.disabled=got.includes(i))};
 const good=()=>{let n=0;while(n<got.length&&tiles[got[n]]==ans[n])n++;return n};
 await wait(ok=>{pn.querySelector('.tiles').onclick=e=>{const b=e.target.closest('button');if(b){got.push(+b.dataset.i);draw()}};
  $('ln').onclick=e=>{const b=e.target.closest('button');if(b){got.splice(+b.dataset.n,1);draw()}};
  $('hint').onclick=()=>{got=got.slice(0,good());if(got.length<ans.length){got.push(tiles.findIndex((t,i)=>t==ans[got.length]&&!got.includes(i)))}draw()};
  $('chk').onclick=()=>{const n=good();if(n==ans.length&&got.length==n){speak(fr);phrase(fr+'.',zh);$('ln').className='line good';$('ln').onclick=pn.querySelector('.tiles').onclick=null;$('tip').hidden=false;$('tip').textContent=zh;$('fb').innerHTML=`<div class="row"><button class="go" id="next">继续</button>${spk(fr)}</div>`;$('next').onclick=ok;$('next').focus()}
   else{speak('Pardon ?');$('tip').hidden=false;$('tip').textContent=n?`前 ${n} 个词对了，后面再想想。`:'第一个词就不对，换一个试试。'}}})}
async function pay(who,c){
 let t=0;cur=c;const fr='Ça fait '+priceFr(c)+", s'il vous plaît.",cs=[500,200,100,50,20,10];
 show(`<p class="fr" lang="fr">${fr}</p><p class="zh">听价格，点硬币凑出正好的金额。</p><div class="coins">${cs.map(v=>`<button data-v="${v}" class="${v==500?'n':v<100?'c':''}">${v>=100?v/100+' €':v+' c'}</button>`).join('')}</div><div class="row"><span class="total" id="tot">0,00 €</span><button class="go" id="give">付钱</button><button id="clr">拿回来</button>${spk(fr)}</div><p class="tip" id="tip" hidden></p>`,who);speak(fr);
 let miss=0;await wait(ok=>{pn.querySelectorAll('.coins button').forEach(b=>b.onclick=()=>{t+=+b.dataset.v;$('tot').textContent=euro(t)});$('clr').onclick=()=>{t=0;$('tot').textContent=euro(0)};
  $('give').onclick=()=>{if(t==c)return ok();miss++;$('tip').hidden=false;$('tip').textContent=(t<c?'还不够。':'给多了。')+(miss>1?'价格是 '+euro(c)+'。':'再听一遍价格。');speak(fr)}});
 S.money=Math.max(0,S.money-c);save();hud()}
async function order(ks,i){
 const fr=shuf(['Bonjour ! ','Bonjour, je voudrais ','Pour moi, '])[0]+joinFr(ks.map(k=>qf(...k)))+", s'il vous plaît.",f=fr.replace(/! (.)/,(m,a)=>'! '+a.toUpperCase());let c={},first=true;cur=ks;
 const its=['cafe','the','jus','eau','croissant','gateau'];
 show(`<p class="ctx">第 ${i} 位客人，共 4 位。听他点了什么，放进托盘。</p><div class="row">${spk(f)}<button class="say" id="txt">看文字</button></div><p class="fr" lang="fr" id="ot" hidden>${f}</p><div class="items">${its.map(k=>`<button data-k="${k}" aria-label="${N[k][4]}">${icon(k)}<em hidden></em></button>`).join('')}</div><div class="row"><button class="go" id="serve">上菜</button><button id="clr">清空托盘</button></div><p class="tip" id="tip" hidden></p>`,'client');speak(f);
 const dr=()=>pn.querySelectorAll('.items button').forEach(b=>{const e=b.querySelector('em'),n=c[b.dataset.k];e.hidden=!n;e.textContent=n||''});
 await wait(ok=>{$('txt').onclick=()=>$('ot').hidden=false;$('clr').onclick=()=>{c={};dr()};pn.querySelectorAll('.items button').forEach(b=>b.onclick=()=>{c[b.dataset.k]=(c[b.dataset.k]||0)+1;dr()});
  $('serve').onclick=()=>{if(its.every(k=>(c[k]||0)==(ks.find(x=>x[0]==k)?.[1]||0))){speak('Merci !');ks.forEach(k=>learnQuiet(k[0]));return ok()}first=false;$('ot').hidden=false;$('tip').hidden=false;$('tip').textContent='“Euh… ce n’est pas ça.” 客人说不对。对照文字再看看数量和种类。';speak('Euh… ce n\'est pas ça.')}});
 return first}
const art=(k)=>`<b class="${W[k][3]}" lang="fr">${W[k][0]}</b>`;
function learnQuiet(k){if(!(k in S.words)){S.words[k]=0;save();hud()}}
async function word(k){
 const w=W[k],n=!(k in S.words);if(n){S.words[k]=0;save()}
 const act={lit:'睡觉，结束这一天',frigo:'找点吃的',train:'上车'}[k];
 show(`<div class="card">${icon(k)}<div><p class="fr ${w[3]}" lang="fr">${w[0]}</p><p class="ipa">[${w[2]}] ${w[3]=='m'?'阳性':'阴性'}</p><p class="ctx">${w[1]}</p></div></div><p class="ctx" lang="fr" style="margin-top:12px">${w[4]}</p>${zhP(w[5])}<div class="row"><button class="go" id="next">${n?'贴上标签':'好'}</button>${act?`<button id="act">${act}</button>`:''}${spk(w[0]+'. '+w[4])}</div>`,null);speak(w[0]);hud();
 return wait(ok=>{$('next').onclick=()=>ok(0);if(act)$('act').onclick=()=>ok(1);$('next').focus({preventScroll:true})})}
async function eat(){const f=Object.keys(S.bag).filter(k=>S.bag[k]>0&&N[k][6]);
 if(!f.length)return screen('<p class="fr" lang="fr">Le frigo est vide.</p><p class="zh">冰箱是空的。去面包店或市场买点吃的。</p>','好');
 const i=await screen('<p class="fr" lang="fr">J’ai faim ! Je mange…</p><p class="zh">我饿了！我要吃……</p>',...f.map(k=>`<span lang="fr">${qf(k,1)}</span>（剩 ${S.bag[k]}）`),'不吃了');
 if(f[i]){S.bag[f[i]]--;S.energy=Math.min(100,S.energy+N[f[i]][6]);save();hud();toast('Miam ! 体力恢复了')}}
async function night(){
 const all=shuf(Object.keys(S.words)).sort((a,b)=>S.words[a]-S.words[b]).slice(0,5);let ok=0;
 for(let i=0;i<all.length;i++){const k=all[i],listen=i%2,o=shuf([k,...shuf(Object.keys(W).filter(x=>x!=k)).slice(0,3)]);cur=W[k][0];
  show(`<p class="ctx">睡前复习 ${i+1} / ${all.length}：${listen?'听到的是哪一个？':'这个用法语怎么说？'}</p>${listen?`<div class="row" style="margin-bottom:10px">${spk(W[k][0])}<button class="say" id="txt">看文字</button> <b id="ot" lang="fr" hidden>${W[k][0]}</b></div>`:`<div class="card" style="margin-bottom:10px">${icon(k)}<p class="fr">${W[k][1]}</p></div>`}<div class="opts">${o.map(x=>`<button data-k="${x}">${listen?W[x][1]:`<span lang="fr">${W[x][0]}</span>`}</button>`).join('')}</div><div id="fb"></div>`,null,false);
  if(listen){speak(W[k][0]);$('txt').onclick=()=>$('ot').hidden=false}
  await wait(done=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const g=b.dataset.k==k;if(g)ok++;S.words[k]=g?Math.min(3,S.words[k]+1):0;pn.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.k==k)x.className='good'});if(!g)b.className='bad';speak(W[k][0]);$('fb').innerHTML=`<p class="tip">${art(k)} ${W[k][1]}。${W[k][4]}</p><button class="go" id="next" style="margin-top:10px">继续</button>`;$('next').onclick=done;$('next').focus();$('next').scrollIntoView({block:'nearest'})}))}
 S.day++;S.q=0;S.energy=Math.min(100,S.energy+50);S.x=250;save();draw();hud();
 await screen(`<p class="fr" lang="fr">Bonne nuit ! … Bonjour !</p><p class="ctx">复习答对 ${ok} / ${all.length}。新的一天：${DAYS[(S.day-1)%7]}，第 ${S.day} 天。</p>`,'起床')}

// flow
let hereNpc=null;
function advance(){S.q++;save();hud();draw();const q=quest();if(q)toast('完成！接下来：'+q[1])}
async function act(h){
 if(busy)return;busy=true;$('toast').classList.remove('on');hereNpc=h.n||null;fit();
 try{const q=quest();
  if(h.to){if((OPEN[h.to]||0)>S.day)toast(`Fermé ! 还没开门，第 ${OPEN[h.to]} 天再来。`);else go(h.to,h.at)}
  else if(h.n){if(q&&q[2]==h.n){await Q[q[0]]();advance()}else if(CHAT[h.n])await CHAT[h.n]()}
  else if(h.w=='telephone'&&q[2]=='telephone'){learnQuiet('telephone');hereNpc='telephone';await Q.sms();advance()}
  else{const r=await word(h.w);
   if(q[0]=='notes'&&SC.home.hot.filter(x=>x.w in S.words).length>=4)advance();
   if(r&&h.act=='eat')await eat();
   if(r&&h.act=='sleep'){if(quest()[0]=='sleep')await night();else toast('还不能睡，今天的事没做完。')}
   if(r&&h.act=='ride'){if(S.day<5)toast('先不坐。第 5 天要去铁塔。');else if(S.day==5&&!['ride','picnic','sleep'].includes(quest()[0]))toast('野餐的东西还没买齐。');else{go('parc',200);if(quest()[0]=='ride')advance()}}}
 }catch(e){if(e!='bye')throw e}
 finally{busy=false;reject=null;pn.hidden=true;try{pn.innerHTML=''}catch{}draw();hud()}}
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2600)}
function go(s,x){S.scene=s;S.x=x??SC[s].start;target=null;save();draw();hud();camX=null}
function hud(){
 $('place').textContent=SC[S.scene].fr;$('when').textContent=DAYS[(S.day-1)%7]+', '+['8 h','12 h','17 h','21 h'][phase()];
 $('money').textContent=euro(S.money);$('energy').firstChild.style.width=S.energy+'%';$('cnt').textContent=Object.keys(S.words).length;$('bZh').setAttribute('aria-pressed',S.zh);
 const p=planFor(S.day);$('todo').innerHTML='<ul>'+p.map((q,i)=>i>S.q+1?'':`<li class="${i<S.q?'done':i==S.q?'now':'later'}">${q[1]}${q[0]=='notes'&&i==S.q?`（${Math.min(4,SC.home.hot.filter(x=>x.w in S.words).length)}/4）`:''}</li>`).join('')+'</ul>'}

// stage
const st=$('stage'),world=$('world'),me=$('me');
const size=h=>{if(h.n)return[70,190];if(h.to)return[h.wd,h.hg];const s=h.s||1;return h.crate?[104,90]:[A[h.w][0]*s,A[h.w][1]*s]};
function draw(){
 const s=SC[S.scene],p=phase(),q=quest();let o=s.bg(p),lab='';
 s.hot.forEach((h,i)=>{const[w,hh]=size(h),k=h.w;let a;
  if(h.n){a=G(h.x,h.y,1,person(CAST[h.n]))}
  else if(h.to)a=G(h.x,h.y,1,h.art||(h.door?R(-50,-220,100,220,'#7a4a2c',4)+R(-40,-208,80,130,'#bfe0e8',3)+R(-40,-68,80,56,'#94603d',3)+C(38,-90,5,'#f7c61d'):''));
  else a=h.crate?crate(h.x,k):G(h.x,h.y,h.s||1,A[k][2]);
  const hit=Math.max(w,56),hv=Math.max(h.h||hh,56),ty=h.crate?h.y-58:h.y-hh;
  o+=(h.pre||'')+`<g class="hot" data-i="${i}" tabindex="0" role="button" aria-label="${h.n?CAST[h.n].name:h.to?'去 '+h.fr:W[k][1]}"><g class="art">${a}</g><rect class="hit" x="${h.x-hit/2}" y="${h.y-(h.h||hh)/2-hv/2-(h.h?hh-h.h:0)*0}" width="${hit}" height="${hv}" fill="transparent"/></g>`;
  if(k&&k in S.words){const L=W[k][0],tw=L.length*8.6+18;lab+=`<g pointer-events="none">${R(h.x-tw/2,ty-30,tw,25,'#ffe27a',2)+R(h.x-tw/2,ty-9,tw,4,'#e5bf3f')+T(h.x,ty-12,L,16,W[k][3]=='m'?'#1755b5':'#a81f3f')}</g>`}
  else if(k)lab+=`<g pointer-events="none">${C(h.x,ty-14,9,'#fff')+C(h.x,ty-14,5.5,'#d93a26')}</g>`;
  if(h.to&&h.to!='x'){const shut=(OPEN[h.to]||0)>S.day,L=shut?'Fermé':h.fr,tw=L.length*9+22;if(h.fr!='Marché'&&h.fr!='Métro'||shut)lab+=`<g pointer-events="none">${R(h.x-tw/2,h.y-hh+16,tw,26,shut?'#5d6273':'#17468f',4)+T(h.x,h.y-hh+35,L,16,'#fff')}</g>`}
  if(q&&(q[2]&&(q[2]==h.n||q[2]==h.w)||q[0]=='sleep'&&k=='lit'||q[0]=='ride'&&k=='train'))lab+=`<g pointer-events="none">${P(`M${h.x-15} ${h.y-hh-(k?66:44)}h30l-15 24Z`,'#d93a26','#fff',4)}</g>`;
 });
 world.innerHTML=o+lab+((p==3||p==2)&&['rue','marche','parc'].includes(S.scene)?`<rect x="-900" y="-900" width="${s.w+1800}" height="2600" fill="${p==3?'#1a2358':'#e0703a'}" opacity="${p==3?.34:.1}" pointer-events="none"/>`:'');
 me.innerHTML=`<g id="spr">${person(LOOKS[S.look])}</g>`;camX=null;place()}
let face=1,VW=1000,VH=600;
function fit(){const r=st.getBoundingClientRect(),a=r.width/Math.max(1,r.height);VW=Math.max(480,600*a);VH=VW/a;if(VW>1240){VW=1240;VH=VW/a}}
function place(dt=0){
 const s=SC[S.scene],y=S.scene=='parc'?566:548;me.setAttribute('transform',`translate(${S.x} ${y}) scale(${face*1.06} 1.06)`);
 const ty=!playing?0:busy&&!pn.hidden?Math.min(300,pn.offsetHeight/st.clientHeight*VH*.72):0;shift+= (ty-shift)*(dt?Math.min(1,dt*9):1);
 const f=playing?S.x:Math.min(S.x,520);let cx=s.w<=VW?(s.w-VW)/2:Math.max(0,Math.min(s.w-VW,f-VW/2));
 camX=camX==null||!dt?cx:camX+(cx-camX)*Math.min(1,dt*7);
 st.setAttribute('viewBox',`${camX.toFixed(1)} ${((600-VH)*(VH>600?.55:.85)+shift).toFixed(1)} ${VW.toFixed(1)} ${VH.toFixed(1)}`)}
const keys={};
function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;
 if(playing&&!busy&&$('book').hidden){let d=0;if(keys.ArrowLeft||keys.a)d=-1;if(keys.ArrowRight||keys.d)d=1;if(d){target=null;after=null}else if(target!=null){d=Math.sign(target-S.x);if(Math.abs(target-S.x)<=360*dt){S.x=target;target=null;d=0;const f=after;after=null;if(f){save();f()}}}
  if(d){S.x=Math.max(40,Math.min(SC[S.scene].w-40,S.x+d*360*dt));face=d}
  if(!!d!=moving){moving=!!d;$('spr')?.classList.toggle('walk',moving)}}
 else if(moving){moving=false;$('spr')?.classList.remove('walk')}
 place(dt);requestAnimationFrame(tick)}
const goto=h=>{const nx=h.n&&!h.stand?h.x+(S.x<h.x?-84:84):h.stand?h.stand-70:h.x;after=()=>{if(h.n)face=h.x>S.x?1:-1;act(h)};target=Math.max(40,Math.min(SC[S.scene].w-40,nx))};
st.addEventListener('click',e=>{if(!playing||busy)return;const g=e.target.closest('.hot');if(g)return goto(SC[S.scene].hot[g.dataset.i]);const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(st.getScreenCTM().inverse());after=null;target=Math.max(40,Math.min(SC[S.scene].w-40,p.x))});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(!$('book').hidden)return closeBook();if(busy&&$('leave'))reject?.('bye')}
 if(!playing||busy||!$('book').hidden)return;if(e.key.startsWith('Arrow'))e.preventDefault();keys[e.key]=1;
 if(e.key=='Enter'||e.key==' '||e.key=='e'){const g=document.activeElement?.closest?.('.hot');if(g){e.preventDefault();goto(SC[S.scene].hot[g.dataset.i])}else if(document.activeElement==document.body){const h=[...SC[S.scene].hot].sort((a,b)=>Math.abs(a.x-S.x)-Math.abs(b.x-S.x))[0];if(Math.abs(h.x-S.x)<130){e.preventDefault();goto(h)}}}});
addEventListener('keyup',e=>delete keys[e.key]);addEventListener('blur',()=>{for(const k in keys)delete keys[k]});

// notebook
function closeBook(){$('book').hidden=true;$('bBook').focus()}
$('bBook').onclick=()=>{const n=Object.keys(S.words).length,b=$('book');b.hidden=false;b.scrollTop=0;
 b.innerHTML=`<header><h2>单词本</h2><button id="cl">回到游戏</button></header><p>已收集 ${n} / ${Object.keys(W).length}。<b class="m">蓝色是阳性</b>，<b class="f">红色是阴性</b>。绿条越多，记得越牢。点一下听发音。</p><div class="words">${Object.keys(W).sort((a,b)=>(b in S.words)-(a in S.words)).map(k=>k in S.words?`<button data-say="${esc(W[k][0])}">${icon(k)}${art(k)}<span>${W[k][1]}</span><span class="lvl">${[1,2,3].map(i=>`<i class="${S.words[k]>=i?'on':''}"></i>`).join('')}</span></button>`:`<button class="no" disabled>${icon(k)}未发现</button>`).join('')}</div><h3>说过的话</h3>${S.phr.length?`<ul class="phr">${S.phr.map(p=>`<li><button class="say" data-say="${esc(p[0])}" aria-label="朗读">${SPK}</button><div><b lang="fr">${p[0]}</b><br>${p[1]}</div></li>`).join('')}</ul>`:'<p>跟人聊过天以后，学会的句子会记在这里。</p>'}`;$('cl').onclick=closeBook;$('cl').focus()};
$('bZh').onclick=()=>{S.zh=!S.zh;save();hud();toast(S.zh?'对话显示中文':'对话只显示法语')};

// title
function looks(){$('looks').innerHTML=LOOKS.map((l,i)=>`<button data-l="${i}" aria-pressed="${S.look==i}" aria-label="角色 ${i+1}"><svg viewBox="-42 -200 84 110">${person(l)}</svg></button>`).join('');$('looks').onclick=e=>{const b=e.target.closest('button');if(b){S.look=+b.dataset.l;looks();draw()}}}
function begin(){$('title').hidden=true;$('hud').hidden=$('todo').hidden=false;playing=true;S.on=1;save();draw();hud()}
$('start').onclick=()=>{if(!S.on){S.scene='home';S.x=640}begin();speak('Bonjour !')};
$('reset').onclick=()=>{if($('sure').hidden)return $('sure').hidden=false;const l=S.look;S=fresh();S.look=l;begin()};
new ResizeObserver(()=>{fit();place()}).observe(st);
function boot(d){let old=d?.S;if(!old)try{old=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(old)S={...fresh(),...old};if(!SC[S.scene])S.scene='home';looks();fit();
 if(S.on){$('start').textContent=`继续第 ${S.day} 天`;$('reset').hidden=false;draw()}else{S.scene='rue';S.x=430;draw();}
 if(d?.playing)begin();requestAnimationFrame(tick)}
window.claude?.hot?.snapshot?.(()=>({S,playing}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data??{});
