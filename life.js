// Everyday systems: shops, selling, farm, animals, cooking, travel, requests.
const STOCK={karim:['baguette','croissant','painchoc','tarte','farine'],nadia:['pomme','tomate','carotte','citron','oignon','pdt','courgette','aubergine','salade','fraise','oeuf','beurre','lait','creme','lardons','fromage','poisson','fleur'],
 odile:['pomme','lardons','creme','oignon','farine'],leon:['salade','lardons','oeuf','baguette','fromage'],mina:['olive','tomate','courgette','aubergine','oignon','citron','oeuf'],margaux:['raisin','lait','beurre','farine','oeuf','poisson']};
// crop: [days to ripen, seed price in cents, harvest size]
const CROPS={salade:[2,40,2],carotte:[2,30,3],fleur:[2,150,1],oignon:[2,30,3],tomate:[3,50,4],pdt:[3,30,4],courgette:[3,50,3],fraise:[3,120,2],aubergine:[4,60,3]};
const TREES={pecher:['peche',900],pommier:['pomme',800],cerisier:['cerise',1200],poirier:['poire',800]};
const BEASTS={poule:['oeuf',1200,['Paulette','Cocotte','Ginette']],lapin:[null,1000,['Noisette','Pompon','Biscuit']],canard:['oeuf',1200,['Plouf','Donatien','Colvert']],mouton:['laine',2800,['Flocon','Nuage','Bouclette']],chevre:['lait',3000,['Blanchette','Clochette','Margot']],ane:[null,4000,['Cadichon','Marcel','Gribouille']]};
const un=k=>W[k][3]=='m'?'un':'une',bare=k=>W[k][0].replace(/^(le |la |les |l')/,'');
const pl={salade:'salades',carotte:'carottes',fleur:'fleurs',oignon:'oignons',tomate:'tomates',pdt:'pommes de terre',courgette:'courgettes',fraise:'fraises',aubergine:'aubergines'};
const zhW=k=>k=='fleur'?'花':W[k][1].split('；')[0];
// recipe: need, steps [French, Chinese, verb, ingredient(s)]
const V={couper:'切',eplucher:'削皮',laver:'洗',battre:'打散',melanger:'搅拌',fondre:'化开',revenir:'煎炒',cuire:'煮',verser:'倒入',ajouter:'加入',etaler:'擀开、铺开',raper:'擦碎',four:'放进烤箱',chauffer:'加热'};
const RECIPES={
omelette:{need:{oeuf:3,beurre:1},steps:[['Battez les œufs.','把鸡蛋打散。','battre','oeuf'],['Faites fondre le beurre dans la poêle.','在平底锅里化开黄油。','fondre','beurre'],['Versez les œufs dans la poêle.','把蛋液倒进锅里。','verser','oeuf']]},
crepes:{need:{farine:1,oeuf:2,lait:1,beurre:1},steps:[['Mélangez la farine et les œufs.','把面粉和鸡蛋搅匀。','melanger',['farine','oeuf']],['Versez le lait petit à petit.','慢慢倒入牛奶。','verser','lait'],['Faites fondre un peu de beurre.','化开一点黄油。','fondre','beurre'],['Faites cuire la crêpe une minute de chaque côté.','每面煎一分钟。','cuire',null]]},
soupe:{need:{oignon:3,beurre:1,baguette:1,fromage:1},steps:[['Épluchez les oignons.','给洋葱去皮。','eplucher','oignon'],['Faites revenir les oignons dans le beurre.','用黄油把洋葱炒香。','revenir',['oignon','beurre']],['Coupez la baguette.','把法棍切片。','couper','baguette'],['Râpez le fromage.','把奶酪擦碎。','raper','fromage'],['Mettez les bols au four.','把碗放进烤箱。','four',null]]},
ratatouille:{need:{aubergine:1,courgette:1,tomate:2,oignon:1},steps:[['Coupez l’aubergine en dés.','把茄子切丁。','couper','aubergine'],['Coupez la courgette.','把西葫芦切好。','couper','courgette'],['Faites revenir l’oignon.','把洋葱炒香。','revenir','oignon'],['Ajoutez les tomates.','加入番茄。','ajouter','tomate'],['Laissez cuire quarante minutes.','煮四十分钟。','cuire',null]]},
quiche:{need:{farine:1,beurre:1,oeuf:3,lardons:1,creme:1},steps:[['Mélangez la farine et le beurre.','把面粉和黄油揉匀。','melanger',['farine','beurre']],['Faites revenir les lardons.','把培根丁煎香。','revenir','lardons'],['Battez les œufs.','把鸡蛋打散。','battre','oeuf'],['Ajoutez la crème.','加入奶油。','ajouter','creme'],['Mettez la quiche au four.','把咸派放进烤箱。','four',null]]},
tartepomme:{need:{farine:1,beurre:1,pomme:3},steps:[['Mélangez la farine et le beurre.','把面粉和黄油揉匀。','melanger',['farine','beurre']],['Épluchez les pommes.','给苹果削皮。','eplucher','pomme'],['Coupez les pommes en tranches.','把苹果切片。','couper','pomme'],['Mettez la tarte au four.','把挞放进烤箱。','four',null]]},
gratin:{need:{pdt:4,creme:1,lait:1},steps:[['Épluchez les pommes de terre.','给土豆削皮。','eplucher','pdt'],['Coupez les pommes de terre en rondelles.','把土豆切成圆片。','couper','pdt'],['Versez le lait et la crème.','倒入牛奶和奶油。','verser',['lait','creme']],['Mettez le gratin au four.','放进烤箱。','four',null]]},
flammekueche:{city:'strasbourg',need:{farine:1,creme:1,oignon:1,lardons:1},steps:[['Étalez la pâte très finement.','把面团擀得很薄。','etaler','farine'],['Ajoutez la crème.','抹上奶油。','ajouter','creme'],['Coupez l’oignon en fines lamelles.','把洋葱切成细丝。','couper','oignon'],['Ajoutez les lardons.','撒上培根丁。','ajouter','lardons'],['Mettez la tarte au four très chaud.','放进很热的烤箱。','four',null]]},
lyonnaise:{city:'lyon',need:{salade:1,oeuf:1,lardons:1,baguette:1},steps:[['Lavez la salade.','洗生菜。','laver','salade'],['Faites revenir les lardons.','把培根丁煎香。','revenir','lardons'],['Coupez le pain en petits cubes.','把面包切成小方块。','couper','baguette'],['Faites cuire l’œuf trois minutes.','鸡蛋煮三分钟。','cuire','oeuf']]},
nicoise:{city:'nice',need:{tomate:2,oeuf:1,oignon:1,olive:1},steps:[['Faites cuire l’œuf dix minutes.','鸡蛋煮十分钟。','cuire','oeuf'],['Coupez les tomates en quartiers.','把番茄切成角。','couper','tomate'],['Coupez l’oignon.','切洋葱。','couper','oignon'],['Ajoutez les olives.','加入橄榄。','ajouter','olive']]},
canele:{city:'bordeaux',need:{lait:1,beurre:1,farine:1,oeuf:2},steps:[['Faites chauffer le lait avec le beurre.','把牛奶和黄油一起加热。','chauffer',['lait','beurre']],['Mélangez la farine et les œufs.','把面粉和鸡蛋搅匀。','melanger',['farine','oeuf']],['Versez le lait chaud.','倒入热牛奶。','verser','lait'],['Mettez les canelés au four une heure.','放进烤箱烤一小时。','four',null]]}};
const CITIES={paris:['Paris',2.35,48.86],strasbourg:['Strasbourg',7.75,48.58,1900,'gare de l’Est','约 1 小时 50 分','odile','Petite France，木筋屋和粉色大教堂'],lyon:['Lyon',4.84,45.76,1900,'gare de Lyon','约 2 小时','leon','老城暗道、缆车，美食之都'],nice:['Nice',7.26,43.7,2900,'gare de Lyon','约 6 小时','mina','地中海、鲜花市场、蓝椅子'],bordeaux:['Bordeaux',-.58,44.84,1900,'gare Montparnasse','约 2 小时','margaux','水镜广场和葡萄园']};
const LIKES={moreau:['fleur','the','tartepomme','laine','poire'],karim:['fromage','fraise','soupe','omelette'],lea:['fraise','cerise','quiche','crepes','ratatouille'],nadia:['carotte','gratin','peche','salade'],pharma:['citron','soupe','pomme'],agent:['croissant','crepes','raisin'],gaspard:['pdt','soupe','pomme','fromage'],odile:['flammekueche','poisson','peche'],leon:['lyonnaise','fromage','canele'],mina:['poisson','nicoise','lait'],margaux:['canele','raisin','tartepomme']};
const isDone=id=>S.done.includes(id);
const pend=()=>planFor().filter(q=>!isDone(q[0]));
const ready=q=>!(q[3]||[]).some(r=>!isDone(r));
function complete(id){if(!planFor().some(q=>q[0]==id)||isDone(id))return;S.done.push(id);save();hud();const n=pend();toast(n.length?'完成！还剩：'+n[0][1]:'这一章完成了！回家睡一觉，开始新的一章。')}
function gain(n,k){if(!n||n=='telephone'||n=='client'||n=='me')return;if(n=='lea2')n='lea';const a=S.hearts[n]||0;S.hearts[n]=Math.min(10,a+k);
 if(a<5&&S.hearts[n]>=5&&!S.gifts.includes(n)){S.gifts.push(n);S.money+=1500;S.seeds.fraise=(S.seeds.fraise||0)+2;setTimeout(()=>toast(CAST[n].name+' 把你当好朋友了！送你 15 € 和 2 包草莓种子'),900)}save()}
const tired=k=>{if(S.energy<k){toast('太累了。吃点东西，或者睡一觉。');return true}S.energy-=k;return false};
// grid of goods, tap to add
const cell=(k,sub,n)=>`<button data-k="${k}"><span class="pic">${icon(k)}</span><b lang="fr">${N[k]?N[k][1]:bare(k)}</b><small>${S.zh?(N[k]?N[k][4]:zhW(k))+' · ':''}${sub}</small>${n?`<em>${n}</em>`:''}</button>`;
async function shop(who,more){
 const c={};let r;
 r=await wait(ok=>{const dr=()=>{const ks=Object.keys(c),sum=ks.reduce((t,k)=>t+c[k]*N[k][5],0),y=pn.scrollTop;show(`<p class="ctx">想买什么都行，点一下加一个。你有 ${euro(S.money)}。</p><div class="items shop">${STOCK[who].map(k=>cell(k,euro(N[k][5]),c[k])).join('')}</div><div class="row sticky"><button class="go" id="buy" ${sum&&sum<=S.money?'':'disabled'}>${sum>S.money?'钱不够':'跟店员说'} ${sum?euro(sum):''}</button><button id="clr">清空</button><button id="no">不买了</button></div>`,who,false);pn.scrollTop=y;
   pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>{c[b.dataset.k]=(c[b.dataset.k]||0)+1;dr()});$('clr').onclick=()=>{for(const k in c)delete c[k];dr()};$('no').onclick=()=>ok(0);$('buy').onclick=()=>ok(sum)};dr()});
 if(!r)return 0;
 const ks=Object.entries(c),fr=(more?'Je voudrais aussi ':'Je voudrais ')+joinFr(ks.map(k=>qf(...k)))+", s'il vous plaît",zh='请给我'+joinZh(ks.map(k=>qz(...k)))+'。';
 if(ks.length<3&&S.buys%2==0)await build('你要买：'+joinZh(ks.map(k=>qz(...k))),fr,[N[ks[0][0]][0]=='un'?'une':'un','veux'],zh);
 else{await say('me',fr+'.',zh);phrase(fr+'.',zh)}
 S.buys++;await pay(who,r);ks.forEach(([k,n])=>{S.bag[k]=(S.bag[k]||0)+n;learnQuiet(k)});gain(who,1);
 await say(who,'Merci, bonne journée !','谢谢，祝您愉快！');return 1}
async function sell(who){
 const dish=who=='lea',val=k=>Math.round(N[k][5]*(RECIPES[k]?(S.path=='chef'?1.3:1)*(1+.1*level('cuisine')):.6*(1+.1*level('nature')))/10)*10;let made=0;
 await wait(ok=>{const dr=()=>{const ks=Object.keys(S.bag).filter(k=>S.bag[k]>0&&!!RECIPES[k]==dish&&N[k]&&k!='bague');show(`<p class="ctx">${dish?'Léa 收你做的菜，放进今日菜单。':'Nadia 收你种的东西。'}点一下卖一份。${made?'已赚 '+euro(made):''}</p>${ks.length?`<div class="items shop">${ks.map(k=>cell(k,'+'+euro(val(k)),S.bag[k])).join('')}</div>`:`<p class="zh">${dish?'你还没有做好的菜。去家里的炉灶做一道吧。':'包里没有能卖的东西。'}</p>`}<div class="row sticky"><button class="go" id="no">好了</button></div>`,who,false);$('no').onclick=ok;
  pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.bag[k]--;S.money+=val(k);made+=val(k);speak('Je vends '+qf(k,1)+'.');save();hud();dr()})};dr()});
 if(made){phrase('Je vends des légumes du jardin.','我卖花园里种的蔬菜。');await say(who,'Merci ! C’est du beau travail.','谢谢！做得真好。')}}
