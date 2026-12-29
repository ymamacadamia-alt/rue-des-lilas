// The five days. Each quest: [id, Chinese text, who/what triggers it].
const DAYS=['mardi','mercredi','jeudi','vendredi','samedi','dimanche','lundi'];
const OPEN={boul:1,cafe:2,pharm:3,marche:3,metro:4};
const PLAN={
1:[['notes','在家里点 4 样东西，给它们贴上法语标签'],['moreau1','出门，跟邻居 Mme Moreau 打招呼','moreau'],['baker1','去面包店买一根法棍','karim'],['sleep','回家睡觉（点床）']],
2:[['cafe1','去咖啡馆点早餐','lea'],['shift','给 Léa 帮忙，招待 4 位客人','lea'],['sleep','回家睡觉（点床）']],
3:[['pharma1','你头疼。去药店买药','pharma'],['market1','去市场买菜，再买一束花','nadia'],['moreau2','把花送给 Mme Moreau','moreau'],['sleep','回家睡觉（点床）']],
4:[['sms','手机响了。看看桌上的手机','telephone'],['agent1','去地铁站问路、买票','agent'],['shift','去咖啡馆上班','lea'],['sleep','回家睡觉（点床）']],
5:[['bakery2','去面包店买野餐吃的','karim'],['market2','去市场买奶酪和水果','nadia'],['ride','坐地铁去埃菲尔铁塔（点列车）'],['picnic','跟 Léa 野餐','lea2'],['sleep','坐地铁回家睡觉（点床）']]};
const planFor=d=>PLAN[d]||[['shift','去咖啡馆上班','lea'],d%2?['shopB','去面包店买今天的面包','karim']:['shopM','去市场买菜','nadia'],['sleep','回家睡觉（点床）']];
const rnd=n=>Math.random()*n|0,shuf=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
const NOHI='在法国进店先说 Bonjour。不打招呼直接开口，会显得很不礼貌。';
async function buy(who,pool,opt={}){
 const ks=opt.fix||shuf(pool).slice(0,2).map(k=>[k,1+rnd(k=='fleur'||k=='fromage'||k=='poisson'?1:3)]);
 const fr='Je voudrais '+joinFr(ks.map(k=>qf(...k)))+", s'il vous plaît",zh='请给我'+joinZh(ks.map(k=>qz(...k)))+'。';
 const sum=ks.reduce((t,[k,n])=>t+N[k][5]*n,0);
 if(!opt.quest&&S.money<sum){await say(who,'Désolé, ça fait '+priceFr(sum)+'.','抱歉，一共 '+euro(sum)+'。（钱不够，去咖啡馆打工吧）');throw'bye'}
 await build('你要买：'+joinZh(ks.map(k=>qz(...k))),fr,[ks[0][0]&&N[ks[0][0]][0]=='un'?'une':'un','veux'],zh);
 await pay(who,sum);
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
 await ask('karim','不要别的了。',"C'est tout, merci.",'就这些，谢谢。',[['Oui, merci.','说 Oui 他会一直等你说还要什么。'],['Bonsoir.','Bonsoir 是“晚上好”。']]);
 await pay('karim',130);S.bag.baguette=(S.bag.baguette||0)+1;learnQuiet('baguette');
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
 await say('lea','Vous parlez bien ! Je cherche quelqu’un pour m’aider. Ça vous intéresse ?','您说得真好！我在找人帮忙，您有兴趣吗？');
 await ask('lea','你正缺钱。','Oui, avec plaisir !','好啊，非常乐意！',[['Non, pas du tout.','这是“不，一点也不”。工作就没了！'],['Oui, je suis plaisir.','固定搭配是 avec plaisir。']],'Super ! On peut se tutoyer. Moi, c’est Léa.');
 await say('lea','Écoute bien les clients. C’est parti !','仔细听客人说什么。开始吧！（她提议互称 tu，你们算朋友了。）')},
async shift(){
 S.energy=Math.max(5,S.energy-30);let tips=0;const ps=['cafe','the','jus','eau','croissant','gateau'];
 for(let i=1;i<=4;i++){const ks=shuf(ps).slice(0,Math.min(3,1+(i>1)+(S.day>3&&i>2))).map(k=>[k,1+rnd(3)]);
  const first=await order(ks,i);tips+=first?300:150}
 S.money+=tips;save();hud();
 await say('lea','Bravo ! Voilà ton argent : '+priceFr(tips)+'.','干得好！这是你的工钱：'+euro(tips)+'。')},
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
 await say('nadia','Vous voulez autre chose ?','您还要别的吗？');
 await ask('nadia','想问那束花多少钱。',"C'est combien, les fleurs ?",'这些花多少钱？',[["C'est comment, les fleurs ?",'comment 是“怎么样”，combien 才是“多少”。'],["Il est quelle heure, les fleurs ?",'quelle heure 是问几点。']]);
 await pay('nadia',600);S.bag.fleur=1;learnQuiet('fleur');await say('nadia','Merci ! Bonne soirée !','谢谢！祝您晚上愉快！')},
