// key: [French, Chinese, IPA, gender, example, example in Chinese]
const W={
lit:['le lit','床','li','m','Je suis au lit.','我在床上。'],
fenetre:['la fenêtre','窗户','fə.nɛtʁ','f',"J'ouvre la fenêtre.",'我打开窗户。'],
cle:['la clé','钥匙','kle','f','Où est ma clé ?','我的钥匙在哪儿？'],
lampe:['la lampe','灯','lɑ̃p','f',"J'allume la lampe.",'我开灯。'],
miroir:['le miroir','镜子','mi.ʁwaʁ','m','Je me regarde dans le miroir.','我照镜子。'],
chat:['le chat','猫','ʃa','m','Le chat dort.','猫在睡觉。'],
table:['la table','桌子','tabl','f','Le café est sur la table.','咖啡在桌子上。'],
chaise:['la chaise','椅子','ʃɛz','f','La chaise est verte.','椅子是绿色的。'],
frigo:['le frigo','冰箱','fʁi.ɡo','m','Le frigo est vide.','冰箱是空的。'],
telephone:['le téléphone','电话、手机','te.le.fɔn','m','Mon téléphone sonne.','我的手机响了。'],
plante:['la plante','植物','plɑ̃t','f',"J'arrose la plante.",'我给植物浇水。'],
velo:['le vélo','自行车','ve.lo','m','Je vais au travail à vélo.','我骑车去上班。'],
arbre:["l'arbre",'树','aʁbʁ','m',"L'arbre est très grand.",'这棵树很高。'],
banc:['le banc','长椅','bɑ̃','m','Elle est assise sur le banc.','她坐在长椅上。'],
lampadaire:['le lampadaire','路灯','lɑ̃.pa.dɛʁ','m','Le lampadaire est allumé.','路灯亮着。'],
boite:['la boîte aux lettres','邮筒、信箱','bwat o lɛtʁ','f','Je cherche une boîte aux lettres.','我在找邮筒。'],
chien:['le chien','狗','ʃjɛ̃','m','Le chien est gentil.','这只狗很乖。'],
baguette:['la baguette','法棍面包','ba.ɡɛt','f','Une baguette, s’il vous plaît.','请给我一根法棍。'],
croissant:['le croissant','可颂','kʁwa.sɑ̃','m','Le croissant est chaud.','可颂是热的。'],
painchoc:['le pain au chocolat','巧克力面包','pɛ̃ o ʃɔ.kɔ.la','m','Je mange un pain au chocolat.','我在吃巧克力面包。'],
tarte:['la tarte aux fraises','草莓挞','taʁt o fʁɛz','f','La tarte aux fraises est délicieuse.','草莓挞很好吃。'],
cafe:['le café','咖啡；咖啡馆','ka.fe','m','Un café, s’il vous plaît.','请来一杯咖啡。'],
the:['le thé','茶','te','m','Je préfère le thé.','我更喜欢茶。'],
eau:["l'eau",'水','o','f','Je bois de l’eau.','我喝水。'],
jus:["le jus d'orange",'橙汁','ʒy dɔ.ʁɑ̃ʒ','m','Le jus d’orange est frais.','橙汁很新鲜。'],
gateau:['le gâteau','蛋糕','ɡɑ.to','m','C’est un gâteau au chocolat.','这是巧克力蛋糕。'],
addition:["l'addition",'账单','a.di.sjɔ̃','f','L’addition, s’il vous plaît !','请结账！'],
carte:['la carte','菜单；卡','kaʁt','f','Je peux voir la carte ?','我能看一下菜单吗？'],
pomme:['la pomme','苹果','pɔm','f','Je mange une pomme.','我吃一个苹果。'],
tomate:['la tomate','番茄','tɔ.mat','f','La tomate est rouge.','番茄是红的。'],
carotte:['la carotte','胡萝卜','ka.ʁɔt','f','Le lapin aime les carottes.','兔子喜欢胡萝卜。'],
citron:['le citron','柠檬','si.tʁɔ̃','m','Le citron est jaune.','柠檬是黄的。'],
fromage:['le fromage','奶酪','fʁɔ.maʒ','m','J’adore le fromage.','我超爱奶酪。'],
poisson:['le poisson','鱼','pwa.sɔ̃','m','Le poisson est frais.','鱼很新鲜。'],
oeuf:["l'œuf",'鸡蛋','œf','m','Je voudrais un œuf.','我想要一个鸡蛋。'],
fleur:['la fleur','花','flœʁ','f','J’achète des fleurs.','我买花。'],
medicament:['le médicament','药','me.di.ka.mɑ̃','m','Je prends un médicament.','我吃药。'],
tete:['la tête','头','tɛt','f','J’ai mal à la tête.','我头疼。'],
pansement:['le pansement','创可贴','pɑ̃s.mɑ̃','m','Vous avez des pansements ?','您有创可贴吗？'],
ordonnance:["l'ordonnance",'处方','ɔʁ.dɔ.nɑ̃s','f','Vous avez une ordonnance ?','您有处方吗？'],
billet:['le billet','票；纸币','bi.jɛ','m','Je voudrais un billet.','我想买一张票。'],
plan:['le plan','地图、线路图','plɑ̃','m','Je regarde le plan du métro.','我看地铁图。'],
quai:['le quai','站台','kɛ','m','Le train est à quai.','列车停在站台。'],
train:['le train','列车、火车','tʁɛ̃','m','Le train arrive.','列车来了。'],
sortie:['la sortie','出口','sɔʁ.ti','f','Où est la sortie ?','出口在哪里？'],
tour:['la tour Eiffel','埃菲尔铁塔','tuʁ ɛ.fɛl','f','La tour Eiffel est belle.','埃菲尔铁塔很美。'],
panier:['le panier','篮子','pa.nje','m','Le panier est plein.','篮子满了。'],
nuage:['le nuage','云','nɥaʒ','m','Il y a un nuage.','有一朵云。'],
ballon:['le ballon','球','ba.lɔ̃','m','L’enfant joue au ballon.','孩子在玩球。']};
// goods: [article, singular, plural, Chinese measure word, Chinese, price in cents, energy]
const N={baguette:['une','baguette','baguettes','根','法棍',130,25],croissant:['un','croissant','croissants','个','可颂',140,20],painchoc:['un','pain au chocolat','pains au chocolat','个','巧克力面包',160,25],tarte:['une','tarte aux fraises','tartes aux fraises','个','草莓挞',380,35],
cafe:['un','café','cafés','杯','咖啡',220,15],the:['un','thé','thés','杯','茶',350,15],eau:["un","verre d'eau","verres d'eau",'杯','水',0,5],jus:['un',"jus d'orange","jus d'orange",'杯','橙汁',420,20],gateau:['un','gâteau','gâteaux','块','蛋糕',450,30],
pomme:['une','pomme','pommes','个','苹果',60,15],tomate:['une','tomate','tomates','个','番茄',70,12],carotte:['une','carotte','carottes','根','胡萝卜',40,12],citron:['un','citron','citrons','个','柠檬',50,5],fromage:['un','fromage','fromages','块','奶酪',450,30],poisson:['un','poisson','poissons','条','鱼',650,40],oeuf:['un','œuf','œufs','个','鸡蛋',40,12],fleur:['un','bouquet de fleurs','bouquets de fleurs','束','花',600,0]};
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
function num(n){if(n<20)return U[n];const t=n/10|0,u=n%10;
 if(t==7||t==9)return (t==7?'soixante':'quatre-vingt')+(n==71?' et onze':'-'+U[u+10]);
 if(t==8)return u?'quatre-vingt-'+U[u]:'quatre-vingts';
 const b=['','','vingt','trente','quarante','cinquante','soixante'][t];return b+(u==0?'':u==1?' et un':'-'+U[u])}
const priceFr=c=>{const e=c/100|0,r=c%100;return (e?num(e)+(e>1?' euros':' euro'):'')+(r?(e?' ':'')+num(r)+(e?'':' centimes'):'')};
const euro=c=>(c/100).toFixed(2).replace('.',',')+' €';
const qf=(k,n)=>n==1?N[k][0]+' '+N[k][1]:num(n)+' '+N[k][2];
const qz=(k,n)=>(n==1?'一':n==2?'两':n==3?'三':n)+N[k][3]+N[k][4];
const joinFr=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' et '+a.at(-1);
const joinZh=a=>a.length<2?a[0]:a.slice(0,-1).join('、')+'和'+a.at(-1);