async function gift(who){
 const ks=Object.keys(S.bag).filter(k=>S.bag[k]>0&&N[k]&&k!='bague');if(!ks.length)return screen('<p class="ctx">包里没有东西可以送。</p>','好');
 const k=await wait(ok=>{show(`<p class="ctx">送什么？</p><div class="items shop">${ks.map(k=>cell(k,'有 '+S.bag[k])).join('')}</div><button id="no">算了</button>`,who,false);$('no').onclick=()=>ok(0);pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>ok(b.dataset.k))});if(!k)return;
 S.bag[k]--;const w=who=='lea2'?'lea':who,love=(LIKES[w]||[]).includes(k),tu=!['moreau','pharma','agent'].includes(who),fr=tu?"C'est pour toi !":"C'est pour vous !";phrase(fr,'这是送给你（您）的！');await say('me',fr+' '+qf(k,1)[0].toUpperCase()+qf(k,1).slice(1)+'.','这是送给'+(tu?'你':'您')+'的！'+qz(k,1)+'。');
 gain(who,love?3:1);await say(who,love?'Oh ! J’adore ça, merci beaucoup !':'Merci, c’est gentil !',love?'哦！我最喜欢这个了，太感谢了！':'谢谢，真客气！')}
async function talk(who){if(S.lv=='B1'&&B1[who]&&(S.b1[who]||0)<B1[who].length)return episode(who);const l=TALK[who];if(!l)return;const i=(S.talk[who]||0)%l.length,[fr,zh,o]=l[i];S.talk[who]=i+1;const first=S.last[who]!=S.day;S.last[who]=S.day;await say(who,fr,zh);await choose(who,'随便选，怎么答都行。',o.map(x=>first?x:[...x.slice(0,4),0]))}
async function menu(n){
 const q=pend().find(q=>q[2]==n&&ready(q)),o=[],add=(t,f,c)=>o.push([t,f,c]),r=S.req;
 if(q)add('★ '+q[1],async()=>{await Q[q[0]]();if(S.lv=='B1'&&EXTRA[q[0]])await EXTRA[q[0]]();complete(q[0])},1);
 if(r&&r.who==n&&(S.bag[r.k]||0)>=r.n)add(`★ 交付委托：${qz(r.k,r.n)}`,async()=>{S.bag[r.k]-=r.n;const m=Math.round(N[r.k][5]*r.n*1.5/10)*10+200;S.money+=m;S.req=null;save();await say('me','Voilà '+qf(r.k,r.n)+' pour vous.','这是给您的'+qz(r.k,r.n)+'。');gain(n,3);await say(n,'Merci mille fois ! Voilà '+priceFr(m)+'.','太感谢了！这是 '+euro(m)+'。')},1);
 if(STOCK[n])add('买东西 · Acheter',()=>shop(n));
 if(n=='nadia')add('卖收成 · Vendre',()=>sell(n));
 if(n=='lea'){add('打工招待客人 · Travailler',async()=>{if(S.energy<30)return say('lea','Tu n’as pas l’air en forme. Mange quelque chose !','你看起来没精神。去吃点东西！');await Q.shift()});add('卖我做的菜 · Vendre un plat',()=>sell(n));add('点餐，马上吃 · Commander',()=>eatOut())}
 if(n=='gaspard'){add('买种子 · Des graines',()=>seeds());add('买果树 · Un arbre',()=>treeShop());add('领养动物 · Un animal',()=>beastShop())}
 const city=Object.keys(CITIES).find(c=>CITIES[c][6]==n);if(city){const k=Object.keys(RECIPES).find(k=>RECIPES[k].city==city);if(!S.rec.includes(k))add('★ 学一道家乡菜：'+N[k][4],()=>lesson(n,k),1)}
 loveMenu(n,add);
 if(TALK[n])add('聊聊天 · Discuter',()=>talk(n));if(n!='enfant')add('送礼物 · Offrir',()=>gift(n));
 for(;;){const h=S.hearts[n=='lea2'?'lea':n]||0;show(`<p class="fr" lang="fr">${HI[n]||'Bonjour !'}</p>${n=='enfant'?`<p class="zh">${kid().age} 岁。今天做点什么？</p>`:`<p class="zh">好感 ${h} / 10 <span class="hearts"><i style="width:${h*10}%"></i></span></p>`}<div class="opts two">${o.map((x,i)=>`<button data-i="${i}" class="${x[2]?'star':''}">${x[0]}</button>`).join('')}</div>`,n);speak(HI[n]||'Bonjour !');
  const i=await wait(ok=>pn.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>ok(+b.dataset.i)));S.t++;await o[i][1]();save();if(o[i][2])return}}