async moreau2(){
 await say('moreau','Oh, bonjour ! Vous allez mieux ?','哦，您好！您好些了吗？');
 await ask('moreau','好多了，谢谢。','Oui, beaucoup mieux, merci !','嗯，好多了，谢谢！',[['Oui, beaucoup bon, merci !','bon 的比较级不规则；身体“好些”用 mieux。'],['Je suis meilleur.','这句是“我更优秀”。身体好转说 je vais mieux。']]);
 await build('把花送给她：这是送给您的！',"C'est pour vous",['toi','par'],'这是送给您的！');S.bag.fleur=0;
 await say('moreau','Comme c’est gentil ! J’adore les fleurs. Merci beaucoup !','您真好！我最喜欢花了。太感谢了！');
 await ask('moreau','她道谢，礼貌地回：','Je vous en prie.','不客气。',[["De rien, ma vieille !",'“别客气，老伙计！”对长辈太随便了。'],['Pardon.','pardon 是“对不起、借过”。']],'Venez prendre un café un jour !')},
async sms(){
 await say('telephone','Salut ! Demain, c’est samedi. On fait un pique-nique ?','嗨！明天周六。我们去野餐吧？');
 await say('telephone','Rendez-vous à quinze heures, devant la tour Eiffel. Apporte du pain et du fromage !','下午三点，铁塔前见。带上面包和奶酪！');
 await ask('telephone','几点见面？',"À trois heures de l'après-midi.",'下午三点。',[['À cinq heures du matin.','quinze 是 15，cinq 是 5。读音不一样哦。'],["À deux heures de l'après-midi.",'quinze heures 是 15 点，也就是下午三点。']]);
 await ask('telephone','回短信给朋友：','Super, à demain !','太好了，明天见！',[['Veuillez agréer mes salutations.','这是正式信函的结尾，发给朋友太好笑了。'],['Super, à hier !','hier 是昨天。']],'Bisous !')},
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
 await build('我非常喜欢我住的街区。',"J'aime beaucoup mon quartier",['ma','très'],'我非常喜欢我的街区。');
 await say('lea2','Et ton français est vraiment bien ! À ta nouvelle vie !','你的法语真的很棒！敬你的新生活！');
 S.won=1;S.energy=100;save();
 await screen('<p class="fr">Bravo !</p><p class="ctx">你在巴黎生活了五天，收集了 '+Object.keys(S.words).length+' 个单词、'+S.phr.length+' 句日常法语。</p><p class="zh">丁香街的日子还会继续：每天都有新的客人、新的购物单，睡前会帮你复习记得最不牢的单词。</p>','继续生活')},
async shopB(){await hello('karim','Bonjour ! Qu’est-ce que je vous sers ?');await buy('karim',['baguette','croissant','painchoc','tarte'],{});await say('karim','Merci, à demain !','谢谢，明天见！')},
async shopM(){await hello('nadia','Bonjour ! Vous désirez ?');await buy('nadia',['pomme','tomate','carotte','citron','fromage','oeuf','poisson'],{});await say('nadia','Merci, bonne journée !','谢谢，祝您愉快！')}};
const SMALL=[['Il fait beau, non ?','天气真好，不是吗？'],['Caramel, assis ! Ah, ce chien…','Caramel，坐下！唉，这狗……'],['Vous avez bien dormi ?','您睡得好吗？'],['Bonne journée !','祝您愉快！']];
const CHAT={
async moreau(){await say('moreau',...SMALL[rnd(4)])},
karim:()=>Q.shopB(),nadia:()=>Q.shopM(),
async lea(){if(!isDone('cafe1')&&S.day<3)return say('lea','Bonjour !','您好！');if(S.energy<30)return say('lea','Tu n’as pas l’air en forme. Mange quelque chose !','你看起来没精神。去吃点东西！（回家点冰箱，或者睡觉）');
 const c=await screen('<span class="who">Léa</span><p class="fr">Tu veux travailler ?</p><p class="zh">你想上班吗？会消耗体力，赚 6 到 12 €。</p>','Oui !','Pas maintenant.');if(c==0)await Q.shift()},
pharma:()=>say('pharma','Bonjour ! Tout va bien ?','您好！一切都好吗？'),
agent:()=>say('agent','Attention à la marche !','小心台阶！'),
lea2:()=>say('lea2','On est bien ici, non ?','在这儿真舒服，对吧？')};
