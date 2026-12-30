// B1 content: longer listening, typed grammar gaps, the evening journal and the second story arc.
const SIZE_FEM=k=>N[k][0]=='une';
function hardOrder(ks){
 const its=['cafe','the','jus','eau','croissant','gateau'],d=shuf(its.filter(k=>!ks.some(x=>x[0]==k)))[0],f=ks.map(k=>qf(...k)),rest=f.slice(1),tail=rest.length?' Et avec ça, '+joinFr(rest)+'.':'';
 return shuf([
  `Bonjour ! J'aurais voulu ${qf(d,1)}… Ah non, finalement, mettez-moi plutôt ${f[0]}.${tail}`,
  `Bonjour, est-ce que je pourrais avoir ${joinFr(f)}, s'il vous plaît ? Mon ami voulait ${qf(d,1)}, mais il a changé d'avis.`,
  `Alors, pour nous ce sera ${joinFr(f)}. Et surtout pas ${SIZE_FEM(d)?'de':/^[aeiouhœ]/.test(N[d][1])?"d'":'de'}${/^[aeiouhœ]/.test(N[d][1])&&!SIZE_FEM(d)?'':' '}${N[d][1]}, on vient d'en prendre !`])[0].replace(/pas de (?=[aeiouœ])/,"pas d'")}
// Grammar journal: [sentence, answer(s), Chinese, rule]
const GR=[
["Il faut que je ___ (faire) les courses avant midi.",'fasse','我得在中午前去买菜。','il faut que 后面用虚拟式：que je fasse。'],
["Je suis content·e que tu ___ (être) là.",'sois','你在这儿我很高兴。','表达情感的 être content que 后面用虚拟式：que tu sois。'],
["Je voudrais que tu ___ (venir) avec moi au marché.",'viennes','我希望你跟我一起去市场。','vouloir que 后面用虚拟式：que tu viennes。'],
["Bien qu'il ___ (pleuvoir), je vais au jardin.",'pleuve','虽然下雨，我还是去花园。','bien que 后面用虚拟式：qu’il pleuve。'],
["Je t'appelle pour que tu ___ (savoir) la vérité.",'saches','我打给你，好让你知道真相。','pour que 后面用虚拟式：que tu saches。'],
["Si j'avais plus de temps, je ___ (planter) des fraises.",'planterais','要是我时间更多，我会种草莓。','si + 未完成过去时，主句用条件式现在时。'],
["Si tu ___ (avoir) une voiture, tu irais où ?",'avais','如果你有车，你会去哪儿？','si 从句用未完成过去时，不能用条件式。'],
["À ta place, je lui ___ (dire) tout.",'dirais','我要是你，就全告诉他。','à ta place 给建议，用条件式：je dirais。'],
["Quand j'étais enfant, nous ___ (habiter) à la campagne.",'habitions','我小时候我们住在乡下。','描述过去的状态用未完成过去时：nous habitions。'],
["Pendant que je dormais, le chat ___ (manger) le fromage.",'a mangé','我睡觉的时候，猫把奶酪吃了。','背景用未完成过去时，突发的动作用复合过去时：a mangé。'],
["Hier, elle ___ (aller) à Lyon en train.",'est allée','昨天她坐火车去了里昂。','aller 用 être 作助动词，过去分词配合主语：est allée。'],
["Nous nous ___ (lever) très tôt ce matin.",'sommes levés','我们今天早上起得很早。','代动词的复合过去时用 être：nous nous sommes levés。'],
["Quand je suis arrivé·e, le train ___ (partir) cinq minutes plus tôt.",'était parti','我到的时候，火车五分钟前就开走了。','比过去更早的事用愈过去时：était parti。'],
["Des tomates ? Oui, j'___ ai planté beaucoup.",'en','番茄？对，我种了很多。','代替 des + 名词，用 en。'],
["Le marché ? J'___ vais tous les mardis.",'y','市场？我每周二都去。','代替地点用 y。'],
["Ces fleurs, je les ai ___ (acheter) pour toi.",'achetées','这些花我是买给你的。','直接宾语 les 在前面，过去分词要配合：achetées（阴性复数）。'],
["Tu as parlé à Karim ? — Oui, je ___ ai parlé hier.",'lui','你跟 Karim 说了吗？嗯，我昨天跟他说了。','parler à quelqu’un，间接宾语用 lui。'],
["Voici le jardin ___ je t'ai parlé.",'dont','这就是我跟你说过的那个花园。','parler de，关系代词用 dont。'],
["C'est la rue ___ j'habite.",'où','这就是我住的那条街。','表示地点的关系代词用 où。'],
["C'est moi ___ ai fait cette tarte.",'qui','这个挞是我做的。','作主语的关系代词用 qui，动词跟着 moi 变位。'],
["Je lis un livre en ___ (attendre) le métro.",'attendant','我一边等地铁一边看书。','en + 现在分词表示同时：en attendant。'],
["Cette tarte est ___ que l'autre. (bon, 比较级)",'meilleure','这个挞比那个好吃。','bon 的比较级是 meilleur，阴性 meilleure。'],
["Elle chante ___ que moi. (bien, 比较级)",'mieux','她唱得比我好。','bien 的比较级是 mieux。'],
["Les murs ___ (construire) au XVIIe siècle. (被动态，复合过去时)",'ont été construits','这些墙建于 17 世纪。','被动态复合过去时：ont été + 过去分词，配合主语。'],
["J'habite ici ___ trois mois. (从三个月前到现在)",'depuis','我在这儿住了三个月了。','动作仍在继续，用 depuis + 现在时。'],
["Je n'ai ___ (什么都没) mangé ce matin.",'rien','我今天早上什么都没吃。','ne … rien，复合时态里 rien 放在助动词后面。'],
["Dès que tu ___ (arriver), appelle-moi. (将来时)",'arriveras','你一到就给我打电话。','dès que 指将来的事，法语要用将来时。'],
["Il m'a demandé ___ je voulais du thé.",'si','他问我要不要茶。','转述一般疑问句用 si。'],
["Elle a dit qu'elle ___ (venir) le lendemain.",'viendrait','她说她第二天会来。','过去时间接引语里，将来时变成条件式：viendrait。'],
["Avant de ___ (partir), éteins la lumière.",'partir','走之前把灯关掉。','avant de 后面用动词原形。'],
["Après ___ (finir) le travail, je suis rentré·e.",'avoir fini','做完工作以后我就回家了。','après 后面用不定式过去时：avoir fini。'],
["Je me ___ (souvenir) de mon premier jour à Paris.",'souviens','我记得到巴黎的第一天。','se souvenir de：je me souviens。']];
async function journal(){const ids=shuf(GR.map((_,i)=>i)).sort((a,b)=>(S.gr[a]||0)-(S.gr[b]||0)).slice(0,3);let ok=0;
 for(let n=0;n<ids.length;n++){const i=ids[n],[t,a,z,r]=GR[i],good=await fill(null,`Mon journal，第 ${n+1} 条，共 3 条。把括号里的词变成合适的形式。`,t,a,z,r);if(good)ok++;S.gr[i]=good?Math.min(3,(S.gr[i]||0)+1):0;save()}}