const HI={moreau:'Bonjour, mon petit !',karim:'Salut ! Ça sent bon, hein ?',lea:'Coucou, toi !',lea2:'Regarde ce ciel !',nadia:'Approchez, approchez !',pharma:'Bonjour, comment allez-vous ?',agent:'Attention à la marche !',gaspard:'Alors, ça pousse ?',odile:'Bienvenue à Strasbourg !',leon:'Bienvenue à Lyon !',mina:'Bienvenue à Nice !',margaux:'Bienvenue à Bordeaux !'};
async function eatOut(){const ks=['cafe','the','jus','croissant','gateau'];const i=await screen(`<p class="fr" lang="fr">Qu’est-ce que tu prends ?</p><p class="zh">你要点什么？马上吃，恢复体力。</p>`,...ks.map(k=>`<span lang="fr">${N[k][1]}</span> ${euro(N[k][5])}`),'不要了');const k=ks[i];if(!k)return;if(S.money<N[k][5])return toast('钱不够。');const fr='Je prends '+qf(k,1)+", s'il te plaît.";await say('me',fr,'我要'+qz(k,1)+'，谢谢。');phrase(fr,'我要'+qz(k,1)+'，谢谢。');await pay('lea',N[k][5]);learnQuiet(k);S.energy=Math.min(100,S.energy+N[k][6]+10);save();hud()}
// farm
async function pickList(title,items,who){return wait(ok=>{show(`<p class="ctx">${title}</p><div class="items shop">${items.map(x=>cell(x[0],x[1],x[2])).join('')}</div><div class="row"><button id="no">算了</button></div>`,who,false);$('no').onclick=()=>ok(null);pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>ok(b.dataset.k))})}
async function seeds(){let c=0;await wait(ok=>{const dr=()=>{show(`<p class="ctx">点一下买一包种子。你有 ${euro(S.money)}。</p><div class="items shop">${Object.keys(CROPS).map(k=>cell(k,euro(CROPS[k][1])+' · '+CROPS[k][0]+' 天',S.seeds[k])).join('')}</div><div class="row sticky"><button class="go" id="no">好了</button></div>`,'gaspard',false);$('no').onclick=ok;pn.querySelectorAll('.shop button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(S.money<CROPS[k][1])return toast('钱不够。');S.money-=CROPS[k][1];S.seeds[k]=(S.seeds[k]||0)+1;c++;speak('Des graines de '+pl[k]+'.');save();hud();dr()})};dr()});if(c)phrase('Je voudrais des graines, s’il te plaît.','我想要些种子，谢谢。')}
async function treeShop(){const i=S.trees.findIndex(t=>!t);if(i<0)return screen('<p class="ctx">四个树位都种满了。</p>','好');const k=await pickList('选一棵果树。种下后 4 天成熟，之后每 2 天结一次果，不用浇水。',Object.keys(TREES).map(k=>[k,euro(TREES[k][1])]),'gaspard');if(!k)return;if(S.money<TREES[k][1])return screen('<p class="ctx">钱不够。去打工，或者卖点收成。</p>','好');
 await build('告诉 Gaspard 你想种：'+zhW(k),`Je voudrais planter ${un(k)} ${bare(k)}`,[un(k)=='un'?'une':'un','manger'],'我想种一棵'+zhW(k)+'。');await pay('gaspard',TREES[k][1]);S.trees[i]={k,age:0};learnQuiet(k);save()}
async function beastShop(){const i=S.beasts.length;if(i>=6)return screen('<p class="ctx">动物住满了，一共 6 个位置。</p>','好');const k=await pickList('领养谁？每天喂一次、摸一摸，就会喜欢你。',Object.keys(BEASTS).map(k=>[k,euro(BEASTS[k][1])+(BEASTS[k][0]?' · 产'+N[BEASTS[k][0]][4]:'')]),'gaspard');if(!k)return;if(S.money<BEASTS[k][1])return screen('<p class="ctx">钱不够。去打工，或者卖点收成。</p>','好');
 await build('告诉 Gaspard 你想领养：'+zhW(k),`J'aimerais adopter ${un(k)} ${bare(k)}`,[un(k)=='un'?'une':'un','acheté'],'我想领养一只'+zhW(k)+'。');await pay('gaspard',BEASTS[k][1]);learnQuiet(k);
 const n=await choose('gaspard','给'+zhW(k)+'起个名字吧。',BEASTS[k][2].map(x=>[(W[k][3]=='m'?'Il':'Elle')+" s'appelle "+x+'.',(W[k][3]=='m'?'他':'她')+'叫 '+x+'。',x+', quel joli nom !','好好听的名字！',0]));S.beasts.push({k,name:BEASTS[k][2][n],love:1,fed:0,out:0});save();complete('animal1')}
async function plot(i){const p=S.plots[i];
 if(!p){const ks=Object.keys(S.seeds).filter(k=>S.seeds[k]>0);if(!ks.length)return toast('没有种子了。找 Gaspard 买一些。');const k=await pickList('这块地种什么？',ks.map(k=>[k,CROPS[k][0]+' 天熟',S.seeds[k]]));if(!k||tired(3))return;S.seeds[k]--;S.plots[i]={k,age:0,wet:false};learnQuiet(k);return act2(`Je plante des ${pl[k]}.`,'我种下'+zhW(k)+'。')}
 if(p.age>=CROPS[p.k][0]){const n=CROPS[p.k][2];S.bag[p.k]=(S.bag[p.k]||0)+n;S.plots[i]=null;bump('nature',1);return act2(`Je récolte des ${pl[p.k]} !`,`收获了 ${n} 份${zhW(p.k)}！`)}
 if(p.wet)return toast(`已经浇过水了。还要 ${CROPS[p.k][0]-p.age} 天。`);if(S.path!='jardin'&&tired(1))return;p.wet=true;act2(`J'arrose les ${pl[p.k]}.`,'我给'+zhW(p.k)+'浇水。')}
function act2(fr,zh){speak(fr);phrase(fr,zh);toast(fr+(S.zh?'　'+zh:''));save()}
function waterAll(){const t=S.plots.filter(p=>p&&!p.wet&&p.age<CROPS[p.k][0]);if(!t.length)return toast('没有需要浇水的菜。');if(S.path!='jardin'&&tired(Math.min(t.length,4)))return;t.forEach(p=>p.wet=true);act2("J'arrose tout le potager.",'我给整个菜园浇水。')}
function pickTree(i){const t=S.trees[i];if(!t)return toast('空的树位。找 Gaspard 买一棵果树。');if(t.age<4)return toast(`${W[t.k][0]} 还小，再等 ${4-t.age} 天。`);if(!t.ripe)return toast('果子还没熟，明天再来看看。');const f=TREES[t.k][0];S.bag[f]=(S.bag[f]||0)+3;t.ripe=false;t.wait=2;bump('nature',1);learnQuiet(f);const n={peche:'pêches',pomme:'pommes',cerise:'cerises',poire:'poires'}[f];act2(`Je cueille des ${n}.`,'我摘了 3 份'+N[f][4]+'。')}
async function beast(i){const b=S.beasts[i];if(!b)return toast('这里可以养动物。找 Gaspard 领养。');
 if(b.out){const f=BEASTS[b.k][0];S.bag[f]=(S.bag[f]||0)+1;b.out=0;learnQuiet(f);return act2(`Merci, ${b.name} ! ${qf(f,1)[0].toUpperCase()+qf(f,1).slice(1)} !`,'得到'+qz(f,1)+'。')}
 const il=W[b.k][3]=='m'?'Il':'Elle';if(b.fed)return act2(`${b.name} est ${il=='Il'?'content':'contente'}.`,b.name+' 很开心。亲密度 '+b.love+'。');b.fed=1;b.love=Math.min(10,b.love+1);S.energy=Math.min(100,S.energy+2);act2(`Je donne à manger à ${b.name}.`,'我喂了 '+b.name+'。')}
// kitchen
async function cookbook(){
 const ks=Object.keys(RECIPES),has=k=>!RECIPES[k].city||S.rec.includes(k),can=k=>has(k)&&Object.entries(RECIPES[k].need).every(([i,n])=>(S.bag[i]||0)>=n);
 const k=await wait(ok=>{show(`<p class="fr" lang="fr">Qu’est-ce qu’on cuisine ?</p><p class="zh">今天做什么菜？红字是还缺的食材。</p><div class="recs">${ks.sort((a,b)=>can(b)-can(a)||has(b)-has(a)).map(k=>`<button data-k="${k}" ${can(k)?'':'disabled'}><span class="pic">${icon(k)}</span><span><b lang="fr">${N[k][1]}</b> ${N[k][4]}<br><small>${has(k)?Object.entries(RECIPES[k].need).map(([i,n])=>`<span class="${(S.bag[i]||0)>=n?'':'lack'}">${N[i][4]} ${Math.min(n,S.bag[i]||0)}/${n}</span>`).join('　'):'去 '+CITIES[RECIPES[k].city][0]+' 找当地人学'}</small></span></button>`).join('')}</div>`,null);pn.querySelectorAll('.recs button').forEach(b=>b.onclick=()=>ok(b.dataset.k))});
 await cook(k)}
async function cook(k,free){const r=RECIPES[k];if(!free)Object.entries(r.need).forEach(([i,n])=>S.bag[i]-=n);let miss=0;const ings=Object.keys(r.need);
 for(let i=0;i<r.steps.length;i++){const[fr,zh,v,ob]=r.steps[i],obs=ob?[].concat(ob):[],vs=shuf([v,...shuf(Object.keys(V).filter(x=>x!=v)).slice(0,3)]);let sv=null,so=null;
  await wait(ok=>{const dr=t=>{show(`<p class="ctx">${N[k][4]}，第 ${i+1} 步，共 ${r.steps.length} 步。听懂了再动手：先选动作${ob?'，再选食材':''}。</p><p class="fr" lang="fr">${fr}</p><div class="row">${spk(fr)}</div><div class="verbs">${vs.map(x=>`<button data-v="${x}" aria-pressed="${x==sv}">${V[x]}</button>`).join('')}</div>${ob?`<div class="items">${ings.map(x=>`<button data-o="${x}" aria-pressed="${x==so}" aria-label="${N[x][4]}">${icon(x)}</button>`).join('')}</div>`:''}${t?`<p class="tip">${t}</p>`:''}`,null,false);cur=[v,obs[0]];
   const go=()=>{if(!sv||ob&&!so)return dr();if(sv==v&&(!ob||obs.includes(so))){phrase(fr,zh);obs.forEach(learnQuiet);return ok()}miss++;const bad=sv!=v?'动作不对。':'食材不对。';sv=so=null;dr(bad+'这句的意思是：'+zh)};
   pn.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{sv=b.dataset.v;go()});pn.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{so=b.dataset.o;go()})};dr();speak(fr)})}
 const n=miss?1:2;S.bag[k]=(S.bag[k]||0)+n;S.cooked[k]=(S.cooked[k]||0)+1;S.t++;bump('cuisine',2);save();
 await screen(`<div class="card">${icon(k)}<div><p class="fr" lang="fr">${qf(k,1)}</p><p class="ctx">${N[k][4]}做好了！</p><p class="zh">${miss?'错了 '+miss+' 次，得到 1 份。一次全对能做出 2 份。':'一次全对，得到 2 份！'}可以吃，可以送人，也可以卖给 Léa。</p></div></div>`,'Bon appétit !');complete('cook1');dishes()}
const dishes=()=>{if(Object.keys(RECIPES).reduce((t,k)=>t+(S.bag[k]||0),0)>=2)complete('dish2')};
const learnPlate=()=>{};
async function lesson(n,k){await say(n,'Je t’apprends la recette de chez nous : '+N[k][1]+' !','我教你一道我们这儿的家乡菜：'+N[k][4]+'！');await cook(k,1);S.rec.push(k);gain(n,2);complete('learn1');save();await say(n,'Maintenant, tu peux la refaire chez toi !','现在你回家也能做了！')}
// map and trains
const OUT=[[2.4,51.05],[1.6,50.8],[1.4,50.06],[.1,49.5],[-1.2,49.4],[-1.26,49.7],[-1.95,49.7],[-1.6,48.84],[-1.5,48.64],[-3.05,48.85],[-4.75,48.4],[-4.4,47.85],[-2.5,47.45],[-1.9,46.7],[-1.1,45.9],[-1.25,44.6],[-1.7,43.4],[0,42.7],[1.5,42.5],[3.1,42.45],[3.1,43.1],[4,43.5],[5.3,43.3],[6.2,43.05],[7.5,43.78],[6.9,44.5],[7,45.3],[6.8,46.3],[6.1,46.4],[7.1,47.4],[7.6,47.6],[8.2,48.97],[6.4,49.4],[4.9,49.8],[4.2,50],[3.2,50.75]];
const xy=(o,a)=>[40+(o+4.8)*36,30+(51.2-a)*54];
const cityOf=s=>CITIES[s]?s:'paris';
async function mapPanel(){
 const at=cityOf(S.scene),places=[['home','Chez moi','家'],['rue','Rue des Lilas','丁香街'],['boul','Boulangerie','面包店'],['cafe','Café','咖啡馆'],['marche','Marché','市场'],['pharm','Pharmacie','药店'],['jardin','Mon jardin','我的花园（蒙特勒伊）'],['metro','Métro','地铁站'],['parc','Tour Eiffel','埃菲尔铁塔'],['butte','Montmartre','蒙马特画家广场'],['orsay','Musée d’Orsay','奥赛美术馆'],['quai','Bords de Seine','塞纳河旧书摊']];
 const d='M'+OUT.map(p=>xy(...p).map(v=>v.toFixed(0)).join(' ')).join('L')+'Z';
 const r=await wait(ok=>{show(`<div class="maps"><svg viewBox="0 0 520 520" class="fmap" role="group" aria-label="法国地图"><rect width="520" height="520" rx="18" fill="#a9c6cf"/>${P(d,'#e6dcb8')}${P('M494 452q12-30 10 30-14 22-10-30Z','#e6dcb8')}${Object.keys(CITIES).slice(1).map(c=>{const a=xy(CITIES.paris[1],CITIES.paris[2]),b=xy(CITIES[c][1],CITIES[c][2]);return`<path d="M${a}L${b}" stroke="#b4534b" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>`}).join('')}${Object.entries(CITIES).map(([c,v])=>{const[x,y]=xy(v[1],v[2]),l=c=='strasbourg'||c=='nice';return`<g class="cty" data-c="${c}" tabindex="0" role="button" aria-label="${v[0]}"><circle cx="${x}" cy="${y}" r="34" fill="transparent"/>${C(x,y,c==at?13:9,c==at?'#b4534b':'#fff6e0')}${T(l?x-6:x+4,y-18,v[0],23,'#3b3644',l?'style="text-anchor:end"':'')}</g>`}).join('')}</svg><div><p class="ctx">${at=='paris'?'巴黎市内（免费，你有月票）':'你在 '+CITIES[at][0]+'。回巴黎免费，车票是往返的。'}</p><div class="opts two">${places.map(p=>`<button data-p="${p[0]}" ${p[0]==S.scene?'disabled':''}><b lang="fr">${p[1]}</b><br><small>${p[2]}</small></button>`).join('')}</div></div></div><p class="zh">点城市坐火车去。位置按真实经纬度标出，轮廓是简化的手绘。</p>`,null);
  pn.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>ok(['p',b.dataset.p]));pn.querySelectorAll('.cty').forEach(b=>{b.onclick=()=>ok(['c',b.dataset.c]);b.onkeydown=e=>{if(e.key=='Enter')ok(['c',b.dataset.c])}})});
 if(r[0]=='p')return go(r[1]);const c=r[1];if(c==at)return;if(c=='paris')return go('rue');
 const v=CITIES[c],pr=S.path=='voyage'?v[3]/2:v[3];
 const y=await screen(`<p class="fr" lang="fr">${v[0]}</p><p class="ctx">${v[7]}</p><p class="zh">从 ${v[4]} 坐 TGV，${v[5]}。往返票 ${euro(pr)}（游戏价格）。你有 ${euro(S.money)}。</p>`,...(S.money>=pr?['买票出发','算了']:['钱不够，先去打工']));if(y||S.money<pr)return;
 await ask('agent','买一张去 '+v[0]+' 的往返票。',`Un aller-retour pour ${v[0]}, s'il vous plaît.`,'一张去 '+v[0]+' 的往返票，谢谢。',[[`Un aller simple pour ${v[0]}, s'il vous plaît.`,'aller simple 是单程票。你还要回家呢。'],[`Un retour de ${v[0]}, s'il vous plaît.`,'“往返”固定说 aller-retour。']]);
 await choose('agent','他问：Côté fenêtre ou côté couloir ?（靠窗还是靠过道？）',[['Côté fenêtre, pour voir le paysage.','靠窗，想看风景。','Bon choix, voilà votre billet.','好选择，这是您的票。',1],['Côté couloir, s’il vous plaît.','靠过道，谢谢。','Très bien, voilà votre billet.','好的，这是您的票。',1]]);
 await pay('agent',pr);S.t+=2;if(!S.visited.includes(c))S.visited.push(c);go(c);complete('trip1')}
// a new day
function newDay(){
 S.day++;S.t=0;S.energy=100;
 S.plots.forEach(p=>{if(p){if(p.wet)p.age++;p.wet=false}});
 S.trees.forEach(t=>{if(!t)return;t.age++;if(t.age>=4&&!t.ripe){if(!t.wait||--t.wait<=0)t.ripe=true}});
 S.beasts.forEach(b=>{if(b.fed&&BEASTS[b.k][0])b.out=1;b.fed=0});
 const ki=kid();if(ki&&!grown(ki))ki.age++;syncKid();
 let ch=false;if(PLAN[S.ch]&&!pend().length){S.ch++;S.done=[];ch=true}
 if(!S.req){const who=shuf(['moreau','karim','lea','nadia','pharma','agent','gaspard'])[0],pool=['tomate','pomme','carotte','oeuf','fleur','fraise','croissant','fromage',...Object.keys(S.cooked)],k=shuf(pool.filter(k=>!(STOCK[who]||[]).includes(k)))[0];S.req={who,k,n:RECIPES[k]||k=='fleur'?1:1+rnd(3)}}
 save();if(S.ch==7)dishes();return ch}
