// Question notebook. Long-press any French text to save it and read an explanation. Everything is offline: GLOSS (gloss.js) explains
// each word, RULES explains the grammar found in the sentence.
const TR={}; // French sentence -> Chinese, filled as sentences are shown
const gg=s=>String(s).replace(/(\p{L})·e/gu,(m,a)=>a+(S.g=='f'?'e':'')).replace(/(\p{L})°e/gu,(m,a)=>a+(kid()?.g=='f'?'e':''));
const tr=(fr,zh)=>{if(fr&&zh)TR[gg(fr).trim()]=zh};
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const tok=s=>(s.replace(/[’`´]/g,"'").match(/aujourd'hui|quelqu'un|presqu'île|\p{L}+'|\p{L}+(?:-\p{L}+)*|_{3}|[.,;:!?…«»()]/gu)||[]);
// split joined pronouns and inversions unless the hyphenated word is in the glossary
const words=s=>tok(s).flatMap(w=>{const l=w.toLowerCase();if(GLOSS[l]||!l.includes('-'))return[w];return w.replace(/-t-(?=il|elle|on)/i,'-').split('-')});
const gl=w=>GLOSS[w.toLowerCase()]||null;
const TN={P:'现在时',S:'虚拟式现在时',Y:'命令式',I:'未完成过去时',C:'条件式',F:'将来时',J:'简单过去时',K:'过去分词',G:'现在分词',W:'动词原形'},PN=['','je','tu','il / elle / on','nous','vous','ils / elles'];
function morph(g){if(!g||!g[2])return'';const by={};g[2].split(',').forEach(x=>{(by[x[0]]=by[x[0]]||[]).push(x.slice(1))});
 return Object.keys(by).filter(k=>!(k=='Y'&&by.P)).map(k=>TN[k]+(/[KGW]/.test(k)?'':'（'+[...new Set(by[k])].map(n=>PN[n]||'').filter(Boolean).join('、')+'）')).join('，或')}
const ETRE='aller venir revenir devenir partir sortir entrer rentrer arriver monter descendre naître mourir rester tomber retourner passer repartir'.split(' ');
// [test on " word word " text, title, explanation]
const RULES=[
[/ (il|qu'|que) ?(ne )?faut (pas )?(absolument )?(que|qu') /,'il faut que + 虚拟式','“必须、得……”。que 后面换了主语，动词要用虚拟式：il faut que tu viennes。没有换主语就直接接动词原形：il faut partir。'],
[/ (il|qu'il) (ne )?(faut|faudra|faudrait) (?!pas que|que|qu')/,'il faut + 动词原形或名词','“必须、需要”。主语 il 是形式主语，不指人：il faut attendre 要等；il faut du temps 需要时间。'],
[/ (veux|veut|voudrais|voudrait|voulait|voulais|voulez|souhaitons|aimerais|aimerait|préfère|préférerais) (bien )?(que|qu') /,'表示愿望 + que + 虚拟式','vouloir、aimer、préférer、souhaiter 后面接 que，从句用虚拟式：je veux que tu saches。'],
[/ (content|contente|fier|fière|triste|fâché|fâchée|désolé|heureux|heureuse|hâte|peur) (que|qu') /,'情感 + que + 虚拟式','表达高兴、难过、害怕、着急等心情时，que 后面用虚拟式：je suis content que tu sois là。'],
[/ (bien|pour|avant|sans|jusqu'à ce|afin|pourvu) (que|qu') | à (moins|condition) (que|qu') /,'连词 + 虚拟式','bien que 虽然，pour que 为了，avant que 在……之前，sans que 没有……就，à moins que 除非，à condition que 只要。这些连词后面都用虚拟式。'],
[/ (j'|je|tu|il|elle|on|nous|vous|ils|elles) (ne |n' |l' |le |la |les |lui |leur |en |y |me |m' |te |t' |se |s' )*(ai|as|a|avons|avez|ont) (pas |jamais |rien |déjà |plus |bien |tout |enfin |presque |encore |failli |vraiment )*#K /,'复合过去时 passé composé','avoir 的现在时 + 过去分词，说已经完成的事：j’ai mangé 我吃了。'],
[/ (avais|avait|avions|aviez|avaient|étais|était|étaient) (pas |jamais |déjà |bien )*#K /,'愈过去时 plus-que-parfait（或过去的状态）','avoir / être 的未完成过去时 + 过去分词，表示“在过去某事之前已经发生”：le train était parti。如果过去分词像形容词一样描述状态，就只是“当时是……的”。'],
[/ (aurais|aurait|aurions|auriez|auraient|serais|serait|serions|seraient) (pas |jamais |bien |dû )*#K /,'条件式过去时','条件式的 avoir / être + 过去分词，说“本来会、本来应该”，但没有发生：j’aurais dû venir 我本该来的。'],
[/ (suis|es|est|sommes|êtes|sont) (pas |jamais |déjà |enfin |bien )*#E /,'用 être 的复合过去时','aller、venir、partir、arriver、tomber、rester 等动词用 être 作助动词，过去分词要跟主语配合：elle est partie。'],
[/ (me|m'|te|t'|se|s'|nous nous|vous vous) (suis|es|est|sommes|êtes|sont) (pas |jamais |déjà |enfin |bien )*#K /,'代动词的过去时','se lever、se tromper 这类代动词，过去时都用 être：je me suis trompé。'],
[/ (a|ont|avait|avoir) (pas |jamais )*été #K /,'被动态（过去）','été + 过去分词：“被……”。分词跟主语配合：les murs ont été construits。做动作的人用 par 引出。'],
[/ (si|s') .*(#I|avais|étais|avait|était) .*#C | #C .* (si|s') .*#I /,'si + 未完成过去时，主句用条件式','假设现在不太可能的情况：si j’avais le temps, je viendrais。si 后面绝不用条件式。'],
[/ si (on|nous) #I /,'提建议：Si on… ?','si on + 未完成过去时 + 问号，意思是“要不我们……？”：si on allait au cinéma ?'],
[/ (suis|es|est|sommes|êtes|sont|était|étais) en train (de|d') /,'être en train de + 动词原形','“正在做某事”。'],
[/ (vais|vas|va|allons|vont|vous allez) (pas |jamais |tout |être |bientôt )*#W /,'最近将来时','aller 的现在时 + 动词原形，“要、马上会”：je vais dormir 我要睡了。'],
[/ (viens|vient|venons|venez|viennent|venait) (de|d') #W /,'最近过去时','venir de + 动词原形，“刚刚做了”：il vient de partir 他刚走。'],
[/ (ai|as|a|avons|avez|ont) failli #W /,'faillir + 动词原形','“差点就……”，事情最后没有发生。'],
[/ (ne|n') ((?!pas |plus |jamais |rien |personne |tellement |parce |bien )\S+ ){1,4}(que|qu') /,'ne … que','“只、仅仅”，不是否定：il ne reste que deux moulins 只剩两座风车。注意区分普通的 ne … pas que。'],
[/ (ne|n') .* jamais /,'ne … jamais','“从不、从没”。'],[/ (ne|n') .* rien | rien (ne|n') /,'ne … rien','“什么都不、什么都没”。作主语时放句首：rien ne presse 不着急。'],
[/ (ne|n') .* plus (?!.*plus )/,'ne … plus','“不再”：je ne fume plus 我不抽烟了。'],[/ (personne) (ne|n') | (ne|n') .* personne /,'ne … personne','“没有人、谁也不”。作主语时放句首：personne ne sait。'],
[/ (en) (#G) /,'en + 现在分词','“一边……一边”或“通过……”：en écoutant 听着……。两个动作主语相同。'],
[/ dont /,'关系代词 dont','代替 de + 名词。先看动词或形容词是否带 de：parler de、être fier de、avoir besoin de，这时用 dont。'],
[/ (ce) (qui|que|qu') /,'ce qui / ce que','“……的事、所……的”。作主语用 ce qui，作宾语用 ce que：ce qui me plaît；ce que je veux。'],
[/ (c'|ce) (est|était|sont) ((?!ce |fois |parce |première )\S+ ){1,6}(qui|que|qu') /,'强调句 c’est … qui / que','把想强调的部分放在 c’est 和 qui / que 之间：c’est moi qui choisis 是我来选。动词跟被强调的词变位。'],
[/ (plus|moins) (j'|je|tu|il|elle|on|nous|vous|ils|elles|les|la|le) .* (plus|moins|___) (j'|je|tu|il|elle|on|nous|vous|ils|elles|les|la|le) /,'plus … plus …','“越……越……”：plus je lis, plus je comprends。'],
[/ (plus|moins|aussi) (?!depuis|à )\S+ (que|qu') | (meilleur|meilleure|mieux|pire) (que|qu') /,'比较级','plus … que 比……更，moins … que 不如，aussi … que 和……一样。bon 的比较级是 meilleur，bien 的是 mieux。'],
[/ (le|la|les) (plus|moins) \S+ | (le|la) (meilleur|meilleure|mieux) /,'最高级','le / la / les plus + 形容词，“最……”：la plus belle phrase。'],
[/ (depuis) /,'depuis','“从……起到现在、已经……了”。动作还在继续时，法语用现在时：je suis ici depuis un an。'],
[/ il y a (un |une |deux |trois |quatre |dix |longtemps |quelques )/,'il y a + 时间','“……以前”：il y a trois ans 三年前。如果后面不是时间，il y a 就是“有”。'],
[/ (faire|fait|fais|fera|faites) #W /,'faire + 动词原形','“让、使某人或某物做”：faire tomber 弄掉，faire fondre 使融化。'],
[/ (laisse|laisser|laissez|laissons) #W /,'laisser + 动词原形','“让、任由某人做”。'],
[/ (regarder|regarde|voir|entend|entends|écoute|sentir|sent) (le |la |les |l' |sa |son )?\S+ ?#W /,'感官动词 + 人 + 动词原形','“看见、听见某人做某事”：je l’entends chanter 我听见他唱歌。'],
[/ (l'|le|la|les) (ai|as|a|avons|avez|ont|avait|avais) (pas |jamais |déjà )*#K /,'直接宾语在前，分词要配合','le、la、les、l’ 放在 avoir 前面时，过去分词跟它们配合：ces fleurs, je les ai achetées。'],
[/ (j'|je|tu|il|elle|on|nous|vous|ils|elles) (ne |n' |me |m' |te |t' |lui |leur |l' |le |la |les )*y (?!a |avait |aura |aurait |ait |en )/,'代词 y','代替地点（à、dans、chez……）或 à + 事物：j’y vais 我去那儿；j’y pense 我在想这件事。'],
[/ (j'|je|tu|il|elle|on|nous|vous|ils|elles|ne|n'|m'|t'|s'|lui|y) en (?!train|#G)/,'代词 en','代替 de + 名词，或数量后面的名词：j’en veux deux 我要两个；je m’en occupe 这事我来管。'],
[/ (lui|leur) #[VPIFCKH]/,'代词 lui / leur','间接宾语：“对他、给她、对他们”。parler à、dire à、donner à 这类动词用它，不分男女。'],
[/ (celui|celle|ceux|celles) /,'指示代词 celui / celle','“……的那个”，避免重复名词：celui de gauche 左边那个；celui-là 那一个。'],
[/ (auquel|laquelle|lequel|lesquels|duquel) /,'复合关系代词 lequel','用在介词后面，跟前面的名词配合：la table sur laquelle…'],
[/ (à cause) (de|du|des|d') /,'à cause de','“因为”，通常用于不好的原因。好的原因用 grâce à。'],[/ grâce (à|au|aux) /,'grâce à','“多亏、因为”，用于好的原因。'],
[/ (avoir|ai|as|a|avez|avons|ont) (vraiment |besoin)*besoin (de|d') /,'avoir besoin de','“需要”。后面接名词或动词原形。'],
[/ (ai|as|a|avez|avait|ont) (tellement |très )?(envie|peur|hâte|l'impression|l' impression) (de|d') /,'avoir + 名词 + de','avoir envie de 想要，avoir peur de 害怕，avoir hâte de 迫不及待，avoir l’impression de 觉得好像。后面接动词原形。'],
[/ (m'|t'|s'|lui) en (veux|veut|vouloir|voulez) /,'en vouloir à quelqu’un','“怪某人、生某人的气”。这里的 en 是固定搭配，没有具体所指。'],
[/ sans #W /,'sans + 动词原形','“没有……就、不……地”：sans réfléchir 不假思索。'],[/ (après|sans|avant (de|d')) (avoir|être) #K /,'不定式过去时','avoir / être + 过去分词，表示先完成的动作：après avoir mangé 吃完以后。'],
[/ (avant) (de|d') /,'avant de + 动词原形','“在做……之前”。前后主语相同时用它。'],
[/ (quand|dès que|lorsque) .*#F /,'quand + 将来时','说将来的事，quand、dès que 后面用将来时，和中文不同：quand tu arriveras。'],
[/ (telle|tel|tels|telles) (que|quelle|quel) /,'tel que / tel quel','tel que：“像……那样”；tel quel：“原样、照原来的样子”。'],
[/ (comme) (si|s') /,'comme si + 未完成过去时','“好像……似的”，后面用未完成过去时。'],
[/ (tellement|si) \S+ (que|qu') /,'tellement … que','“如此……以至于……”。'],
[/ (c'|ce) est pas | (je|j'|il|elle|on|tu) \S+ pas /,'口语省略 ne','日常口语常常省掉 ne，只留 pas：c’est pas moi。写作时要写全 ce n’est pas moi。'],
[/ (est ce|est-ce) (que|qu') /,'est-ce que 提问','放在陈述句前面就变成一般疑问句，后面语序不变。'],
[/ (à ta place|à votre place|à sa place) /,'à ta place + 条件式','“我要是你，就……”，用来提建议：à ta place, je partirais。'],
[/ #S /,'虚拟式 subjonctif','这句里有虚拟式。它用在愿望、必要、情感、怀疑等词的 que 后面，表示“不是客观事实，而是态度”。'],
[/ #C /,'条件式 conditionnel','可以表示礼貌（je voudrais 我想要）、建议（tu devrais 你应该）、假设（je ferais 我会做）。'],
[/ #F /,'将来时 futur simple','动词原形（或特殊词干）+ ai、as、a、ons、ez、ont：je choisirai。常见特殊词干：ser-、aur-、ir-、fer-、viendr-、pourr-。'],
[/ #I /,'未完成过去时 imparfait','描写过去的状态、习惯或背景：il pleuvait 当时下着雨。对比复合过去时：il a plu 下过雨（一件完成的事）。'],
[/ (du|de la|de l'|des) /,'du / de la / des','可能是部分冠词“一些”（du pain 一些面包），也可能是 de + le / les 的缩合“……的”（le bruit du vent 风的声音）。'],
[/ (s'il vous plaît|s' il vous plaît|s' il te plaît) /,'s’il vous plaît','“请、劳驾”。对熟人用 s’il te plaît。']];
function explain(fr){const t=gg(fr),ws=words(t),all=[];for(const p of t.replace(/ \([^)]*\)/g,'').split(/[.!?…:]+/))if(/\p{L}/u.test(p))for(const h of rulesFor(words(p)))if(!all.some(x=>x[0]==h[0]))all.push(h);
 if(/s'il (vous|te) plaît/i.test(t.replace(/’/g,"'")))all.push(RULES.at(-1));return{ws,rules:all.slice(0,6)}}
function rulesFor(ws){ws=words(ws.join(' ').replace(/s' il (vous|te) plaît/gi,' '));const low=ws.filter(w=>/[\p{L}_]/u.test(w)).map(w=>w.toLowerCase());
 // tag line: each word followed by an optional tag alternative is tested in two versions
 const tags=low.map(w=>{const g=gl(w);if(!g||!g[2])return null;const c=[...new Set(g[2].split(',').map(x=>x[0]))];return{c,l:g[0]}});
 const base=' '+low.join(' ')+' ',hits=[];
 const line=t=>' '+low.map((w,i)=>{const x=tags[i];if(!x)return w;if(t=='E')return x.c.includes('K')&&ETRE.includes(x.l)?'#E':w;return x.c.includes(t)&&!(t=='S'&&x.c.includes('P'))&&!(t=='K'&&/^(a|est|mais|si|sous)$/.test(w))?'#'+t:w}).join(' ')+' ';
 for(const[re,t,x]of RULES){const m=re.source.match(/#([A-Z]|\[[A-Z]+\])/g)||[];let ok;
  if(!m.length)ok=re.test(base);else{const need=[...new Set(m.join('').replace(/[#\[\]]/g,''))].filter(c=>c!='V'&&c!='H');
   ok=need.length>1&&!/\[/.test(re.source)?(()=>{const mix=' '+low.map((w,i)=>{const y=tags[i];const c=y&&need.find(n=>n=='E'?0:y.c.includes(n));return c?'#'+c:w}).join(' ')+' ';return re.test(mix)})():need.some(c=>re.test(line(c)))}
  if(ok)hits.push([t,x])}
 // specific rules first; drop the general tense note when a specific one already covers it
 const has=k=>hits.some(h=>h[0].includes(k));return hits.filter(h=>!(h[0].startsWith('强调句')&&(has('最高级')||has('ce qui')))&&!(h[0].startsWith('虚拟式')&&hits.some(q=>q[0].includes('+ 虚拟式')))&&!(h[0].startsWith('条件式 ')&&(has('si +')||has('à ta place')||has('条件式过去时')))&&!(h[0].startsWith('未完成过去时 ')&&(has('愈过去时')||has('si +')||has('Si on')))&&!(h[0]=='ne … plus'&&has('plus … plus'))&&!(h[0].startsWith('du /')&&hits.length>3)&&!(h[0].startsWith('将来时')&&has('quand +'))).slice(0,5)}
// ---- long press ----
let lpT,lpP,lpBlock=0;const sheet=$('sheet');
function frAt(el,x,y){
 if(!el||!el.closest)return null;let n=el.closest('[lang=fr],.fr,.line button,.tiles button');if(!n)return null;if(n.closest('#cv,.crayons,input')||n.id=='ttl')return null;
 if(n.matches('.opts,.letter,.tiles,.line')){n=[...n.querySelectorAll('button,p')].find(b=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});if(!n)return null}
 const c=n.cloneNode(true);c.querySelectorAll('input').forEach(i=>i.replaceWith(' ___ '));let t=c.textContent.replace(/\s+/g,' ').trim();if(!/\p{L}{2}/u.test(t)||/\p{Script=Han}/u.test(t))return null;
 let w='';try{const r=document.caretPositionFromPoint?.(x,y),q=r?{n:r.offsetNode,o:r.offset}:(z=>z&&{n:z.startContainer,o:z.startOffset})(document.caretRangeFromPoint?.(x,y));if(q?.n?.nodeType==3&&n.contains(q.n)){const s=q.n.data;let a=q.o,b=q.o;while(a>0&&/[\p{L}-]/u.test(s[a-1]))a--;while(b<s.length&&/[\p{L}-]/u.test(s[b]))b++;w=s.slice(a,b)}}catch{}
 // a long passage: keep only the sentence under the finger
 if(t.length>150&&w){const ss=t.match(/[^.!?…]+[.!?…]+[»\s]*|[^.!?…]+$/g)||[t];let off=0;try{const rg=document.createRange();rg.setStart(n,0);const p=document.caretRangeFromPoint?.(x,y);if(p){rg.setEnd(p.startContainer,p.startOffset);off=rg.toString().length}}catch{}let k=0;for(const s of ss){k+=s.length;if(off<k){const full=t;t=s.trim();if(TR[full])TR[t]=TR[t]||'（全文）'+TR[full];break}}}
 if(!TR[t]){const z=n.nextElementSibling;if(z?.matches('.zh,.ctx')&&!z.querySelector('button')&&/\p{Script=Han}/u.test(z.textContent))TR[t]=z.textContent.trim()}
 return{t,w}}
const lpEnd=()=>{clearTimeout(lpT);lpT=0;document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))};
document.addEventListener('pointerdown',e=>{if(e.button||!playing&&$('book').hidden)return;lpEnd();const el=e.target;if(!frAt(el,e.clientX,e.clientY))return;lpP=[e.clientX,e.clientY];const n=el.closest('button,[lang=fr],.fr');n?.classList.add('held');
 lpT=setTimeout(()=>{const f=frAt(el,...lpP);lpEnd();if(f){lpBlock=Date.now()+900;navigator.vibrate?.(15);openAsk(f.t,f.w)}},480)},true);
document.addEventListener('pointermove',e=>{if(lpT&&Math.hypot(e.clientX-lpP[0],e.clientY-lpP[1])>10)lpEnd()},true);
for(const v of['pointerup','pointercancel','scroll'])document.addEventListener(v,()=>{if(v=='pointerup'&&lpBlock)lpBlock=Date.now()+350;lpEnd()},true);
document.addEventListener('click',e=>{if(Date.now()<lpBlock){e.preventDefault();e.stopPropagation();lpBlock=0}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('[lang=fr],.fr,#sheet'))e.preventDefault()});
const zhOf=t=>TR[t]||TR[t.replace(/[.!?…]+$/,'')]||TR[t+'.']||S.phr.find(p=>p[0]==t)?.[1]||Object.values(W).find(w=>w[0]==t)?.[1]||'';
const pretty=l=>l.replace(/^s' ?/,"s'");
function wordCard(w){const g=gl(w);if(!g)return`<p><b lang="fr">${esc(w)}</b> 词典里还没有这个词。可以点“复制问题”去问老师。</p>`;const m=morph(g),own=g[0]&&g[0]!=w.toLowerCase();return`<p><b lang="fr">${esc(w)}</b>${own?`，原形 <b lang="fr">${esc(pretty(g[0]))}</b>`:''}：${g[1]}${m?`<br><small>${m}</small>`:''}</p>`}
function openAsk(t,w,from){
 let q=S.ask.find(x=>x.f==t);const isNew=!q;if(isNew){q={f:t,z:zhOf(t),d:S.day,ok:0,n:'',w:w||''};S.ask.unshift(q);if(S.ask.length>200)S.ask.pop()}else if(w)q.w=w;if(!q.z)q.z=zhOf(t);save();countAsk();
 const x=explain(t),focus0=document.activeElement;let sel=w&&x.ws.find(v=>v.toLowerCase()==w.toLowerCase())||'';
 const kws=[...new Set(x.ws.filter(v=>/\p{L}{2}/u.test(v)))].filter(v=>{const g=gl(v);return g&&!g[3]});
 sheet.hidden=false;sheet.innerHTML=`<div class="in" role="dialog" aria-label="讲解"><header><b>${isNew?'已加入问题本':'问题本里的句子'}</b><button id="shx" class="x">关上</button></header>
  <p class="fr wd" lang="fr">${x.ws.map(v=>/[\p{L}]/u.test(v)?`<button data-w="${esc(v)}">${esc(v)}</button>`:`<span>${esc(v)}</span>`).join('')}</p><div id="wc" aria-live="polite"></div>
  ${q.z?`<p class="ctx">${q.z}</p>`:''}<div class="row">${spk(t.replace('___','…'))}</div>
  ${x.rules.length?`<h3>语法</h3>${x.rules.map(r=>`<p class="rule"><b>${r[0]}</b><br>${r[1]}</p>`).join('')}`:''}
  ${kws.length?`<h3>单词</h3><ul class="gl">${kws.slice(0,30).map(v=>`<li>${wordCard(v)}</li>`).join('')}</ul>`:''}
  <h3>我的疑问</h3><textarea id="qn" rows="2" placeholder="还有哪里不明白？写在这儿，方便以后问人。">${esc(q.n)}</textarea>
  <div class="row"><button id="qok" class="go">${q.ok?'还是不懂':'我懂了'}</button><button id="qcp">复制问题</button><button id="qrm">移出问题本</button></div></div>`;sheet.scrollTop=0;
 const pickW=v=>{sel=v;sheet.querySelectorAll('.wd button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w==v));$('wc').innerHTML=v?`<div class="tip">${wordCard(v)}</div>`:'<p class="zh">点句子里的单词，看它的意思和变位。</p>'};pickW(sel);
 const close=()=>{sheet.hidden=true;sheet.innerHTML='';if(!$('book').hidden&&from=='book')askBook();else if(focus0?.isConnected)focus0.focus({preventScroll:true})};
 sheet.onclick=e=>{const b=e.target.closest('.wd button');if(b){pickW(b.dataset.w);speak(b.dataset.w.replace(/'$/,''))}else if(e.target==sheet)close()};
 $('shx').onclick=close;$('qn').onchange=$('qn').oninput=()=>{q.n=$('qn').value.slice(0,300);save()};
 $('qok').onclick=()=>{q.ok=q.ok?0:1;save();countAsk();toast(q.ok?'标记为已经懂了':'放回待解决');close()};
 $('qrm').onclick=()=>{S.ask=S.ask.filter(y=>y!=q);save();countAsk();close()};
 $('qcp').onclick=async()=>{const m=`我在学法语（${S.lv||'B1'}），请用中文讲解这句话：\n${t}\n${q.z?'大意：'+q.z+'\n':''}${sel?'我不懂的词：'+sel+'\n':''}${q.n?'我的疑问：'+q.n+'\n':''}`;try{await navigator.clipboard.writeText(m);toast('复制好了，可以贴给老师或朋友')}catch{$('qn').value=m;$('qn').select();toast('没能自动复制，请在框里手动复制')}};
 $('shx').focus({preventScroll:true})}
function countAsk(){$('acnt').textContent=S.ask.filter(q=>!q.ok).length}
let askTab=0;
function askBook(){const b=$('book'),l=S.ask.filter(q=>!!q.ok==!!askTab),o=S.ask.filter(q=>!q.ok).length;b.hidden=false;b.setAttribute('aria-label','问题本');
 b.innerHTML=`<header><h2>问题本</h2><button id="cl">回到游戏</button></header><p>对话、菜单、信件里看不懂的法语，按住半秒就会收进来，并给出讲解。点一条再看一遍。</p><div class="seg"><button data-t="0" aria-pressed="${!askTab}">还不懂 ${o}</button><button data-t="1" aria-pressed="${!!askTab}">已经懂了 ${S.ask.length-o}</button></div>
 <form id="af" class="row"><input id="ain" lang="fr" maxlength="200" placeholder="也可以自己输入一句法语" aria-label="输入法语" autocapitalize="none"><button>讲解</button></form>
 ${l.length?`<ul class="asks">${l.map(q=>`<li><button data-q="${S.ask.indexOf(q)}"><b lang="fr">${esc(q.f)}</b>${q.w?` <small>不懂：<span lang="fr">${esc(q.w)}</span></small>`:''}<br><span>${q.z||'没有译文，点开看逐词讲解'}</span>${q.n?`<br><small>我的疑问：${esc(q.n)}</small>`:''}</button></li>`).join('')}</ul>`:`<p class="ctx">${askTab?'还没有标记为“懂了”的句子。':'现在没有问题。'}</p>`}`;
 $('cl').onclick=()=>{b.hidden=true;$('bAsk').focus()};b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{askTab=+x.dataset.t;askBook()});b.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{const q=S.ask[x.dataset.q];openAsk(q.f,q.w,'book')});
 $('af').onsubmit=e=>{e.preventDefault();const t=$('ain').value.trim();if(/\p{L}/u.test(t))openAsk(t,'','book')}}
