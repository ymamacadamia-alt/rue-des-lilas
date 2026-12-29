// Story chapters. Inside a chapter the tasks can be done in any order; everything else in the world stays open.
// Each task: [id, Chinese text, who triggers it, tasks needed first].
const DAYS=['mardi','mercredi','jeudi','vendredi','samedi','dimanche','lundi'];
const PLAN={
1:[['notes','在家里点 4 样东西，贴上法语标签'],['moreau1','跟邻居 Mme Moreau 打招呼','moreau'],['baker1','去面包店买法棍','karim']],
2:[['cafe1','去咖啡馆吃早餐','lea'],['garden1','去“我的花园”认识 Gaspard','gaspard']],
3:[['pharma1','你头疼。去药店买药','pharma'],['market1','去市场买菜，再买一束花','nadia'],['moreau2','把花送给 Mme Moreau','moreau',['market1']]],
4:[['sms','手机响了。看看家里桌上的手机','telephone'],['agent1','去地铁站问路','agent'],['cook1','在家里的炉灶上做一道菜']],
5:[['bakery2','去面包店准备野餐','karim'],['market2','去市场准备野餐','nadia'],['picnic','去埃菲尔铁塔（点地图），跟 Léa 野餐','lea2',['bakery2','market2']]],
6:[['trip1','买火车票，去一座别的城市（点地图）'],['learn1','跟当地人学一道家乡菜'],['animal1','在花园里养一只动物','gaspard0']],
7:[['party1','决定办一场晚餐，跟 Mme Moreau 商量','moreau'],['dish2','晚餐前准备好 2 道菜（放在包里）']],
8:[['party2','晚餐开始！去找 Mme Moreau','moreau']],
9:[['lettre','Gaspard 收到一封市政府的信，去看看','gaspard'],['avis','问问 Mme Moreau 的看法','moreau',['lettre']]],
10:[['mem1','听 Karim 讲桃子墙的往事','karim'],['mem2','听 Nadia 讲她奶奶的故事','nadia'],['mem3','请猫头鹰医生帮忙查资料','pharma']],
11:[['reunion','参加居民大会，说服市政府','agent']],
12:[['fete','在花园庆祝，看看结果','gaspard']]};
const planFor=()=>PLAN[S.ch]||[];
const rnd=n=>Math.random()*n|0,shuf=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
const NOHI='在法国进店先说 Bonjour。不打招呼直接开口，会显得很不礼貌。';
async function buy(who,_,opt){
 const ks=opt.fix,fr='Je voudrais '+joinFr(ks.map(k=>qf(...k)))+", s'il vous plaît",zh='请给我'+joinZh(ks.map(k=>qz(...k)))+'。';
 await build('你要买：'+joinZh(ks.map(k=>qz(...k))),fr,[N[ks[0][0]][0]=='un'?'une':'un','veux'],zh);
 await pay(who,ks.reduce((t,[k,n])=>t+N[k][5]*n,0));
 ks.forEach(([k,n])=>{learnQuiet(k);if(!opt.gone)S.bag[k]=(S.bag[k]||0)+n});save();
}
const hello=(who,after='Bonjour !')=>ask(who,'进门先开口。你说什么？','Bonjour !','您好！',[['Je veux acheter !',NOHI],['Au revoir !','Au revoir 是“再见”，你才刚来呢。']],after);
const Q={
async moreau1(){
 await say('moreau','Bonjour ! Vous habitez ici ?','您好！您住这儿吗？');
 await ask('moreau','她是位不熟的长辈。怎么回应？','Bonjour, madame !','您好，夫人！',[['Salut, ça va ?','Salut 只对朋友和同龄人用。对不熟的长辈说 Bonjour, madame。'],['Bonne nuit, madame !','Bonne nuit 是睡前说的“晚安”。']]);
 await say('moreau',"Je m'appelle Hélène Moreau. Et vous, comment vous appelez-vous ?",'我叫 Hélène Moreau。您呢，怎么称呼？');
 await build('介绍自己：我叫小林。',"Je m'appelle Xiaolin",['suis','tu'],'我叫小林。');
 await say('moreau','Enchantée ! Vous venez d’où ?','很高兴认识您！您从哪里来？');
 await ask('moreau','告诉她你从中国来。','Je viens de Chine.','我来自中国。',[['Je vais à Chine.','vais 是“去”。“来自”用 venir de，中国前面不加冠词：de Chine。'],['Je suis la Chine.','这句是“我是中国”。']]);
 await say('moreau','Bienvenue ! La boulangerie est juste à côté. Le pain est très bon.','欢迎！面包店就在旁边，面包很好吃。');
 await say('moreau','Bonne journée !','祝您今天愉快！')},
async baker1(){
 await say('karim','Bonjour ! Vous désirez ?','您好！您想要点什么？');
 await hello('karim','Bonjour ! Alors, une baguette ?');
 await ask('karim','想礼貌地买一根法棍，用哪一句？',"Je voudrais une baguette, s'il vous plaît.",'我想要一根法棍，麻烦您。',[['Je veux une baguette.','je veux 是“我要”，太生硬。买东西用 je voudrais。'],["Je voudrais un baguette, s'il vous plaît.",'baguette 是阴性名词，要用 une。']]);
 await say('karim','Et avec ceci ?','还要别的吗？（店员必问的一句）');
 await pay('karim',130);S.bag.baguette=(S.bag.baguette||0)+1;learnQuiet('baguette');
 if(await choose('karim','想再买点别的吗？随你。',[["C'est tout, merci.",'就这些，谢谢。'],["Je voudrais aussi autre chose.",'我还想要点别的。']])==1)await shop('karim',1);
 await say('karim','Merci, bonne journée !','谢谢，祝您愉快！');
 await ask('karim','他祝你愉快，怎么回？','Merci, vous aussi !','谢谢，您也是！',[['Merci, je aussi !','“也是”要说 vous aussi。没有 je aussi 这种说法，“我也是”是 moi aussi。'],["S'il vous plaît !",'s’il vous plaît 是“请、麻烦您”。']],'À demain !')},
async cafe1(){
 await say('lea','Bonjour ! Installez-vous. Qu’est-ce que vous prenez ?','您好！请坐。您要点什么？');
 await build('点一杯咖啡和一个可颂。',"Je vais prendre un café et un croissant",['une','mange'],'我要一杯咖啡和一个可颂。');
 await say('lea','Sur place ou à emporter ?','在这儿吃还是带走？');
 await ask('lea','你想在店里坐着吃。',"Sur place, s'il vous plaît.",'在这儿吃，谢谢。',[["À emporter, s'il vous plaît.",'à emporter 是打包带走。'],['Sur la table.','sur la table 是“在桌子上”。堂食固定说 sur place。']]);
 learnQuiet('cafe');learnQuiet('croissant');S.energy=Math.min(100,S.energy+30);
 await ask('lea','吃完了，想结账。',"L'addition, s'il vous plaît !",'麻烦结账！',[['Je paie le café beau.','意思不通。结账固定说 l’addition。'],['La facture, garçon !','facture 多指水电等账单；叫服务员 garçon 也很失礼。']]);
 learnQuiet('addition');await pay('lea',360);
 const j=await choose('lea','Léa 问：Je cherche quelqu’un pour m’aider. Ça vous intéresse ?（我在找帮手，您有兴趣吗？）',[['Oui, avec plaisir !','好啊，非常乐意！','Super ! On peut se tutoyer. Moi, c’est Léa.','太好了！我们互称“你”吧。我叫 Léa。',2],['Peut-être plus tard. Je préfère cuisiner.','以后再说吧，我更想做菜。','Alors apporte-moi tes plats, je les achète !','那把你做的菜带来，我买！',1],['Je voudrais surtout jardiner.','我最想种菜种花。','Génial ! Gaspard a un jardin pour toi.','太棒了！Gaspard 有块花园给你。',1]]);
 S.path=['cafe','chef','jardin'][j];if(j==0)await Q.shift()},
async shift(){
 S.energy=Math.max(5,S.energy-30);let tips=0;const ps=['cafe','the','jus','eau','croissant','gateau'];
 for(let i=1;i<=3;i++){const ks=shuf(ps).slice(0,Math.min(3,1+(i>1)+(S.day>3&&i>1))).map(k=>[k,1+rnd(3)]);
  const first=await order(ks,i);tips+=first?300:150}
 S.money+=tips;save();hud();
 gain('lea',1);await say('lea','Bravo ! Voilà ton argent : '+priceFr(tips)+'.','干得好！这是你的工钱：'+euro(tips)+'。')},
async pharma1(){
 await say('pharma','Bonjour. Qu’est-ce qui ne va pas ?','您好。您哪里不舒服？');
 await ask('pharma','你头疼。怎么说？',"Bonjour. J'ai mal à la tête.",'您好。我头疼。',[['Bonjour. Je suis mal la tête.','“哪里疼”固定说 avoir mal à：j’ai mal à…'],["Bonjour. J'ai mal au ventre.",'le ventre 是肚子。']]);learnQuiet('tete');
 await say('pharma','Depuis quand ?','从什么时候开始的？');
 await build('从昨天开始。','Depuis hier',['demain','pour'],'从昨天开始。');
 await say('pharma','Vous avez de la fièvre ?','您发烧吗？');
 await ask('pharma','你没有发烧。',"Non, je n'ai pas de fièvre.",'不，我没有发烧。',[["Non, j'ai pas une fièvre.",'否定用 ne…pas，后面的不定冠词要变成 de：pas de fièvre。'],['Oui, un peu.','这是“有一点”。你没发烧。']]);
 await say('pharma','Prenez un comprimé, trois fois par jour, après le repas.','每次一片，一天三次，饭后吃。');
 await ask('pharma','考考你：药什么时候吃？','Après le repas.','饭后。',[['Avant le repas.','avant 是“之前”，他说的是 après。'],['Une fois par jour.','他说的是 trois fois，三次。']]);
 learnQuiet('medicament');await pay('pharma',280);S.energy=Math.min(100,S.energy+20);
 await say('pharma','Bon rétablissement !','祝您早日康复！')},
async market1(){
 await say('nadia','Bonjour ! Tout est frais ce matin. Qu’est-ce que je vous sers ?','您好！今早的都很新鲜。给您拿点什么？');
 await buy('nadia',0,{quest:1,fix:[['tomate',3],['carotte',2]]});
 if(await choose('nadia','她问：Vous voulez autre chose ?（还要别的吗？）',[['Non merci, juste une question.','不用了，只想问个问题。'],['Oui, montrez-moi tout !','要，都给我看看！']])==1)await shop('nadia',1);
 await ask('nadia','想问那束花多少钱。',"C'est combien, les fleurs ?",'这些花多少钱？',[["C'est comment, les fleurs ?",'comment 是“怎么样”，combien 才是“多少”。'],["Il est quelle heure, les fleurs ?",'quelle heure 是问几点。']]);
 await pay('nadia',600);S.bag.fleur=(S.bag.fleur||0)+1;learnQuiet('fleur');await say('nadia','Merci ! Bonne soirée !','谢谢！祝您晚上愉快！')},
async moreau2(){
 await say('moreau','Oh, bonjour ! Vous allez mieux ?','哦，您好！您好些了吗？');
 await ask('moreau','好多了，谢谢。','Oui, beaucoup mieux, merci !','嗯，好多了，谢谢！',[['Oui, beaucoup bon, merci !','bon 的比较级不规则；身体“好些”用 mieux。'],['Je suis meilleur.','这句是“我更优秀”。身体好转说 je vais mieux。']]);
 await build('把花送给她：这是送给您的！',"C'est pour vous",['toi','par'],'这是送给您的！');S.bag.fleur=Math.max(0,(S.bag.fleur||0)-1);
 await say('moreau','Comme c’est gentil ! J’adore les fleurs. Merci beaucoup !','您真好！我最喜欢花了。太感谢了！');
 await ask('moreau','她道谢，礼貌地回：','Je vous en prie.','不客气。',[["De rien, ma vieille !",'“别客气，老伙计！”对长辈太随便了。'],['Pardon.','pardon 是“对不起、借过”。']],'Venez prendre un café un jour !')},
async sms(){
 await say('telephone','Salut ! Demain, c’est samedi. On fait un pique-nique ?','嗨！明天周六。我们去野餐吧？');
 await say('telephone','Rendez-vous à quinze heures, devant la tour Eiffel. Apporte du pain et du fromage !','下午三点，铁塔前见。带上面包和奶酪！');
 await ask('telephone','几点见面？',"À trois heures de l'après-midi.",'下午三点。',[['À cinq heures du matin.','quinze 是 15，cinq 是 5。读音不一样哦。'],["À deux heures de l'après-midi.",'quinze heures 是 15 点，也就是下午三点。']]);
 await choose('telephone','怎么回复？',[['Super, à demain !','太好了，明天见！','Bisous !','亲亲！（朋友间短信常用的结尾）',2],['Oui ! Et je vais cuisiner quelque chose.','好！我来做点吃的。','Miam, j’ai déjà faim !','好香，我已经饿了！',3],['Je suis un peu timide, mais d’accord.','我有点害羞，不过好吧。','Pas de souci, on sera tranquilles.','没关系，就我们俩，很清静。',2]])},
async agent1(){
 await say('agent','Bonjour, je peux vous aider ?','您好，需要帮忙吗？');
 await ask('agent','问去埃菲尔铁塔怎么走。','Bonjour. Pour aller à la tour Eiffel, s’il vous plaît ?','您好。请问去埃菲尔铁塔怎么走？',[['Bonjour. Où habite la tour Eiffel ?','habiter 是“居住”，只用于人。'],['Tour Eiffel ! Vite !',NOHI]]);
 await say('agent','Prenez la ligne 11, puis changez à République. Ligne 9, descendez à Trocadéro.','坐 11 号线，然后在 République 换乘 9 号线，在 Trocadéro 下车。');
 await ask('agent','在哪一站下车？','À Trocadéro.','在 Trocadéro。',[['À République.','République 是换乘站（changez）。下车是 descendez。'],['À la ligne 11.','ligne 11 是线路，不是车站。']]);
 await build('买两张票。',"Je voudrais deux billets, s'il vous plaît",['billet','une'],'我想买两张票，谢谢。');learnQuiet('billet');
 await pay('agent',510);await say('agent','Voilà. Bon voyage !','给您。旅途愉快！')},
async bakery2(){
 await say('karim','Bonjour ! Comme d’habitude ?','您好！老样子？');
 await ask('karim','今天不一样。告诉他你要去野餐。','Non, aujourd’hui je fais un pique-nique !','不，今天我要去野餐！',[['Non, hier je fais un pique-nique !','hier 是昨天。'],['Oui, je suis un pique-nique !','这句是“我是一场野餐”。做活动用 faire。']]);
 await buy('karim',0,{quest:1,gone:1,fix:[['baguette',2],['tarte',2]]});await say('karim','Bon appétit et bon week-end !','祝好胃口，周末愉快！')},
async market2(){
 await say('nadia','Bonjour ! Vous voulez goûter ce fromage ?','您好！想尝尝这块奶酪吗？');
 await ask('nadia','当然想！','Oui, volontiers !','好啊，很乐意！',[['Oui, violon !','violon 是小提琴。“乐意”是 volontiers。'],['Je suis plein.','说吃饱别用 plein，用 je n’ai plus faim。']]);
 await say('nadia','Alors, c’est bon ?','怎么样，好吃吗？');await ask('nadia','非常好吃！',"C'est délicieux !",'很好吃！',[['Je suis délicieux !','这是“我很美味”。'],["C'est délicieuse !","c'est 后面的形容词用阳性：délicieux。"]]);
 await buy('nadia',0,{quest:1,gone:1,fix:[['fromage',1],['pomme',2]]});await say('nadia','Bon week-end !','周末愉快！')},
async picnic(){
 await say('lea2','Salut ! Tu es à l’heure !','嗨！你好准时！');
 await ask('lea2','现在你们是朋友了，怎么打招呼？','Salut Léa ! Ça va ?','嗨 Léa！你好吗？',[['Bonjour madame. Comment allez-vous ?','太正式了，她会以为你生气了。朋友之间用 tu 和 salut。'],['Adieu Léa !','adieu 是“永别”。']],'Ça va super bien, et toi ?');
 await build('告诉她你带了面包和奶酪。',"J'ai apporté du pain et du fromage",['suis','de la'].flatMap(s=>s.split(' ')),'我带了面包和奶酪。');
 await say('lea2','Miam ! Quel beau temps aujourd’hui !','好香！今天天气真好！');
 await ask('lea2','接着聊天气。','Oui, il fait beau et chaud.','是啊，天气又好又暖和。',[['Oui, il est beau et chaud.','il est beau 是“他很帅”。说天气用 il fait。'],['Oui, je suis chaud.','说自己觉得热用 j’ai chaud。je suis chaud 有歧义。']]);
 await say('lea2','Alors, qu’est-ce que tu penses de Paris ?','那么，你觉得巴黎怎么样？');
 await choose('lea2','说说你的真实想法。',[["J'aime beaucoup mon quartier.",'我非常喜欢我的街区。','Moi aussi, les voisins sont adorables.','我也是，邻居们都特别好。',2],['Paris est belle, mais trop bruyante.','巴黎很美，但太吵了。','C’est vrai. Va voir Strasbourg ou Lyon !','确实。去斯特拉斯堡或里昂看看！',2],['La Chine me manque un peu.','我有点想念中国。','Je comprends. Tu peux me faire un plat de chez toi ?','我懂。能给我做一道你家乡的菜吗？',3]]);
 await say('lea2','Et ton français est vraiment bien ! À ta nouvelle vie !','你的法语真的很棒！敬你的新生活！');
 S.won=1;S.energy=100;save();await say('lea2','La France est grande. Prends le train et raconte-moi !','法国很大。坐火车去看看，回来讲给我听！')},
async garden1(){
 await say('gaspard','Bonjour, bonjour ! Moi, c’est Gaspard, le blaireau du jardin.','你好你好！我是 Gaspard，花园里的老獾。');
 await say('gaspard','Ce jardin est à toi maintenant. Un potager, un verger, et de la place pour les animaux.','这个花园现在归你了。有菜园、果园，还有地方养动物。');
 const j=await choose('gaspard','他问：Qu’est-ce que tu veux planter en premier ?（最先想种什么？）',[['Des tomates, pour cuisiner.','番茄，拿来做菜。','Bon choix ! Voilà des graines.','好选择！种子拿着。',1],['Des fraises, je suis gourmand de nature !','草莓，我天生贪吃！','Ha ha, moi aussi ! Tiens.','哈哈，我也是！拿着。',1],['Des fleurs, pour les voisins.','花，送给邻居们。','Quelle bonne idée !','好主意！',1]]);
 const k=['tomate','fraise','fleur'][j];S.seeds[k]=(S.seeds[k]||0)+3;save();
 await ask('gaspard','种子每天都要浇水。他说的“浇水”是哪个词？','Arroser.','浇水。',[['Arrêter.','arrêter 是“停止”。'],['Arriver.','arriver 是“到达”。']]);
 await say('gaspard','Touche la terre pour semer, puis arrose chaque jour. Le puits arrose tout !','点一下土地播种，然后每天浇水。点水井可以一次浇完！')},
async party1(){
 await ask('moreau','告诉她你想请大家吃晚饭。','Je voudrais inviter tout le monde à dîner.','我想请大家来吃晚饭。',[['Je voudrais manger tout le monde.','天哪，这句是“我想把大家都吃掉”！'],['Je suis invité tout le monde.','“邀请”用 inviter 作动词：je voudrais inviter…']]);
 const j=await choose('moreau','她问：Où est-ce qu’on dîne ?（我们在哪儿吃？）',[['Dans mon jardin, sous les pêchers !','在我的花园，桃树下！','Oh, quelle merveille ! J’apporte des bougies.','哇，太美了！我带蜡烛来。',2],['Chez moi, au chaud.','在我家，暖和。','Parfait, ce sera cosy.','好极了，会很温馨。',2],['Au café de Léa.','在 Léa 的咖啡馆。','Très bien, elle a un piano !','很好，她那儿有钢琴！',2]]);S.party=['au jardin','chez toi','au café'][j];save();
 await say('moreau','Prépare deux plats, je m’occupe du dessert !','你准备两道菜，甜点交给我！')},
async party2(){
 const ds=Object.keys(RECIPES).filter(k=>S.bag[k]>0).slice(0,2);
 await say('moreau','Tout le monde est là, '+(S.party||'chez toi')+' ! On sent une bonne odeur…','大家都到齐了！闻着真香……');
 for(const k of ds){S.bag[k]--;learnPlate(k)}
 await ask('karim','开饭了，大家举杯。你说：','Santé ! Bon appétit !','干杯！祝大家好胃口！',[['Santé ! Bon courage !','bon courage 是“加油”，菜有那么难吃吗？'],['À tes souhaits !','这是别人打喷嚏时说的。']]);
 await say('nadia','C’est délicieux ! Tu as mis quoi dedans ?','太好吃了！里面放了什么？');
 await choose('lea','Léa 问：Et maintenant, quel est ton rêve ?（接下来，你的梦想是什么？）',[['Ouvrir un petit restaurant.','开一家小餐馆。','Je serai ta première cliente !','我要当你的第一位客人！',3,()=>{S.path='chef'}],['Faire pousser le plus beau jardin.','种出最美的花园。','Avec des moutons partout, j’espère !','希望到处都是绵羊！',3,()=>{S.path='jardin'}],['Voyager dans toute la France.','走遍整个法国。','Envoie-moi des cartes postales !','给我寄明信片！',3,()=>{S.path='voyage'}]]);
 const t={chef:'La cuisine 小厨师：以后你做的菜卖价多三成。',jardin:'Le jardin 小园丁：以后浇水不耗体力。',voyage:'Le voyage 旅行家：以后火车票半价。'}[S.path]||'';
 await screen(`<p class="fr" lang="fr">Quelle belle soirée !</p><p class="ctx">${t}</p><p class="zh">你收集了 ${Object.keys(S.words).length} 个单词、${S.phr.length} 句法语。主线到这里结束，日子还长：花园、菜谱、四座城市和邻居的委托都在等你。</p>`,'继续生活')}};