// Longer conversations: listen, understand, then react.
const B1={
moreau:[async w=>{await story(w,"Quand j'étais jeune, je travaillais à la poste de Belleville. Je connaissais tout le quartier. Un jour, j'ai trouvé une lettre sans adresse, juste avec un prénom : Hélène. C'était pour moi. C'est comme ça que j'ai rencontré mon mari.",'我年轻时在 Belleville 的邮局工作，整个街区我都认识。有一天，我发现一封没有地址的信，上面只有一个名字：Hélène。那是写给我的。我就是这样认识了我丈夫。');
  await ask(w,'这封信有什么特别？',"Il n'y avait pas d'adresse dessus.",'上面没有地址。',[["Elle était arrivée trop tard.",'她没说信迟到了，只说 sans adresse。'],["Elle était écrite par sa mère.",'写信的是她后来的丈夫。']]);
  await fill(w,'继续问她。',"Et vous lui ___ (répondre) ? (复合过去时)",'avez répondu','那您给他回信了吗？','répondre 的过去分词是 répondu，用 avoir。');
  await choose(w,'她笑了：Bien sûr ! Et vous, vous écrivez encore des lettres ?',[["Oui, je trouve ça plus sincère qu'un message.",'写，我觉得比短信更真诚。','Je suis tout à fait d’accord avec vous.','我完全同意。',2],["Presque jamais, je n'ai pas la patience.",'几乎不写，我没那个耐心。','C’est dommage, on perd quelque chose.','可惜，我们失去了点什么。',1]])},
 async w=>{await story(w,"Je suis un peu inquiète. Caramel ne mange plus depuis deux jours. Le vétérinaire dit qu'il n'est pas malade, mais qu'il s'ennuie. Il voudrait que je le promène plus souvent, mais avec mon genou, ce n'est pas facile.",'我有点担心。Caramel 两天没吃东西了。兽医说他没病，只是无聊。他希望我多遛遛狗，可我膝盖不好，不容易。');
  await ask(w,'Caramel 为什么不吃东西？',"Parce qu'il s'ennuie.",'因为他无聊。',[["Parce qu'il est malade.",'兽医说他没生病：il n’est pas malade。'],["Parce qu'il a mal au genou.",'膝盖疼的是 Mme Moreau。']]);
  await fill(w,'主动帮忙：我要是您，会请人帮忙。',"À votre place, je ___ (demander) de l'aide.",'demanderais','我要是您，会请人帮忙。','à votre place 后面用条件式：je demanderais。');
  await choose(w,'你想怎么帮她？',[["Je peux le promener tous les matins, si vous voulez.",'您愿意的话，我每天早上可以遛他。','Vous feriez ça pour moi ? Vous êtes un ange !','您愿意为我这么做？您真是天使！',3],["Et si on y allait ensemble, tout doucement ?",'要不我们一起去，慢慢走？','Quelle bonne idée, ça me fera du bien aussi.','好主意，对我也有好处。',3]])}],
karim:[async w=>{await story(w,"Avant d'être boulanger, j'étais comptable. Je gagnais bien ma vie, mais je m'ennuyais à mourir. À trente-cinq ans, j'ai tout quitté pour passer mon CAP. Ma famille pensait que j'étais fou. Aujourd'hui, ils viennent chercher leur pain ici !",'当面包师之前，我是会计。挣得不错，但无聊得要命。三十五岁时我放弃一切去考了职业证书（CAP）。家人觉得我疯了。现在他们都来我这儿买面包！');
  await ask(w,'他为什么换工作？',"Il s'ennuyait dans son ancien métier.",'他在以前的工作里觉得无聊。',[["Il ne gagnait pas assez d'argent.",'正相反，他说 je gagnais bien ma vie。'],["Sa famille le lui avait demandé.",'家人觉得他疯了。']]);
  await fill(w,'表达你的看法。',"Je trouve que tu ___ (avoir) raison de changer. (复合过去时)",'as eu','我觉得你换行换对了。','avoir 的过去分词是 eu：tu as eu raison。');
  await choose(w,'他问：Et toi, si tu pouvais changer de vie, tu ferais quoi ?',[["J'ouvrirais une petite librairie au bord de la mer.",'我会在海边开一家小书店。','Avec un coin café, j’espère !','希望有个咖啡角！',2],["Je ne changerais rien, je suis bien ici.",'我什么都不改，我在这儿很好。','Ça, c’est la vraie richesse.','这才是真正的富有。',2],["Je partirais faire le tour du monde.",'我会去环游世界。','N’oublie pas de m’envoyer des recettes !','别忘了给我寄食谱！',2]])},
 async w=>{await story(w,"J'ai un problème avec un client. Il commande vingt croissants chaque samedi, mais il oublie toujours de payer. Il promet qu'il passera la semaine suivante, et il ne vient jamais. Je ne voudrais pas le vexer, mais ça commence à faire beaucoup.",'我有个顾客的问题。他每周六订二十个可颂，但总忘了付钱。他保证下周来付，却从来不来。我不想得罪他，但欠得越来越多了。');
  await ask(w,'Karim 担心什么？',"De vexer son client.",'怕得罪顾客。',[["De manquer de croissants.",'他没说可颂不够。'],["De fermer le samedi.",'他没提关门。']]);
  await choose(w,'给他出个主意。',[["Il vaudrait mieux lui en parler franchement.",'最好坦率地跟他谈。','Tu as raison, je vais prendre mon courage à deux mains.','你说得对，我鼓起勇气去说。',2],["À ta place, je lui enverrais une facture avec un petit mot.",'我要是你，就寄张账单，附张小纸条。','Poli, mais clair. J’aime bien.','礼貌又清楚。我喜欢。',3],["Demande-lui de payer d'avance à partir de maintenant.",'从现在起让他先付钱。','Radical, mais efficace !','够狠，但有效！',1]]);
  await fill(w,'鼓励他。',"Il faut que tu lui ___ (dire) la vérité.",'dises','你得告诉他真话。','il faut que 后面用虚拟式：que tu dises。')}],
lea:[async w=>{await story(w,"Tu ne devineras jamais ! Hier soir, un critique gastronomique est venu au café. Je ne l'ai pas reconnu, alors je lui ai servi le reste de soupe de midi. Il a tout mangé et il en a redemandé. L'article sort demain, je suis morte de trouille.",'你绝对猜不到！昨晚一位美食评论家来了咖啡馆。我没认出来，就给他端了中午剩的汤。他全喝完了，还又要了一碗。文章明天出来，我怕死了。');
  await ask(w,'“morte de trouille”是什么意思？',"Elle a très peur.",'她非常害怕。',[["Elle est très fatiguée.",'累坏了是 morte de fatigue。avoir la trouille 是口语的“害怕”。'],["Elle a trop mangé.",'吃东西的是评论家。']]);
  await fill(w,'安慰她。',"S'il en a redemandé, c'est qu'il l'___ (aimer). (复合过去时，阴性：la soupe)",['a aimée','a aimé'],'他又要了一碗，说明他喜欢。','l’ 代替 la soupe，在动词前，过去分词配合：aimée。');
  await choose(w,'你再说一句。',[["Même si l'article est mauvais, tes clients t'adorent.",'就算文章不好，你的客人也爱你。','Oh, tu vas me faire pleurer.','哦，你要把我弄哭了。',3],["On le lira ensemble demain, d'accord ?",'明天我们一起看，好吗？','D’accord. Apporte des croissants, au cas où.','好。带上可颂，以防万一。',2]])},
 async w=>{await story(w,"Mon propriétaire veut augmenter le loyer de deux cents euros. Je pourrais accepter, déménager le café, ou bien me battre avec l'association du quartier. Je n'arrive pas à me décider. Qu'est-ce que tu ferais, toi ?",'房东想把房租涨两百欧。我可以接受，可以把咖啡馆搬走，或者跟街区协会一起抗争。我拿不定主意。换作你会怎么做？');
  await choose(w,'给她建议，并说明理由。',[["Bats-toi ! Ce café fait partie du quartier.",'抗争吧！这家咖啡馆是街区的一部分。','Tu as raison. Je les appelle dès demain.','你说得对。我明天就给他们打电话。',3],["Négocie d'abord, un compromis est toujours possible.",'先谈判，总能找到折中方案。','Je vais lui proposer cent euros, alors.','那我提议涨一百欧。',2],["Et si tu déménageais près du canal ? Il y a plus de monde.",'要不搬到运河边？那边人更多。','Hmm… l’idée me plaît, mais mes habitués ?','嗯……我喜欢这主意，可我的老顾客呢？',1]]);
  await fill(w,'说出你的支持。',"Quoi que tu ___ (décider), je serai là.",'décides','无论你怎么决定，我都会在。','quoi que 后面用虚拟式：quoi que tu décides。')}],
nadia:[async w=>{await story(w,"Cette année, la récolte est catastrophique. Il a gelé en avril, puis il n'a pas plu pendant deux mois. Du coup, les prix augmentent, et les clients pensent que c'est moi qui exagère ! J'aimerais qu'ils comprennent d'où viennent les légumes.",'今年收成一塌糊涂。四月结冰，之后两个月没下雨。所以价格涨了，顾客还以为是我乱涨价！我希望他们明白蔬菜是怎么来的。');
  await ask(w,'价格为什么涨？',"À cause du gel et de la sécheresse.",'因为霜冻和干旱。',[["Parce que Nadia veut gagner plus.",'这是顾客的误会。'],["Grâce à la pluie.",'她说两个月没下雨。而且 grâce à 用于好的原因。']]);
  await fill(w,'帮她向顾客解释。',"Les légumes sont chers ___ de la sécheresse. (因为，坏的原因，两个词)",'à cause','因为干旱，蔬菜很贵。','坏的原因用 à cause de，好的原因用 grâce à。');
  await choose(w,'你有什么主意？',[["Tu pourrais inviter les clients à visiter les champs.",'你可以邀请顾客参观田地。','Excellent ! Ils verraient le travail que c’est.','太好了！他们就能看到这有多辛苦。',3],["Affiche un petit panneau qui explique la situation.",'贴个小牌子解释情况。','Simple et clair. Je le fais ce soir.','简单明了。我今晚就写。',2]])}],
pharma:[async w=>{await story(w,"Beaucoup de gens viennent me voir pour des antibiotiques dès qu'ils ont un rhume. Or, les antibiotiques sont inutiles contre les virus. Ce qu'il faut, c'est du repos, de l'eau, et un peu de patience. Mais ça, personne ne veut l'entendre !",'很多人一感冒就来找我要抗生素。可是抗生素对病毒没用。需要的是休息、喝水和一点耐心。但没人爱听这个！');
  await ask(w,'“Or” 在这里表示什么？',"Une opposition, comme « pourtant ».",'转折，类似 pourtant（然而）。',[["Un métal précieux.",'l’or 确实是金子，但句首的 or 是连词。'],["Une conséquence, comme « donc ».",'结果用 donc。or 引出一个相反的事实。']]);
  await fill(w,'说你会照做。',"D'accord, je me ___ (reposer) ce week-end. (将来时)",'reposerai','好的，我周末会休息。','简单将来时：je me reposerai。');
  await choose(w,'他点点头：Et vous, que faites-vous quand vous êtes malade ?',[["Je bois du thé au gingembre, comme ma grand-mère.",'我喝姜茶，跟我奶奶一样。','Votre grand-mère était une sage.','您奶奶是位智者。',2],["Je dors toute la journée sous la couette.",'我在被窝里睡一整天。','C’est exactement ce que je prescris.','这正是我开的方子。',2]])}],
agent:[async w=>{await story(w,"Mesdames et messieurs, en raison d'un colis abandonné, le trafic est interrompu sur la ligne 11 entre République et Place des Fêtes. La reprise est estimée à dix-huit heures trente. Nous vous prions de nous excuser pour la gêne occasionnée.",'各位乘客，由于发现遗留包裹，11 号线 République 至 Place des Fêtes 区间暂停运行。预计 18 点 30 分恢复。给您带来不便，敬请谅解。');
  await ask(w,'地铁为什么停了？',"Quelqu'un a laissé un paquet.",'有人落下了一个包裹。',[["Les conducteurs sont en grève.",'罢工是 une grève，广播里没提。'],["Il y a eu un accident.",'广播说的是 un colis abandonné。']]);
  await ask(w,'什么时候恢复？',"À six heures et demie du soir.",'晚上六点半。',[["À huit heures et demie du soir.",'dix-huit heures trente 是 18:30。'],["On ne sait pas encore.",'广播给了预计时间：estimée à…']]);
  await fill(w,'你想知道怎么绕路。',"Pourriez-vous me dire ___ je peux aller à Châtelet ? (怎样)",'comment','您能告诉我怎么去 Châtelet 吗？','间接疑问句用陈述语序：comment je peux…')}],
gaspard:[async w=>{await story(w,"Mon grand-père disait que pour comprendre un jardin, il faut l'observer pendant un an sans rien toucher. Les gens veulent des résultats tout de suite. Moi, plus je vieillis, plus je pense qu'il avait raison. Un jardin, ça ne se commande pas, ça s'écoute.",'我爷爷说，要懂一座花园，得观察它一整年，什么都不碰。人们都想马上见效。我嘛，年纪越大越觉得他说得对。花园不是用来指挥的，是用来倾听的。');
  await ask(w,'他爷爷的建议是什么？',"Regarder le jardin longtemps avant d'agir.",'动手之前先长久地观察花园。',[["Planter tout de suite pour gagner du temps.",'正相反，sans rien toucher 是什么都不碰。'],["Ne jamais entrer dans le jardin.",'是不碰，不是不进去。']]);
  await fill(w,'用“越……越……”接话。',"Plus je jardine, ___ je suis calme.",'plus','我越种花，心越静。','plus…, plus… 表示“越……越……”。');
  await choose(w,'你同意吗？',[["Oui, on est toujours trop pressés.",'同意，我们总是太着急。','Assieds-toi, on va écouter les abeilles.','坐下，我们听听蜜蜂。',3],["Je comprends, mais j'ai faim maintenant, moi !",'我懂，可我现在就饿了！','Ha ha ! Les radis, alors. Trois semaines.','哈哈！那种小萝卜吧，三周就好。',2]])}],
odile:[async w=>{await story(w,"Tu sais que l'Alsace a changé de pays quatre fois entre 1870 et 1945 ? Mon arrière-grand-mère a changé de nationalité sans jamais déménager ! C'est pour ça qu'ici, beaucoup de gens ont gardé l'alsacien, même si les jeunes le parlent de moins en moins.",'你知道吗，1870 到 1945 年间阿尔萨斯换了四次国家！我曾祖母从没搬过家，国籍却变了好几次。所以这里很多人保留了阿尔萨斯语，虽然年轻人说得越来越少。');
  await ask(w,'她曾祖母为什么换了国籍？',"Parce que la région changeait de pays.",'因为这个地区一直在换国家。',[["Parce qu'elle voyageait beaucoup.",'她从没搬过家：sans jamais déménager。'],["Parce qu'elle s'est mariée.",'没有提到结婚。']]);
  await fill(w,'说说你的感受。',"Je ne savais pas que l'histoire de la région ___ (être) si compliquée.",'était','我不知道这个地区的历史这么复杂。','主句是过去时，从句用未完成过去时：était。')}],
leon:[async w=>{await story(w,"Les traboules servaient surtout aux canuts, les ouvriers de la soie. Ils pouvaient transporter leurs tissus à l'abri de la pluie. Et pendant la guerre, la Résistance les a utilisées pour échapper aux contrôles. Aujourd'hui, on les visite, mais il faut respecter les habitants.",'暗道主要是给丝绸工人（canuts）用的，运布料时不怕淋雨。战争期间，抵抗运动用它们躲避盘查。如今可以参观，但要尊重住户。');
  await ask(w,'丝绸工人为什么走暗道？',"Pour protéger la soie de la pluie.",'为了不让丝绸淋雨。',[["Pour ne pas payer d'impôts.",'他没提到税。'],["Pour cacher des armes.",'战争时期是抵抗运动在用，用来躲盘查。']]);
  await fill(w,'复述一下。',"Les traboules ___ (utiliser) par la Résistance. (被动态，复合过去时)",'ont été utilisées','抵抗运动使用过这些暗道。','被动态配合主语 les traboules（阴性复数）：ont été utilisées。')}],
mina:[async w=>{await story(w,"L'été, il y a tellement de touristes que je ne trouve plus une seule chaise libre. L'hiver, par contre, la promenade est à moi. Le soleil brille quand même, et on mange de la socca toute chaude au marché. Si tu veux mon avis, viens en février !",'夏天游客太多，我连一把空椅子都找不到。冬天就不一样了，大道归我一个人。照样有太阳，还能在市场吃热乎乎的 socca。要我说，二月来吧！');
  await ask(w,'Mina 更喜欢哪个季节的尼斯？',"L'hiver, parce qu'il y a moins de monde.",'冬天，因为人少。',[["L'été, parce qu'il fait beau.",'夏天她连椅子都找不到。'],["Le printemps, à cause des fleurs.",'她没提春天。']]);
  await fill(w,'用 tellement… que 说。',"Il fait ___ beau que je n'ai pas envie de rentrer. (如此)",['tellement','si'],'天气好得我都不想回去了。','tellement / si + 形容词 + que，表示“如此……以至于……”。')}],
margaux:[async w=>{await story(w,"Tout le monde croit que je ne pense qu'au vin. En réalité, ce que je préfère à Bordeaux, c'est le fleuve. La Garonne change de couleur selon les marées. Il y a même des jours où une vague remonte le courant : on l'appelle le mascaret.",'大家都以为我脑子里只有葡萄酒。其实我在波尔多最喜欢的是这条大河。加龙河的颜色随潮汐变化。有些日子甚至会有一道浪逆流而上，叫做 mascaret（涌潮）。');
  await ask(w,'什么是 mascaret？',"Une vague qui remonte le fleuve.",'一道逆流而上的浪。',[["Un vin de Bordeaux.",'她说的正好不是酒。'],["Un pont sur la Garonne.",'她说的是 une vague，一道浪。']]);
  await fill(w,'接她的话。',"Ce ___ me plaît ici, c'est la lumière du soir.",'qui','这里我喜欢的是傍晚的光线。','ce qui 作主语，ce que 作宾语。')}]};