// Free conversations. Every answer is valid; the reply changes. [npc fr, npc zh, [[fr, zh, reply fr, reply zh, hearts], ...]]
const TALK={
moreau:[['Qu’est-ce que vous aimez faire le dimanche ?','您周日喜欢做什么？',[['J’aime dormir tard.','我喜欢睡懒觉。','Vous avez bien raison !','您做得对！',1],['Je vais au marché.','我去市场。','Alors on se croisera là-bas.','那我们会在那儿碰到。',1],['J’écris des lettres à ma famille.','我给家人写信。','Comme c’est touchant.','真让人感动。',2]]],['Mon chien s’appelle Caramel. Vous aimez les animaux ?','我的狗叫 Caramel。您喜欢动物吗？',[['Oui, je les adore !','喜欢，爱极了！','Caramel vous aime aussi, regardez !','Caramel 也喜欢您，您看！',2],['Je préfère les chats.','我更喜欢猫。','Chut, il va vous entendre !','嘘，他会听见的！',1],['J’ai un peu peur des chiens.','我有点怕狗。','Il est très doux, ne vous inquiétez pas.','他很温顺，别担心。',1]]],['Vous préférez l’automne ou le printemps ?','您更喜欢秋天还是春天？',[['Le printemps, pour les fleurs.','春天，因为有花。','Ah, les lilas en avril…','啊，四月的丁香……',2],['L’automne, pour les champignons.','秋天，因为有蘑菇。','Une bonne soupe, une couverture…','一碗好汤，一条毯子……',2],['L’hiver, sous la neige.','冬天，下雪的时候。','Brr ! Vous êtes courageux.','嘶！您真勇敢。',1]]]],
karim:[['Je me lève à quatre heures du matin. Et toi ?','我凌晨四点起床。你呢？',[['À sept heures.','七点。','C’est l’heure où le pain est chaud !','那正是面包刚出炉的时候！',1],['À midi, le week-end…','周末嘛，中午……','Ha ha, quelle chance !','哈哈，真幸福！',1],['Moi aussi, pour le jardin.','我也是，为了照顾花园。','Respect ! On est collègues.','佩服！我们算同行了。',2]]],['Tu connais le secret d’un bon pain ?','你知道好面包的秘密吗？',[['Le temps ?','时间？','Exactement ! Il faut attendre.','没错！要等。',2],['La farine ?','面粉？','Oui, mais surtout la patience.','对，但最重要的是耐心。',1],['L’amour !','爱！','Ha ! Tu parles comme un poète.','哈！你说话像个诗人。',2]]]],
lea:[['Tu fais quoi ce soir ?','你今晚做什么？',[['Je cuisine. Tu viens ?','我做饭。你来吗？','Avec plaisir, j’apporte du jus !','乐意之至，我带果汁！',2],['Je révise mon français.','我复习法语。','Sérieux ! Mais repose-toi aussi.','好认真！但也要休息。',1],['Rien du tout.','什么也不做。','Le meilleur programme !','最棒的安排！',1]]],['J’aimerais jouer de la musique au café. Tu en penses quoi ?','我想在咖啡馆演奏音乐。你觉得呢？',[['Excellente idée !','好主意！','Alors je commence samedi.','那我周六就开始。',2],['Oui, mais doucement.','好，但声音轻点。','Promis, juste du piano.','保证，只弹钢琴。',1],['Je peux chanter ?','我能唱歌吗？','Quoi ? Tu chantes ? Génial !','什么？你会唱歌？太棒了！',2]]]],
nadia:[['Les gens ne touchent pas les légumes ici, d’accord ?','在这儿顾客不要自己动手挑菜，好吗？',[['D’accord, c’est vous qui servez.','明白，由您来拿。','Voilà, tu connais les règles !','对，你懂规矩了！',2],['Pardon, je ne savais pas.','抱歉，我不知道。','Pas grave, on apprend.','没事，慢慢学。',1]]],['Quel est ton légume préféré ?','你最喜欢什么蔬菜？',[['La tomate !','番茄！','C’est un fruit, en fait. Chut !','其实那是水果。嘘！',1],['La carotte.','胡萝卜。','Ah, enfin quelqu’un de bon goût !','啊，总算遇到有品位的了！',2],['L’aubergine.','茄子。','Il faut essayer la ratatouille.','那你得试试普罗旺斯炖菜。',1]]]],
pharma:[['Vous dormez assez ?','您睡得够吗？',[['Oui, huit heures par nuit.','够，每晚八小时。','Parfait. Moi, je dors le jour.','很好。我嘛，白天睡。',1],['Non, je joue trop.','不够，我玩游戏太多。','Hou ! Au lit, ce soir !','呜！今晚早点睡！',1]]]],
agent:[['Je travaille toujours sous terre. Il fait quel temps, dehors ?','我总在地下工作。外面天气怎么样？',[['Il fait beau.','天气很好。','Tant mieux pour vous !','那您真幸运！',1],['Il pleut.','在下雨。','Alors je suis bien ici.','那我待在这儿挺好。',1],['Il y a du vent.','有风。','Tenez votre chapeau !','抓好您的帽子！',1]]]],
gaspard:[['La terre, il faut lui parler. Tu lui dis quoi ?','要跟土地说话。你会对它说什么？',[['Merci !','谢谢！','Bien. Elle entend tout.','很好。它什么都听得见。',2],['Pousse, pousse, pousse !','快长，快长，快长！','Ho ho ! Doucement, elle prend son temps.','呵呵！慢点，它有自己的节奏。',1]]],['Tu sais pourquoi les pêchers poussent contre un mur ?','你知道桃树为什么贴着墙长吗？',[['Pour la chaleur ?','为了暖和？','Oui ! Le mur garde le soleil pour la nuit.','对！墙把阳光存到夜里。',2],['Pour se cacher ?','为了躲起来？','Ha ha ! Non, pour avoir chaud la nuit.','哈哈！不是，是为了夜里暖和。',1]]]],
lea2:[['On est bien ici, non ?','在这儿真舒服，对吧？',[['Oui, restons encore un peu.','嗯，再待一会儿吧。','D’accord, regarde les nuages.','好，看云吧。',1],['On monte sur la tour ?','我们上铁塔吗？','Par les escaliers ? Tu es fou !','走楼梯？你疯啦！',1]]]],
odile:[['Bienvenue dans la Petite France ! Tu arrives d’où ?','欢迎来到小法兰西！你从哪儿来？',[['De Paris, en train.','从巴黎，坐火车来的。','Moins de deux heures, c’est rapide !','不到两小时，真快！',1],['De Chine, mais j’habite à Paris.','从中国来，但住在巴黎。','Quel voyage ! Moi, je vole jusqu’en Afrique.','好远的路！我会一直飞到非洲。',2]]],['On dit que les cigognes apportent les bébés. Tu y crois ?','都说鹳鸟会送来宝宝。你信吗？',[['Bien sûr !','当然！','Chut, c’est un métier secret.','嘘，这是秘密工作。',2],['Pas vraiment…','不太信……','Tant mieux, je suis fatiguée !','那更好，我累坏了！',1]]]],
leon:[['Tu as trouvé une traboule ?','你找到暗道了吗？',[['Oui, derrière une petite porte !','找到了，在一扇小门后面！','Bravo ! Parle doucement, des gens habitent là.','厉害！小声点，里面有人住。',2],['Non, c’est quoi ?','没有，那是什么？','Un passage caché entre deux rues.','两条街之间的隐秘通道。',1]]],['Lyon est la capitale de la gastronomie, tu es d’accord ?','里昂是美食之都，你同意吗？',[['Absolument !','完全同意！','Tu es mon ami pour la vie.','你是我一辈子的朋友。',2],['Je dois goûter d’abord.','我得先尝尝。','Très juste. À table !','说得对。上桌！',2]]]],
mina:[['La mer ou la montagne ?','海边还是山里？',[['La mer, toujours !','海边，永远！','Miaou… pardon, moi aussi !','喵……抱歉，我也是！',2],['La montagne.','山里。','À Nice, on a les deux !','尼斯两样都有！',1]]],['Tu t’assieds sur une chaise bleue avec moi ?','跟我一起坐蓝椅子吗？',[['Volontiers.','乐意。','On regarde la mer sans rien dire.','我们安静地看海。',2],['Je préfère me baigner !','我更想下水！','Attention, ce sont des galets !','小心，这里是鹅卵石滩！',1]]]],
margaux:[['Tu marches dans le miroir d’eau ?','你去水镜里踩水吗？',[['Oui, sans chaussures !','去，光着脚！','Plouf ! Moi, je n’en porte jamais.','扑通！我从来不穿鞋。',2],['Non, je prends des photos.','不，我拍照。','Le soir, c’est magnifique.','傍晚特别美。',1]]],['Pain au chocolat ou chocolatine ?','说 pain au chocolat 还是 chocolatine？',[['Chocolatine !','Chocolatine！','Ah ! Tu es des nôtres !','啊！你是我们的人！',2],['Pain au chocolat…','Pain au chocolat……','Pas ici, malheureux ! On dit chocolatine.','在这儿可别这么说！我们叫 chocolatine。',1]]]]};