async function episode(w){const i=S.b1[w]||0;await B1[w][i](w);S.b1[w]=i+1;gain(w,2);save()}
// One extra B1 exchange at the end of the everyday tasks.
const X=(w,s,z,...f)=>async()=>{await say(w,s,z);await fill(w,...f)};
const EXTRA={
moreau1:X('moreau','Vous êtes installé ici depuis longtemps ?','您搬来很久了吗？','回答：我一周前搬来的。',"J'ai emménagé ___ une semaine. (……之前)",'il y a','我一周前搬来的。','il y a + 时间，表示“多久以前”，动作已完成。'),
baker1:X('karim','Il ne reste plus de pain de campagne, désolé !','乡村面包卖完了，抱歉！','没关系，说你明天再来。',"Ce n'est pas grave, je ___ (revenir) demain. (将来时)",'reviendrai','没关系，我明天再来。','revenir 的将来时词干是 reviendr-。'),
cafe1:X('lea','Le croissant était comment ?','可颂怎么样？','说是你吃过最好的。',"C'est le meilleur croissant que j'___ (avoir) jamais mangé.",'aie','这是我吃过最好的可颂。','最高级后面的从句用虚拟式：que j’aie mangé。'),
garden1:X('gaspard','Tu as déjà jardiné ?','你种过菜吗？','说小时候种过。',"Quand j'étais enfant, j'___ (aider) ma grand-mère au jardin.",'aidais','小时候我常在花园里帮奶奶。','过去的习惯用未完成过去时。'),
pharma1:X('pharma','Et si ça ne passe pas ?','要是不见好呢？','接着说：我会去看医生。',"Si ça ne passe pas, j'___ (aller) chez le médecin.",'irai','要是不见好，我就去看医生。','si + 现在时，主句用将来时：j’irai。'),
market1:X('nadia','Vous en voulez combien, des carottes ?','胡萝卜您要多少？','用代词回答：我要两根。',"J'___ voudrais deux.",'en','我要两根。','数量前代替名词用 en。'),
moreau2:X('moreau','Il ne fallait pas !','您太客气了！','告诉她你是特意为她选的。',"Je les ai ___ (choisir) exprès pour vous.",'choisies','我是特意为您选的。','les 代替 les fleurs，过去分词配合：choisies。'),
sms:X('telephone','Au fait, tu pourrais prévenir Karim ?','对了，你能告诉 Karim 一声吗？','回答：我已经跟他说了。',"C'est fait, je ___ ai déjà parlé.",'lui','搞定了，我已经跟他说过了。','parler à quelqu’un，用 lui。'),
agent1:X('agent','Attention, il y a des travaux ce week-end.','注意，这周末有施工。','问他需不需要换别的线。',"Est-ce qu'il faut que je ___ (prendre) une autre ligne ?",'prenne','我需要坐别的线吗？','il faut que 用虚拟式：que je prenne。'),
bakery2:X('karim','Tu veux que je les coupe ?','要我切好吗？','说你更愿意自己切。',"Non merci, je préfère les couper moi-___.",'même','不用了，我更想自己切。','moi-même 表示“我自己”。'),
market2:X('nadia','Vous fêtez quelque chose ?','你们在庆祝什么吗？','说你要去见一个朋友。',"Je vais retrouver une amie ___ travaille au café.",'qui','我要去见一位在咖啡馆工作的朋友。','关系代词作主语用 qui。'),
picnic:X('lea2','On aurait dû venir plus tôt !','我们真该早点来！','说要是早知道，你会带个球来。',"Si j'avais su, j'___ (apporter) un ballon.",'aurais apporté','要是早知道，我就带个球来了。','si + 愈过去时，主句用条件式过去时：aurais apporté。'),
party1:X('moreau','Il y aura combien de personnes ?','会有多少人？','说所有人都会来，除非下雨。',"Tout le monde viendra, à moins qu'il ___ (pleuvoir).",'pleuve','大家都会来，除非下雨。','à moins que 后面用虚拟式。')};
// Second story arc: the walls of Montreuil.
Object.assign(Q,{
async lettre(){
 await say('gaspard','Ah, te voilà. J’ai reçu ça ce matin. Lis, toi, moi j’ai les yeux qui tremblent.','啊，你来了。今天早上收到的。你来读吧，我看得眼睛直抖。');
 const t="Madame, Monsieur, nous avons l'honneur de vous informer qu'un projet d'aménagement est à l'étude concernant les parcelles situées entre les murs à pêches. Une réunion publique aura lieu prochainement. Les habitants sont invités à y présenter leurs observations. Veuillez agréer, Madame, Monsieur, l'expression de nos salutations distinguées.";
 await screen(`<div class="letter" lang="fr">${t.split('. ').map(x=>`<p>${x.replace(/\.$/,'')}.</p>`).join('')}</div>${zhP('您好，谨此通知：桃子墙之间的地块正在研究一项改造计划。近期将举行公开会议，欢迎居民到会陈述意见。此致敬礼。（信和计划都是游戏虚构的）')}<div class="row" style="margin-bottom:10px">${spk(t)}</div>`,'读完了');
 await ask('gaspard','信里说了什么？',"La mairie étudie un projet et invite les habitants à réagir.",'市政府在研究一个计划，邀请居民发表意见。',[["Le jardin sera détruit la semaine prochaine.",'à l’étude 是“正在研究”，还没有决定。'],["La mairie offre de nouvelles parcelles aux habitants.",'信里没有说要送地。']]);
 await fill('gaspard','告诉 Gaspard 别放弃。',"Il ne faut pas que nous ___ (baisser) les bras !",'baissions','我们不能放弃！','il ne faut pas que + 虚拟式。baisser les bras 是“放弃”。');
 S.choix.ton=await choose('gaspard','你打算怎么做？',[["On va convaincre la mairie avec des arguments.",'我们用道理说服市政府。','Bien. Il nous faut des preuves, alors.','好。那我们需要证据。',2],["On va mobiliser tout le quartier !",'我们发动整个街区！','Ha ! Je retrouve mes vingt ans !','哈！我又回到二十岁了！',2],["On va leur proposer un autre projet.",'我们向他们提另一个方案。','Malin. Personne ne dit non à une bonne idée.','聪明。没人会拒绝好主意。',2]]);save()},
async avis(){
 await story('moreau',"Je me souviens très bien de ces murs. Dans les années soixante, on y allait le dimanche. Ma mère achetait des pêches directement au producteur, et nous rentrions les mains toutes collantes. Si on les détruisait, ce serait une partie de ma vie qui disparaîtrait.",'我清楚地记得那些墙。六十年代，我们周日常去。妈妈直接向果农买桃子，回家时我们满手黏糊糊的。如果拆掉它们，我生命的一部分也就消失了。');
 await ask('moreau','“Si on les détruisait” 说明墙已经拆了吗？',"Non, c'est une hypothèse.",'没有，这是假设。',[["Oui, on les a détruits.",'si + 未完成过去时表示假设，不是事实。'],["Oui, dans les années soixante.",'六十年代是她去买桃子的时候。']]);
 await say('moreau','Allez interroger les autres. Un quartier, c’est d’abord sa mémoire.','去问问其他人吧。一个街区，首先是它的记忆。')},
async mem1(){
 await story('karim',"Mon arrière-grand-père livrait du pain aux ouvriers des vergers. Il partait à cinq heures avec sa charrette. En hiver, ils accrochaient les branches au mur avec des bouts de tissu et des clous : on appelait ça le palissage à la loque.",'我曾祖父给果园的工人送面包，五点推着小车出门。冬天，工人用碎布条和钉子把树枝固定在墙上，这叫“palissage à la loque”。');
 await ask('karim','工人怎么把树枝固定在墙上？',"Avec des morceaux de tissu.",'用布条。',[["Avec du fil de fer.",'他说的是 des bouts de tissu et des clous。'],["Avec de la pâte à pain.",'面包是送给工人吃的！']]);
 await fill('karim','记下他的话。',"Karim m'a raconté que son arrière-grand-père ___ (livrer) du pain aux ouvriers.",'livrait','Karim 告诉我，他曾祖父给工人送面包。','间接引语里描述过去的习惯，用未完成过去时。')},
async mem2(){
 await story('nadia',"Ma grand-mère est arrivée d'Algérie en 1962. Elle ne parlait pas bien français, mais une voisine lui a prêté un bout de jardin. C'est là qu'elle a appris la langue, en échangeant des graines. Sans ce jardin, elle serait restée toute seule.",'我奶奶 1962 年从阿尔及利亚来。她法语说得不好，但一位邻居借给她一小块地。她就是在那儿一边交换种子一边学会了法语。没有那块地，她会一直孤零零的。');
 await ask('nadia','奶奶怎么学会法语的？',"En échangeant des graines avec les voisins.",'通过跟邻居交换种子。',[["En allant à l'école du soir.",'她没提到夜校。'],["Grâce à la radio.",'她说的是 en échangeant des graines。']]);
 await choose('nadia','这跟你的经历有点像。',[["Moi aussi, j'apprends le français en cultivant mon jardin.",'我也是一边种地一边学法语。','Alors tu continues son histoire.','那你就在延续她的故事。',3],["Ça me touche. Je peux raconter son histoire à la réunion ?",'我很感动。我能在会上讲她的故事吗？','Bien sûr. Elle en serait fière.','当然。她会骄傲的。',3]])},
async mem3(){
 await story('pharma',"J'ai cherché dans les archives. Au début du XVIIe siècle, on construisait déjà des murs ici. Vers 1870, on produisait des millions de pêches par an. Il ne reste aujourd'hui qu'une petite partie des murs. C'est justement pour cela qu'il faut les protéger.",'我查了档案。17 世纪初这里就已经在建墙了。1870 年前后，每年产几百万个桃子。如今只剩下一小部分墙。正因如此才需要保护。');
 await fill('pharma','整理成论据。',"Il ne reste ___ une petite partie des murs. (只)",["qu'","que"],'墙只剩下一小部分了。','ne … que 表示“只”，元音前写成 qu’。');
 await ask('pharma','哪个连接词最适合得出结论？',"Par conséquent, il faut les protéger.",'因此，必须保护它们。',[["Cependant, il faut les protéger.",'cependant 是“然而”，表示转折。'],["D'abord, il faut les protéger.",'d’abord 是“首先”，用来开头。']])},
async reunion(){
 let p=0;await say('agent','Bonsoir à tous. Je préside la réunion ce soir, la mairie m’a demandé de remplacer quelqu’un.','大家晚上好。今晚由我主持会议，市政府请我来顶班。');
 await story('agent',"Voici le projet : on remplacerait une partie des jardins par un parking de deux cents places. Cela permettrait de réduire les embouteillages. Certes, on perdrait quelques arbres, mais la circulation serait plus fluide. La parole est aux habitants.",'计划是这样的：把一部分花园改成有两百个车位的停车场，可以减少堵车。诚然会失去一些树，但交通会更顺畅。请居民发言。');
 await ask('agent','“Certes… mais…” 起什么作用？',"On admet un point, puis on s'y oppose.",'先承认一点，再提出相反的看法。',[["On donne deux exemples.",'举例用 par exemple。'],["On pose une question.",'这是让步结构：certes…, mais…']]);
 const a=await choose('agent','轮到你发言。先说什么？',[["Je comprends le problème des embouteillages, mais un parking attirera encore plus de voitures.",'我理解堵车问题，但停车场只会引来更多车。','C’est un argument sérieux, en effet.','这确实是个有力的论点。',2],["Ces murs ont plus de trois siècles. Peut-on vraiment les remplacer par du béton ?",'这些墙有三百多年历史，真能用水泥取代吗？','Murmures dans la salle… On vous écoute.','场内议论纷纷……大家在听您说。',2],["C'est scandaleux ! Vous n'avez aucun respect !",'太过分了！你们一点都不尊重人！','Calmez-vous, s’il vous plaît. Des arguments ?','请冷静。有论据吗？',0]]);if(a<2)p++;
 if(await fill('agent','用虚拟式提出要求。',"Nous souhaitons que la mairie ___ (tenir) compte de l'histoire du lieu.",'tienne','我们希望市政府考虑这个地方的历史。','souhaiter que + 虚拟式：qu’elle tienne。tenir compte de 是“考虑到”。'))p++;
 const b=await choose('agent','举一个打动人的例子。',[["Une habitante a appris le français ici, en échangeant des graines.",'有一位居民就在这里，靠交换种子学会了法语。','Voilà un témoignage qui compte.','这是很有分量的证词。',2],["Vers 1870, on y produisait des millions de pêches par an.",'1870 年前后，这里每年产几百万个桃子。','Des millions ? Je l’ignorais.','几百万？我还真不知道。',2],["J'aime bien les pêches.",'我挺喜欢桃子的。','Moi aussi, mais ce n’est pas un argument.','我也喜欢，但这不是论据。',0]]);if(b<2)p++;
 S.choix.fin=await choose('agent','最后，提出你的方案。',[["Et si on créait un jardin partagé, ouvert aux écoles ?",'要不建一个共享花园，向学校开放？','Un jardin-école… Notez, notez !','花园学校……记下来，记下来！',2],["On pourrait restaurer les murs et organiser une fête des pêches.",'可以修复墙，再办个桃子节。','Une fête ? Le maire adore les fêtes.','办节？市长最爱过节了。',2],["Construisez le parking ailleurs, près du périphérique.",'把停车场建到别处，环城路旁边。','C’est à étudier. Rien n’est décidé.','可以研究。还没有定论。',2]]);
 S.choix.score=p;save();await say('agent',p>1?'Merci. Je crois que vous avez changé l’ambiance de cette salle.':'Merci. La décision sera difficile, mais vos paroles sont notées.',p>1?'谢谢。我觉得您改变了整个会场的气氛。':'谢谢。决定会很艰难，但您的话已记录在案。')},
async fete(){
 const f=S.choix.fin|0,win=(S.choix.score|0)>1,r=[['le jardin partagé ouvrira au printemps, avec trois classes de l’école voisine','共享花园春天开放，附近学校的三个班会来'],['les murs seront restaurés, et la première fête des pêches aura lieu cet été','墙会修复，今年夏天举办第一届桃子节'],['le parking sera construit ailleurs','停车场会建到别处去']][f];
 await say('gaspard',win?'La lettre est arrivée ! Le projet est abandonné, et '+r[0]+' !':'La lettre est arrivée… Ils gardent la moitié des jardins. Ce n’est pas parfait, mais '+r[0]+'.',win?'信来了！原计划取消了，而且'+r[1]+'！':'信来了……他们保留一半花园。不算完美，但是'+r[1]+'。');
 await fill('gaspard','对 Gaspard 说：没有您，我们做不到。',"Sans vous, nous n'y ___. (arriver，否定，条件式过去时)",'serions pas arrivés','没有您，我们做不到。','条件式过去时，arriver 用 être：nous ne serions pas arrivés。') ;
 await choose('gaspard','他眼睛红了：Qu’est-ce que tu retiens de tout ça ?（这一切让你记住了什么？）',[["Qu'une langue, ça se cultive comme un jardin.",'语言像花园一样，需要耕种。','Alors arrose-la tous les jours.','那就每天给它浇水。',3],["Qu'on est plus forts ensemble.",'大家在一起更强大。','C’est ce que mon grand-père aurait dit.','我爷爷也会这么说。',3],["Que les réunions sont trop longues !",'开会时间太长了！','Ha ha ha ! Ça, c’est très français !','哈哈哈！这很法国！',3]]);
 const g=win?6000:3000;S.money+=g;S.seeds.fraise=(S.seeds.fraise||0)+4;save();await screen(`<p class="fr" lang="fr">Vive les murs à pêches !</p><p class="ctx">邻居们送来 ${euro(g)} 和 4 包草莓种子，感谢你守住了花园。</p><p class="zh">这条停车场的故事是虚构的，但蒙特勒伊的桃子墙确实只剩下一小部分，也确实有居民在保护它们。</p>`,'继续生活')}});
