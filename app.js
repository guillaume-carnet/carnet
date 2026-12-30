
const CATS={poele:"À la poêle",mijote:"Mijotés",four:"Au four",airfryer:"Air fryer",froid:"Froids",fun:"Buns, pizzas & co",dessert:"Desserts",collation:"Collations",sauce:"Sauces légères",raclette:"Raclette & fondue",pf:"Peu de fibres (moins de 5 g)"};
const COL={riz:"#FBF6E6",poulet:"#EBB46E",pois:"#7CC443",carotte:"#F39A2C",jaune:"#F6B61E",blanc:"#FFFBF0",thon:"#E6B3A3",pdt:"#F2D77A",vert:"#4FA83A",pates:"#EBCB7A",dinde:"#F0CFA0",pr:"#D8322A",pj:"#F4B91E",jambon:"#EFA7A0",fromage:"#F7D45C",epi:"#2F7D3E",tomate:"#E0412F",pain:"#C88B52",wrap:"#EAD3A4",boeuf:"#8F4E34",rouge:"#B3342B",pc:"#E3BF7C",lent:"#B9763F",dore:"#D9A55C",cab:"#F4F1E8",poireau:"#C3DB92",cour:"#A9CC68",crev:"#F0906A",sem:"#F0D898",broc:"#3F8F3B",chou:"#BFD58E",chr:"#8E3F6B",chf:"#F4EDD9",aub:"#5A3566",conc:"#A9D181"};
const R=[
/* À LA POÊLE */
{c:"poele",n:"Riz sauté poulet, œuf et petits pois",k:556,p:49.4,g:54,l:13.6,f:6.3,t:20,v:"pan",b:"#EADFB6",
 it:[["riz","grain",60],["poulet","chunk",9],["pois","dot",14],["carotte","dot",8],["jaune","chunk",5]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 50 g cru", "1 œuf", "Petits pois 80 g (surgelés)", "Carotte 60 g en petits dés (crue)", "Huile d'olive 5 g", "Paprika, curry"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais dorer le poulet dans l'huile avec les épices 6 minutes, ajoute la carotte et les petits pois, 4 minutes de plus.", "Pousse tout sur le côté, brouille l'œuf, puis mélange le riz."]},
{c:"poele",n:"Poêlée thon, pommes de terre et haricots verts",k:435,p:38.6,g:42.1,l:12,f:8.5,t:25,v:"pan",b:"",
 it:[["pdt","chunk",16],["vert","long",12],["thon","chunk",6],["jaune","egg",1]],
 ing:["Pommes de terre 200 g en cubes (crues)", "Thon listao 100 g égoutté (boîte)", "1 œuf", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, persil"],
 st:["Fais cuire les pommes de terre et les haricots verts à l'eau 12 minutes, puis égoutte.", "Fais-les dorer dans l'huile avec l'ail 5 minutes.", "Ajoute le thon émietté, casse l'œuf par-dessus et mélange jusqu'à ce qu'il soit pris."]},
{c:"poele",n:"Poêlée dinde, pâtes complètes et poivrons",k:483,p:47.1,g:50.9,l:8.7,f:10.8,t:25,v:"pan",b:"",
 it:[["pates","long",16],["dinde","chunk",8],["pr","chunk",8],["vert","long",8]],
 ing:["Dinde crue 150 g en lamelles", "Pâtes complètes 60 g crues", "Poivrons 150 g (crus)", "Haricots verts 100 g (crus)", "Huile d'olive 5 g", "Ail, paprika"],
 st:["Cuis les pâtes, puis égoutte-les.", "Saisis la dinde dans l'huile avec l'ail et le paprika 5 minutes, ajoute poivrons et haricots verts précuits, 6 minutes de plus.", "Ajoute les pâtes, et mélange 2 minutes à feu vif."]},
{c:"poele",n:"Carbonara allégée au jambon de dinde",k:529,p:40.1,g:57.5,l:13.5,f:9.6,t:20,v:"plate",b:"",
 it:[["pates","long",22],["jambon","chunk",6],["pois","dot",10],["fromage","dot",6]],
 ing:["Pâtes complètes 70 g crues","Jambon de dinde 60 g","1 œuf","Skyr 0 % 40 g","Grana Padano 15 g","Petits pois 80 g (surgelés)","Poivre"],
 st:["Cuis les pâtes avec les petits pois, puis égoutte en gardant 3 cuillères d'eau de cuisson.", "Mélange l'œuf, le skyr, le Grana Padano et beaucoup de poivre.", "Fais chauffer le jambon en lanières 2 minutes, ajoute les pâtes, puis hors du feu la crème d'œuf avec l'eau de cuisson."]},
{c:"poele",n:"Omelette aux poivrons, pain complet et pomme",k:527,p:40.2,g:51.8,l:15.5,f:9.4,t:15,v:"pan",b:"#F2D274",
 it:[["pr","chunk",6],["jambon","chunk",4],["epi","leaf",3]],
 ing:["2 œufs","Jambon de dinde 110 g","Poivron 80 g (cru)","Pain complet 60 g","1 pomme de 150 g","Huile en spray"],
 st:["Fais revenir le poivron en dés 4 minutes dans une poêle huilée au spray.", "Verse les œufs battus, ajoute le jambon coupé et cuis 4 minutes à feu moyen.", "Plie l'omelette et sers avec le pain, la pomme en dessert."]},
{c:"poele",n:"Croque-œuf au jambon de dinde et tomate",k:477,p:36.4,g:40.8,l:16.6,f:6.8,t:12,v:"plate",b:"",
 it:[["pain","slab",1],["tomate","slice",4],["blanc","egg",1]],
 ing:["Pain complet 80 g (2 tranches)","Jambon de dinde 80 g","Emmental 25 g","1 œuf","Tomate 100 g (crue)"],
 st:["Garnis une tranche avec le jambon, l'emmental et la tomate en rondelles, puis ferme avec la seconde.", "Fais dorer 3 minutes de chaque côté à la poêle antiadhésive.", "Pose un œuf au plat par-dessus, cuit sans matière grasse."]},
{c:"poele",n:"Pâtes à la dinde et aux épinards",k:460,p:49.2,g:43.1,l:8.8,f:9.3,t:20,v:"plate",b:"",
 it:[["pates","long",22],["dinde","chunk",8],["epi","leaf",12],["tomate","dot",6]],
 ing:["Dinde crue 150 g en lamelles", "Pâtes complètes 60 g crues", "Épinards 150 g (crus)", "Pulpe de tomates 80 g", "Huile d'olive 5 g", "Ail, muscade"],
 st:["Cuis les pâtes, puis égoutte-les.", "Saisis la dinde avec l'ail 5 minutes, ajoute la pulpe de tomates et les épinards, 4 minutes de plus.", "Mélange le tout aux pâtes avec une pointe de muscade."]},
{c:"poele",n:"Röstis de pommes de terre, œuf et haricots verts",k:506,p:42.3,g:53.5,l:13.2,f:8,t:25,v:"plate",b:"",
 it:[["pdt","disc",2],["jaune","egg",1],["vert","long",10]],
 ing:["Pommes de terre 250 g râpées (crues)", "2 œufs", "Jambon de dinde 60 g haché", "Skyr 0 % 100 g", "Haricots verts 100 g (crus)", "Ciboulette, huile en spray"],
 st:["Presse les pommes de terre râpées, puis mélange-les à les œufs et au jambon.", "Cuis 4 galettes 5 minutes par face dans une poêle huilée au spray.", "Sers avec le skyr à la ciboulette et les haricots verts cuits."]},
{c:"poele",n:"Wrap poulet, poivrons et emmental",k:488,p:48.1,g:42.8,l:11.9,f:8,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",5],["pr","chunk",5],["carotte","long",6]],
 ing:["1 wrap complet 60 g","Poulet cru 130 g en lamelles","Poivron 80 g (cru)","Carotte 100 g râpée (crue)","Emmental 20 g","Skyr 0 % 50 g","Paprika"],
 st:["Saisis le poulet et le poivron avec le paprika 8 minutes.", "Tartine le wrap de skyr, garnis de poulet, poivrons, carotte et emmental.", "Roule le wrap et fais-le dorer 2 minutes par côté."]},
{c:"poele",n:"Riz méditerranéen au thon et à l'œuf",k:548,p:41.1,g:63.9,l:12.8,f:8.8,t:20,v:"pan",b:"#EDE3BC",
 it:[["tomate","dot",10],["vert","long",8],["thon","chunk",7],["pr","chunk",4],["jaune","egg",1]],
 ing:["Riz 60 g cru", "Thon listao 100 g égoutté (boîte)", "Pulpe de tomates 100 g", "Poivron 100 g (cru)", "Haricots verts 150 g (crus)", "1 œuf", "Huile d'olive 5 g", "Ail, origan"],
 st:["Cuis le riz à l'eau.", "Fais revenir poivron et haricots verts précuits dans l'huile 6 minutes, ajoute la pulpe de tomates et l'origan, 5 minutes de plus.", "Ajoute le riz et le thon, casse l'œuf par-dessus et mélange jusqu'à ce qu'il soit pris."]},
{c:"poele",n:"Poulet, pommes de terre sautées et petits pois",k:464,p:45.8,g:46,l:9,f:9,t:30,v:"pan",b:"",
 it:[["pdt","chunk",12],["poulet","chunk",8],["pois","dot",12],["jaune","slice",3]],
 ing:["Poulet cru 160 g en dés", "Pommes de terre 200 g en cubes (crues)", "Petits pois 100 g (surgelés)", "Huile d'olive 6 g", "Ail, thym"],
 st:["Fais cuire les pommes de terre à l'eau 10 minutes, puis égoutte-les.", "Fais-les dorer dans l'huile avec l'ail 6 minutes, ajoute le poulet et le thym, 6 minutes de plus.", "Ajoute les petits pois 3 minutes, puis le jus et les rondelles de citron."]},
{c:"poele",n:"Poêlée de bœuf, patate douce et haricots verts",k:473,p:42.8,g:45,l:14.4,f:9,t:30,v:"pan",b:"",
 it:[["boeuf","chunk",10],["carotte","chunk",12],["vert","long",8]],
 ing:["Steak haché 5 % cru 180 g", "Patate douce 200 g en cubes (crue)", "Haricots verts 100 g (crus)", "Huile d'olive 5 g", "Ail, paprika fumé"],
 st:["Cuis la patate douce et les haricots verts à l'eau 8 minutes, puis égoutte.", "Fais revenir le steak haché avec l'ail et le paprika 5 minutes.", "Ajoute la patate douce et les haricots verts, et fais dorer 5 minutes."]},
{c:"poele",n:"Pancakes salés à l'avoine, œuf et jambon",k:568,p:54.2,g:42.9,l:18.4,f:6,t:20,v:"plate",b:"",
 it:[["dore","disc",2],["jambon","chunk",5],["epi","leaf",4]],
 ing:["Flocons d'avoine 60 g", "2 œufs", "Jambon de dinde 120 g haché", "Skyr 0 % 100 g", "Ciboulette, huile en spray"],
 st:["Mixe les flocons avec les œufs pour obtenir une pâte épaisse, puis ajoute le jambon et la ciboulette.", "Cuis 4 pancakes 3 minutes par face dans une poêle huilée au spray.", "Sers avec le skyr."]},
{c:"poele",n:"Pâtes aux crevettes, tomate et petits pois",k:501,p:41.7,g:58.4,l:9.2,f:11.1,t:20,v:"plate",b:"",
 it:[["pates","long",20],["crev","chunk",8],["pois","dot",10],["tomate","dot",6]],
 ing:["Pâtes complètes 70 g crues", "Crevettes cuites décortiquées 130 g (déjà cuites)", "Pulpe de tomates 100 g", "Petits pois 80 g (surgelés)", "Huile d'olive 5 g", "Ail, piment"],
 st:["Cuis les pâtes avec les petits pois, puis égoutte.", "Fais revenir l'ail et le piment dans l'huile 1 minute, ajoute la pulpe de tomates, 5 minutes.", "Ajoute les crevettes et les pâtes, et mélange 2 minutes."]},
{c:"poele",n:"Œufs brouillés, haricots blancs et tomate",k:538,p:46.3,g:46.8,l:15.7,f:10.9,t:15,v:"pan",b:"#F2D274",
 it:[["blanc","dot",8],["tomate","dot",6],["jambon","chunk",4]],
 ing:["Haricots blancs égouttés 100 g (conserve)", "2 œufs", "Jambon de dinde 110 g", "Tomate 100 g (crue)", "Pain complet 60 g", "Huile en spray, basilic"],
 st:["Fais chauffer les haricots blancs et la tomate en dés 4 minutes dans une poêle huilée au spray.", "Ajoute le jambon, verse les œufs battus, et remue doucement 3 minutes.", "Sers avec le pain grillé et le basilic."]},
{c:"poele",n:"Poêlée de crevettes, riz et petits pois",k:464,p:34.9,g:58.9,l:7.9,f:7.3,t:20,v:"pan",b:"",
 it:[["riz","grain",50],["crev","chunk",8],["pois","dot",12],["pr","chunk",4]],
 ing:["Crevettes cuites décortiquées 120 g (déjà cuites)", "Riz basmati 55 g cru", "Petits pois 100 g (surgelés)", "Poivron 80 g (cru)", "Huile d'olive 5 g", "Ail, paprika"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais revenir le poivron en lanières dans l'huile avec l'ail et le paprika 5 minutes, ajoute les petits pois 4 minutes.", "Ajoute les crevettes 2 minutes pour les réchauffer, puis le riz."]},
{c:"poele",n:"Steak haché, pommes de terre sautées et haricots verts",k:472,p:39.2,g:50,l:13.1,f:9.5,t:30,v:"pan",b:"",
 it:[["pdt","chunk",14],["boeuf","chunk",8],["vert","long",10]],
 ing:["Steak haché 5 % cru 150 g", "Pommes de terre 250 g en cubes (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, persil"],
 st:["Fais cuire les pommes de terre à l'eau 10 minutes, puis égoutte-les.", "Fais-les dorer dans l'huile avec l'ail 8 minutes.", "Ajoute le steak haché émietté et les haricots verts, puis cuis 6 minutes de plus. Termine avec le persil."]},
{c:"poele",n:"Dinde à la tomate et pâtes complètes",k:469,p:46.7,g:49.6,l:8.5,f:7.4,t:20,v:"plate",b:"",
 it:[["pates","long",20],["dinde","chunk",8],["tomate","dot",8]],
 ing:["Dinde crue 150 g en lamelles", "Pâtes complètes 70 g crues", "Pulpe de tomates 120 g", "Huile d'olive 5 g", "Ail, basilic, origan"],
 st:["Cuis les pâtes, puis égoutte-les.", "Saisis la dinde dans l'huile avec l'ail 5 minutes, ajoute la pulpe de tomates et laisse réduire 6 minutes.", "Mélange avec les pâtes et ajoute le basilic."]},
{c:"poele",n:"Œufs au plat sur patate douce, jambon et épinards",k:534,p:44.1,g:54.1,l:14.9,f:9.7,t:25,v:"pan",b:"#F0DFA8",
 it:[["carotte","chunk",12],["jambon","chunk",5],["epi","leaf",8],["jaune","egg",2]],
 ing:["Patate douce 250 g en cubes (crue)", "2 œufs", "Jambon de dinde 130 g (déjà cuit)", "Épinards 100 g (crus)", "Huile en spray, paprika"],
 st:["Fais cuire la patate douce à l'eau 8 minutes, puis égoutte-la.", "Fais-la dorer 5 minutes dans une poêle huilée au spray avec le paprika, ajoute le jambon et les épinards 2 minutes.", "Verse les œufs par-dessus et cuis à couvert 4 minutes."]},
{c:"poele",n:"Cabillaud poêlé, purée de pommes de terre et épinards",k:468,p:52,g:46.4,l:7.4,f:8.3,t:30,v:"plate",b:"",
 it:[["cab","slab",1],["pdt","dot",12],["epi","leaf",10]],
 ing:["Cabillaud cru 200 g", "Pommes de terre 250 g (crues)", "Épinards 150 g (crus)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ail, muscade"],
 st:["Cuis les pommes de terre à l'eau, puis écrase-les avec le skyr et la muscade.", "Poêle le cabillaud dans l'huile 3 minutes par face avec le citron.", "Fais tomber les épinards avec l'ail 2 minutes et sers avec la purée."]},
{c:"poele",n:"Galettes de thon et pommes de terre",k:430,p:39.5,g:50.4,l:7.2,f:7.6,t:30,v:"plate",b:"",
 it:[["pdt","disc",3],["thon","chunk",4],["vert","long",10]],
 ing:["Thon listao 100 g égoutté (boîte)", "Pommes de terre 200 g (crues)", "1 œuf", "Chapelure 15 g", "Haricots verts 100 g (crus)", "Huile en spray, persil"],
 st:["Cuis les pommes de terre à l'eau, puis écrase-les.", "Mélange avec le thon émietté, l'œuf, la chapelure et le persil, puis forme 3 galettes.", "Cuis-les 4 minutes par face dans une poêle huilée au spray. Sers avec les haricots verts cuits à l'eau."]},
/* MIJOTÉS */
{c:"mijote",n:"Chili con carne",k:543,p:43,g:59.8,l:13.8,f:8.9,t:35,v:"pot",b:"#8F3626",
 it:[["rouge","dot",12],["boeuf","chunk",10],["pr","chunk",5]],
 ing:["Steak haché 5 % cru 150 g", "Haricots rouges égouttés 80 g (conserve)", "Pulpe de tomates 120 g", "Poivron 80 g (cru)", "Riz basmati 50 g cru", "Huile d'olive 5 g", "Ail, paprika, cumin"],
 st:["Fais revenir le steak haché dans l'huile avec l'ail et le poivron en dés, 6 minutes.", "Ajoute la pulpe de tomates, les haricots rouges, le paprika et le cumin, puis laisse mijoter 20 minutes à feu doux.", "Sers sur le riz cuit à part."]},
{c:"mijote",n:"Curry de poulet et pois chiches",k:531,p:48.6,g:57.6,l:10.3,f:9.2,t:30,v:"pot",b:"#E0A03A",
 it:[["poulet","chunk",8],["pc","dot",10],["epi","leaf",8]],
 ing:["Poulet cru 150 g en dés", "Pois chiches égouttés 80 g (conserve)", "Pulpe de tomates 100 g", "Épinards 100 g (crus)", "Riz basmati 50 g cru", "Huile d'olive 5 g", "Curry, ail"],
 st:["Fais dorer le poulet dans l'huile avec l'ail et le curry, 5 minutes.", "Ajoute la pulpe de tomates, les pois chiches et 100 ml d'eau, puis laisse mijoter 15 minutes.", "Ajoute les épinards en fin de cuisson, 2 minutes, et sers avec le riz."]},
{c:"mijote",n:"Hachis parmentier express",k:460,p:43.1,g:44.2,l:12.5,f:8.2,t:40,v:"dish",b:"#F0DFA8",
 it:[["dore","dot",14],["fromage","dot",10],["boeuf","dot",6]],
 ing:["Steak haché 5 % cru 120 g","Pommes de terre 200 g (crues)","Skyr 0 % 50 g","Haricots verts 100 g (crus)","Pulpe de tomates 80 g","Emmental 20 g","Ail"],
 st:["Fais cuire les pommes de terre à l'eau, puis écrase-les avec le skyr, sel et poivre.", "Fais revenir le steak haché 5 minutes, ajoute la pulpe de tomates et les haricots verts cuits.", "Mets la viande dans un plat, étale la purée dessus, ajoute l'emmental et fais gratiner 10 minutes à 200 °C."]},
{c:"mijote",n:"Soupe-repas dinde, pommes de terre et carottes",k:428,p:42.7,g:46,l:7.2,f:9.3,t:35,v:"pot",b:"#E7C98C",
 it:[["carotte","dot",10],["pdt","chunk",6],["dinde","chunk",5],["epi","leaf",6]],
 ing:["Dinde crue 150 g en dés", "Pommes de terre 200 g (crues)", "Carottes 100 g (crue)", "Poireau 100 g (cru)", "Huile d'olive 5 g", "Thym, laurier, 400 ml d'eau"],
 st:["Fais revenir le poireau et la dinde dans l'huile 5 minutes.", "Ajoute les pommes de terre et les carottes en dés, l'eau, le thym et le laurier.", "Laisse mijoter 25 minutes. Ajoute 30 g de pain complet à côté (+75 kcal) si tu as encore faim."]},
{c:"mijote",n:"Boulettes de steak haché à la tomate et au riz",k:550,p:43.8,g:62,l:13.8,f:6.5,t:35,v:"pot",b:"#B03F2C",
 it:[["boeuf","ball",6],["vert","long",6],["epi","leaf",4]],
 ing:["Steak haché 5 % cru 150 g", "Skyr 0 % 30 g (liant)", "Chapelure 15 g", "Pulpe de tomates 150 g", "Riz basmati 50 g cru", "Haricots verts 100 g (crus)", "Huile d'olive 5 g", "Ail, basilic"],
 st:["Mélange le steak haché, le skyr, la chapelure, l'ail et du sel, puis forme 6 boulettes.", "Fais-les dorer dans l'huile 5 minutes, ajoute la pulpe de tomates et laisse mijoter 15 minutes.", "Sers sur le riz cuit, avec les haricots verts et le basilic."]},
{c:"mijote",n:"Dal de lentilles corail et poulet",k:521,p:46.5,g:58.8,l:8.3,f:9.6,t:30,v:"pot",b:"#E49A3A",
 it:[["poulet","chunk",6],["carotte","dot",8],["epi","leaf",5]],
 ing:["Lentilles corail 50 g sèches", "Poulet cru 130 g en dés", "Pulpe de tomates 100 g", "Carotte 80 g (crue)", "Riz basmati 30 g cru", "Huile d'olive 5 g", "Curcuma, curry, ail"],
 st:["Fais dorer le poulet avec l'ail et les épices 4 minutes, ajoute la carotte en dés.", "Ajoute les lentilles, la pulpe de tomates et 300 ml d'eau, puis laisse mijoter 15 minutes.", "Sers avec le riz cuit à part."]},
{c:"mijote",n:"Soupe de pois chiches et dinde",k:476,p:48.1,g:45.9,l:10.4,f:13.6,t:30,v:"pot",b:"#D9833F",
 it:[["pc","dot",14],["dinde","chunk",6],["carotte","dot",6]],
 ing:["Pois chiches égouttés 120 g (conserve)", "Dinde crue 140 g en dés", "Carotte 100 g (crue)", "Pulpe de tomates 100 g", "Pain complet 30 g", "Huile d'olive 5 g", "Cumin, paprika, ail, 300 ml d'eau"],
 st:["Fais revenir la dinde avec l'ail et les épices dans l'huile 5 minutes.", "Ajoute la carotte, la pulpe de tomates, les pois chiches et l'eau, puis laisse mijoter 20 minutes.", "Sers avec le pain."]},
{c:"mijote",n:"Ragoût de dinde, pommes de terre et petits pois",k:461,p:46.3,g:50,l:7.3,f:10.5,t:40,v:"pot",b:"#D8B27A",
 it:[["dinde","chunk",8],["pdt","chunk",8],["pois","dot",12],["epi","leaf",4]],
 ing:["Dinde crue 150 g en dés", "Pommes de terre 200 g (crues)", "Petits pois 100 g (surgelés)", "Pulpe de tomates 100 g", "Huile d'olive 5 g", "Thym, laurier, 200 ml d'eau"],
 st:["Fais dorer la dinde dans l'huile 5 minutes.", "Ajoute les pommes de terre en cubes, la pulpe, l'eau, le thym et le laurier, puis laisse mijoter 20 minutes.", "Ajoute les petits pois pour les 5 dernières minutes."]},
{c:"mijote",n:"Haricots blancs à la tomate et steak haché",k:570,p:46.2,g:61.8,l:13.9,f:12.3,t:35,v:"pot",b:"#B8442F",
 it:[["blanc","dot",14],["boeuf","chunk",8],["carotte","dot",5]],
 ing:["Steak haché 5 % cru 150 g", "Haricots blancs égouttés 150 g (conserve)", "Pulpe de tomates 120 g", "Carotte 60 g (crue)", "Riz basmati 40 g cru", "Huile d'olive 5 g", "Ail, thym"],
 st:["Fais revenir le steak haché avec la carotte en dés et l'ail, 6 minutes.", "Ajoute la pulpe, les haricots blancs et le thym, puis laisse mijoter 20 minutes.", "Sers avec le riz cuit à part."]},
{c:"mijote",n:"Poulet basquaise léger et riz",k:514,p:45.4,g:58,l:8.8,f:9.2,t:35,v:"pan",b:"#C94A33",
 it:[["poulet","chunk",8],["pr","chunk",8],["pj","chunk",6],["vert","long",6]],
 ing:["Poulet cru 160 g en dés", "Poivrons 200 g (crus)", "Pulpe de tomates 100 g", "Haricots verts 100 g (crus)", "Riz basmati 50 g cru", "Huile d'olive 5 g", "Ail, piment d'Espelette"],
 st:["Fais dorer le poulet dans l'huile avec l'ail 5 minutes.", "Ajoute les poivrons en lanières, la pulpe et le piment, puis laisse mijoter 20 minutes à couvert.", "Ajoute les haricots verts précuits 3 minutes et sers avec le riz."]},
{c:"mijote",n:"Soupe de lentilles, carottes et jambon de dinde",k:510,p:43.6,g:64.2,l:8.4,f:19.3,t:30,v:"pot",b:"#C9A064",
 it:[["lent","dot",16],["carotte","dot",8],["jambon","chunk",5],["poireau","dot",6]],
 ing:["Lentilles en conserve, égouttées 150 g", "Carotte 100 g (crue)", "Poireau 100 g (cru)", "Pommes de terre 100 g (crues)", "Jambon de dinde 80 g", "Skyr 0 % 100 g", "Huile d'olive 5 g", "Cumin, 400 ml d'eau"],
 st:["Fais revenir le poireau et la carotte dans l'huile 5 minutes.", "Ajoute les pommes de terre en dés, les lentilles, l'eau et le cumin, puis laisse mijoter 20 minutes.", "Ajoute le jambon en lanières et sers avec le skyr sur le dessus."]},
{c:"mijote",n:"Poulet à la tomate et haricots blancs",k:487,p:47.7,g:50,l:8.5,f:7.8,t:35,v:"pot",b:"#B8442F",
 it:[["poulet","chunk",8],["blanc","dot",12],["riz","grain",20]],
 ing:["Poulet cru 160 g en dés", "Haricots blancs égouttés 100 g (conserve)", "Pulpe de tomates 120 g", "Riz basmati 40 g cru", "Huile d'olive 5 g", "Ail, thym"],
 st:["Fais dorer le poulet dans l'huile avec l'ail 5 minutes.", "Ajoute la pulpe, les haricots blancs et le thym, puis laisse mijoter 20 minutes.", "Sers avec le riz cuit à part."]},
{c:"mijote",n:"Bœuf et lentilles à la tomate",k:542,p:46.7,g:59.2,l:13.3,f:18.8,t:35,v:"pot",b:"#9E4B32",
 it:[["lent","dot",14],["boeuf","chunk",8],["carotte","dot",6]],
 ing:["Steak haché 5 % cru 130 g", "Lentilles en conserve égouttées 150 g", "Pulpe de tomates 120 g", "Carotte 80 g (crue)", "Pain complet 40 g", "Huile d'olive 5 g", "Ail, cumin"],
 st:["Fais revenir le steak haché avec la carotte en dés et l'ail 6 minutes.", "Ajoute la pulpe, les lentilles et le cumin, puis laisse mijoter 15 minutes.", "Sers avec le pain."]},
{c:"mijote",n:"Pot-au-feu léger à la dinde",k:428,p:42.7,g:46,l:7.2,f:9.3,t:40,v:"pot",b:"#E4C98D",
 it:[["dinde","chunk",7],["pdt","chunk",8],["carotte","dot",8],["poireau","dot",6]],
 ing:["Dinde crue 150 g en gros dés", "Pommes de terre 200 g (crues)", "Carottes 100 g (crues)", "Poireau 100 g (cru)", "Huile d'olive 5 g", "Thym, laurier, 400 ml d'eau"],
 st:["Fais revenir la dinde et le poireau dans l'huile 5 minutes.", "Ajoute les pommes de terre et les carottes en morceaux, l'eau, le thym et le laurier.", "Laisse mijoter 30 minutes à couvert."]},
{c:"mijote",n:"Colin à la tomate, riz et haricots verts",k:476,p:44.1,g:55.2,l:7.4,f:7,t:30,v:"pan",b:"#C94A33",
 it:[["cab","slab",1],["riz","grain",20],["vert","long",8]],
 ing:["Colin cru 200 g", "Pulpe de tomates 120 g", "Riz basmati 55 g cru", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, persil"],
 st:["Cuis le riz et les haricots verts à l'eau.", "Fais chauffer l'huile avec l'ail, ajoute la pulpe et laisse réduire 5 minutes.", "Pose le colin dans la sauce tomate et cuis à couvert 8 minutes. Sers avec le riz, les haricots verts et le persil."]},
{c:"mijote",n:"Chili de dinde aux haricots rouges",k:510,p:44,g:55,l:11,f:10,t:35,v:"pot",b:"#8F3626",
 it:[["rouge","dot",12],["dinde","chunk",8],["pr","chunk",4]],
 ing:["Steak haché de dinde cru 150 g", "Haricots rouges égouttés 100 g (conserve)", "Pulpe de tomates 120 g", "Poivron 80 g (cru)", "Riz basmati 40 g cru", "Huile d'olive 5 g", "Ail, paprika, cumin"],
 st:["Fais revenir la dinde hachée dans l'huile avec l'ail et le poivron en dés, 6 minutes.", "Ajoute la pulpe, les haricots rouges et les épices, puis laisse mijoter 20 minutes.", "Sers avec le riz cuit à part."]},
/* AU FOUR */
{c:"four",n:"Gratin de pâtes thon, tomate et mozzarella",k:493,p:46.5,g:51.5,l:10.3,f:7.1,t:30,v:"dish",b:"#E5CC92",
 it:[["pates","long",14],["fromage","dot",12],["dore","dot",8],["thon","chunk",4]],
 ing:["Pâtes complètes 70 g crues", "Thon listao 100 g égoutté (boîte)", "Pulpe de tomates 100 g", "Skyr 0 % 60 g", "Mozzarella 25 g", "Huile d'olive 5 g", "Ail, origan"],
 st:["Cuis les pâtes, puis égoutte-les.", "Mélange-les avec le thon émietté, la pulpe de tomates, le skyr, l'huile, l'ail et l'origan.", "Mets le tout dans un plat, ajoute la mozzarella et fais gratiner 15 minutes à 200 °C."]},
{c:"four",n:"Poulet parmigiana et pommes de terre",k:518,p:52.6,g:43.3,l:13.6,f:8.5,t:40,v:"dish",b:"",
 it:[["pdt","chunk",14],["poulet","disc",2],["fromage","dot",10],["vert","long",8],["tomate","dot",8]],
 ing:["Poulet cru 160 g (escalope)","Pulpe de tomates 100 g","Mozzarella 30 g","Grana Padano 10 g","Pommes de terre 200 g (crues)","Haricots verts 100 g (crus)","Huile d'olive 5 g","Basilic"],
 st:["Coupe les pommes de terre en rondelles, mélange-les à l'huile et mets-les 15 minutes à 200 °C.", "Ajoute l'escalope dans le plat, nappe de pulpe de tomates, puis de mozzarella et de Grana Padano.", "Enfourne 20 minutes de plus. Sers avec les haricots verts cuits à l'eau et le basilic."]},
{c:"four",n:"Frittata pommes de terre, petits pois et jambon",k:590,p:50.8,g:46.7,l:20.6,f:8,t:35,v:"dish",b:"#F2D274",
 it:[["pdt","chunk",8],["pois","dot",12],["jambon","chunk",5]],
 ing:["2 œufs","Pommes de terre 200 g (crues)","Jambon de dinde 130 g","Petits pois 80 g (surgelés)","Emmental 20 g","Huile en spray"],
 st:["Fais cuire les pommes de terre en cubes à l'eau, puis égoutte-les.", "Bats les œufs, ajoute les pommes de terre, le jambon coupé, les petits pois et l'emmental.", "Verse dans un moule huilé au spray et fais cuire 20 minutes à 190 °C. Les lipides de ce plat sont les plus hauts : garde le reste de ta journée plus maigre."]},
{c:"four",n:"Poulet rôti aux pommes de terre et carottes",k:475,p:44.5,g:46,l:11.1,f:8.2,t:40,v:"dish",b:"",
 it:[["pdt","chunk",12],["carotte","chunk",10],["dore","disc",2]],
 ing:["Poulet cru 170 g (escalope ou cuisse désossée sans peau)", "Pommes de terre 200 g (crues)", "Carottes 150 g (crue)", "Huile d'olive 8 g", "Ail, thym, paprika"],
 st:["Coupe les pommes de terre et les carottes en morceaux et mélange-les à l'huile, à l'ail et aux épices.", "Pose le poulet par-dessus, assaisonné de thym et de paprika.", "Enfourne 35 minutes à 200 °C en retournant à mi-cuisson."]},
{c:"four",n:"Cabillaud au four, riz et haricots verts",k:472,p:43.1,g:49,l:10.2,f:6.7,t:25,v:"plate",b:"",
 it:[["cab","slab",1],["riz","grain",30],["vert","long",10],["jaune","slice",3]],
 ing:["Cabillaud cru 200 g", "Riz basmati 50 g cru", "Haricots verts 200 g (crus)", "Huile d'olive 8 g", "Ail, persil"],
 st:["Pose le cabillaud sur une feuille de papier cuisson avec l'huile, l'ail, des rondelles de citron et le persil.", "Ferme la papillote et enfourne 15 minutes à 200 °C.", "Sers avec le riz et les haricots verts cuits à l'eau."]},
{c:"four",n:"Poivrons farcis au bœuf et au riz",k:486,p:42.3,g:47.7,l:13.1,f:7,t:50,v:"dish",b:"",
 it:[["pr","disc",2],["boeuf","dot",8],["fromage","dot",6]],
 ing:["2 poivrons (≈ 250 g) (crus)", "Steak haché 5 % cru 150 g", "Riz basmati 40 g cru", "Pulpe de tomates 100 g", "Emmental 15 g", "Ail, paprika"],
 st:["Cuis le riz, puis mélange-le au steak haché, à l'ail et au paprika.", "Coupe le chapeau des poivrons, remplis-les du mélange et nappe de pulpe de tomates.", "Ajoute l'emmental, puis enfourne 35 minutes à 190 °C."]},
{c:"four",n:"Cordon bleu mixé, pommes de terre et haricots verts",k:618,p:59.3,g:57.1,l:15.2,f:9.3,t:45,v:"plate",b:"",
 it:[["dore","slab",1],["pdt","chunk",8],["vert","long",10]],
 ing:["Poulet cru 100 g, skyr 0 % 50 g (mixés en farce)", "Jambon de dinde 50 g", "Emmental 20 g", "Panure : farine 10 g, 1 œuf battu, chapelure 20 g", "Pommes de terre 150 g (crues)", "Haricots verts 150 g (crus)", "Huile en spray"],
 st:["Mixe le poulet avec l'œuf et le skyr, étale la farce, ajoute le jambon et l'emmental au centre, puis roule dans du film. 20 minutes au congélateur.", "Passe le rouleau dans la farine, l'œuf battu, puis la chapelure, et vaporise d'huile.", "Cuis 20 minutes à 200 °C au four (ou 15 minutes à 190 °C à l'air fryer). Sers avec les pommes de terre vapeur et les haricots verts."]},
{c:"four",n:"Gratin de pommes de terre et dinde",k:484,p:52.4,g:50.7,l:7.7,f:8,t:45,v:"dish",b:"#F0DDA0",
 it:[["pdt","chunk",8],["dore","dot",10],["fromage","dot",6],["vert","long",6]],
 ing:["Pommes de terre 250 g en rondelles (crues)", "Dinde crue 130 g en lamelles", "Skyr 0 % 80 g", "Emmental 20 g", "Haricots verts 100 g (crus)", "Ail, muscade"],
 st:["Précuis les pommes de terre 8 minutes à l'eau.", "Mélange le skyr avec l'ail et la muscade.", "Alterne pommes de terre, dinde et haricots verts dans un plat, nappe de skyr, ajoute l'emmental, puis enfourne 30 minutes à 190 °C."]},
{c:"four",n:"Brochettes de poulet, poivrons et riz",k:519,p:48.1,g:56.1,l:8.7,f:7.7,t:35,v:"plate",b:"",
 it:[["riz","grain",30],["poulet","chunk",8],["pr","chunk",6],["pj","chunk",6],["pois","dot",8]],
 ing:["Poulet cru 170 g en cubes", "Poivrons 150 g (crus)", "Riz basmati 50 g cru", "Petits pois 80 g (surgelés)", "Huile d'olive 5 g", "Paprika, ail, thym"],
 st:["Enfile le poulet et les poivrons sur des piques, badigeonne d'huile, de paprika et de citron.", "Cuis 20 minutes à 220 °C en retournant à mi-cuisson.", "Sers avec le riz et les petits pois cuits à l'eau."]},
{c:"four",n:"Quiche sans pâte thon et poireaux",k:538,p:59.5,g:40.5,l:13.8,f:8,t:40,v:"dish",b:"#F2D274",
 it:[["poireau","dot",10],["thon","chunk",5],["dore","dot",6]],
 ing:["2 œufs", "Thon listao 80 g égoutté (boîte)", "Poireau 150 g (cru)", "Skyr 0 % 60 g", "Pain complet 60 g", "Muscade, huile en spray", "Skyr 0 % 100 g (à côté)"],
 st:["Fais fondre le poireau en rondelles 8 minutes dans une poêle huilée au spray.", "Bats les œufs, le skyr et la muscade, puis ajoute le thon et le poireau.", "Verse dans un moule huilé et enfourne 25 minutes à 180 °C. Sers avec le pain. Sers avec le skyr à côté."]},
{c:"four",n:"Colin en papillote, pommes de terre et haricots verts",k:433,p:42.7,g:41.5,l:9.9,f:8.5,t:35,v:"plate",b:"",
 it:[["cab","slab",1],["pdt","chunk",9],["vert","long",10],["jaune","slice",3]],
 ing:["Colin cru 200 g", "Pommes de terre 200 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 8 g", "Aneth, ail"],
 st:["Cuis les pommes de terre en rondelles 10 minutes à l'eau.", "Pose le colin, les haricots verts et les pommes de terre sur du papier cuisson avec l'huile, l'ail et l'aneth.", "Ferme la papillote et enfourne 18 minutes à 200 °C."]},
{c:"four",n:"Poulet farci tomate-mozzarella et riz",k:478,p:51.7,g:50,l:6.1,f:6.4,t:40,v:"plate",b:"",
 it:[["riz","grain",30],["vert","long",8],["poulet","disc",1],["fromage","dot",8],["epi","leaf",3]],
 ing:["Poulet cru 170 g (escalope)","Mozzarella 30 g","Pulpe de tomates 80 g","Riz basmati 50 g cru","Haricots verts 150 g (crus)","Basilic"],
 st:["Ouvre l'escalope en poche et garnis-la de mozzarella, d'un peu de pulpe et de basilic, puis ferme avec un pique.", "Nappe du reste de pulpe et enfourne 25 minutes à 200 °C.", "Sers avec le riz et les haricots verts cuits à l'eau."]},
{c:"four",n:"Pizza sur wrap, thon et mozzarella",k:527,p:50.4,g:54.5,l:10.4,f:9.7,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["tomate","dot",10],["fromage","dot",12],["pr","chunk",5],["thon","chunk",4]],
 ing:["1 wrap complet 60 g","Pulpe de tomates 60 g","Thon 100 g égoutté (boîte)","Jambon de dinde 60 g","Mozzarella 40 g","Poivron 80 g (cru)","1 pomme de 150 g","Origan"],
 st:["Étale la pulpe sur le wrap, puis ajoute le thon, le jambon, le poivron en lamelles, la mozzarella et l'origan.", "Enfourne 10 minutes à 220 °C sur une plaque.", "Mange la pomme en dessert."]},
{c:"four",n:"Poulet rôti, lentilles et carottes",k:521,p:56.2,g:51.5,l:9,f:16.9,t:40,v:"dish",b:"",
 it:[["lent","dot",16],["dore","disc",2],["carotte","chunk",10]],
 ing:["Poulet cru 170 g", "Lentilles en conserve, égouttées 150 g", "Carotte 100 g (crue)", "Pain complet 30 g", "Huile d'olive 5 g", "Thym, ail"],
 st:["Coupe la carotte en rondelles et mélange-la aux lentilles, à l'huile et à l'ail dans un plat.", "Pose le poulet dessus avec le thym.", "Enfourne 30 minutes à 200 °C et sers avec le pain."]},
{c:"four",n:"Boulettes de dinde et pommes de terre au four",k:520,p:52.7,g:59.5,l:7.5,f:8.6,t:40,v:"dish",b:"",
 it:[["pdt","chunk",12],["dore","ball",5],["vert","long",8]],
 ing:["Steak haché de dinde cru 170 g", "Skyr 0 % 30 g (liant)", "Chapelure 15 g", "Pommes de terre 250 g (crues)", "Haricots verts 100 g (crus)", "Huile d'olive 5 g", "Ail, persil"],
 st:["Mélange la dinde, le skyr, la chapelure, l'ail et le persil, puis forme 6 boulettes.", "Mélange les pommes de terre en cubes à l'huile et pose les boulettes dessus.", "Enfourne 30 minutes à 200 °C et sers avec les haricots verts cuits à l'eau."]},
{c:"four",n:"Lasagnes express au bœuf et aux épinards",k:471,p:50.9,g:41.3,l:10.3,f:9.1,t:45,v:"dish",b:"#E3C98E",
 it:[["tomate","dot",12],["fromage","dot",14],["epi","leaf",6],["dore","dot",6]],
 ing:["Steak haché 5 % cru 120 g", "Feuilles de lasagne complètes 50 g (sèches)", "Épinards 150 g (crus)", "Pulpe de tomates 120 g", "Skyr 0 % 80 g", "Mozzarella 25 g", "Ail, muscade, huile en spray"],
 st:["Fais revenir le steak haché avec l'ail 5 minutes, puis ajoute la pulpe et les épinards, 4 minutes de plus.", "Mélange le skyr avec la muscade.", "Monte en couches pâtes, viande et skyr, termine par la mozzarella et enfourne 30 minutes à 190 °C."]},
{c:"four",n:"Gratin de courgettes, dinde et pâtes",k:451,p:52.5,g:45.1,l:5.8,f:6.8,t:40,v:"dish",b:"#E5CC92",
 it:[["pates","long",12],["cour","slice",8],["dinde","chunk",5],["fromage","dot",10]],
 ing:["Pâtes complètes 60 g crues", "Dinde crue 130 g en lamelles", "Courgette 200 g (crue)", "Skyr 0 % 60 g", "Mozzarella 25 g", "Ail, muscade, origan"],
 st:["Cuis les pâtes, puis égoutte-les.", "Mélange-les avec la dinde, les courgettes en rondelles, le skyr, l'ail et la muscade.", "Verse dans un plat, ajoute la mozzarella et enfourne 25 minutes à 190 °C."]},
{c:"four",n:"Poulet et patate douce rôtie aux haricots verts",k:478,p:44.9,g:55,l:8,f:10.5,t:40,v:"dish",b:"",
 it:[["carotte","chunk",12],["poulet","disc",2],["vert","long",8]],
 ing:["Poulet cru 170 g", "Patate douce 250 g en cubes (crue)", "Haricots verts 100 g (crus)", "Huile d'olive 5 g", "Paprika, ail, thym"],
 st:["Mélange la patate douce à l'huile, au paprika et à l'ail dans un plat.", "Pose le poulet par-dessus avec le thym.", "Enfourne 35 minutes à 200 °C en ajoutant les haricots verts pour les 10 dernières minutes."]},
{c:"four",n:"Omelette au four, poivrons, jambon et pomme",k:551,p:41.3,g:55.8,l:15.8,f:11,t:30,v:"dish",b:"#F2D274",
 it:[["pr","chunk",8],["jambon","chunk",5],["tomate","dot",6]],
 ing:["2 œufs","Jambon de dinde 110 g (déjà cuit)","Poivron 100 g (cru)","Tomate 100 g (crue)","Pain complet 60 g","1 pomme de 150 g","Huile en spray"],
 st:["Coupe le poivron et la tomate en dés et mets-les dans un plat huilé au spray.", "Verse les œufs battus, ajoute le jambon coupé.", "Enfourne 20 minutes à 190 °C. Sers avec le pain et la pomme."]},
{c:"four",n:"Cabillaud gratiné, pommes de terre et épinards",k:475,p:53.7,g:37.4,l:11.5,f:6.2,t:40,v:"dish",b:"",
 it:[["cab","slab",1],["pdt","chunk",8],["epi","leaf",6],["fromage","dot",6]],
 ing:["Cabillaud cru 200 g", "Pommes de terre 200 g (crues)", "Épinards 100 g (crus)", "Skyr 0 % 60 g", "Emmental 15 g", "Huile d'olive 5 g", "Ail, muscade"],
 st:["Coupe les pommes de terre en rondelles et fais-les cuire 10 minutes à l'eau.", "Dispose-les dans un plat avec les épinards, pose le cabillaud dessus.", "Nappe de skyr à la muscade et à l'ail, ajoute l'emmental et l'huile, puis enfourne 20 minutes à 200 °C."]},
{c:"four",n:"Burger maison au four et quartiers de pommes de terre",k:547,p:45.8,g:47,l:18.8,f:7.2,t:35,v:"plate",b:"",
 it:[["pain","slab",1],["pdt","chunk",8],["jaune","egg",1]],
 ing:["Steak haché 5 % cru 120 g", "Pain complet 60 g", "1 œuf", "Emmental 20 g", "Tomate 80 g (crue)", "Pommes de terre 100 g en quartiers (crues)", "Salade verte, huile en spray"],
 st:["Huile les quartiers de pommes de terre au spray et enfourne 25 minutes à 210 °C.", "Cuis le steak haché 4 minutes par face dans une poêle, puis l'œuf au plat sans matière grasse.", "Monte le burger avec le pain, le steak, l'emmental, l'œuf, la tomate et la salade."]},
{c:"four",n:"Poulet pané au four, pommes de terre et haricots verts",k:504,p:49.6,g:54,l:8.5,f:7.8,t:40,v:"plate",b:"",
 it:[["dore","slab",1],["pdt","chunk",8],["vert","long",8]],
 ing:["Poulet cru 150 g (escalope)", "1 œuf", "Chapelure 20 g", "Pommes de terre 200 g (crues)", "Haricots verts 100 g (crus)", "Huile en spray, paprika"],
 st:["Passe l'escalope dans l'œuf battu, puis dans la chapelure au paprika, et vaporise d'huile.", "Coupe les pommes de terre en quartiers, huile-les au spray et enfourne-les 10 minutes à 200 °C.", "Ajoute le poulet et cuis 20 minutes de plus. Sers avec les haricots verts cuits à l'eau."]},
/* FROIDS */
{c:"froid",n:"Bol de lentilles, thon et œuf dur",k:515,p:48.8,g:50.5,l:12.9,f:16.3,t:10,v:"bowl",b:"",
 it:[["lent","dot",24],["thon","chunk",6],["carotte","long",8],["jaune","egg",2],["epi","leaf",5]],
 ing:["Lentilles en conserve, égouttées 150 g", "Thon listao 100 g égoutté (boîte)", "1 œuf dur", "Carotte râpée 80 g (crue)", "Pain complet 30 g", "Huile d'olive 5 g", "Persil, vinaigre de cidre"],
 st:["Mélange les lentilles, le thon émietté et la carotte râpée.", "Assaisonne avec l'huile et le persil.", "Ajoute l'œuf dur coupé en quartiers et sers avec le pain."]},
{c:"froid",n:"Salade de pâtes thon et petits pois",k:505,p:44.5,g:59.4,l:8.4,f:10.8,t:20,v:"bowl",b:"",
 it:[["pates","long",16],["thon","chunk",6],["pois","dot",12],["tomate","dot",8],["epi","leaf",4]],
 ing:["Pâtes complètes 70 g crues", "Thon listao 100 g égoutté (boîte)", "Petits pois 80 g (surgelés)", "Tomate 100 g (crue)", "Skyr 0 % 50 g", "Huile d'olive 5 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis les pâtes avec les petits pois, puis rince-les à l'eau froide.", "Mélange le skyr avec l'huile et la ciboulette pour faire l'assaisonnement.", "Ajoute le thon émietté et la tomate en dés, puis mélange le tout. Garde 30 minutes au frais."]},
{c:"froid",n:"Salade de riz, thon, pois chiches et œuf dur",k:559,p:43.4,g:62.6,l:14.3,f:8.9,t:20,v:"bowl",b:"",
 it:[["riz","grain",30],["pc","dot",10],["thon","chunk",5],["tomate","dot",6],["carotte","long",6],["jaune","egg",2]],
 ing:["Riz 50 g cru", "Thon listao 100 g égoutté (boîte)", "Pois chiches égouttés 80 g (conserve)", "Tomate 100 g (crue)", "Carotte râpée 80 g (crue)", "1 œuf dur", "Huile d'olive 5 g", "Persil, vinaigre de cidre"],
 st:["Cuis le riz, puis rince-le à l'eau froide.", "Mélange-le avec le thon, les pois chiches, la tomate et la carotte.", "Assaisonne avec l'huile et le persil, puis ajoute l'œuf dur."]},
{c:"froid",n:"Salade de poulet, pommes de terre et haricots verts",k:526,p:54.7,g:44.5,l:13.4,f:8.5,t:25,v:"bowl",b:"",
 it:[["pdt","chunk",10],["vert","long",10],["poulet","chunk",8],["jaune","egg",2],["epi","leaf",4]],
 ing:["Poulet cru 150 g, cuit à l'eau", "Pommes de terre 200 g (crues)", "Haricots verts 150 g (crus)", "1 œuf dur", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis le poulet 12 minutes dans l'eau frémissante, puis coupe-le en dés.", "Cuis les pommes de terre et les haricots verts, puis laisse refroidir.", "Mélange le tout avec le skyr, l'huile et la ciboulette, puis ajoute l'œuf dur."]},
{c:"froid",n:"Taboulé de semoule, thon, pois chiches et œuf dur",k:535,p:44.8,g:55.2,l:14.1,f:8.4,t:20,v:"bowl",b:"",
 it:[["sem","grain",40],["pc","dot",8],["thon","chunk",5],["tomate","dot",6],["epi","leaf",8],["jaune","egg",2]],
 ing:["Semoule complète 60 g sèche", "Thon 100 g égoutté (boîte)", "Pois chiches égouttés 60 g (conserve)", "Tomate 100 g (crue)", "1 œuf dur", "Huile d'olive 5 g", "Persil, menthe"],
 st:["Verse de l'eau bouillante sur la semoule, couvre 5 minutes, puis égrène-la.", "Ajoute le thon, les pois chiches, la tomate en dés et les herbes.", "Assaisonne avec l'huile, puis ajoute l'œuf dur."]},
{c:"froid",n:"Salade de lentilles, dinde et carottes",k:484,p:41.2,g:58.9,l:8.8,f:18.1,t:15,v:"bowl",b:"",
 it:[["lent","dot",22],["jambon","chunk",6],["carotte","long",8],["tomate","dot",6],["epi","leaf",4]],
 ing:["Lentilles en conserve, égouttées 150 g", "Jambon de dinde 80 g", "Carotte râpée 100 g (crue)", "Tomate 100 g (crue)", "Skyr 0 % 80 g", "Pain complet 30 g", "Huile d'olive 5 g", "Persil, vinaigre de cidre"],
 st:["Mélange les lentilles, la carotte râpée, la tomate en dés et le jambon en lanières.", "Mélange le skyr avec l'huile et le persil, puis assaisonne la salade.", "Sers avec le pain."]},
{c:"froid",n:"Salade de pommes de terre façon niçoise",k:476,p:39.6,g:51.1,l:12.2,f:9.2,t:25,v:"bowl",b:"",
 it:[["pdt","chunk",12],["vert","long",8],["thon","chunk",5],["tomate","dot",6],["jaune","egg",2]],
 ing:["Pommes de terre 250 g (crues)", "Thon 100 g égoutté (boîte)", "1 œuf dur", "Haricots verts 100 g (crus)", "Tomate 100 g (crue)", "Huile d'olive 5 g", "Basilic, vinaigre de cidre"],
 st:["Cuis les pommes de terre et les haricots verts à l'eau, puis laisse refroidir.", "Ajoute le thon émietté, la tomate en quartiers et l'œuf dur.", "Assaisonne avec l'huile et le basilic."]},
{c:"froid",n:"Bol de riz, poulet et petits pois à la menthe",k:539,p:50.3,g:61.2,l:8.3,f:5.8,t:25,v:"bowl",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["pois","dot",14],["epi","leaf",5]],
 ing:["Riz 60 g cru", "Poulet cru 150 g, cuit à l'eau", "Petits pois 100 g (surgelés)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Menthe"],
 st:["Cuis le riz, puis rince-le à l'eau froide.", "Cuis le poulet 12 minutes à l'eau et effiloche-le, puis cuis les petits pois 3 minutes.", "Mélange le tout avec le skyr, l'huile et la menthe."]},
{c:"froid",n:"Salade de haricots blancs, thon et tomate",k:461,p:46.3,g:45.9,l:8,f:12.9,t:10,v:"bowl",b:"",
 it:[["blanc","dot",18],["thon","chunk",6],["tomate","dot",8],["epi","leaf",5]],
 ing:["Haricots blancs égouttés 150 g (conserve)", "Thon listao 100 g égoutté (boîte)", "Tomate 150 g (crue)", "Skyr 0 % 60 g", "Pain complet 40 g", "Huile d'olive 5 g", "Persil, vinaigre de cidre"],
 st:["Mélange les haricots blancs, le thon émietté et la tomate en dés.", "Mélange le skyr avec l'huile et le persil, puis assaisonne la salade.", "Sers avec le pain."]},
{c:"froid",n:"Wrap froid thon, œuf et crudités",k:439,p:45.1,g:39,l:10.5,f:6.2,t:10,v:"plate",b:"",
 it:[["wrap","slab",1],["thon","chunk",4],["tomate","dot",4]],
 ing:["1 wrap complet 60 g", "Thon listao 100 g égoutté (boîte)", "1 œuf dur", "Skyr 0 % 60 g", "Tomate 80 g (crue)", "Carotte 60 g (crue, râpée)", "Ciboulette"],
 st:["Mélange le skyr avec la ciboulette, et tartine le wrap.", "Garnis de thon émietté, d'œuf dur en quartiers, de tomate et de carotte râpée.", "Roule le wrap et coupe-le en deux."]},
{c:"froid",n:"Salade de poulet, semoule et pois chiches",k:475,p:46.2,g:47.7,l:9.7,f:7.8,t:25,v:"bowl",b:"",
 it:[["sem","grain",30],["poulet","chunk",7],["pc","dot",8],["tomate","dot",6]],
 ing:["Poulet cru 150 g, cuit à l'eau", "Semoule complète 50 g sèche", "Pois chiches égouttés 60 g (conserve)", "Tomate 100 g (crue)", "Huile d'olive 5 g", "Menthe, persil, vinaigre de cidre"],
 st:["Cuis le poulet 12 minutes dans l'eau frémissante et coupe-le en dés.", "Verse de l'eau bouillante sur la semoule, couvre 5 minutes, puis égrène-la.", "Mélange le tout avec les pois chiches, la tomate, l'huile et les herbes."]},
{c:"fun",n:"Bun maison skyr-farine façon burger",k:503,p:49.5,g:45.3,l:13.3,f:6.7,t:35,v:"plate",b:"",
 it:[["dore","slab",1],["boeuf","disc",1],["fromage","dot",5],["tomate","slice",4]],
 ing:["Farine complète 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Steak haché 5 % cru 120 g", "Emmental 20 g", "Tomate 60 g (crue)", "Salade verte, sel"],
 st:["Mélange la farine, le skyr, la levure et une pincée de sel, puis forme une boule et aplatis-la en bun.", "Cuis le bun 18 minutes à 180 °C.", "Cuis le steak haché 4 minutes par face, puis monte le burger avec l'emmental, la tomate et la salade."]},
{c:"fun",n:"Bun skyr au poulet effiloché, tomate et carotte",k:468,p:53.9,g:50.3,l:3.9,f:8.4,t:40,v:"plate",b:"",
 it:[["dore","slab",1],["poulet","chunk",8],["carotte","long",8]],
 ing:["Farine complète 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Poulet cru 150 g", "Pulpe de tomates 50 g", "Carotte 60 g (crue, râpée)", "Paprika, ail"],
 st:["Prépare et cuis le bun comme le bun burger : 18 minutes à 180 °C.", "Cuis le poulet 12 minutes à l'eau, effiloche-le, puis réchauffe-le 3 minutes avec la pulpe, l'ail et le paprika.", "Garnis le bun ouvert de poulet effiloché et de carotte râpée."]},
{c:"fun",n:"Bun burger au poulet pané, cuit au four",k:555,p:57.3,g:56.7,l:9.3,f:7.3,t:40,v:"plate",b:"",
 it:[["dore","slab",1],["poulet","disc",1],["tomate","slice",4],["epi","leaf",5]],
 ing:["Farine complète 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Poulet cru 130 g (escalope fine)", "1 œuf", "Chapelure 15 g", "Tomate 60 g (crue)", "Salade verte, huile en spray"],
 st:["Prépare le bun comme le bun burger et cuis-le 18 minutes à 180 °C.", "Passe l'escalope dans l'œuf battu, puis dans la chapelure, vaporise d'huile et cuis 18 minutes à 200 °C.", "Monte le burger avec la salade et la tomate."]},
{c:"fun",n:"Bun skyr au thon, œuf dur et crudités",k:483,p:51,g:49.1,l:8.1,f:7.8,t:40,v:"plate",b:"",
 it:[["dore","slab",1],["thon","chunk",5],["jaune","egg",1],["carotte","long",6]],
 ing:["Farine complète 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Thon listao 100 g égoutté (boîte)", "1 œuf dur", "Tomate 60 g (crue)", "Carotte 40 g (crue, râpée)", "Persil"],
 st:["Prépare et cuis le bun : 18 minutes à 180 °C.", "Écrase le thon avec le persil.", "Garnis le bun du thon, de l'œuf dur en rondelles, de la tomate et de la carotte râpée."]},
{c:"fun",n:"Tacos de poulet, haricots rouges et skyr",k:458,p:50.7,g:44.6,l:6.6,f:9.1,t:25,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",7],["rouge","dot",8],["tomate","dot",5]],
 ing:["1 wrap complet 60 g", "Poulet cru 150 g en lamelles", "Haricots rouges égouttés 60 g (conserve)", "Poivron 60 g (cru)", "Tomate 60 g (crue)", "Skyr 0 % 50 g", "Cumin, paprika, ail, salade"],
 st:["Saisis le poulet avec le poivron, le cumin, le paprika et l'ail 8 minutes dans une poêle antiadhésive.", "Ajoute les haricots rouges 2 minutes.", "Garnis le wrap, ajoute la tomate, la salade et le skyr, puis plie-le."]},
{c:"fun",n:"Quesadilla poulet, poivron et mozzarella",k:425,p:48.1,g:35.5,l:8.6,f:5.2,t:20,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",6],["pr","chunk",5],["fromage","dot",8]],
 ing:["1 wrap complet 60 g", "Poulet cru 130 g en lamelles", "Mozzarella 30 g", "Poivron 80 g (cru)", "Skyr 0 % 60 g", "Paprika, ail"],
 st:["Saisis le poulet et le poivron avec le paprika et l'ail 8 minutes.", "Pose-les sur la moitié du wrap avec la mozzarella, puis replie.", "Fais dorer 2 minutes par face à la poêle antiadhésive et sers avec le skyr."]},
{c:"fun",n:"Pita farci façon kebab à la dinde",k:415,p:52.3,g:41.1,l:3.3,f:7.3,t:25,v:"plate",b:"",
 it:[["wrap","slab",1],["dinde","chunk",8],["tomate","dot",5],["carotte","long",5]],
 ing:["Pain pita complet 70 g", "Dinde crue 150 g en lamelles", "Skyr 0 % 80 g", "Tomate 80 g (crue)", "Carotte 50 g (crue, râpée)", "Cumin, paprika, ail"],
 st:["Marine la dinde avec le cumin, le paprika, l'ail, puis saisis-la 6 minutes.", "Mélange le skyr avec l'ail.", "Ouvre le pita, garnis de dinde, de tomate, de carotte et de skyr."]},
{c:"fun",n:"Croque-madame complet, béchamel de skyr",k:507,p:41.9,g:42.8,l:16.7,f:6.8,t:25,v:"plate",b:"",
 it:[["pain","slab",1],["jaune","egg",1],["tomate","slice",3]],
 ing:["Pain complet 80 g (2 tranches)","Jambon de dinde 80 g (déjà cuit)","Emmental 25 g","Skyr 0 % 50 g","Tomate 100 g (crue)","1 œuf","Muscade"],
 st:["Mélange le skyr avec la muscade pour la béchamel.", "Monte le croque avec le jambon, la tomate, la béchamel et l'emmental.", "Enfourne 10 minutes à 200 °C, puis ajoute l'œuf au plat cuit sans matière grasse."]},
{c:"fun",n:"Pizza pâte skyr, poulet et poivrons",k:507,p:53.4,g:55.7,l:6.6,f:4.3,t:35,v:"pan",b:"#E8CF98",
 it:[["tomate","dot",14],["poulet","chunk",8],["pr","chunk",6],["fromage","dot",10]],
 ing:["Farine T45 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Pulpe de tomates 60 g", "Poulet cru 120 g en dés", "Mozzarella 40 g", "Poivron 80 g (cru)", "Origan, ail"],
 st:["Mélange la farine, le skyr et la levure, étale la pâte en disque fin.", "Étale la pulpe à l'ail et à l'origan, puis ajoute le poulet précuit à l'eau 10 minutes, le poivron et la mozzarella.", "Enfourne 15 minutes à 220 °C."]},
{c:"fun",n:"Pizza croûte de poulet et pain complet",k:459,p:50,g:30.1,l:13.4,f:4.8,t:35,v:"pan",b:"#EFD9A8",
 it:[["tomate","dot",12],["jambon","chunk",6],["fromage","dot",10]],
 ing:["Poulet cru 100 g (escalope)", "1 œuf", "Parmesan 5 g", "Pulpe de tomates 40 g", "Mozzarella 30 g", "Jambon de dinde 40 g (déjà cuit)", "Pain complet 60 g (à côté)", "Sel, poivre, origan"],
 st:["Mixe le poulet cru avec l'œuf, le parmesan, le sel et le poivre, puis étale en disque fin sur du papier cuisson.", "Cuis la croûte 12 minutes à 200 °C.", "Garnis de pulpe, de jambon et de mozzarella, puis enfourne 8 minutes. Sers avec le pain."]},
{c:"fun",n:"Pizza de pommes de terre, œuf et jambon",k:535,p:46.6,g:50.8,l:15.7,f:5.8,t:40,v:"pan",b:"#EBD08A",
 it:[["tomate","dot",8],["jambon","chunk",6],["fromage","dot",8],["jaune","egg",1]],
 ing:["Pommes de terre 250 g (crues, râpées)", "2 œufs", "Jambon de dinde 60 g (déjà cuit)", "Mozzarella 30 g", "Pulpe de tomates 50 g", "Skyr 0 % 100 g (à côté)", "Origan, huile en spray"],
 st:["Presse les pommes de terre râpées, puis mélange-les avec l'œuf et le sel.", "Cuis la galette 15 minutes à 210 °C dans un moule huilé au spray.", "Garnis de pulpe, de jambon et de mozzarella, ajoute l'œuf et enfourne 10 minutes. Sers avec le skyr."]},
{c:"fun",n:"Calzone au poulet et aux épinards",k:457,p:50,g:46.4,l:6.1,f:8.8,t:40,v:"plate",b:"",
 it:[["dore","slab",1],["poulet","chunk",5],["epi","leaf",8]],
 ing:["Farine complète 60 g", "Skyr 0 % 100 g", "Levure chimique 4 g", "Poulet cru 100 g", "Épinards 100 g (crus)", "Mozzarella 30 g", "Pulpe de tomates 40 g", "Ail, origan"],
 st:["Prépare la pâte skyr-farine et étale-la en disque.", "Garnis une moitié de poulet précuit en dés, d'épinards, de mozzarella et de pulpe, puis replie et ferme les bords.", "Cuis 20 minutes à 200 °C."]},
{c:"fun",n:"Pizza sur pita, poulet, jambon et mozzarella",k:479,p:55.3,g:42.5,l:7.6,f:7.3,t:20,v:"pan",b:"#E8CF98",
 it:[["tomate","dot",12],["poulet","chunk",5],["jambon","chunk",4],["fromage","dot",8],["pr","chunk",4]],
 ing:["Pain pita complet 70 g","Pulpe de tomates 50 g","Poulet cru 100 g en dés","Jambon de dinde 40 g (déjà cuit)","Mozzarella 35 g","Poivron 80 g (cru)","Skyr 0 % 100 g (à côté)","Origan"],
 st:["Précuis le poulet en dés 8 minutes à l'eau.", "Étale la pulpe sur le pita, ajoute le poulet, le jambon, le poivron et la mozzarella.", "Enfourne 10 minutes à 220 °C. Sers avec le skyr."]},
{c:"fun",n:"Crêpes salées poulet et épinards",k:508,p:50.8,g:38.4,l:14.7,f:7.2,t:30,v:"plate",b:"",
 it:[["dore","slab",1],["poulet","chunk",5],["epi","leaf",6]],
 ing:["Farine complète 50 g", "1 œuf", "Lait demi-écrémé 100 ml", "Poulet cru 120 g en dés", "Épinards 100 g (crus)", "Emmental 15 g", "Huile en spray, muscade"],
 st:["Mélange la farine, l'œuf, le lait et une pincée de sel pour la pâte, puis cuis 2 crêpes dans une poêle huilée au spray.", "Saisis le poulet 6 minutes, ajoute les épinards 2 minutes et la muscade.", "Garnis les crêpes, ajoute l'emmental et plie."]},
{c:"fun",n:"Burrito bowl poulet, haricots rouges et riz",k:509,p:52,g:62.2,l:3.9,f:7.4,t:30,v:"bowl",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["rouge","dot",8],["tomate","dot",5],["pj","dot",5]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 50 g cru", "Haricots rouges égouttés 80 g (conserve)", "Maïs égoutté 50 g (conserve)", "Tomate 60 g (crue)", "Skyr 0 % 60 g", "Cumin, paprika"],
 st:["Cuis le riz à l'eau.", "Saisis le poulet avec le cumin et le paprika 8 minutes, ajoute les haricots rouges et le maïs 2 minutes.", "Monte le bol : riz, poulet, haricots et maïs, tomate en dés, skyr."]},
{c:"fun",n:"Mac and cheese protéiné au jambon de dinde",k:520,p:41.9,g:59.3,l:11,f:9.6,t:25,v:"dish",b:"#EBCB84",
 it:[["pates","long",18],["pois","dot",8],["jambon","chunk",5],["fromage","dot",6]],
 ing:["Pâtes complètes 70 g crues", "Skyr 0 % 100 g", "Emmental 25 g", "Jambon de dinde 60 g (déjà cuit)", "Petits pois 80 g (surgelés)", "Muscade, poivre"],
 st:["Cuis les pâtes avec les petits pois, puis égoutte en gardant 2 cuillères d'eau de cuisson.", "Mélange le skyr, l'emmental râpé, la muscade et l'eau de cuisson en une crème chaude.", "Ajoute le jambon en dés et les pâtes, puis gratine 5 minutes au four à 200 °C."]},
{c:"fun",n:"Nuggets de poulet maison et frites de patate douce",k:491,p:47,g:55,l:8.4,f:6.8,t:40,v:"plate",b:"",
 it:[["dore","chunk",8],["carotte","long",10]],
 ing:["Poulet cru 150 g en morceaux", "1 œuf", "Chapelure 20 g", "Patate douce 200 g en frites (crue)", "Huile en spray, paprika"],
 st:["Passe les morceaux de poulet dans l'œuf battu, puis dans la chapelure au paprika.", "Dispose les nuggets et les frites de patate douce sur une plaque, vaporise d'huile.", "Enfourne 20 minutes à 210 °C en retournant à mi-cuisson."]},
{c:"fun",n:"Kefta de bœuf, semoule et pois chiches",k:477,p:46.6,g:51.4,l:9.3,f:8.7,t:30,v:"plate",b:"",
 it:[["boeuf","ball",5],["sem","grain",30],["cour","slice",5],["pc","dot",6]],
 ing:["Steak haché 5 % cru 130 g", "Semoule complète 50 g sèche", "Pois chiches égouttés 50 g (conserve)", "Courgette 150 g (crue)", "Tomate 100 g (crue)", "Skyr 0 % 60 g", "Cumin, persil, menthe, ail"],
 st:["Mélange le steak haché avec le cumin, l'ail et le persil, forme 4 kefta et cuis-les 8 minutes à la poêle.", "Verse de l'eau bouillante sur la semoule, couvre 5 minutes, puis égrène-la. Fais sauter la courgette 5 minutes.", "Mélange le skyr à la menthe et sers avec la tomate et les pois chiches."]},
{c:"four",n:"Toasts gratinés œufs, jambon et tomate",k:550,p:47.9,g:46.7,l:16.5,f:7.5,t:15,v:"plate",b:"",
 it:[["pain","slab",1],["jaune","egg",2],["tomate","slice",4],["jambon","chunk",4]],
 ing:["Pain complet 90 g (3 tranches)", "2 œufs", "Jambon de dinde 140 g (déjà cuit)", "Tomate 100 g (crue)", "Huile en spray, poivre"],
 st:["Brouille les œufs dans une poêle huilée au spray, 3 minutes.", "Garnis les toasts de tomate en rondelles, de jambon et d'œufs.", "Passe 5 minutes sous le gril."]},
{c:"fun",n:"Sandwich club poulet, œuf dur et tomate",k:481,p:48.8,g:45.5,l:9.4,f:7.3,t:20,v:"plate",b:"",
 it:[["pain","slab",1],["poulet","chunk",6],["jaune","egg",1],["tomate","slice",4]],
 ing:["Pain complet 90 g (3 tranches)", "Poulet cru 120 g, cuit à l'eau", "1 œuf dur", "Tomate 80 g (crue)", "Skyr 0 % 50 g", "Salade verte, poivre"],
 st:["Cuis le poulet 12 minutes à l'eau et coupe-le en tranches fines.", "Mélange le skyr avec le poivre pour la tartinade.", "Monte le sandwich avec le poulet, l'œuf dur, la tomate et la salade, étage par étage."]},
{c:"dessert",n:"Skyr, framboises et flocons d'avoine",k:246,p:21.6,g:29,l:2.9,f:9.5,t:5,v:"bowl",b:"#F5F1E8",
 it:[["rouge","dot",16],["sem","grain",30]],
 ing:["Skyr 0 % 150 g","Framboises 100 g (fraîches ou surgelées)","Flocons d'avoine 30 g"],
 st:["Mets le skyr dans un bol.","Ajoute les framboises et les flocons d'avoine."]},
{c:"dessert",n:"Mug cake cacao-skyr, sans whey",k:295,p:23.6,g:27.9,l:8.7,f:5.2,t:5,v:"bowl",b:"#7A5340",
 it:[["boeuf","dot",8],["pain","dot",6]],
 ing:["Flocons d'avoine 30 g","Skyr 0 % 100 g","1 œuf","Cacao maigre en poudre 8 g","Levure chimique 2 g","Édulcorant ou miel 5 g"],
 st:["Mixe les flocons pour obtenir une farine, puis mélange avec le skyr, l'œuf, le cacao, la levure et le sucre.", "Verse dans un mug.", "Cuis 1 minute 30 au micro-ondes à 800 W."]},
{c:"dessert",n:"Pancakes banane-avoine (3 pancakes)",k:435,p:26.6,g:48.1,l:14.2,f:6,t:20,v:"plate",b:"",
 it:[["dore","disc",3],["pj","slice",4]],
 ing:["Banane mûre 100 g (épluchée)","2 œufs","Flocons d'avoine 40 g","Skyr 0 % 60 g","Levure chimique 2 g","Huile en spray"],
 st:["Mixe la banane, les œufs, les flocons et la levure en une pâte épaisse.", "Cuis 3 pancakes 2 minutes par face dans une poêle huilée au spray.", "Sers avec le skyr."]},
{c:"dessert",n:"Mousse chocolat-skyr aux framboises",k:170,p:19.2,g:14.8,l:1.6,f:7.4,t:5,v:"bowl",b:"#6B4636",
 it:[["rouge","dot",12],["boeuf","dot",6]],
 ing:["Skyr 0 % 150 g","Cacao maigre en poudre 8 g","Miel 5 g","Framboises 80 g (fraîches ou surgelées)"],
 st:["Fouette le skyr avec le cacao et le miel jusqu'à obtenir une mousse lisse.","Verse dans un verre ou un bol.","Ajoute les framboises et laisse 30 minutes au frais."]},
{c:"dessert",n:"Pomme au four et skyr",k:228,p:14.1,g:37.6,l:2,f:6.3,t:30,v:"dish",b:"#F0E4C8",
 it:[["pj","disc",2],["sem","grain",20]],
 ing:["Pomme 180 g","Skyr 0 % 100 g","Flocons d'avoine 20 g"],
 st:["Évide la pomme et remplis-la de flocons.","Enfourne 25 minutes à 180 °C.","Sers avec le skyr."]},
{c:"dessert",n:"Porridge protéiné à la pomme",k:359,p:18.7,g:53.6,l:7,f:7.4,t:10,v:"bowl",b:"#EADDC2",
 it:[["pj","chunk",8],["sem","grain",30]],
 ing:["Flocons d'avoine 50 g","Lait demi-écrémé 200 ml","Pomme 100 g en dés","Skyr 0 % 50 g"],
 st:["Chauffe les flocons avec le lait 4 minutes en remuant.", "Ajoute la pomme en dés, puis cuis 2 minutes.", "Sers avec le skyr."]},
{c:"dessert",n:"Cookies avoine-banane au cacao (2 cookies)",k:367,p:20.6,g:45.7,l:9.8,f:7.6,t:25,v:"plate",b:"",
 it:[["boeuf","disc",2],["sem","dot",10]],
 ing:["Flocons d'avoine 50 g","Banane mûre 60 g (épluchée)","1 œuf","Skyr 0 % 50 g","Cacao maigre en poudre 5 g","Levure chimique 2 g"],
 st:["Écrase la banane et mélange avec l'œuf, le skyr, le cacao, la levure et les flocons.", "Forme 2 cookies sur du papier cuisson.", "Enfourne 15 minutes à 180 °C."]},
{c:"dessert",n:"Cheesecake de skyr sans pâte aux framboises",k:261,p:29.9,g:18.6,l:6.3,f:5.2,t:40,v:"dish",b:"#F4EBD3",
 it:[["rouge","dot",12]],
 ing:["Skyr 0 % 200 g","1 œuf","Framboises 80 g (fraîches ou surgelées)","Miel 8 g","Vanille"],
 st:["Mélange le skyr, l'œuf, le miel et la vanille.", "Verse dans un ramequin et répartis les framboises dessus.", "Enfourne 30 minutes à 160 °C et laisse refroidir 1 heure."]},
{c:"dessert",n:"Riz au lait protéiné aux framboises",k:318,p:19,g:48,l:4.1,f:5.7,t:30,v:"bowl",b:"#F5EFDB",
 it:[["riz","grain",40],["rouge","dot",8]],
 ing:["Riz rond 40 g cru","Lait demi-écrémé 200 ml","Skyr 0 % 80 g","Framboises 80 g (fraîches ou surgelées)","Vanille"],
 st:["Cuis le riz dans le lait à feu doux 25 minutes en remuant, avec la vanille.", "Laisse tiédir, puis ajoute le skyr.", "Sers avec les framboises."]},
{c:"dessert",n:"Banana bread protéiné (1 part)",k:343,p:19.3,g:49.4,l:6.7,f:6,t:40,v:"dish",b:"#E9D3A2",
 it:[["pj","slice",5],["pain","dot",8]],
 ing:["Banane mûre 100 g (épluchée)","Farine complète 40 g","1 œuf","Skyr 0 % 60 g","Levure chimique 3 g"],
 st:["Écrase la banane et mélange avec l'œuf, le skyr, la farine et la levure.", "Verse dans un petit moule.", "Enfourne 25 minutes à 180 °C."]},
{c:"dessert",n:"Crumble pomme-avoine léger",k:291,p:15.5,g:49.8,l:2.7,f:7.8,t:35,v:"dish",b:"#EBD7A4",
 it:[["pj","chunk",10],["sem","grain",20]],
 ing:["Pommes 200 g (crues, en dés)", "Flocons d'avoine 30 g", "Skyr 0 % 100 g", "Miel 5 g"],
 st:["Mets les pommes en dés dans un ramequin.","Recouvre de flocons mélangés au miel.","Enfourne 25 minutes à 180 °C et sers avec le skyr."]},
{c:"dessert",n:"Flan vanille aux œufs et framboises",k:321,p:21.4,g:21.8,l:14.7,f:6.5,t:40,v:"dish",b:"#F3E3A8",
 it:[["rouge","dot",12],["jaune","dot",6]],
 ing:["2 œufs","Lait demi-écrémé 200 ml","Miel 8 g","Framboises 100 g (fraîches ou surgelées)","Vanille"],
 st:["Fouette les œufs, le lait, le miel et la vanille.", "Verse dans un ramequin et cuis 30 minutes au bain-marie à 160 °C.", "Laisse refroidir et sers avec les framboises."]},
{c:"poele",n:"Poêlée de poulet, courgettes et riz",k:503,p:44.8,g:56.5,l:8.6,f:6.7,t:25,v:"pan",b:"",
 it:[["riz","grain",50],["poulet","chunk",8],["cour","slice",8],["pois","dot",10]],
 ing:["Poulet cru 150 g en dés", "Courgette 200 g (crue)", "Riz basmati 55 g cru", "Petits pois 80 g (surgelés)", "Huile d'olive 5 g", "Ail, thym"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais dorer le poulet dans l'huile avec l'ail et le thym 6 minutes, ajoute les courgettes en rondelles et les petits pois, 6 minutes de plus.", "Mélange avec le riz."]},
{c:"poele",n:"Tortilla light pommes de terre, épinards et jambon",k:497,p:40.4,g:37.8,l:19.4,f:6.2,t:30,v:"pan",b:"#F2D274",
 it:[["pdt","chunk",10],["epi","leaf",8],["jambon","chunk",5]],
 ing:["Pommes de terre 200 g en fines rondelles (crues)","2 œufs","Jambon de dinde 110 g (déjà cuit)","Épinards 100 g (crus)","Huile d'olive 5 g"],
 st:["Fais cuire les pommes de terre 8 minutes dans l'huile à couvert.", "Ajoute les épinards et le jambon 2 minutes, puis verse les œufs battus.", "Cuis 5 minutes à couvert, retourne la tortilla et cuis 3 minutes de plus."]},
{c:"poele",n:"Poêlée de dinde, patate douce et épinards, skyr à côté",k:458,p:53.1,g:45,l:7.3,f:8.2,t:25,v:"pan",b:"",
 it:[["carotte","chunk",12],["dinde","chunk",7],["epi","leaf",8]],
 ing:["Dinde crue 150 g en dés", "Patate douce 200 g en cubes (crue)", "Épinards 100 g (crus)", "Huile d'olive 5 g", "Skyr 0 % 100 g (à côté)", "Paprika fumé, ail"],
 st:["Cuis la patate douce à l'eau 8 minutes, puis égoutte-la.", "Fais-la dorer dans l'huile 5 minutes, ajoute la dinde, le paprika et l'ail, 6 minutes.", "Ajoute les épinards 2 minutes et sers avec le skyr."]},
{c:"poele",n:"Crevettes sautées, pâtes complètes et courgettes",k:453,p:39,g:50.2,l:9.3,f:8,t:20,v:"plate",b:"",
 it:[["pates","long",18],["crev","chunk",8],["cour","slice",6],["tomate","dot",5]],
 ing:["Pâtes complètes 70 g crues", "Crevettes cuites décortiquées 130 g (déjà cuites)", "Courgette 150 g (crue)", "Pulpe de tomates 60 g", "Huile d'olive 5 g", "Ail, piment"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais sauter les courgettes en rondelles dans l'huile avec l'ail 5 minutes, ajoute la pulpe et le piment.", "Ajoute les crevettes 2 minutes, puis les pâtes."]},
{c:"mijote",n:"Blanquette de dinde légère au skyr",k:499,p:51,g:54.2,l:7.6,f:6,t:40,v:"pot",b:"#EBDDB8",
 it:[["dinde","chunk",8],["carotte","dot",8],["poireau","dot",6]],
 ing:["Dinde crue 150 g en dés", "Carottes 100 g (crues)", "Poireau 100 g (cru)", "Riz basmati 50 g cru", "Skyr 0 % 80 g", "Huile d'olive 5 g", "Thym, laurier, muscade"],
 st:["Fais revenir la dinde et le poireau dans l'huile 5 minutes.", "Ajoute les carottes en rondelles, 300 ml d'eau, le thym et le laurier, puis laisse mijoter 25 minutes.", "Hors du feu, ajoute le skyr et la muscade. Sers avec le riz cuit à part."]},
{c:"mijote",n:"Tajine de poulet, pois chiches et carottes",k:495,p:46.8,g:50.8,l:10.1,f:10.6,t:40,v:"pot",b:"#D8923A",
 it:[["poulet","chunk",8],["pc","dot",10],["carotte","chunk",8]],
 ing:["Poulet cru 150 g en dés", "Pois chiches égouttés 80 g (conserve)", "Carottes 120 g (crues)", "Semoule complète 40 g sèche", "Huile d'olive 5 g", "Cumin, paprika, curcuma, ail"],
 st:["Fais dorer le poulet dans l'huile avec les épices et l'ail 5 minutes.", "Ajoute les carottes, les pois chiches et 200 ml d'eau, puis laisse mijoter 25 minutes.", "Verse de l'eau bouillante sur la semoule, couvre 5 minutes, égrène-la et sers avec le tajine."]},
{c:"mijote",n:"Dahl de lentilles corail, œuf et épinards",k:511,p:43.7,g:39.3,l:17.7,f:10,t:30,v:"pot",b:"#E49A3A",
 it:[["jaune","egg",1],["epi","leaf",8]],
 ing:["Lentilles corail 60 g sèches", "2 œufs", "Épinards 100 g (crus)", "Pulpe de tomates 80 g", "Skyr 0 % 100 g (à côté)", "Huile d'olive 5 g", "Curcuma, curry, ail"],
 st:["Fais revenir l'ail et les épices dans l'huile 1 minute, ajoute les lentilles, la pulpe et 300 ml d'eau, puis laisse mijoter 15 minutes.", "Ajoute les épinards 2 minutes.", "Fais cuire les œufs en brouillé à part, ajoute-les au dahl et sers avec le skyr."]},
{c:"four",n:"Poulet au four, courgettes, pommes de terre et petits pois",k:485,p:48.9,g:46.6,l:9.5,f:9.5,t:45,v:"dish",b:"",
 it:[["pdt","chunk",10],["cour","slice",8],["poulet","disc",2],["pois","dot",8]],
 ing:["Poulet cru 170 g", "Courgette 150 g (crue)", "Pommes de terre 200 g (crues)", "Petits pois 80 g (surgelés)", "Huile d'olive 6 g", "Thym, ail"],
 st:["Coupe les pommes de terre et les courgettes en morceaux, et mélange-les à l'huile, au thym et à l'ail.", "Pose le poulet par-dessus et enfourne 30 minutes à 200 °C.", "Ajoute les petits pois pour les 8 dernières minutes."]},
{c:"four",n:"Gratin de pâtes au poulet et aux épinards",k:458,p:52.4,g:44.1,l:6.3,f:7.8,t:40,v:"dish",b:"#E5CC92",
 it:[["pates","long",12],["poulet","chunk",5],["epi","leaf",6],["fromage","dot",8]],
 ing:["Pâtes complètes 60 g crues", "Poulet cru 130 g en dés", "Épinards 100 g (crus)", "Pulpe de tomates 50 g", "Skyr 0 % 60 g", "Mozzarella 25 g", "Ail, muscade"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais revenir le poulet 6 minutes, ajoute les épinards 2 minutes, puis mélange avec les pâtes, la pulpe, le skyr, l'ail et la muscade.", "Mets dans un plat, ajoute la mozzarella et enfourne 20 minutes à 200 °C."]},
{c:"four",n:"Courgettes farcies au steak haché et à la tomate",k:420,p:39.5,g:41.5,l:10.2,f:5,t:45,v:"dish",b:"",
 it:[["cour","disc",2],["boeuf","dot",8],["fromage","dot",6],["tomate","dot",6]],
 ing:["Courgettes 300 g (crues)", "Steak haché 5 % cru 130 g", "Pulpe de tomates 100 g", "Mozzarella 25 g", "Riz basmati 40 g cru", "Ail, origan"],
 st:["Coupe les courgettes en deux et évide-les, puis hache la chair.", "Fais revenir le steak haché avec la chair, l'ail et la pulpe 6 minutes, et mélange avec le riz cuit.", "Remplis les courgettes, ajoute la mozzarella et enfourne 30 minutes à 190 °C."]},
{c:"four",n:"Poulet farci aux épinards et patate douce rôtie",k:433,p:52.6,g:42.6,l:5,f:7.8,t:45,v:"dish",b:"",
 it:[["poulet","disc",1],["carotte","chunk",10],["epi","leaf",5]],
 ing:["Poulet cru 170 g (escalope)", "Épinards 80 g (crus)", "Skyr 0 % 40 g", "Mozzarella 20 g", "Patate douce 200 g en cubes (crue)", "Ail, muscade, paprika"],
 st:["Fais tomber les épinards 2 minutes, puis mélange-les avec le skyr, l'ail et la muscade.", "Ouvre l'escalope en poche, garnis de la farce et de mozzarella, et ferme avec un pique.", "Entoure de patate douce au paprika et enfourne 30 minutes à 200 °C."]},
{c:"froid",n:"Salade de crevettes, riz et haricots verts",k:467,p:41.2,g:55.2,l:8,f:6.2,t:20,v:"bowl",b:"",
 it:[["riz","grain",30],["crev","chunk",8],["vert","long",10],["tomate","dot",5]],
 ing:["Crevettes cuites décortiquées 130 g (déjà cuites)", "Riz basmati 55 g cru", "Haricots verts 150 g (crus)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ciboulette"],
 st:["Cuis le riz et les haricots verts à l'eau, puis rince-les à l'eau froide.", "Mélange le skyr avec l'huile et la ciboulette.", "Assemble avec les crevettes et la tomate en dés."]},
{c:"froid",n:"Salade de lentilles, poulet et tomate",k:490,p:53.6,g:48.9,l:8.5,f:15.3,t:25,v:"bowl",b:"",
 it:[["lent","dot",20],["poulet","chunk",7],["tomate","dot",6]],
 ing:["Poulet cru 130 g, cuit à l'eau", "Lentilles en conserve égouttées 150 g", "Tomate 100 g (crue)", "Skyr 0 % 60 g", "Pain complet 30 g", "Huile d'olive 5 g", "Persil, vinaigre de cidre"],
 st:["Cuis le poulet 12 minutes à l'eau et coupe-le en dés.", "Mélange avec les lentilles et la tomate en dés.", "Assaisonne avec le skyr, l'huile et le persil, et sers avec le pain."]},
{c:"froid",n:"Salade de pâtes, poulet et petits pois",k:540,p:50.3,g:59.2,l:9.3,f:10.6,t:25,v:"bowl",b:"",
 it:[["pates","long",18],["poulet","chunk",7],["pois","dot",12],["tomate","dot",5]],
 ing:["Pâtes complètes 70 g crues", "Poulet cru 130 g, cuit à l'eau", "Petits pois 80 g (surgelés)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis le poulet 12 minutes à l'eau et coupe-le en dés.", "Cuis les pâtes avec les petits pois, puis rince-les à l'eau froide.", "Mélange le tout avec la tomate, le skyr, l'huile et la ciboulette."]},
{c:"collation",n:"Œufs durs, pain complet et tomates cerises",k:274,p:18.1,g:21.5,l:12,f:3.8,t:12,v:"plate",b:"",
 it:[["jaune","egg",2],["pain","slab",1],["tomate","dot",6]],
 ing:["2 œufs", "Pain complet 40 g", "Tomates cerises 80 g (crues)", "Sel, poivre"],
 st:["Cuis les œufs 10 minutes dans l'eau bouillante, puis refroidis-les.", "Écale-les et coupe-les en deux.", "Sers avec le pain et les tomates cerises."]},
{c:"collation",n:"Wrap froid jambon de dinde et skyr",k:276,p:22.2,g:33.2,l:5.3,f:4.2,t:5,v:"plate",b:"",
 it:[["wrap","slab",1],["jambon","chunk",4],["tomate","slice",3]],
 ing:["1 wrap complet 60 g", "Jambon de dinde 60 g (déjà cuit)", "Skyr 0 % 50 g", "Tomate 50 g (crue)", "Salade verte, poivre"],
 st:["Tartine le wrap de skyr au poivre.", "Ajoute le jambon, la tomate en rondelles et la salade.", "Roule et coupe en deux."]},
{c:"collation",n:"Galettes de riz, skyr et fruits rouges",k:200,p:18,g:30,l:1,f:4,t:5,v:"plate",b:"",
 it:[["rouge","dot",10],["sem","grain",16]],
 ing:["2 galettes de riz soufflé (20 g)","Skyr 0 % 150 g","Fruits rouges 80 g (frais ou surgelés)"],
 st:["Étale le skyr sur les galettes.","Répartis les fruits rouges dessus.","Mange tout de suite pour garder le croustillant."]},
{c:"collation",n:"Poulet froid et pois chiches à la tomate",k:217,p:32.7,g:13.6,l:3.2,f:4.3,t:15,v:"bowl",b:"",
 it:[["poulet","chunk",6],["pc","dot",10],["tomate","dot",6]],
 ing:["Poulet cru 100 g, cuit à l'eau", "Pois chiches égouttés 60 g (conserve)", "Tomate 60 g (crue)", "Skyr 0 % 40 g", "Cumin, persil"],
 st:["Cuis le poulet 12 minutes à l'eau et coupe-le en dés.", "Mélange avec les pois chiches, la tomate et le skyr.", "Assaisonne avec le cumin et le persil."]},
{c:"collation",n:"Tartines de pain complet, jambon, skyr et tomate",k:252,p:22.2,g:31.4,l:2.9,f:4.8,t:5,v:"plate",b:"",
 it:[["pain","slab",1],["jambon","chunk",4],["tomate","slice",3]],
 ing:["Pain complet 60 g (2 tranches)", "Jambon de dinde 60 g (déjà cuit)", "Skyr 0 % 50 g", "Tomate 50 g (crue)", "Poivre, ciboulette"],
 st:["Tartine le pain de skyr à la ciboulette.","Ajoute le jambon et la tomate en rondelles.","Poivre à ton goût."]},
{c:"collation",n:"Barres avoine-banane au cacao (1 barre)",k:300,p:13.8,g:37.7,l:9,f:6.6,t:25,v:"dish",b:"#C9A36D",
 it:[["boeuf","dot",8],["sem","grain",20]],
 ing:["Flocons d'avoine 40 g","Banane mûre 60 g (épluchée)","1 œuf","Cacao maigre en poudre 5 g","Levure chimique 2 g"],
 st:["Écrase la banane et mélange avec l'œuf, le cacao, la levure et les flocons.", "Étale dans un petit moule.", "Enfourne 20 minutes à 180 °C puis découpe."]},
{c:"poele",n:"Wok de dinde, poivrons et riz",k:507,p:49.3,g:56.8,l:7.9,f:6,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["dinde","chunk",8],["pr","slice",8],["carotte","dot",8]],
 ing:["Dinde crue 180 g en lanières", "Poivrons 150 g (crus)", "Carotte 80 g (crue)", "Riz basmati 55 g cru", "Huile d'olive 5 g", "Ail, paprika"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais saisir la dinde dans l'huile à feu vif 5 minutes avec l'ail et le paprika.", "Ajoute les poivrons en lanières et la carotte en bâtonnets, 6 minutes, puis le riz."]},
{c:"poele",n:"Dinde à la tomate, poivrons et pâtes complètes",k:499,p:51.6,g:50.6,l:8.8,f:8.7,t:25,v:"plate",b:"",
 it:[["pates","long",18],["dinde","chunk",7],["tomate","dot",6],["pr","slice",5]],
 ing:["Dinde crue 170 g en dés", "Pâtes complètes 65 g crues", "Pulpe de tomates 100 g", "Poivrons 100 g (crus)", "Huile d'olive 5 g", "Ail, origan, basilic"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais dorer la dinde dans l'huile avec l'ail 5 minutes, ajoute les poivrons en dés, 4 minutes.", "Verse la pulpe et l'origan, laisse mijoter 8 minutes, puis mélange avec les pâtes et le basilic."]},
{c:"poele",n:"Boulettes de dinde, riz et courgettes",k:493,p:53.2,g:50.1,l:8,f:2.7,t:30,v:"pan",b:"",
 it:[["dinde","ball",8],["riz","grain",30],["cour","slice",8]],
 ing:["Dinde crue hachée 180 g", "Skyr 0 % 30 g (liant)", "Chapelure 15 g", "Courgette 150 g (crue)", "Riz basmati 45 g cru", "Huile d'olive 5 g", "Ail, persil, cumin"],
 st:["Mélange la dinde hachée, le skyr, la chapelure, l'ail, le persil et le cumin, puis forme 8 boulettes.", "Fais-les dorer dans l'huile 8 minutes en les retournant.", "Ajoute les courgettes en rondelles 5 minutes et sers avec le riz cuit."]},
{c:"poele",n:"Omelette de dinde, pommes de terre et poivron",k:514,p:40.4,g:41.9,l:19.5,f:6,t:25,v:"pan",b:"#F2D274",
 it:[["pdt","chunk",10],["jambon","chunk",6],["pr","slice",6]],
 ing:["Pommes de terre 200 g en dés (crues)", "2 œufs", "Jambon de dinde 120 g (déjà cuit)", "Poivrons 100 g (crus)", "Huile d'olive 5 g", "Ciboulette, poivre"],
 st:["Fais dorer les pommes de terre dans l'huile à couvert 10 minutes.", "Ajoute les poivrons et le jambon en morceaux, 3 minutes.", "Verse les œufs battus, cuis 4 minutes à couvert et plie l'omelette."]},
{c:"poele",n:"Riz sauté à la dinde, œuf et petits pois",k:523,p:49.9,g:51.6,l:11.8,f:5.3,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["dinde","chunk",7],["pois","dot",10],["jaune","egg",1]],
 ing:["Dinde crue 150 g en dés", "Riz basmati 50 g cru", "1 œuf", "Petits pois 60 g (surgelés)", "Carotte 60 g (crue)", "Huile d'olive 4 g", "Ail, curcuma"],
 st:["Cuis le riz à l'eau et laisse-le refroidir 5 minutes.", "Fais sauter la dinde, la carotte en petits dés et l'ail dans l'huile 6 minutes, ajoute les petits pois.", "Pousse sur le côté, brouille l'œuf, puis mélange avec le riz et le curcuma."]},
{c:"mijote",n:"Chili de dinde, haricots rouges et maïs",k:492,p:47.6,g:56.2,l:7.1,f:8.8,t:35,v:"pot",b:"#C9573A",
 it:[["dinde","chunk",8],["rouge","dot",10],["pj","dot",8],["tomate","dot",5]],
 ing:["Dinde crue hachée 150 g", "Haricots rouges 80 g égouttés (conserve)", "Maïs 50 g égoutté (conserve)", "Pulpe de tomates 150 g", "Riz basmati 40 g cru", "Huile d'olive 4 g", "Ail, piment, cumin, paprika fumé"],
 st:["Fais revenir la dinde hachée dans l'huile avec l'ail et les épices 5 minutes.", "Ajoute la pulpe, les haricots rouges et le maïs, puis laisse mijoter 20 minutes.", "Sers avec le riz cuit à part."]},
{c:"mijote",n:"Curry de dinde, carottes et riz",k:499,p:48.9,g:56.2,l:7.4,f:6.5,t:30,v:"pot",b:"#E8B04A",
 it:[["dinde","chunk",8],["carotte","chunk",8],["pois","dot",8],["riz","grain",30]],
 ing:["Dinde crue 150 g en dés", "Huile d'olive 5 g", "Carotte 100 g (crue)", "Petits pois 60 g (surgelés)", "Riz basmati 50 g cru", "Skyr 0 % 50 g (à côté)", "Curry, curcuma, ail"],
 st:["Fais dorer la dinde avec l'ail et le curry 5 minutes.", "Ajoute la carotte en rondelles et 150 ml d'eau, puis laisse mijoter 15 minutes.", "Ajoute les petits pois 3 minutes. Sers avec le riz cuit et le skyr."]},
{c:"mijote",n:"Dinde aux lentilles corail et tomate",k:463,p:53,g:40.4,l:7.8,f:10.3,t:30,v:"pot",b:"#E49A3A",
 it:[["dinde","chunk",8],["carotte","dot",8],["tomate","dot",5]],
 ing:["Dinde crue 150 g en dés", "Lentilles corail 60 g sèches", "Pulpe de tomates 100 g", "Carotte 80 g (crue)", "Huile d'olive 5 g", "Cumin, curcuma, ail"],
 st:["Fais dorer la dinde dans l'huile avec l'ail et les épices 5 minutes.", "Ajoute les lentilles, la carotte en dés, la pulpe et 300 ml d'eau.", "Laisse mijoter 15 minutes jusqu'à ce que les lentilles soient fondantes."]},
{c:"mijote",n:"Pot-au-feu express de dinde",k:449,p:47.5,g:46,l:7.4,f:9.3,t:35,v:"pot",b:"#EBDDB8",
 it:[["dinde","chunk",8],["pdt","chunk",8],["carotte","dot",8],["poireau","dot",6]],
 ing:["Dinde crue 170 g en gros morceaux", "Pommes de terre 200 g (crues)", "Carotte 100 g (crue)", "Poireau 100 g (cru)", "Huile d'olive 5 g", "Thym, laurier, poivre"],
 st:["Fais dorer la dinde dans l'huile 4 minutes.", "Ajoute les légumes en morceaux, le thym, le laurier et 400 ml d'eau.", "Couvre et laisse mijoter 25 minutes."]},
{c:"four",n:"Escalope de dinde panée, patate douce et épinards",k:583,p:58.6,g:56,l:13.3,f:9,t:40,v:"dish",b:"",
 it:[["dinde","slab",2],["carotte","chunk",10],["epi","leaf",8]],
 ing:["Dinde crue 180 g (escalope)", "1 œuf", "Chapelure 20 g", "Patate douce 200 g en bâtonnets (crue)", "Épinards 100 g (crus)", "Huile d'olive 5 g", "Paprika, ail"],
 st:["Trempe l'escalope dans l'œuf battu, puis dans la chapelure et le paprika.", "Enfourne-la avec la patate douce huilée 25 minutes à 200 °C en retournant à mi-cuisson.", "Fais tomber les épinards 2 minutes à la poêle avec l'ail et sers."]},
{c:"four",n:"Dinde farcie tomate-mozzarella et pommes de terre",k:445,p:53.5,g:37.3,l:8.9,f:5.2,t:45,v:"dish",b:"",
 it:[["dinde","slab",2],["fromage","chunk",4],["tomate","slice",5],["pdt","chunk",8]],
 ing:["Dinde crue 180 g (escalope)", "Mozzarella 30 g", "Tomate 100 g (crue)", "Pommes de terre 200 g (crues)", "Huile d'olive 4 g", "Basilic, ail, origan"],
 st:["Ouvre l'escalope en poche et garnis-la de tomate en rondelles, de mozzarella et de basilic.", "Ferme avec un pique, pose-la sur les pommes de terre en dés huilées.", "Enfourne 30 minutes à 200 °C."]},
{c:"four",n:"Gratin de dinde, courgettes et pâtes complètes",k:455,p:51.7,g:45.9,l:6,f:8,t:40,v:"dish",b:"#E5CC92",
 it:[["pates","long",14],["dinde","chunk",7],["cour","slice",8],["fromage","dot",6]],
 ing:["Dinde crue 150 g en dés", "Pâtes complètes 60 g crues", "Courgette 200 g (crue)", "Pulpe de tomates 80 g", "Mozzarella 25 g", "Ail, origan"],
 st:["Cuis les pâtes 2 minutes de moins que le temps indiqué.", "Mélange avec la dinde crue en dés, les courgettes en rondelles, la pulpe, l'ail et l'origan dans un plat.", "Couvre de mozzarella et enfourne 25 minutes à 200 °C."]},
{c:"four",n:"Brochettes de dinde, poivrons et pommes de terre rôties",k:490,p:57.5,g:44.7,l:8.6,f:7,t:40,v:"dish",b:"",
 it:[["dinde","chunk",8],["pr","slice",6],["pj","slice",5],["pdt","chunk",8]],
 ing:["Dinde crue 180 g en cubes", "Poivrons 150 g (crus)", "Pommes de terre 200 g (crues)", "Huile d'olive 6 g", "Skyr 0 % 80 g (à côté)", "Paprika, thym, ail"],
 st:["Enfile la dinde et les poivrons en cubes sur des piques, huile et assaisonne.", "Enfourne avec les pommes de terre en quartiers, 30 minutes à 210 °C en retournant.", "Mélange le skyr avec l'ail pour tremper."]},
{c:"four",n:"Hachis parmentier de dinde",k:494,p:54.9,g:52.1,l:6.7,f:8.4,t:45,v:"dish",b:"#EFD9A0",
 it:[["pdt","chunk",10],["dinde","dot",10],["carotte","dot",6]],
 ing:["Dinde crue hachée 180 g", "Pommes de terre 250 g (crues)", "Carotte 80 g (crue)", "Pulpe de tomates 80 g", "Grana Padano 15 g", "Ail, thym, muscade"],
 st:["Cuis les pommes de terre à l'eau, puis écrase-les avec la muscade.", "Fais cuire la dinde hachée avec la carotte en petits dés, l'ail, le thym et la pulpe 10 minutes.", "Étale la viande dans un plat, couvre de purée et de grana, puis enfourne 20 minutes à 200 °C."]},
{c:"froid",n:"Salade de dinde, pâtes complètes et poivron",k:524,p:53.1,g:55.2,l:9,f:9,t:25,v:"bowl",b:"",
 it:[["pates","long",14],["dinde","chunk",7],["pr","slice",5],["tomate","dot",5]],
 ing:["Dinde crue 140 g en dés", "Pâtes complètes 60 g crues", "Poivrons 100 g (crus)", "Tomate 100 g (crue)", "Maïs 40 g égoutté (conserve)", "Skyr 0 % 80 g", "Huile d'olive 5 g", "Ciboulette"],
 st:["Cuis les pâtes, rince-les à l'eau froide.", "Fais dorer la dinde dans l'huile 6 minutes, puis laisse-la tiédir.", "Mélange le skyr avec la ciboulette, assemble le tout avec les légumes en dés."]},
{c:"froid",n:"Wrap de dinde, salade et skyr",k:476,p:52.1,g:49,l:7.3,f:7.1,t:15,v:"plate",b:"",
 it:[["wrap","disc",2],["dinde","chunk",7],["salade","leaf",6],["tomate","slice",4]],
 ing:["Dinde crue 150 g en lanières", "2 wraps complets", "Salade verte 50 g", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Paprika, ail"],
 st:["Fais sauter la dinde avec le paprika et l'ail 6 minutes.", "Mélange le skyr avec le citron.", "Garnis les wraps de skyr, de salade, de tomate et de dinde, puis roule."]},
{c:"fun",n:"Burger de dinde, pain complet et pommes de terre rôties",k:540,p:56.6,g:58,l:7.7,f:9,t:35,v:"plate",b:"",
 it:[["pain","disc",2],["dinde","disc",1],["tomate","slice",3],["pdt","chunk",8]],
 ing:["Dinde crue hachée 170 g", "Pain complet 80 g", "Tomate 80 g (crue)", "Salade verte 30 g", "Pommes de terre 100 g (crues)", "Skyr 0 % 50 g", "Huile d'olive 4 g", "Paprika, ail, oignon en poudre"],
 st:["Mélange la dinde hachée avec le paprika, l'ail et l'oignon en poudre, puis forme un steak.", "Fais-le cuire 5 minutes de chaque côté dans l'huile, et rôtis les pommes de terre en bâtonnets 25 minutes à 210 °C.", "Monte le burger avec le pain toasté, le skyr, la salade et la tomate."]},
{c:"fun",n:"Pizza-wrap à la dinde et à la mozzarella",k:489,p:46.5,g:50.7,l:9.8,f:8.2,t:20,v:"plate",b:"#F0D9A4",
 it:[["wrap","disc",2],["tomate","dot",6],["dinde","chunk",6],["fromage","chunk",4]],
 ing:["2 wraps complets", "Pulpe de tomates 80 g", "Dinde crue 130 g en dés", "Mozzarella 30 g", "Poivrons 80 g (crus)", "Origan, ail, basilic"],
 st:["Fais sauter la dinde en dés 5 minutes avec l'ail.", "Étale la pulpe et l'origan sur les wraps, garnis de dinde, de poivrons en lamelles et de mozzarella.", "Enfourne 8 minutes à 220 °C et parsème de basilic."]},
{c:"poele",n:"Dinde sautée aux haricots verts et riz",k:463,p:47.9,g:49,l:7.5,f:6.7,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["dinde","chunk",8],["vert","long",12]],
 ing:["Dinde crue 170 g en dés", "Haricots verts 200 g (crus)", "Riz basmati 50 g cru", "Huile d'olive 5 g", "Ail, poivre, paprika"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais cuire les haricots verts 5 minutes à l'eau bouillante.", "Fais dorer la dinde dans l'huile avec l'ail 6 minutes, ajoute les haricots verts 3 minutes, puis le riz."]},
{c:"poele",n:"Poêlée de dinde, haricots verts et pommes de terre",k:455,p:48.8,g:47.4,l:7.3,f:10.4,t:25,v:"pan",b:"",
 it:[["pdt","chunk",10],["dinde","chunk",7],["vert","long",12]],
 ing:["Dinde crue 170 g en dés", "Haricots verts 200 g (crus)", "Pommes de terre 220 g en dés (crues)", "Huile d'olive 5 g", "Ail, thym, paprika"],
 st:["Fais dorer les pommes de terre dans l'huile à couvert 10 minutes.", "Ajoute la dinde, l'ail, le thym et le paprika, 6 minutes.", "Ajoute les haricots verts précuits 5 minutes à l'eau, et poêle 3 minutes de plus."]},
{c:"poele",n:"Pâtes complètes, dinde et haricots verts",k:500,p:50.6,g:52.3,l:8.7,f:10.9,t:25,v:"plate",b:"",
 it:[["pates","long",18],["dinde","chunk",7],["vert","long",10],["tomate","dot",4]],
 ing:["Dinde crue 160 g en dés", "Pâtes complètes 65 g crues", "Haricots verts 150 g (crus)", "Pulpe de tomates 80 g", "Huile d'olive 5 g", "Ail, basilic"],
 st:["Cuis les pâtes avec les haricots verts coupés en deux pour les 5 dernières minutes, puis égoutte.", "Fais dorer la dinde dans l'huile avec l'ail 6 minutes, ajoute la pulpe 4 minutes.", "Mélange le tout avec le basilic."]},
{c:"mijote",n:"Ragoût de dinde, haricots verts et carottes",k:451,p:48.7,g:45,l:7.6,f:11.8,t:35,v:"pot",b:"#E8B04A",
 it:[["dinde","chunk",8],["vert","long",10],["carotte","chunk",8]],
 ing:["Dinde crue 170 g en dés", "Haricots verts 150 g (crus)", "Carotte 100 g (crue)", "Pommes de terre 150 g (crues)", "Pulpe de tomates 100 g", "Huile d'olive 5 g", "Ail, thym, laurier"],
 st:["Fais dorer la dinde dans l'huile 5 minutes avec l'ail.", "Ajoute les carottes, les pommes de terre en dés, la pulpe, le thym, le laurier et 200 ml d'eau, puis laisse mijoter 15 minutes.", "Ajoute les haricots verts et cuis 10 minutes de plus."]},
{c:"four",n:"Dinde au four, haricots verts et patate douce",k:477,p:50,g:50,l:8.4,f:12,t:40,v:"dish",b:"",
 it:[["dinde","slab",2],["vert","long",12],["carotte","chunk",8]],
 ing:["Dinde crue 180 g (escalope)", "Haricots verts 200 g (crus)", "Patate douce 200 g en cubes (crue)", "Huile d'olive 6 g", "Paprika, ail, thym"],
 st:["Mélange la patate douce et les haricots verts avec l'huile, le paprika et l'ail.", "Pose l'escalope par-dessus, avec du thym.", "Enfourne 30 minutes à 200 °C en remuant à mi-cuisson."]},
{c:"froid",n:"Salade de dinde, haricots verts et pommes de terre",k:444,p:50,g:46.3,l:6.3,f:9.5,t:25,v:"bowl",b:"",
 it:[["dinde","chunk",7],["vert","long",12],["pdt","chunk",8],["tomate","dot",4]],
 ing:["Dinde crue 150 g en dés", "Haricots verts 150 g (crus)", "Pommes de terre 200 g (crues)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 4 g", "Ciboulette"],
 st:["Cuis les pommes de terre en dés 12 minutes à l'eau, ajoute les haricots verts les 5 dernières minutes, puis rince à l'eau froide.", "Fais dorer la dinde dans l'huile 6 minutes.", "Mélange le skyr avec la ciboulette, puis assemble avec la tomate."]},
{c:"mijote",n:"Poulet au curry, riz et petits pois",k:509,p:47.3,g:56.4,l:8.4,f:4.8,t:20,v:"pan",b:"#E8B04A",
 it:[["riz","grain",40],["poulet","chunk",8],["pois","dot",10]],
 ing:["Poulet cru 170 g en dés", "Riz basmati 60 g cru", "Petits pois 80 g (surgelés)", "Huile d'olive 5 g", "Curry, curcuma, ail"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais dorer le poulet dans l'huile avec l'ail, le curry et le curcuma 7 minutes.", "Ajoute les petits pois 3 minutes, puis mélange avec le riz."]},
{c:"poele",n:"Poulet citron, riz et carottes",k:494,p:44.4,g:56.4,l:8.3,f:4.1,t:25,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["carotte","chunk",8]],
 ing:["Poulet cru 170 g en dés", "Riz basmati 60 g cru", "Carotte 120 g (crue)", "Huile d'olive 5 g", "Ail, persil"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais dorer le poulet dans l'huile 5 minutes, ajoute les carottes en rondelles fines et l'ail, 8 minutes à couvert.", "Ajoute le jus de citron et le persil, puis le riz."]},
{c:"poele",n:"Riz cantonais au poulet",k:549,p:48.8,g:55.5,l:12.6,f:5.4,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",7],["pois","dot",8],["jaune","egg",1]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 55 g cru", "1 œuf", "Petits pois 60 g (surgelés)", "Carotte 60 g (crue)", "Huile d'olive 4 g", "Ail, paprika, poivre"],
 st:["Cuis le riz à l'eau et laisse-le tiédir.", "Fais sauter le poulet, la carotte en dés, les petits pois et l'ail 8 minutes.", "Pousse sur le côté, brouille l'œuf, puis mélange avec le riz."]},
{c:"poele",n:"Poulet pimenté, poivrons et riz",k:490,p:44.8,g:54.3,l:8.5,f:3.8,t:25,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["pr","slice",8]],
 ing:["Poulet cru 170 g en lanières", "Poivrons 150 g (crus)", "Riz basmati 60 g cru", "Huile d'olive 5 g", "Piment, paprika, ail"],
 st:["Cuis le riz à l'eau.", "Fais saisir le poulet dans l'huile avec le paprika et le piment 6 minutes.", "Ajoute les poivrons en lanières et l'ail, 6 minutes, puis sers avec le riz."]},
{c:"mijote",n:"Riz au poulet façon paella légère",k:520,p:43.7,g:62.2,l:8.4,f:7,t:35,v:"pan",b:"#F2D274",
 it:[["riz","grain",40],["poulet","chunk",7],["pr","slice",5],["pois","dot",8]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 60 g cru", "Poivrons 100 g (crus)", "Petits pois 60 g (surgelés)", "Pulpe de tomates 80 g", "Huile d'olive 5 g", "Paprika, curcuma, ail"],
 st:["Fais dorer le poulet dans l'huile avec l'ail et le paprika 5 minutes.", "Ajoute les poivrons, le riz cru, la pulpe, le curcuma et 150 ml d'eau.", "Couvre et cuis 15 minutes à feu doux, ajoute les petits pois pour les 5 dernières minutes."]},
{c:"mijote",n:"Poulet au curry, courgettes et riz",k:469,p:49.1,g:48.3,l:7.4,f:2.2,t:30,v:"pot",b:"#EFE3C2",
 it:[["riz","grain",40],["poulet","chunk",8],["cour","slice",8]],
 ing:["Poulet cru 160 g en dés", "Skyr 0 % 60 g (ajouté hors du feu)", "Huile d'olive 4 g", "Courgette 150 g (crue)", "Riz basmati 55 g cru", "Curry, ail"],
 st:["Cuis le riz à l'eau.", "Fais dorer le poulet avec l'ail et le curry 5 minutes, ajoute les courgettes en dés.", "Laisse mijoter 10 minutes avec 100 ml d'eau, puis ajoute le skyr hors du feu. Sers avec le riz."]},
{c:"mijote",n:"Poulet mijoté tomate-carottes et riz",k:526,p:45.7,g:62,l:8.5,f:6.2,t:35,v:"pot",b:"#D8923A",
 it:[["riz","grain",40],["poulet","chunk",8],["carotte","chunk",8],["tomate","dot",5]],
 ing:["Poulet cru 170 g en dés", "Carotte 150 g (crue)", "Pulpe de tomates 80 g", "Riz basmati 60 g cru", "Huile d'olive 5 g", "Thym, laurier, ail"],
 st:["Fais dorer le poulet dans l'huile avec l'ail 5 minutes.", "Ajoute les carottes, la pulpe, le thym, le laurier et 150 ml d'eau, puis mijote 20 minutes.", "Sers avec le riz cuit à part."]},
{c:"four",n:"Poulet au four, riz et haricots verts",k:527,p:49.2,g:56.8,l:9.6,f:6.8,t:40,v:"dish",b:"",
 it:[["poulet","slab",2],["vert","long",12],["riz","grain",30]],
 ing:["Poulet cru 180 g (blanc)", "Haricots verts 200 g (crus)", "Riz basmati 60 g cru", "Huile d'olive 6 g", "Paprika, ail"],
 st:["Enfourne le poulet huilé et épicé avec les haricots verts 25 minutes à 200 °C.","Cuis le riz à l'eau.","Sers tout de suite."]},
{c:"four",n:"Gratin de riz au poulet et épinards",k:473,p:53.6,g:46.7,l:6.1,f:4,t:40,v:"dish",b:"#E5CC92",
 it:[["riz","grain",30],["poulet","chunk",7],["epi","leaf",8],["fromage","dot",6]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 55 g cru", "Épinards 150 g (crus)", "Mozzarella 30 g", "Skyr 0 % 50 g", "Ail, muscade"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Mélange avec le poulet cru en dés, les épinards, le skyr, l'ail et la muscade dans un plat.", "Couvre de mozzarella et enfourne 25 minutes à 200 °C."]},
{c:"four",n:"Poivrons farcis au poulet et au riz",k:477,p:44.1,g:46.9,l:10.4,f:6.7,t:45,v:"dish",b:"",
 it:[["pr","slice",5],["poulet","dot",10],["riz","grain",20]],
 ing:["Poivrons 250 g (crus)", "Poulet cru haché 150 g", "Riz basmati 40 g cru", "Pulpe de tomates 80 g", "Grana Padano 10 g", "Huile d'olive 4 g", "Ail, origan"],
 st:["Cuis le riz à l'eau.", "Mélange avec le poulet haché, la pulpe, l'ail et l'origan, et farcis les poivrons évidés.", "Parsème de grana et enfourne 35 minutes à 190 °C."]},
{c:"froid",n:"Salade de riz au poulet, maïs et tomate",k:491,p:46.9,g:53.9,l:8.5,f:2.9,t:25,v:"bowl",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["pj","dot",8],["tomate","dot",5]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 55 g cru", "Maïs 40 g égoutté (conserve)", "Tomate 100 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ciboulette"],
 st:["Cuis le riz et rince-le à l'eau froide.", "Fais dorer le poulet dans l'huile 6 minutes, laisse tiédir.", "Mélange le skyr avec la ciboulette, puis assemble avec le maïs et la tomate."]},
{c:"froid",n:"Bol de poulet, riz et pois chiches",k:517,p:48.3,g:57,l:9.8,f:6.4,t:25,v:"bowl",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["pc","dot",8],["tomate","dot",4]],
 ing:["Poulet cru 140 g en dés", "Riz basmati 50 g cru", "Pois chiches 80 g égouttés (conserve)", "Tomate 80 g (crue)", "Skyr 0 % 50 g", "Huile d'olive 5 g", "Cumin"],
 st:["Cuis le riz et laisse-le refroidir.", "Fais dorer le poulet avec le cumin dans l'huile 6 minutes.", "Assemble le riz, les pois chiches, la tomate et le poulet, avec le skyr."]},
{c:"fun",n:"Burrito bowl poulet, riz et haricots rouges",k:502,p:46,g:56,l:8,f:8,t:25,v:"bowl",b:"#C9573A",
 it:[["riz","grain",30],["poulet","chunk",7],["rouge","dot",8],["pj","dot",6]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 50 g cru", "Haricots rouges 80 g égouttés (conserve)", "Maïs 30 g égoutté (conserve)", "Pulpe de tomates 60 g", "Huile d'olive 4 g", "Cumin, paprika fumé, piment"],
 st:["Cuis le riz à l'eau.", "Fais dorer le poulet avec les épices dans l'huile 6 minutes, ajoute la pulpe, les haricots rouges et le maïs, 5 minutes.", "Sers sur le riz."]},
{c:"dessert",n:"Riz au lait protéiné vanille",k:333,p:21.8,g:51,l:4.5,f:0.5,t:30,v:"bowl",b:"#F5F1E8",
 it:[["riz","grain",40]],
 ing:["Riz rond 40 g cru","Lait demi-écrémé 250 ml","Skyr 0 % 100 g","Miel 5 g","Vanille"],
 st:["Cuis le riz dans le lait 25 minutes à feu doux en remuant.", "Laisse tiédir, puis ajoute le skyr, le miel et la vanille.", "Sers tiède ou froid."]},
{c:"dessert",n:"Riz au lait protéiné à la pomme",k:334,p:18.3,g:56,l:3.9,f:2.9,t:30,v:"bowl",b:"#EADDC2",
 it:[["riz","grain",30],["pj","chunk",6]],
 ing:["Riz rond 40 g cru","Lait demi-écrémé 200 ml","Pomme 100 g en dés","Skyr 0 % 80 g"],
 st:["Cuis le riz dans le lait 20 minutes à feu doux.", "Ajoute la pomme en dés et cuis 5 minutes.", "Hors du feu, ajoute le skyr."]},
{c:"dessert",n:"Brownie cacao, banane et avoine",k:354,p:15.3,g:46.3,l:9.7,f:8.8,t:25,v:"dish",b:"#6B4636",
 it:[["boeuf","chunk",8],["pj","dot",4]],
 ing:["Banane mûre 100 g (épluchée)","Flocons d'avoine 40 g","1 œuf","Cacao maigre en poudre 10 g","Levure chimique 2 g"],
 st:["Mixe tous les ingrédients en une pâte épaisse.","Verse dans un petit moule.","Enfourne 20 minutes à 180 °C."]},
{c:"dessert",n:"Yaourt glacé express banane-framboises",k:225,p:18.7,g:31,l:1.1,f:8.5,t:5,v:"bowl",b:"#E7B8C4",
 it:[["rouge","dot",12],["pj","slice",4]],
 ing:["Banane 100 g (épluchée, congelée)", "Framboises 100 g (surgelées)", "Skyr 0 % 150 g"],
 st:["Mixe la banane et les framboises congelées avec le skyr.", "Sers aussitôt, ou mets 30 minutes au congélateur."]},
{c:"dessert",n:"Crumble pomme-framboises à l'avoine",k:311,p:16.5,g:50,l:3.1,f:13,t:35,v:"dish",b:"#E6C888",
 it:[["pj","chunk",8],["rouge","dot",8],["sem","grain",20]],
 ing:["Pomme 200 g en dés","Framboises 80 g (fraîches ou surgelées)","Flocons d'avoine 30 g","Skyr 0 % 100 g (à côté)"],
 st:["Mets les pommes et les framboises dans un petit plat.","Parsème de flocons d'avoine.","Enfourne 25 minutes à 180 °C et sers avec le skyr."]},
{c:"dessert",n:"Crêpes avoine-skyr (3 crêpes)",k:402,p:31,g:33.1,l:15.6,f:4,t:20,v:"plate",b:"",
 it:[["dore","disc",3],["blanc","dot",5]],
 ing:["Flocons d'avoine 40 g","2 œufs","Lait demi-écrémé 100 ml","Skyr 0 % 80 g","Huile en spray"],
 st:["Mixe les flocons, les œufs et le lait en pâte lisse.", "Cuis 3 crêpes 1 minute par face dans une poêle huilée au spray.", "Garnis de skyr."]},
{c:"dessert",n:"Banana bread protéiné (grosse part)",k:422,p:23.4,g:58.6,l:9.5,f:7.4,t:35,v:"dish",b:"#D9B070",
 it:[["pj","slice",6],["dore","chunk",6]],
 ing:["Banane mûre 120 g (épluchée)","Flocons d'avoine 50 g","1 œuf","Skyr 0 % 80 g","Levure chimique 3 g"],
 st:["Écrase la banane et mélange avec l'œuf, le skyr, les flocons et la levure.", "Verse dans un petit moule.", "Enfourne 25 minutes à 180 °C."]},
{c:"dessert",n:"Bol de galettes de riz, cacao-skyr et framboises",k:252,p:21.1,g:33.4,l:1.7,f:6.5,t:5,v:"bowl",b:"#7A5340",
 it:[["rouge","dot",10],["dore","disc",3]],
 ing:["Galettes de riz soufflé 30 g","Skyr 0 % 150 g","Cacao maigre en poudre 8 g","Framboises 60 g (fraîches ou surgelées)"],
 st:["Mélange le skyr avec le cacao.","Émiette les galettes dans un bol.","Ajoute le skyr cacaoté et les framboises."]},
{c:"poele",n:"Poulet, brocoli et riz à l'ail",k:495,p:48.6,g:50.9,l:8.8,f:5.9,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["broc","dot",14]],
 ing:["Poulet cru 170 g en dés", "Brocoli 200 g (cru)", "Riz basmati 55 g cru", "Huile d'olive 5 g", "Ail, poivre, paprika"],
 st:["Cuis le riz à l'eau.", "Fais dorer le poulet dans l'huile avec l'ail 6 minutes, ajoute le brocoli en petits bouquets et 50 ml d'eau, puis cuis 6 minutes à couvert.", "Ajoute le citron et sers avec le riz."]},
{c:"poele",n:"Dinde sautée au brocoli et pâtes complètes",k:513,p:54.9,g:49.6,l:9.1,f:10.4,t:25,v:"plate",b:"",
 it:[["pates","long",18],["dinde","chunk",7],["broc","dot",12]],
 ing:["Dinde crue 170 g en dés", "Brocoli 200 g (cru)", "Pâtes complètes 65 g crues", "Huile d'olive 5 g", "Ail, piment"],
 st:["Cuis les pâtes en ajoutant le brocoli pour les 4 dernières minutes, puis égoutte.", "Fais dorer la dinde dans l'huile avec l'ail et le piment 6 minutes.", "Mélange le tout avec le citron."]},
{c:"poele",n:"Poêlée de brocoli, dinde et pommes de terre",k:446,p:50.4,g:42,l:7.7,f:9.2,t:30,v:"pan",b:"",
 it:[["pdt","chunk",10],["dinde","chunk",7],["vert","dot",10]],
 ing:["Dinde crue 170 g en dés", "Brocoli 200 g (cru)", "Pommes de terre 200 g en dés (crues)", "Huile d'olive 5 g", "Ail, thym, muscade"],
 st:["Cuis les pommes de terre en dés et le brocoli en bouquets 5 minutes à l'eau, puis égoutte.", "Fais dorer le tout dans l'huile 8 minutes avec le thym.", "Ajoute la dinde et l'ail, 6 minutes, avec la muscade."]},
{c:"poele",n:"Wok de poulet au chou rouge et riz",k:483,p:46,g:51.9,l:8.4,f:5.7,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["chr","slice",10]],
 ing:["Poulet cru 170 g en lanières", "Chou rouge 200 g (cru)", "Riz basmati 55 g cru", "Huile d'olive 5 g", "Ail, paprika"],
 st:["Cuis le riz à l'eau.", "Fais saisir le poulet dans l'huile avec l'ail et le paprika 6 minutes.", "Ajoute le chou rouge émincé, 6 minutes à feu vif, puis le riz."]},
{c:"poele",n:"Riz sauté au brocoli, œuf et poulet",k:487,p:44.5,g:45.6,l:12.5,f:4.6,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",6],["broc","dot",10],["jaune","egg",1]],
 ing:["Poulet cru 130 g en dés", "Brocoli 150 g (cru)", "Riz basmati 50 g cru", "1 œuf", "Huile d'olive 4 g", "Ail, paprika, poivre"],
 st:["Cuis le riz à l'eau et laisse-le tiédir.", "Fais sauter le poulet, le brocoli en petits bouquets et l'ail 8 minutes.", "Brouille l'œuf sur le côté, puis mélange avec le riz."]},
{c:"mijote",n:"Chou vert façon chou farci, dinde et riz",k:486,p:49.4,g:54.3,l:6.8,f:8.4,t:40,v:"pot",b:"#C9D39A",
 it:[["chou","slice",10],["dinde","dot",10],["riz","grain",30]],
 ing:["Dinde crue hachée 170 g", "Chou vert 250 g (cru)", "Pulpe de tomates 100 g", "Riz basmati 50 g cru", "Huile d'olive 4 g", "Ail, thym, paprika"],
 st:["Fais revenir la dinde hachée dans l'huile avec l'ail et le paprika 5 minutes.", "Ajoute le chou émincé, la pulpe, le thym, le riz cru et 200 ml d'eau.", "Couvre et laisse mijoter 25 minutes en remuant de temps en temps."]},
{c:"mijote",n:"Steak haché, chou blanc et riz à la tomate",k:472,p:42.2,g:54.3,l:9.1,f:8.4,t:35,v:"pot",b:"",
 it:[["boeuf","dot",8],["chou","slice",10],["riz","grain",30]],
 ing:["Steak haché 5 % 160 g (cru)", "Chou blanc 250 g (cru)", "Pulpe de tomates 100 g", "Riz basmati 50 g cru", "Ail, paprika, thym"],
 st:["Fais cuire le steak haché émietté avec l'ail et le paprika 5 minutes.", "Ajoute le chou émincé, la pulpe, le riz cru, le thym et 200 ml d'eau.", "Couvre et laisse mijoter 25 minutes."]},
{c:"mijote",n:"Ratatouille de poulet et riz",k:507,p:47.9,g:51.6,l:9.2,f:10.1,t:40,v:"pot",b:"#C9573A",
 it:[["aub","chunk",8],["cour","slice",8],["poulet","chunk",6],["pr","slice",5]],
 ing:["Poulet cru 170 g en dés", "Aubergine 150 g (crue)", "Courgette 150 g (crue)", "Poivrons 100 g (crus)", "Pulpe de tomates 100 g", "Riz basmati 45 g cru", "Huile d'olive 5 g", "Ail, thym, basilic"],
 st:["Fais dorer le poulet dans l'huile 5 minutes, réserve.", "Fais revenir les légumes en dés avec l'ail 8 minutes, ajoute la pulpe et le thym.", "Remets le poulet et laisse mijoter 15 minutes. Sers avec le riz cuit et le basilic."]},
{c:"mijote",n:"Dinde, brocoli et lentilles corail au curry",k:468,p:56.4,g:38.7,l:7.3,f:12.5,t:30,v:"pot",b:"#E49A3A",
 it:[["dinde","chunk",8],["chf","dot",12],["pj","dot",6]],
 ing:["Dinde crue 150 g en dés", "Brocoli 200 g (cru)", "Lentilles corail 55 g sèches", "Pulpe de tomates 80 g", "Huile d'olive 4 g", "Curry, curcuma, ail"],
 st:["Fais dorer la dinde dans l'huile avec l'ail et les épices 5 minutes.", "Ajoute le brocoli en petits bouquets, les lentilles, la pulpe et 300 ml d'eau.", "Laisse mijoter 15 minutes jusqu'à ce que les lentilles soient fondantes."]},
{c:"four",n:"Poulet, brocoli rôti et patate douce",k:492,p:51.3,g:46,l:9.9,f:11.9,t:40,v:"dish",b:"",
 it:[["poulet","slab",2],["chf","dot",12],["carotte","chunk",8]],
 ing:["Poulet cru 180 g (blanc)", "Brocoli 250 g (cru)", "Patate douce 180 g en cubes (crue)", "Huile d'olive 6 g", "Paprika, cumin, ail"],
 st:["Mélange le brocoli en bouquets et la patate douce avec l'huile, le paprika, le cumin et l'ail.", "Pose le poulet par-dessus.", "Enfourne 30 minutes à 200 °C en remuant à mi-cuisson."]},
{c:"four",n:"Gratin de brocoli, dinde et pommes de terre",k:515,p:63.2,g:47.2,l:7.3,f:10.5,t:45,v:"dish",b:"#E5CC92",
 it:[["chf","dot",12],["dinde","chunk",7],["pdt","chunk",8],["fromage","dot",5]],
 ing:["Dinde crue 160 g en dés", "Brocoli 250 g (cru)", "Pommes de terre 200 g (crues)", "Skyr 0 % 80 g", "Grana Padano 15 g", "Ail, muscade"],
 st:["Cuis le brocoli en bouquets et les pommes de terre en morceaux 10 minutes à l'eau, puis égoutte.", "Mélange avec la dinde crue en dés, le skyr, l'ail et la muscade dans un plat.", "Parsème de grana et enfourne 25 minutes à 200 °C."]},
{c:"four",n:"Cabillaud, brocoli et pommes de terre au four",k:493,p:46.6,g:50.5,l:10.5,f:10.2,t:35,v:"dish",b:"",
 it:[["cab","slab",2],["broc","dot",12],["pdt","chunk",8]],
 ing:["Cabillaud cru 200 g", "Brocoli 200 g (cru)", "Pommes de terre 250 g (crues)", "Huile d'olive 8 g", "Ail, persil"],
 st:["Enfourne les pommes de terre en quartiers huilées 15 minutes à 200 °C.", "Ajoute le brocoli et le cabillaud avec l'ail, 15 minutes de plus.", "Parsème de persil."]},
{c:"four",n:"Aubergines farcies à la dinde et à la mozzarella",k:429,p:52.6,g:36.7,l:5.4,f:10.9,t:45,v:"dish",b:"",
 it:[["aub","slab",2],["dinde","dot",10],["fromage","dot",5]],
 ing:["Aubergines 300 g (crues)", "Dinde crue hachée 170 g", "Pulpe de tomates 100 g", "Mozzarella 30 g", "Riz basmati 30 g cru", "Ail, origan, basilic"],
 st:["Coupe les aubergines en deux, creuse la chair et hache-la.", "Cuis le riz à l'eau, puis mélange avec la dinde crue hachée, la chair, la pulpe, l'ail et l'origan.", "Garnis les aubergines, couvre de mozzarella et enfourne 35 minutes à 200 °C."]},
{c:"froid",n:"Salade croquante chou rouge, poulet et pommes de terre",k:470,p:50.1,g:48.8,l:7,f:9.4,t:25,v:"bowl",b:"",
 it:[["chr","slice",10],["poulet","chunk",7],["pdt","chunk",6],["carotte","dot",5]],
 ing:["Poulet cru 150 g en dés", "Chou rouge 150 g (cru)", "Pommes de terre 200 g (crues)", "Carotte 60 g (crue)", "Skyr 0 % 80 g", "Huile d'olive 4 g", "Ciboulette"],
 st:["Cuis les pommes de terre en dés 12 minutes à l'eau, puis rince à l'eau froide.", "Fais dorer le poulet dans l'huile 6 minutes.", "Émince le chou et râpe la carotte, mélange avec le skyr et la ciboulette, puis assemble."]},
{c:"froid",n:"Salade de brocoli, thon et pâtes complètes",k:477,p:45,g:52.4,l:8.5,f:10.1,t:25,v:"bowl",b:"",
 it:[["pates","long",14],["broc","dot",10],["thon","chunk",6],["tomate","dot",4]],
 ing:["Pâtes complètes 65 g crues", "Thon listao 100 g égoutté (boîte)", "Brocoli 150 g (cru)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis les pâtes avec le brocoli pour les 4 dernières minutes, puis rince à l'eau froide.", "Mélange le skyr avec l'huile et la ciboulette.", "Assemble avec le thon émietté et la tomate."]},
{c:"froid",n:"Salade de concombre, poulet, riz et tomate",k:486,p:48.8,g:51.2,l:8.2,f:2.4,t:25,v:"bowl",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["conc","slice",8],["tomate","dot",4]],
 ing:["Poulet cru 150 g en dés", "Concombre 150 g", "Riz basmati 55 g cru", "Tomate 80 g (crue)", "Skyr 0 % 80 g", "Huile d'olive 5 g", "Menthe"],
 st:["Cuis le riz et rince-le à l'eau froide.", "Fais dorer le poulet dans l'huile 6 minutes.", "Mélange le skyr avec la menthe, puis assemble avec le concombre et la tomate en dés."]},
{c:"four",n:"Croque-monsieur au blanc de dinde, tomate et skyr",k:477,p:56.1,g:41.8,l:9.2,f:6,t:15,v:"plate",b:"#F0D9A4",
 it:[["pain","disc",2],["jambon","slice",4],["fromage","dot",6]],
 ing:["Pain de mie complet 80 g (4 tranches)", "Blanc de dinde 100 g (déjà cuit)", "Mozzarella 40 g", "Skyr 0 % 100 g", "Tomate 100 g (crue)", "Poivre, ail en poudre"],
 st:["Tartine deux tranches de skyr mélangé à l'ail et au poivre.", "Garnis de blanc de dinde, de tomate en rondelles et de mozzarella, puis ferme avec les deux autres tranches.", "Enfourne 10 minutes à 200 °C ou cuis à la poêle 3 minutes par face."]},
{c:"four",n:"Croque blanc de poulet, tomate et épinards",k:482,p:56.4,g:41.7,l:9.6,f:7.8,t:15,v:"plate",b:"#EFD58C",
 it:[["pain","disc",2],["jambon","slice",4],["epi","leaf",5],["fromage","dot",5]],
 ing:["Pain de mie complet 80 g (4 tranches)","Blanc de poulet 100 g (déjà cuit)","Épinards 80 g (crus)","Mozzarella 30 g","Skyr 0 % 80 g","Tomate 100 g (crue)"],
 st:["Fais tomber les épinards 2 minutes à la poêle.", "Tartine le pain de skyr, garnis de poulet, d'épinards, de tomate et de mozzarella, et ferme.", "Enfourne 10 minutes à 200 °C."]},
{c:"four",n:"Toasts thon entier, tomate et mozzarella",k:447,p:52.8,g:41.7,l:7.4,f:6,t:15,v:"plate",b:"",
 it:[["pain","disc",3],["thon","chunk",6],["tomate","slice",4],["fromage","dot",5]],
 ing:["Pain de mie complet 80 g (4 tranches)", "Thon entier au naturel 110 g égoutté (boîte)", "Tomate 100 g (crue)", "Mozzarella 30 g", "Skyr 0 % 100 g", "Origan, ail en poudre"],
 st:["Toaste les tranches de pain de mie.", "Étale du skyr à l'ail, puis ajoute le thon en morceaux, la tomate en rondelles et la mozzarella.", "Passe 5 minutes au four à 220 °C avec l'origan."]},
{c:"fun",n:"Sandwich blanc de poulet, œuf dur et salade",k:485,p:53.6,g:40.4,l:12,f:6.2,t:15,v:"plate",b:"",
 it:[["pain","disc",2],["jambon","slice",4],["jaune","egg",1],["epi","leaf",3]],
 ing:["Pain de mie complet 80 g (4 tranches)", "Blanc de poulet 100 g (déjà cuit)", "1 œuf (dur)", "Skyr 0 % 60 g", "Tomate 80 g (crue)", "Salade verte 30 g", "Poivre, moutarde"],
 st:["Cuis l'œuf 10 minutes à l'eau bouillante, écale-le et coupe-le en rondelles.", "Mélange le skyr avec le poivre, et tartine le pain.", "Garnis de poulet, d'œuf, de tomate et de salade."]},
{c:"fun",n:"Club sandwich dinde-poulet",k:577,p:65.3,g:48.6,l:13.2,f:7.4,t:15,v:"plate",b:"",
 it:[["pain","disc",3],["jambon","slice",4],["jaune","egg",1],["tomate","slice",3]],
 ing:["Pain de mie complet 100 g (5 tranches)","Blanc de dinde 80 g (déjà cuit)","Blanc de poulet 60 g (déjà cuit)","1 œuf (dur)","Skyr 0 % 50 g","Tomate 80 g (crue)","Salade verte 30 g"],
 st:["Toaste le pain de mie et cuis l'œuf dur.", "Tartine de skyr, puis empile pain, dinde, salade, pain, poulet, tomate et œuf, pain.", "Coupe en deux en diagonale."]},
{c:"froid",n:"Tartines de thon entier, œuf et concombre",k:485,p:49,g:47.4,l:10.7,f:6.4,t:15,v:"plate",b:"",
 it:[["pain","disc",3],["thon","chunk",6],["jaune","egg",1],["conc","slice",5]],
 ing:["Pain de mie complet 100 g (5 tranches)", "Thon entier au naturel 100 g égoutté (boîte)", "1 œuf (dur)", "Concombre 80 g", "Skyr 0 % 60 g", "Ciboulette"],
 st:["Cuis l'œuf dur, écale-le et écrase-le avec le thon, le skyr et la ciboulette.", "Toaste le pain.", "Étale le mélange et garnis de rondelles de concombre."]},
{c:"froid",n:"Salade de pommes de terre, blanc de dinde et œuf dur",k:533,p:56.2,g:48.7,l:12.5,f:6,t:25,v:"bowl",b:"",
 it:[["pdt","chunk",9],["jambon","slice",4],["jaune","egg",1],["tomate","dot",4]],
 ing:["Pommes de terre 250 g (crues)", "Blanc de dinde 120 g (déjà cuit)", "1 œuf (dur)", "Skyr 0 % 80 g", "Tomate 80 g (crue)", "Huile d'olive 4 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis les pommes de terre en dés 12 minutes à l'eau, puis rince à l'eau froide, et cuis l'œuf dur.", "Coupe le blanc de dinde en lanières.", "Mélange le skyr avec l'huile et la ciboulette, puis assemble avec la tomate."]},
{c:"froid",n:"Wrap blanc de poulet, salade et skyr",k:509,p:55.3,g:49.6,l:9.4,f:7,t:10,v:"plate",b:"",
 it:[["wrap","disc",2],["jambon","slice",4],["epi","leaf",5],["tomate","slice",3]],
 ing:["2 wraps complets", "Blanc de poulet 120 g (déjà cuit)", "Skyr 0 % 80 g", "Salade verte 40 g", "Tomate 80 g (crue)", "Poivre, moutarde"],
 st:["Mélange le skyr avec le poivre, et étale-le sur les wraps.", "Ajoute le poulet, la salade et la tomate.", "Roule serré et coupe en deux."]},
{c:"froid",n:"Bol de thon entier, riz, maïs et haricots verts",k:465,p:42.2,g:55.5,l:7.4,f:4.7,t:25,v:"bowl",b:"",
 it:[["riz","grain",30],["thon","chunk",7],["pj","dot",8],["vert","long",8]],
 ing:["Thon entier au naturel 120 g égoutté (boîte)", "Riz basmati 55 g cru", "Maïs 40 g égoutté (conserve)", "Haricots verts 100 g (crus)", "Skyr 0 % 50 g", "Huile d'olive 5 g", "Ciboulette, vinaigre de cidre"],
 st:["Cuis le riz et les haricots verts à l'eau, puis rince à l'eau froide.", "Mélange le skyr avec l'huile et la ciboulette.", "Assemble avec le thon émietté et le maïs."]},
{c:"poele",n:"Pâtes complètes, blanc de dinde et courgettes",k:510,p:54.5,g:48.8,l:9.8,f:7.2,t:20,v:"plate",b:"",
 it:[["pates","long",18],["jambon","slice",4],["cour","slice",8]],
 ing:["Pâtes complètes 65 g crues", "Blanc de dinde 120 g (déjà cuit)", "Courgette 200 g (crue)", "Skyr 0 % 80 g", "Huile d'olive 5 g", "Ail, muscade, poivre"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais sauter les courgettes en rondelles dans l'huile avec l'ail 6 minutes, ajoute le blanc de dinde en lanières 1 minute.", "Hors du feu, mélange avec le skyr, la muscade et les pâtes."]},
{c:"poele",n:"Riz sauté au blanc de poulet, œuf et petits pois",k:534,p:46,g:53,l:13,f:5,t:15,v:"pan",b:"",
 it:[["riz","grain",40],["jambon","slice",4],["pois","dot",10],["jaune","egg",1]],
 ing:["Blanc de poulet 150 g (déjà cuit)", "Riz basmati 55 g cru", "1 œuf", "Petits pois 80 g (surgelés)", "Huile d'olive 4 g", "Ail"],
 st:["Cuis le riz à l'eau et laisse-le tiédir.", "Fais sauter les petits pois et l'ail 4 minutes dans l'huile, ajoute le blanc de poulet en dés.", "Brouille l'œuf sur le côté, puis mélange avec le riz."]},
{c:"poele",n:"Spaghettis complets, sardines, tomate et courgette",k:494,p:41.5,g:50.8,l:12.7,f:8.1,t:20,v:"plate",b:"",
 it:[["pates","long",18],["thon","chunk",6],["tomate","dot",5],["cour","slice",5]],
 ing:["Pâtes complètes 70 g crues", "Sardines au naturel 130 g égouttées (boîte)", "Pulpe de tomates 100 g", "Courgette 100 g (crue)", "Ail, piment, persil"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais revenir les courgettes en dés avec l'ail et le piment 5 minutes, ajoute la pulpe 4 minutes.", "Ajoute les sardines émiettées et les pâtes, puis le persil."]},
{c:"poele",n:"Colin, riz et épinards",k:465,p:49.7,g:46.4,l:7.5,f:4,t:20,v:"plate",b:"",
 it:[["riz","grain",30],["cab","slab",2],["epi","leaf",8]],
 ing:["Colin cru 200 g", "Riz basmati 55 g cru", "Épinards 150 g (crus)", "Skyr 0 % 50 g", "Huile d'olive 5 g", "Ail, persil"],
 st:["Cuis le riz à l'eau.", "Fais cuire le colin dans l'huile 3 minutes par face avec le citron.", "Fais tomber les épinards avec l'ail 2 minutes, ajoute le skyr hors du feu, et sers avec le riz."]},
{c:"poele",n:"Pâtes complètes au thon entier, tomate et poivron",k:474,p:45.8,g:50.6,l:8.5,f:8.7,t:20,v:"plate",b:"",
 it:[["pates","long",18],["thon","chunk",8],["tomate","dot",5],["pr","slice",5]],
 ing:["Pâtes complètes 65 g crues", "Thon entier au naturel 140 g égoutté (boîte)", "Pulpe de tomates 100 g", "Poivrons 100 g (crus)", "Huile d'olive 5 g", "Ail, origan, basilic"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais revenir les poivrons en dés dans l'huile avec l'ail 5 minutes, ajoute la pulpe et l'origan 5 minutes.", "Ajoute le thon en morceaux et les pâtes, puis le basilic."]},
{c:"four",n:"Saumon, riz et brocoli au four",k:511,p:42.4,g:45.1,l:16.8,f:4.5,t:30,v:"dish",b:"",
 it:[["crev","slab",2],["broc","dot",10],["riz","grain",25]],
 ing:["Saumon frais 120 g (cru)", "Riz basmati 45 g cru", "Brocoli 150 g (cru)", "Skyr 0 % 100 g (à côté)", "Aneth, ail"],
 st:["Enfourne le saumon et le brocoli avec l'ail 15 minutes à 200 °C.","Cuis le riz à l'eau.","Sers avec le skyr mélangé à l'aneth."]},
{c:"four",n:"Galettes de thon entier et pommes de terre au four",k:476,p:44.9,g:47.9,l:11.2,f:6.7,t:35,v:"dish",b:"",
 it:[["thon","disc",3],["pdt","chunk",8],["carotte","dot",5]],
 ing:["Thon entier au naturel 130 g égoutté (boîte)", "Pommes de terre 250 g (crues)", "1 œuf", "Carotte 60 g (crue)", "Huile d'olive 4 g", "Persil, ail"],
 st:["Cuis les pommes de terre à l'eau, puis écrase-les.", "Mélange avec le thon émietté, l'œuf, la carotte râpée, l'ail et le persil, et forme 3 galettes.", "Enfourne 20 minutes à 200 °C sur une plaque huilée en retournant à mi-cuisson."]},
{c:"dessert",n:"Pain perdu protéiné aux framboises",k:452,p:34.9,g:39.7,l:15.6,f:8.8,t:15,v:"plate",b:"#F0D9A4",
 it:[["pain","disc",2],["rouge","dot",12]],
 ing:["Pain de mie complet 60 g (3 tranches)","2 œufs","Lait demi-écrémé 100 ml","Skyr 0 % 100 g","Framboises 80 g (fraîches ou surgelées)","Vanille"],
 st:["Bats l'œuf, le blanc, le lait et la vanille.", "Trempe les tranches de pain 30 secondes de chaque côté.", "Dore-les à la poêle antiadhésive 2 minutes par face. Sers avec le skyr et les framboises."]},
/* LÉGERS, PETITS-DÉJ ET COLLATIONS */
{c:"froid",n:"Salade thon, œuf et haricots verts",k:373,p:41.9,g:15,l:15.4,f:7.6,t:10,v:"bowl",b:"#F2E9C8",
 it:[["vert", "long", 14], ["thon", "chunk", 7], ["tomate", "slice", 8], ["conc", "slice", 7], ["jaune", "egg", 1]],
 ing:["Thon listao 120 g égoutté (boîte)", "Haricots verts 200 g (crus)", "Tomates 100 g", "Concombre 80 g", "1 œuf", "Huile d'olive 8 g", "Ciboulette"],
 st:["Cuis les haricots verts 8 minutes à l'eau, passe-les sous l'eau froide.", "Cuis l'œuf 9 minutes, écale-le et coupe-le en quartiers.", "Mélange tout avec le thon, la tomate, le concombre, l'huile."]},
{c:"poele",n:"Poulet, haricots verts et tomates à la poêle",k:337,p:44.5,g:15.5,l:9.3,f:8.7,t:20,v:"pan",b:"",
 it:[["vert", "long", 16], ["poulet", "chunk", 9], ["tomate", "slice", 8]],
 ing:["Poulet cru 170 g en dés", "Haricots verts 250 g (crus)", "Tomates 100 g", "Huile d'olive 6 g", "Ail, paprika, thym"],
 st:["Précuis les haricots verts 6 minutes à l'eau.", "Fais dorer le poulet dans l'huile avec l'ail et les épices 6 minutes.", "Ajoute les haricots et la tomate, 4 minutes de plus."]},
{c:"poele",n:"Omelette au jambon de dinde et épinards",k:324,p:34.7,g:3.6,l:17.9,f:2.2,t:15,v:"pan",b:"#F2D274",
 it:[["jaune", "chunk", 10], ["jambon", "chunk", 8], ["epi", "leaf", 9]],
 ing:["2 œufs", "Jambon de dinde 100 g", "Épinards 100 g (crus)", "Huile d'olive 4 g", "Muscade, poivre"],
 st:["Fais tomber les épinards à la poêle avec l'huile 2 minutes.", "Bats les œufs avec la muscade, verse sur les épinards.", "Ajoute le jambon coupé, plie l'omelette quand elle est prise."]},
{c:"poele",n:"Dinde, brocoli et courgettes sautés",k:337,p:50.6,g:11,l:9.1,f:6.7,t:20,v:"pan",b:"",
 it:[["broc", "dot", 12], ["dinde", "chunk", 9], ["cour", "slice", 8]],
 ing:["Dinde crue 180 g en lamelles", "Brocoli 200 g (cru)", "Courgette 150 g (crue)", "Huile d'olive 6 g", "Ail, piment"],
 st:["Cuis le brocoli 4 minutes à l'eau.", "Fais dorer la dinde dans l'huile 5 minutes.", "Ajoute la courgette en rondelles, le brocoli et l'ail, 5 minutes de plus. Citron en fin de cuisson."]},
{c:"froid",n:"Salade crevettes, concombre et skyr",k:269,p:41.9,g:6.9,l:7.7,f:1.5,t:10,v:"bowl",b:"#F4F1E8",
 it:[["crev", "chunk", 9], ["conc", "slice", 10], ["epi", "leaf", 5], ["cab", "dot", 6]],
 ing:["Crevettes cuites 150 g", "Concombre 150 g", "Skyr 0 % 80 g", "Salade verte 50 g", "Huile d'olive 5 g", "Aneth, ail"],
 st:["Mélange le skyr, l'ail et l'aneth.", "Coupe le concombre en demi-rondelles, déchire la salade.", "Mélange avec les crevettes, l'huile et l'assaisonnement au skyr."]},
{c:"four",n:"Cabillaud, haricots verts et tomates au four",k:316,p:40.7,g:13.6,l:10,f:7.4,t:30,v:"dish",b:"#EDE8DC",
 it:[["cab", "chunk", 5], ["vert", "long", 14], ["tomate", "slice", 9]],
 ing:["Cabillaud 200 g (cru)", "Haricots verts 200 g (crus)", "Tomates 120 g", "Huile d'olive 8 g", "Ail, persil"],
 st:["Préchauffe le four à 200 °C. Étale les haricots verts et les tomates dans un plat avec l'huile.", "Pose le cabillaud dessus avec l'ail.", "Enfourne 20 minutes. Parsème de persil."]},
{c:"collation",n:"Porridge protéiné banane et skyr",k:402,p:27.1,g:58.8,l:5.7,f:6.8,t:10,v:"bowl",b:"#EADDC2",
 it:[["sem", "grain", 50], ["jaune", "slice", 8], ["cab", "dot", 6]],
 ing:["Flocons d'avoine 50 g", "Skyr 0 % 150 g", "Banane 90 g", "Lait demi-écrémé 100 ml"],
 st:["Chauffe les flocons et le lait 3 minutes en remuant.", "Hors du feu, ajoute la moitié du skyr.", "Sers avec le reste du skyr et la banane en rondelles."]},
{c:"collation",n:"Œufs brouillés, jambon de dinde et pain complet",k:366,p:27.1,g:31.1,l:13.4,f:5.2,t:15,v:"plate",b:"#F2D274",
 it:[["jaune", "chunk", 10], ["jambon", "chunk", 5], ["pain", "disc", 2], ["tomate", "slice", 6]],
 ing:["2 œufs", "Jambon de dinde 40 g", "Pain complet 60 g (2 tranches)", "Tomates 80 g", "Ciboulette, poivre"],
 st:["Fais griller le pain.", "Brouille les œufs à feu doux 3 minutes avec le jambon coupé.", "Sers avec les tomates en tranches et la ciboulette."]},
{c:"collation",n:"Bol de skyr, pomme et flocons",k:293,p:26.3,g:40.4,l:2.7,f:5.9,t:5,v:"bowl",b:"#F5F1E8",
 it:[["cab", "dot", 8], ["sem", "grain", 30], ["rouge", "slice", 6]],
 ing:["Skyr 0 % 200 g", "Flocons d'avoine 30 g", "Pomme 120 g"],
 st:["Coupe la pomme en petits dés.", "Mélange avec le skyr et les flocons.", "Laisse reposer 5 minutes pour que les flocons ramollissent."]},
{c:"collation",n:"Wrap thon et concombre",k:289,p:29.3,g:31.3,l:4.6,f:4.2,t:10,v:"plate",b:"#F0D9A4",
 it:[["wrap", "disc", 1], ["thon", "chunk", 5], ["conc", "slice", 6]],
 ing:["Wrap complet 60 g (1 wrap)", "Thon listao 80 g égoutté (boîte)", "Concombre 50 g", "Skyr 0 % 30 g", "Salade verte 20 g", "Poivre, moutarde"],
 st:["Mélange le thon, le skyr.", "Garnis le wrap avec la salade, le concombre et le thon.", "Roule serré et coupe en deux."]},
{c:"collation",n:"Tartines blanc de poulet et tomate",k:227,p:19.7,g:28.8,l:2.2,f:4.9,t:10,v:"plate",b:"#F0D9A4",
 it:[["pain", "disc", 2], ["jambon", "chunk", 4], ["tomate", "slice", 6]],
 ing:["Pain complet 60 g (2 tranches)", "Blanc de poulet 60 g (tranches)", "Tomates 60 g", "Poivre, basilic"],
 st:["Fais griller les tranches de pain.", "Garnis-les de blanc de poulet et de tomate en rondelles.", "Poivre et basilic."]},
{c:"collation",n:"Galettes de riz, skyr et framboises",k:197,p:18.9,g:25.6,l:0.9,f:5.5,t:5,v:"plate",b:"#F4EBD3",
 it:[["pain", "disc", 2], ["cab", "dot", 6], ["rouge", "dot", 12]],
 ing:["Galettes de riz soufflé 20 g (2 galettes)", "Skyr 0 % 150 g", "Framboises 80 g (fraîches ou surgelées)", "Vanille"],
 st:["Mélange le skyr avec la vanille.", "Étale-le sur les galettes.", "Parsème de framboises."]},
{"c": "poele", "n": "Saumon poêlé, patate douce et brocoli", "k": 510, "p": 42.1, "g": 38, "l": 20.4, "f": 8.4, "t": 25, "v": "plate", "b": "#F3E3CF", "it": [["crev", "slab", 2], ["jaune", "chunk", 10], ["broc", "dot", 10]], "ing": ["Saumon frais 150 g (cru)", "Patate douce 150 g (crue)", "Brocoli 150 g (cru)", "Skyr 0 % 50 g (à côté)", "Huile en spray, aneth, ail, poivre"], "st": ["Épluche la patate douce, coupe-la en cubes de 1,5 cm et cuis-la 8 minutes à l'eau bouillante salée, avec le brocoli en bouquets pour les 4 dernières minutes. Égoutte.", "Sèche le pavé de saumon avec du papier absorbant, sale et poivre.", "Fais chauffer une poêle antiadhésive à feu moyen-vif avec un jet d'huile en spray. Pose le saumon côté peau (ou côté le plus beau) et cuis 4 minutes sans le bouger.", "Retourne-le, baisse à feu moyen et cuis 2 à 3 minutes : le centre doit rester légèrement rosé et nacré.", "Dans la même poêle, fais dorer la patate douce et le brocoli 3 minutes avec l'ail émincé.", "Sers le saumon avec les légumes, l'aneth et le skyr à côté."]},
{"c": "four", "n": "Saumon au four, pommes de terre et haricots verts", "k": 521, "p": 42.9, "g": 40.5, "l": 20.1, "f": 8.1, "t": 35, "v": "dish", "b": "#F3E3CF", "it": [["crev", "slab", 2], ["pdt", "chunk", 12], ["vert", "long", 10]], "ing": ["Saumon frais 150 g (cru)", "Pommes de terre 180 g (crues)", "Haricots verts 150 g (crus)", "Skyr 0 % 60 g (à côté)", "Huile en spray, aneth, ail, poivre"], "st": ["Préchauffe le four à 200 °C. Coupe les pommes de terre en cubes de 2 cm et les haricots verts en deux.", "Mélange les pommes de terre avec un jet d'huile en spray, du sel et du poivre, étale-les sur une plaque et enfourne 15 minutes.", "Sors la plaque, ajoute les haricots verts, vaporise d'huile, puis pose le saumon par-dessus avec l'ail et l'aneth.", "Remets au four 15 minutes, jusqu'à ce que le saumon s'effeuille et que les pommes de terre soient dorées.", "Sers avec le skyr à côté."]},
{"c": "poele", "n": "Saumon, riz et épinards au citron", "k": 531, "p": 41, "g": 38.6, "l": 22.3, "f": 3.9, "t": 25, "v": "plate", "b": "#F3E3CF", "it": [["riz", "grain", 30], ["crev", "slab", 2], ["epi", "leaf", 8]], "ing": ["Saumon frais 140 g (cru)", "Riz basmati 45 g cru", "Épinards 150 g (crus)", "Skyr 0 % 50 g", "Huile d'olive 3 g", "Ail, poivre"], "st": ["Rince le riz et cuis-le 10 à 12 minutes dans l'eau bouillante salée. Égoutte et garde au chaud.", "Sèche le saumon, sale et poivre. Fais chauffer la moitié de l'huile dans une poêle à feu moyen-vif et cuis le saumon 4 minutes d'un côté, puis 2 à 3 minutes de l'autre.", "Retire le saumon et, dans la même poêle, fais tomber les épinards avec l'ail et le reste de l'huile 2 minutes.", "Hors du feu, ajoute le skyr aux épinards et mélange.", "Sers le saumon sur le riz avec les épinards."]},
{"c": "four", "n": "Cabillaud en croûte de chapelure, riz et haricots verts", "k": 446, "p": 44.4, "g": 57.8, "l": 2.8, "f": 6.1, "t": 30, "v": "plate", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["riz", "grain", 28], ["vert", "long", 10]], "ing": ["Cabillaud cru 200 g", "Chapelure 15 g", "Moutarde 10 g", "Riz basmati 50 g cru", "Haricots verts 150 g (crus)", "Huile en spray, persil, poivre"], "st": ["Préchauffe le four à 200 °C. Sèche le cabillaud avec du papier absorbant, sale légèrement.", "Badigeonne le dessus d'une fine couche de moutarde, puis presse la chapelure mélangée au persil par-dessus.", "Pose le poisson sur du papier cuisson, vaporise d'huile et enfourne 15 à 18 minutes, jusqu'à ce que la croûte soit dorée et la chair opaque.", "Pendant ce temps, cuis le riz 10 à 12 minutes et les haricots verts 8 minutes à l'eau bouillante salée.", "Sers tout de suite."]},
{"c": "poele", "n": "Merlu poêlé, pommes de terre et courgettes", "k": 432, "p": 43.4, "g": 46.5, "l": 7.3, "f": 7, "t": 25, "v": "plate", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["pdt", "chunk", 12], ["cour", "slice", 8]], "ing": ["Merlu cru 200 g", "Pommes de terre 250 g (crues)", "Courgette 200 g (crue)", "Huile d'olive 5 g", "Ail, persil, poivre"], "st": ["Coupe les pommes de terre en cubes de 1,5 cm et cuis-les 10 minutes à l'eau bouillante salée. Égoutte.", "Fais dorer les pommes de terre dans la moitié de l'huile 6 minutes à feu moyen-vif, puis ajoute les courgettes en rondelles et l'ail et cuis 6 minutes.", "Sèche le merlu, sale et poivre. Dans une autre poêle avec le reste de l'huile, cuis le poisson 3 minutes par face à feu moyen.", "Sers le merlu sur les légumes, avec le persil."]},
{"c": "mijote", "n": "Merlu à la tomate et semoule", "k": 446, "p": 45, "g": 45.5, "l": 7.8, "f": 7.3, "t": 25, "v": "pot", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["tomate", "dot", 14], ["sem", "grain", 20]], "ing": ["Merlu cru 200 g", "Pulpe de tomates 150 g", "Poivrons 100 g (crus)", "Semoule complète 50 g sèche", "Huile d'olive 5 g", "Ail, origan, persil"], "st": ["Fais revenir les poivrons en dés dans l'huile avec l'ail 6 minutes à feu moyen.", "Ajoute la pulpe de tomates et l'origan, du sel et du poivre, et laisse mijoter 8 minutes à feu doux.", "Pose le merlu coupé en gros morceaux dans la sauce, couvre et cuis 8 minutes à feu doux sans remuer.", "Pendant ce temps, verse de l'eau bouillante sur la semoule (à hauteur), couvre 5 minutes, puis égrène à la fourchette.", "Sers le poisson et la sauce sur la semoule avec le persil."]},
{"c": "four", "n": "Maquereau au four, pommes de terre et haricots verts", "k": 546, "p": 41.9, "g": 54.5, "l": 18, "f": 9.8, "t": 35, "v": "dish", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["pdt", "chunk", 12], ["vert", "long", 10]], "ing": ["Maquereau (filets) 120 g (cru)", "Pommes de terre 250 g (crues)", "Haricots verts 150 g (crus)", "Skyr 0 % 100 g (à côté)", "Moutarde 10 g", "Aneth, ail, poivre"], "st": ["Préchauffe le four à 200 °C. Coupe les pommes de terre en cubes de 2 cm, sale, poivre, et enfourne-les 15 minutes sur une plaque.", "Ajoute les haricots verts et pose les filets de maquereau côté peau vers le haut, avec l'ail.", "Remets 12 à 15 minutes au four, jusqu'à ce que la peau soit croustillante.", "Mélange le skyr avec la moutarde et l'aneth.", "Sers le poisson et les légumes avec cette sauce froide à côté."]},
{"c": "mijote", "n": "Crevettes au curry, riz et courgettes", "k": 454, "p": 48.2, "g": 45.4, "l": 7.7, "f": 2.7, "t": 20, "v": "pan", "b": "#F3E3CF", "it": [["crev", "chunk", 8], ["riz", "grain", 28], ["cour", "slice", 8]], "ing": ["Crevettes cuites décortiquées 170 g", "Riz basmati 50 g cru", "Courgette 200 g (crue)", "Skyr 0 % 60 g (hors du feu)", "Huile d'olive 4 g", "Curry, ail"], "st": ["Cuis le riz 10 à 12 minutes à l'eau bouillante salée et égoutte-le.", "Fais revenir l'ail et le curry dans l'huile 30 secondes à feu moyen.", "Ajoute les courgettes en dés et 50 ml d'eau, couvre et cuis 8 minutes.", "Ajoute les crevettes et réchauffe-les 2 minutes seulement.", "Hors du feu, mélange le skyr, puis sers sur le riz."]},
{"c": "poele", "n": "Lieu noir, purée de patate douce et épinards", "k": 476, "p": 49.9, "g": 53.5, "l": 6.4, "f": 10.8, "t": 30, "v": "plate", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["jaune", "dot", 12], ["epi", "leaf", 8]], "ing": ["Lieu noir cru 200 g", "Patate douce 250 g (crue)", "Épinards 150 g (crus)", "Skyr 0 % 50 g", "Huile d'olive 4 g", "Ail, muscade"], "st": ["Épluche la patate douce, coupe-la en morceaux et cuis-la 15 minutes à l'eau bouillante salée. Égoutte.", "Écrase-la avec le skyr, la muscade, du sel et du poivre.", "Sèche le poisson, sale et poivre. Fais-le cuire 3 minutes par face dans l'huile à feu moyen.", "Dans la même poêle, fais tomber les épinards avec l'ail 2 minutes.", "Sers le poisson sur la purée avec les épinards."]},
{"c": "mijote", "n": "Cabillaud, lentilles et carottes à la tomate", "k": 499, "p": 47.5, "g": 59.4, "l": 7.4, "f": 14.3, "t": 30, "v": "pot", "b": "#F3E3CF", "it": [["cab", "slab", 2], ["lent", "dot", 10], ["carotte", "chunk", 8]], "ing": ["Cabillaud cru 180 g", "Lentilles en conserve égouttées 120 g", "Carotte 100 g (crue)", "Pulpe de tomates 100 g", "Riz basmati 30 g cru", "Huile d'olive 5 g", "Ail, thym, persil"], "st": ["Cuis le riz 10 à 12 minutes à l'eau bouillante salée et égoutte.", "Fais revenir les carottes en petits dés dans l'huile avec l'ail et le thym 6 minutes.", "Ajoute la pulpe et les lentilles rincées et laisse mijoter 8 minutes.", "Pose le cabillaud sur le dessus, couvre et cuis 8 minutes à feu doux.", "Sers sur le riz avec le persil."]},
{"c": "poele", "n": "Steak de thon poêlé, riz et haricots verts", "k": 443, "p": 44.1, "g": 50.4, "l": 6.2, "f": 5.2, "t": 20, "v": "plate", "b": "#F3E3CF", "it": [["thon", "slab", 2], ["riz", "grain", 30], ["vert", "long", 10]], "ing": ["Steak de thon frais 150 g (cru)", "Riz basmati 55 g cru", "Haricots verts 150 g (crus)", "Huile d'olive 4 g", "Ail, poivre, paprika"], "st": ["Sors le thon 10 minutes du frigo, sèche-le, sale et poivre.", "Cuis le riz 10 à 12 minutes et les haricots verts 8 minutes à l'eau bouillante salée.", "Fais chauffer l'huile dans une poêle à feu très vif. Saisis le thon 1 minute 30 par face pour un cœur rosé (2 minutes par face si tu le veux plus cuit).", "Laisse reposer 2 minutes et tranche.", "Fais sauter les haricots verts 2 minutes avec l'ail et sers avec le riz."]},
{"c": "poele", "n": "Thon mi-cuit, patate douce et brocoli", "k": 424, "p": 44.9, "g": 46, "l": 6.3, "f": 9.9, "t": 25, "v": "plate", "b": "#F3E3CF", "it": [["thon", "slab", 2], ["jaune", "chunk", 10], ["broc", "dot", 10]], "ing": ["Steak de thon frais 150 g (cru)", "Patate douce 200 g (crue)", "Brocoli 150 g (cru)", "Huile d'olive 4 g", "Ail, paprika"], "st": ["Coupe la patate douce en cubes de 1,5 cm. Cuis-la 8 minutes à l'eau bouillante salée avec le brocoli pour les 4 dernières minutes. Égoutte.", "Fais dorer patate douce et brocoli 4 minutes avec l'ail et le paprika dans la moitié de l'huile, puis garde au chaud.", "Sèche le thon, sale, poivre. Fais chauffer le reste de l'huile à feu très vif et saisis le thon 1 minute 30 par face.", "Laisse reposer 2 minutes, tranche et sers avec les légumes."]},
{"c": "four", "n": "Brochettes de thon, poivrons et semoule", "k": 456, "p": 46.8, "g": 47.5, "l": 7.1, "f": 7.3, "t": 25, "v": "dish", "b": "#F3E3CF", "it": [["thon", "chunk", 8], ["pr", "chunk", 6], ["sem", "grain", 20]], "ing": ["Thon frais 150 g (cru, en cubes)", "Poivrons 150 g (crus)", "Courgette 100 g (crue)", "Semoule complète 55 g sèche", "Huile d'olive 4 g", "Paprika, ail"], "st": ["Préchauffe le four à 220 °C (ou le gril). Coupe le thon en cubes de 3 cm, les poivrons et la courgette en carrés.", "Mélange le thon avec l'huile, le paprika et l'ail, et laisse mariner 10 minutes.", "Enfile thon et légumes en alternance sur des piques.", "Enfourne 8 à 10 minutes en retournant à mi-cuisson : le thon doit rester rosé au centre.", "Pendant ce temps, verse de l'eau bouillante sur la semoule, couvre 5 minutes, égrène et sers avec les brochettes."]},
{"c": "four", "n": "Rumsteck, pommes de terre rôties et haricots verts", "k": 484, "p": 41.3, "g": 50, "l": 12.8, "f": 9.5, "t": 35, "v": "dish", "b": "#E8D0BE", "it": [["boeuf", "slab", 2], ["pdt", "chunk", 12], ["vert", "long", 10]], "ing": ["Rumsteck 160 g (cru)", "Pommes de terre 250 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, thym, poivre"], "st": ["Préchauffe le four à 210 °C. Coupe les pommes de terre en quartiers, mélange-les avec la moitié de l'huile, le thym, du sel et du poivre, et enfourne 25 minutes en les retournant à mi-cuisson.", "Sors la viande 15 minutes du frigo, sèche-la, sale et poivre.", "Cuis les haricots verts 8 minutes à l'eau bouillante salée et égoutte.", "Fais chauffer le reste de l'huile dans une poêle très chaude et saisis le rumsteck 2 minutes par face pour une cuisson saignante (3 minutes pour à point).", "Laisse reposer 3 minutes sous du papier alu, tranche, et sers avec les pommes de terre et les haricots verts passés à l'ail."]},
{"c": "poele", "n": "Bavette poêlée, patate douce et épinards", "k": 453, "p": 45.7, "g": 43.9, "l": 9.9, "f": 9.3, "t": 25, "v": "plate", "b": "#E8D0BE", "it": [["boeuf", "slab", 2], ["jaune", "chunk", 10], ["epi", "leaf", 8]], "ing": ["Bavette 150 g (crue)", "Patate douce 200 g (crue)", "Épinards 150 g (crus)", "Skyr 0 % 60 g (à côté)", "Ail, poivre, paprika"], "st": ["Coupe la patate douce en cubes de 1,5 cm et cuis-la 8 minutes à l'eau bouillante salée. Égoutte.", "Sèche la bavette, sale, poivre et paprika. Fais chauffer une poêle antiadhésive à feu très vif, sans matière grasse : la bavette en contient assez.", "Saisis la viande 2 à 3 minutes par face (saignante à point), puis laisse-la reposer 3 minutes avant de la trancher.", "Dans la même poêle, fais dorer la patate douce 4 minutes, puis tomber les épinards avec l'ail 2 minutes.", "Tranche la bavette dans le sens contraire des fibres et sers avec le skyr à côté."]},
{"c": "poele", "n": "Bœuf sauté aux poivrons et riz façon wok", "k": 504, "p": 41.4, "g": 52.9, "l": 12.7, "f": 5.9, "t": 20, "v": "pan", "b": "#E8D0BE", "it": [["boeuf", "chunk", 9], ["pr", "slice", 8], ["riz", "grain", 28]], "ing": ["Rumsteck 170 g (cru, en lanières)", "Poivrons 150 g (crus)", "Carotte 80 g (crue)", "Riz basmati 50 g cru", "Huile d'olive 4 g", "Ail, poivre"], "st": ["Cuis le riz 10 à 12 minutes à l'eau bouillante salée et égoutte-le.", "Coupe le bœuf en lanières fines dans le sens contraire des fibres, les poivrons en lanières et la carotte en bâtonnets.", "Fais chauffer l'huile dans un wok ou une grande poêle à feu très vif et saisis le bœuf 2 minutes en remuant. Retire-le.", "Fais sauter la carotte 3 minutes, puis les poivrons 3 minutes avec l'ail.", "Remets le bœuf et mélange 1 minute. Sers sur le riz."]},
{"c": "mijote", "n": "Bœuf mijoté aux carottes et pommes de terre", "k": 491, "p": 40.5, "g": 53.2, "l": 11.9, "f": 10.3, "t": 45, "v": "pot", "b": "#E8D0BE", "it": [["boeuf", "chunk", 9], ["carotte", "chunk", 8], ["pdt", "chunk", 9]], "ing": ["Rumsteck 160 g (cru, en dés)", "Pommes de terre 200 g (crues)", "Carotte 150 g (crue)", "Oignon 50 g", "Pulpe de tomates 80 g", "Huile d'olive 4 g", "Thym, laurier, ail, 200 ml d'eau"], "st": ["Coupe la viande en dés de 2 cm, l'oignon en lamelles, les carottes en rondelles épaisses et les pommes de terre en gros cubes.", "Fais dorer la viande dans l'huile 4 minutes à feu vif, puis retire-la. Fais revenir l'oignon 3 minutes.", "Remets la viande, ajoute la pulpe, l'eau, le thym, le laurier et l'ail, couvre et laisse mijoter 20 minutes à feu doux.", "Ajoute les carottes et les pommes de terre et poursuis 20 minutes, jusqu'à ce que tout soit tendre.", "Retire le laurier et rectifie le sel et le poivre."]},
{"c": "mijote", "n": "Veau à la tomate et pâtes complètes", "k": 506, "p": 46.5, "g": 50.4, "l": 11.4, "f": 8.6, "t": 30, "v": "pot", "b": "#E8D0BE", "it": [["boeuf", "chunk", 9], ["pates", "long", 20], ["tomate", "dot", 12]], "ing": ["Veau cru 170 g (en dés)", "Pâtes complètes 65 g crues", "Pulpe de tomates 120 g", "Poivrons 80 g (crus)", "Huile d'olive 5 g", "Ail, thym, basilic"], "st": ["Fais dorer le veau en dés dans l'huile avec l'ail 5 minutes à feu moyen-vif, puis retire-le.", "Fais revenir les poivrons en dés 4 minutes, ajoute la pulpe et le thym.", "Remets le veau dans la sauce, couvre et laisse mijoter 15 minutes à feu doux.", "Cuis les pâtes complètes selon le paquet à l'eau bouillante salée et égoutte-les.", "Mélange pâtes et sauce, ajoute le basilic."]},
{"c": "poele", "n": "Escalope de veau, riz et haricots verts", "k": 456, "p": 41.9, "g": 46.5, "l": 10, "f": 5.2, "t": 20, "v": "plate", "b": "#E8D0BE", "it": [["boeuf", "slab", 2], ["riz", "grain", 28], ["vert", "long", 10]], "ing": ["Escalope de veau 170 g (crue)", "Riz basmati 50 g cru", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, persil, poivre"], "st": ["Cuis le riz 10 à 12 minutes et les haricots verts 8 minutes à l'eau bouillante salée.", "Aplatis légèrement l'escalope, sale et poivre.", "Fais chauffer l'huile dans une poêle à feu moyen-vif et cuis l'escalope 3 minutes par face, jusqu'à ce qu'elle soit dorée et juste cuite.", "Ajoute l'ail dans la poêle 30 secondes pour napper la viande.", "Sers avec le riz, les haricots verts et le persil."]},
{"c": "four", "n": "Filet mignon de porc, pommes de terre et brocoli", "k": 464, "p": 45.3, "g": 49, "l": 9.4, "f": 9.2, "t": 40, "v": "dish", "b": "#E8D0BE", "it": [["boeuf", "slab", 2], ["pdt", "chunk", 12], ["broc", "dot", 10]], "ing": ["Filet mignon de porc 170 g (cru)", "Pommes de terre 250 g (crues)", "Brocoli 150 g (cru)", "Moutarde 10 g", "Huile d'olive 3 g", "Thym, ail, poivre"], "st": ["Préchauffe le four à 200 °C. Coupe les pommes de terre en quartiers, huile-les avec le thym et enfourne 15 minutes.", "Badigeonne le filet mignon de moutarde, poivre et ail. Pose-le sur la plaque avec les pommes de terre.", "Enfourne 20 minutes en retournant à mi-cuisson, jusqu'à 63 °C à cœur ou jusqu'à ce que le jus soit à peine rosé.", "Ajoute le brocoli en bouquets pour les 10 dernières minutes.", "Laisse reposer la viande 5 minutes avant de la trancher."]},
{"c": "mijote", "n": "Porc au curry, courgettes et riz", "k": 465, "p": 47.1, "g": 45, "l": 10.2, "f": 2.7, "t": 25, "v": "pan", "b": "#E8D0BE", "it": [["boeuf", "chunk", 9], ["riz", "grain", 28], ["cour", "slice", 8]], "ing": ["Filet mignon de porc 170 g (cru, en dés)", "Courgette 200 g (crue)", "Riz basmati 50 g cru", "Skyr 0 % 50 g (hors du feu)", "Huile d'olive 4 g", "Curry, ail"], "st": ["Cuis le riz 10 à 12 minutes à l'eau bouillante salée et égoutte-le.", "Fais dorer le porc en dés dans l'huile avec l'ail et le curry 6 minutes à feu moyen-vif.", "Ajoute les courgettes en dés et 80 ml d'eau, couvre et cuis 10 minutes à feu doux.", "Hors du feu, ajoute le skyr et mélange. Sers sur le riz."]},
{"c": "four", "n": "Brochettes de bœuf, poivrons et semoule", "k": 494, "p": 42.3, "g": 49.5, "l": 12.5, "f": 7.2, "t": 25, "v": "dish", "b": "#E8D0BE", "it": [["boeuf", "chunk", 8], ["pr", "chunk", 6], ["sem", "grain", 20]], "ing": ["Rumsteck 160 g (cru, en cubes)", "Poivrons 150 g (crus)", "Oignon 50 g", "Semoule complète 55 g sèche", "Huile d'olive 4 g", "Paprika, cumin, ail"], "st": ["Préchauffe le four à 220 °C (ou le gril). Coupe la viande en cubes de 3 cm, les poivrons et l'oignon en carrés.", "Mélange le bœuf avec l'huile, le paprika, le cumin et l'ail, et laisse mariner 10 minutes.", "Enfile viande, poivrons et oignon en alternance sur des piques.", "Enfourne 10 à 12 minutes en retournant à mi-cuisson (saignant à point).", "Verse de l'eau bouillante sur la semoule, couvre 5 minutes, égrène et sers avec les brochettes."]},
{"c": "poele", "n": "Steak haché maison, purée de patate douce et haricots verts", "k": 506, "p": 43.7, "g": 59.5, "l": 11.2, "f": 12, "t": 30, "v": "plate", "b": "#E8D0BE", "it": [["boeuf", "disc", 2], ["jaune", "dot", 12], ["vert", "long", 10]], "ing": ["Steak haché 5 % cru 150 g", "Patate douce 250 g (crue)", "Haricots verts 150 g (crus)", "Skyr 0 % 50 g", "Huile d'olive 3 g", "Ail, persil, poivre"], "st": ["Épluche la patate douce et cuis-la 15 minutes à l'eau bouillante salée, avec les haricots verts pour les 8 dernières minutes. Égoutte.", "Écrase la patate douce avec le skyr, du sel et du poivre.", "Mélange le steak haché avec l'ail, le persil, du sel et du poivre, et forme un steak de 2 cm.", "Fais chauffer l'huile dans une poêle à feu moyen-vif et cuis le steak 4 minutes par face, jusqu'à ce qu'il n'y ait plus de rose.", "Sers avec la purée et les haricots verts."]},
{"c": "sauce", "n": "Sauce skyr et ciboulette", "k": 36, "p": 6.6, "g": 2.4, "l": 0.1, "f": 0, "t": 5, "v": "bowl", "b": "#F5F1E8", "it": [["blanc", "dot", 10], ["epi", "leaf", 4]], "ing": ["Skyr 0 % 60 g", "Ciboulette, ail, sel, poivre"], "st": ["Verse le skyr dans un bol.", "Ajoute la ciboulette ciselée, un peu d'ail écrasé, du sel et du poivre.", "Mélange au fouet jusqu'à obtenir une crème lisse.", "Garde 10 minutes au frais avant de servir."]},
{"c": "sauce", "n": "Sauce tzatziki légère concombre-menthe", "k": 42, "p": 6.9, "g": 3.3, "l": 0.2, "f": 0.3, "t": 10, "v": "bowl", "b": "#F5F1E8", "it": [["blanc", "dot", 10], ["conc", "slice", 6]], "ing": ["Skyr 0 % 60 g", "Concombre 50 g", "Menthe, ail, sel"], "st": ["Râpe le concombre et presse-le dans un torchon pour enlever l'eau.", "Mélange-le avec le skyr, la menthe ciselée et l'ail écrasé.", "Sale, poivre et garde 15 minutes au frais."]},
{"c": "sauce", "n": "Sauce moutarde-aneth", "k": 43, "p": 7, "g": 2.9, "l": 0.5, "f": 0.3, "t": 5, "v": "bowl", "b": "#F5F1E8", "it": [["blanc", "dot", 10], ["epi", "leaf", 4]], "ing": ["Skyr 0 % 60 g", "Moutarde 10 g", "Aneth, poivre"], "st": ["Mélange le skyr avec la moutarde.", "Ajoute l'aneth ciselé et du poivre.", "Goûte et ajuste la moutarde selon ton goût."]},
{"c": "sauce", "n": "Sauce tomate maison", "k": 59, "p": 1.5, "g": 5.6, "l": 3.2, "f": 1.8, "t": 20, "v": "bowl", "b": "#F4C9B8", "it": [["tomate", "dot", 14]], "ing": ["Pulpe de tomates 100 g", "Oignon 20 g", "Huile d'olive 3 g", "Ail, basilic, origan, sel, poivre"], "st": ["Émince finement l'oignon et fais-le revenir 3 minutes dans l'huile à feu moyen.", "Ajoute l'ail, puis la pulpe de tomates, l'origan, du sel et du poivre.", "Laisse mijoter 12 minutes à feu doux en remuant de temps en temps.", "Ajoute le basilic hors du feu."]},
{"c": "sauce", "n": "Sauce curry au skyr", "k": 43, "p": 6.9, "g": 3.5, "l": 0.4, "f": 0.7, "t": 5, "v": "bowl", "b": "#F6E3B0", "it": [["blanc", "dot", 10], ["epi", "leaf", 4]], "ing": ["Skyr 0 % 60 g", "Curry 2 g", "Ail, sel"], "st": ["Mélange le skyr avec le curry et l'ail écrasé.", "Sale et mélange.", "Laisse reposer 10 minutes pour que les épices infusent."]},
{"c": "sauce", "n": "Sauce poivron rôti", "k": 57, "p": 1, "g": 5, "l": 3.3, "f": 2, "t": 20, "v": "bowl", "b": "#F5B9A0", "it": [["pr", "chunk", 6]], "ing": ["Poivrons 100 g (crus)", "Huile d'olive 3 g", "Ail, paprika, sel"], "st": ["Préchauffe le four à 220 °C. Coupe le poivron en deux et enfourne-le 20 minutes, jusqu'à ce que la peau noircisse.", "Enferme-le 5 minutes dans un sac ou sous un bol pour faciliter l'épluchage, puis retire la peau.", "Mixe la chair avec l'ail, le paprika, l'huile, du sel et du poivre."]},
{"c": "sauce", "n": "Sauce citron-ail-persil", "k": 39, "p": 0.1, "g": 1.1, "l": 4, "f": 0, "t": 5, "v": "bowl", "b": "#F3EFD8", "it": [["epi", "leaf", 6]], "ing": ["Huile d'olive 4 g", "Ail, persil, eau, sel, poivre"], "st": ["Hache finement le persil et l'ail.", "Mélange avec l'huile, 2 cuillères à soupe d'eau, du sel et du poivre.", "Laisse infuser 5 minutes avant de napper."]},
{"c": "sauce", "n": "Sauce barbecue maison allégée", "k": 38, "p": 1.3, "g": 7.3, "l": 0.4, "f": 1.4, "t": 15, "v": "bowl", "b": "#E6A08A", "it": [["tomate", "dot", 10]], "ing": ["Pulpe de tomates 80 g", "Miel 5 g", "Moutarde 5 g", "Paprika fumé, ail, oignon en poudre, poivre"], "st": ["Mélange la pulpe de tomates, le miel, la moutarde, le paprika fumé, l'ail et l'oignon en poudre dans une petite casserole.", "Fais mijoter 10 minutes à feu doux, jusqu'à ce que la sauce épaississe.", "Laisse refroidir : elle épaissit encore."]},
{"c": "sauce", "n": "Sauce césar légère", "k": 60, "p": 8.5, "g": 2.7, "l": 1.8, "f": 0.2, "t": 5, "v": "bowl", "b": "#F5F1E8", "it": [["blanc", "dot", 10], ["epi", "leaf", 4]], "ing": ["Skyr 0 % 60 g", "Moutarde 5 g", "Grana Padano 5 g", "Ail, poivre"], "st": ["Râpe finement le grana.", "Mélange le skyr avec la moutarde, l'ail écrasé et le grana.", "Poivre généreusement : le fromage est déjà salé."]},
{"c": "sauce", "n": "Sauce au poivre allégée", "k": 45, "p": 7, "g": 3.9, "l": 0.3, "f": 0.4, "t": 10, "v": "bowl", "b": "#EDE2D0", "it": [["blanc", "dot", 10], ["epi", "leaf", 4]], "ing": ["Skyr 0 % 60 g", "Moutarde 5 g", "Oignon 15 g", "Poivre concassé, ail, eau"], "st": ["Émince très finement l'oignon et fais-le revenir 3 minutes dans une poêle antiadhésive avec 2 cuillères à soupe d'eau.", "Ajoute le poivre concassé et l'ail et cuis 1 minute.", "Hors du feu, ajoute le skyr et la moutarde et mélange. Sers tiède, sans rebouillir."]},
{"c": "sauce", "n": "Sauce soja-gingembre-citron", "k": 17, "p": 0.8, "g": 3.5, "l": 0, "f": 0.1, "t": 5, "v": "bowl", "b": "#E8D9C4", "it": [["epi", "leaf", 5]], "ing": ["Sauce soja 10 g", "Miel 3 g", "Ail, eau"], "st": ["Écrase l'ail.", "Mélange avec la sauce soja, le miel et 1 cuillère à soupe d'eau.", "Goûte : la sauce soja est déjà salée, ne sale pas le plat."]},
{c:"poele",n:"Foie de lapin poêlé, patate douce et haricots verts",k:538,p:44.5,g:59.9,l:12.4,f:11.4,t:25,v:"pan",b:"",
 it:[["boeuf","chunk",8],["carotte","chunk",8],["vert","long",10]],
 ing:["Foie de lapin cru 200 g", "Patate douce 200 g (crue)", "Haricots verts 150 g (crus)", "Oignon 50 g", "Huile d'olive 5 g", "Thym, poivre, vinaigre"],
 st:["Coupe la patate douce en dés et cuis-la 15 minutes à la vapeur ou à l'eau.", "Fais revenir l'oignon émincé dans l'huile 4 minutes, ajoute les haricots verts 6 minutes.", "Ajoute le foie de lapin en morceaux et saisis-le 3 minutes de chaque côté, il doit rester rosé.", "Déglace avec un filet de vinaigre, poivre, thym et sers avec la patate douce."]},
{c:"poele",n:"Foie de lapin, courgettes sautées et riz",k:544,p:44.7,g:58.5,l:12.9,f:3.4,t:25,v:"pan",b:"",
 it:[["boeuf","chunk",8],["cour","slice",8],["riz","grain",30]],
 ing:["Foie de lapin cru 200 g", "Courgette 200 g (crue)", "Riz basmati 55 g cru", "Oignon 40 g", "Huile d'olive 5 g", "Persil, ail, poivre"],
 st:["Cuis le riz à l'eau 11 minutes, puis égoutte-le.", "Fais dorer l'oignon et les courgettes en rondelles dans l'huile 7 minutes avec l'ail.", "Pousse sur le côté, saisis le foie de lapin 3 minutes de chaque côté.", "Mélange avec le riz, le persil et le poivre."]},
{c:"poele",n:"Steak de foie de veau, purée de patate douce et épinards",k:573,p:47.5,g:61,l:13.7,f:10.6,t:30,v:"plate",b:"",
 it:[["boeuf","slab",2],["carotte","dot",10],["epi","leaf",8]],
 ing:["Foie de veau cru 200 g (steak)", "Patate douce 250 g (crue)", "Épinards 100 g (crus)", "Oignon 50 g", "Huile d'olive 5 g", "Muscade, poivre"],
 st:["Cuis la patate douce en morceaux 15 minutes à l'eau, puis écrase-la avec la muscade.", "Fais fondre l'oignon émincé dans l'huile 5 minutes, ajoute les épinards 2 minutes et réserve.", "Saisis le steak de foie de veau 2 minutes de chaque côté à feu vif, il doit rester rosé.", "Sers avec la purée et les épinards."]},
{c:"poele",n:"Foie de veau à l'oignon, courgette et pommes de terre",k:530,p:44.9,g:50.7,l:14.4,f:7.2,t:30,v:"pan",b:"",
 it:[["boeuf","slab",2],["pdt","chunk",8],["cour","slice",6]],
 ing:["Foie de veau cru 190 g", "Oignon 100 g", "Courgette 150 g (crue)", "Pommes de terre 200 g (crues)", "Huile d'olive 6 g", "Persil, poivre"],
 st:["Cuis les pommes de terre en dés 12 minutes à l'eau, puis égoutte.", "Fais dorer l'oignon émincé 8 minutes dans l'huile, ajoute les courgettes 5 minutes.", "Ajoute le foie coupé en lanières et saisis-le 3 minutes.", "Mélange avec les pommes de terre et le persil."]},
{c:"four",n:"Foie de veau, aubergine rôtie et riz",k:572,p:45.3,g:56.2,l:14.7,f:9.7,t:40,v:"dish",b:"",
 it:[["boeuf","chunk",7],["aub","slab",2],["riz","grain",28],["tomate","dot",5]],
 ing:["Foie de veau cru 190 g", "Aubergine 250 g (crue)", "Riz basmati 50 g cru", "Pulpe de tomates 100 g", "Huile d'olive 6 g", "Ail, origan, poivre"],
 st:["Coupe l'aubergine en cubes, huile-la et enfourne 25 minutes à 200 °C.", "Cuis le riz à l'eau 11 minutes.", "Saisis le foie en lanières 3 minutes avec l'ail dans une poêle, ajoute la pulpe et l'origan 3 minutes.", "Mélange avec l'aubergine rôtie et sers avec le riz."]},
{c:"four",n:"Gratin de patate douce, aubergine et foie de lapin",k:516,p:45.8,g:57.1,l:9.6,f:13.2,t:45,v:"dish",b:"#E5B87A",
 it:[["carotte","chunk",8],["aub","slab",2],["boeuf","dot",6],["fromage","dot",5]],
 ing:["Foie de lapin cru 180 g", "Patate douce 200 g (crue)", "Aubergine 200 g (crue)", "Pulpe de tomates 80 g", "Mozzarella allégée 30 g", "Ail, thym, poivre"],
 st:["Coupe la patate douce et l'aubergine en rondelles fines.", "Saisis le foie de lapin en morceaux 2 minutes avec l'ail.", "Dans un plat, alterne les légumes, le foie, la pulpe et le thym, puis couvre de mozzarella.", "Enfourne 35 minutes à 200 °C."]},
{c:"mijote",n:"Ratatouille de foie de bœuf, aubergine et courgette",k:546,p:47.6,g:53.7,l:13,f:11.8,t:40,v:"pot",b:"#C9573A",
 it:[["boeuf","chunk",7],["aub","slab",2],["cour","slice",6],["tomate","dot",6]],
 ing:["Foie de bœuf cru 190 g en lanières", "Aubergine 150 g (crue)", "Courgette 150 g (crue)", "Pulpe de tomates 120 g", "Pommes de terre 200 g (crues)", "Huile d'olive 5 g", "Ail, thym, laurier"],
 st:["Fais dorer l'aubergine et la courgette en dés dans l'huile 8 minutes.", "Ajoute la pulpe, l'ail, le thym et le laurier, puis laisse mijoter 15 minutes.", "Cuis les pommes de terre en dés 12 minutes à l'eau.", "Ajoute le foie en lanières 3 minutes avant la fin et sers avec les pommes de terre."]},
{c:"froid",n:"Salade tiède de foie de lapin, patate douce et épinards",k:519,p:47.6,g:53.4,l:12,f:9.2,t:30,v:"bowl",b:"",
 it:[["carotte","chunk",8],["boeuf","chunk",6],["epi","leaf",10],["tomate","dot",4]],
 ing:["Foie de lapin cru 180 g", "Patate douce 200 g (crue)", "Épinards 100 g (crus)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Vinaigre, moutarde, poivre"],
 st:["Cuis la patate douce en dés 15 minutes au four à 200 °C avec la moitié de l'huile.", "Saisis le foie de lapin 3 minutes de chaque côté dans l'huile restante.", "Mélange le skyr avec le vinaigre et la moutarde.", "Assemble les épinards, la tomate, la patate douce et le foie tiède, puis nappe de sauce."]},
{c:"four",n:"Brochettes de foie de lapin, courgettes et semoule",k:538,p:47.4,g:51.9,l:13.5,f:7,t:30,v:"dish",b:"",
 it:[["boeuf","chunk",8],["cour","slice",8],["sem","dot",8]],
 ing:["Foie de lapin cru 200 g en cubes", "Courgette 200 g (crue)", "Poivrons 100 g (crus)", "Semoule complète 50 g crue", "Huile d'olive 5 g", "Paprika, ail"],
 st:["Enfile le foie, les courgettes et les poivrons en cubes sur des piques, huile et assaisonne de paprika et d'ail.", "Cuis-les 8 minutes à la poêle ou au four à 220 °C en les retournant.", "Gonfle la semoule 5 minutes avec de l'eau bouillante salée.", "Sers tout de suite."]},
{c:"mijote",n:"Foie de veau, lentilles corail et carottes",k:555,p:52.2,g:48.1,l:13.4,f:10.9,t:30,v:"pot",b:"#E49A3A",
 it:[["boeuf","chunk",7],["lent","dot",14],["carotte","dot",8]],
 ing:["Foie de veau cru 180 g", "Lentilles corail 55 g sèches", "Carotte 100 g (crue)", "Oignon 50 g", "Pulpe de tomates 80 g", "Huile d'olive 5 g", "Cumin, ail, poivre"],
 st:["Fais revenir l'oignon et la carotte en dés dans l'huile 5 minutes avec le cumin et l'ail.", "Ajoute les lentilles, la pulpe et 300 ml d'eau, puis laisse mijoter 15 minutes.", "Saisis le foie coupé en lanières 3 minutes à feu vif dans une poêle.", "Sers le foie sur les lentilles."]},
{c:"poele",n:"Foie de lapin, pâtes complètes et sauce tomate",k:565,p:48.5,g:58,l:13.7,f:7.7,t:25,v:"plate",b:"",
 it:[["boeuf","chunk",7],["pates","long",16],["tomate","dot",6]],
 ing:["Foie de lapin cru 200 g", "Pâtes complètes 65 g crues", "Pulpe de tomates 120 g", "Oignon 40 g", "Huile d'olive 5 g", "Ail, basilic, poivre"],
 st:["Cuis les pâtes dans l'eau bouillante, puis égoutte-les.", "Fais revenir l'oignon émincé dans l'huile 4 minutes avec l'ail.", "Ajoute le foie en morceaux et saisis-le 3 minutes, puis verse la pulpe et laisse mijoter 5 minutes.", "Mélange avec les pâtes et le basilic."]},
{c:"four",n:"Foie de bœuf, brocoli rôti et pommes de terre",k:536,p:47.7,g:51,l:13.7,f:10.5,t:40,v:"dish",b:"",
 it:[["boeuf","slab",2],["chf","dot",12],["pdt","chunk",8]],
 ing:["Foie de bœuf cru 180 g (steak)", "Brocoli 250 g (cru)", "Pommes de terre 200 g (crues)", "Huile d'olive 6 g", "Paprika, ail, persil"],
 st:["Enfourne les pommes de terre en quartiers et le brocoli en bouquets huilé, 25 minutes à 200 °C.", "Saisis le steak de foie de bœuf 2 minutes de chaque côté dans une poêle très chaude.", "Sers avec les légumes rôtis et le persil."]},
{c:"froid",n:"Bol de foie de lapin, haricots blancs et épinards",k:425,p:45.6,g:27.8,l:12.3,f:9.8,t:25,v:"bowl",b:"",
 it:[["boeuf","chunk",6],["blanc","dot",10],["epi","leaf",10],["tomate","dot",4]],
 ing:["Foie de lapin cru 180 g", "Haricots blancs 120 g égouttés (conserve)", "Épinards 100 g (crus)", "Tomate 80 g (crue)", "Huile d'olive 5 g", "Vinaigre, ail, poivre"],
 st:["Saisis le foie de lapin 3 minutes de chaque côté dans l'huile avec l'ail.", "Fais tomber les épinards 2 minutes à la poêle.", "Assemble les haricots blancs, les épinards, la tomate en dés et le foie tiède.", "Assaisonne avec un filet de vinaigre."]},
{c:"four",n:"Maquereau, pommes de terre et haricots verts au four",k:566,p:36.2,g:50,l:24.6,f:9.5,t:35,v:"dish",b:"",
 it:[["dore","slab",2],["pdt","chunk",8],["vert","long",10]],
 ing:["Maquereau cru 150 g (filets)", "Pommes de terre 250 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 3 g", "Ail, persil"],
 st:["Enfourne les pommes de terre en quartiers huilées 15 minutes à 200 °C.", "Ajoute les haricots verts et les filets de maquereau avec l'ail, 12 minutes de plus.", "Parsème de persil."]},
{c:"four",n:"Saumon, patate douce et épinards au four",k:504,p:33,g:45.2,l:20.6,f:9.2,t:35,v:"dish",b:"",
 it:[["dore","slab",2],["carotte","chunk",8],["epi","leaf",8]],
 ing:["Saumon cru 130 g", "Patate douce 220 g (crue)", "Épinards 120 g (crus)", "Huile d'olive 3 g", "Ail, aneth"],
 st:["Enfourne la patate douce en dés huilée 15 minutes à 200 °C.", "Ajoute le saumon, 12 minutes de plus.", "Fais tomber les épinards 2 minutes à la poêle avec l'ail et sers avec l'aneth."]},
{c:"mijote",n:"Cabillaud à la tomate, riz et courgette",k:483,p:48.4,g:49.9,l:8.7,f:3.7,t:30,v:"pan",b:"",
 it:[["cab","slab",2],["riz","grain",28],["cour","slice",8],["tomate","dot",6]],
 ing:["Cabillaud cru 230 g", "Riz basmati 55 g cru", "Courgette 150 g (crue)", "Pulpe de tomates 100 g", "Huile d'olive 6 g", "Ail, basilic, poivre"],
 st:["Cuis le riz à l'eau 11 minutes.", "Fais dorer les courgettes en rondelles dans l'huile 5 minutes avec l'ail.", "Ajoute la pulpe, pose le cabillaud dessus et laisse cuire à couvert 8 minutes.", "Sers avec le riz et le basilic."]},
{c:"poele",n:"Bavette, haricots verts et pommes de terre sautées",k:522,p:43.4,g:50,l:15.8,f:9.5,t:30,v:"plate",b:"",
 it:[["boeuf","slab",2],["pdt","chunk",8],["vert","long",10]],
 ing:["Bavette crue 170 g", "Pommes de terre 250 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 5 g", "Ail, persil, poivre"],
 st:["Cuis les pommes de terre en dés 10 minutes à l'eau, puis égoutte.", "Fais-les dorer dans l'huile 8 minutes.", "Cuis les haricots verts 8 minutes à l'eau bouillante.", "Saisis la bavette 2 minutes de chaque côté, laisse-la reposer 3 minutes et tranche-la."]},
{c:"four",n:"Filet mignon de porc, purée de brocoli et carottes",k:485,p:48.7,g:43.5,l:11.8,f:12.3,t:40,v:"dish",b:"",
 it:[["boeuf","chunk",8],["chf","dot",12],["carotte","dot",8]],
 ing:["Filet mignon de porc cru 180 g", "Brocoli 250 g (cru)", "Carotte 100 g (crue)", "Pommes de terre 150 g (crues)", "Huile d'olive 5 g", "Thym, muscade, poivre"],
 st:["Fais dorer le filet mignon 4 minutes dans l'huile, puis enfourne-le 15 minutes à 200 °C avec le thym.", "Cuis le brocoli, la carotte et les pommes de terre 15 minutes à l'eau.", "Écrase le brocoli et les pommes de terre avec la muscade.", "Tranche le filet mignon et sers avec la purée et les carottes."]},
{c:"poele",n:"Omelette aux épinards, pommes de terre et skyr",k:537,p:44.8,g:53,l:16.1,f:7.2,t:25,v:"pan",b:"#F2D274",
 it:[["jaune","egg",2],["pdt","chunk",8],["epi","leaf",8]],
 ing:["Œufs 110 g (2 œufs)", "Pommes de terre 250 g (crues)", "Épinards 100 g (crus)", "Skyr 0 % 210 g (à côté)", "Huile d'olive 4 g", "Ciboulette, poivre"],
 st:["Fais dorer les pommes de terre en dés dans l'huile à couvert 12 minutes.", "Ajoute les épinards 2 minutes.", "Verse les œufs battus, cuis 4 minutes à couvert et plie l'omelette.", "Sers avec le skyr et la ciboulette."]},
{c:"poele",n:"Rumsteck, riz et brocoli",k:521,p:45.2,g:50.9,l:13.9,f:5.9,t:25,v:"plate",b:"",
 it:[["boeuf","slab",2],["riz","grain",28],["broc","dot",12]],
 ing:["Rumsteck cru 170 g", "Riz basmati 55 g cru", "Brocoli 200 g (cru)", "Huile d'olive 5 g", "Ail, poivre"],
 st:["Cuis le riz à l'eau 11 minutes.", "Cuis le brocoli 6 minutes à la vapeur.", "Saisis le rumsteck 2 minutes de chaque côté dans l'huile, laisse-le reposer 3 minutes et tranche-le.", "Sers avec le riz et le brocoli."]},
{c:"mijote",n:"Veau sauté, haricots blancs et tomate",k:430,p:49.4,g:29,l:10.5,f:10.6,t:35,v:"pot",b:"#C9573A",
 it:[["boeuf","chunk",8],["blanc","dot",10],["tomate","dot",6]],
 ing:["Veau cru 180 g en dés", "Haricots blancs 150 g égouttés (conserve)", "Pulpe de tomates 100 g", "Oignon 50 g", "Huile d'olive 5 g", "Thym, ail, poivre"],
 st:["Fais dorer le veau en dés dans l'huile 5 minutes avec l'oignon émincé.", "Ajoute la pulpe, l'ail et le thym, puis laisse mijoter 15 minutes.", "Ajoute les haricots blancs 5 minutes avant la fin."]},
{c:"four",n:"Œufs cocotte, épinards et jambon de dinde",k:554,p:56.2,g:38.8,l:16.9,f:8.2,t:25,v:"dish",b:"#F2D274",
 it:[["jaune","egg",2],["epi","leaf",8],["jambon","chunk",6]],
 ing:["Œufs 110 g (2 œufs)", "Épinards 150 g (crus)", "Jambon de dinde 150 g (déjà cuit)", "Fromage blanc 0 % 60 g", "Pain complet 70 g (à côté)", "Muscade, poivre"],
 st:["Fais tomber les épinards 2 minutes à la poêle, mélange avec le fromage blanc, le jambon en dés et la muscade.", "Répartis dans 2 ramequins, creuse un puits dans chacun et casse un œuf dedans.", "Enfourne 12 minutes à 180 °C et sers avec le pain."]},
{c:"mijote",n:"Shakshuka express, œufs et pois chiches",k:606,p:42.1,g:60.5,l:20.8,f:15.8,t:25,v:"pan",b:"#C9573A",
 it:[["jaune","egg",2],["pois","dot",10],["tomate","dot",6]],
 ing:["Œufs 110 g (2 œufs)", "Pois chiches 120 g égouttés (conserve)", "Pulpe de tomates 200 g", "Poivrons 100 g (crus)", "Oignon 50 g", "Huile d'olive 5 g", "Skyr 0 % 100 g (à côté)", "Pain complet 40 g (à côté)", "Cumin, paprika, ail"],
 st:["Fais revenir l'oignon et le poivron en dés dans l'huile 6 minutes avec les épices.", "Ajoute la pulpe et les pois chiches, laisse mijoter 10 minutes.", "Creuse des puits, verse les œufs, couvre et cuis 6 minutes.", "Sers avec le pain. Sers avec le skyr à côté."]},
{c:"froid",n:"Œufs durs mimosa, thon et haricots verts",k:454,p:51.9,g:29.2,l:13.3,f:7.9,t:25,v:"bowl",b:"",
 it:[["jaune","egg",3],["thon","chunk",6],["vert","long",10]],
 ing:["Œufs 110 g (2 œufs)", "Thon au naturel 100 g égoutté (boîte)", "Haricots verts 150 g (crus)", "Tomate 80 g (crue)", "Skyr 0 % 60 g", "Pain complet 35 g (à côté)", "Moutarde, ciboulette"],
 st:["Cuis les œufs 10 minutes dans l'eau bouillante, puis refroidis-les.", "Cuis les haricots verts 8 minutes à l'eau, puis rince-les.", "Écrase les jaunes avec le skyr, la moutarde et la ciboulette, puis remplis les blancs.", "Assemble avec les haricots, le thon et la tomate, et sers avec le pain."]},
{c:"froid",n:"Salade d'œufs durs, pommes de terre et jambon de dinde",k:594,p:50.3,g:53.4,l:19.2,f:6.7,t:25,v:"bowl",b:"",
 it:[["jaune","egg",3],["pdt","chunk",8],["jambon","chunk",6],["tomate","dot",4]],
 ing:["Œufs 165 g (3 œufs)", "Pommes de terre 250 g (crues)", "Jambon de dinde 80 g (déjà cuit)", "Tomate 100 g (crue)", "Concombre 100 g", "Skyr 0 % 80 g", "Moutarde, ciboulette, vinaigre"],
 st:["Cuis les pommes de terre en dés 12 minutes à l'eau, puis laisse-les tiédir.", "Cuis les œufs 10 minutes, puis écale-les.", "Mélange le skyr avec la moutarde, le vinaigre et la ciboulette.", "Assemble tous les ingrédients et nappe de sauce."]},
{c:"four",n:"Frittata courgette, pommes de terre et jambon de dinde",k:552,p:49,g:41.5,l:19.8,f:6,t:35,v:"dish",b:"#F2D274",
 it:[["jaune","egg",3],["cour","slice",8],["pdt","chunk",6],["jambon","chunk",5]],
 ing:["Œufs 110 g (2 œufs)", "Courgette 200 g (crue)", "Pommes de terre 200 g (crues)", "Jambon de dinde 160 g (déjà cuit)", "Huile d'olive 4 g", "Persil, poivre"],
 st:["Fais dorer les pommes de terre en fines rondelles dans l'huile 10 minutes à couvert.", "Ajoute les courgettes en rondelles 5 minutes et le jambon en dés.", "Verse les œufs battus, cuis 5 minutes à feu doux, puis passe 6 minutes au four à 200 °C."]},
{c:"froid",n:"Wrap froid dinde, œuf dur et crudités",k:499,p:45.7,g:38.1,l:17.3,f:5.5,t:15,v:"plate",b:"",
 it:[["wrap","slab",2],["jambon","chunk",6],["jaune","egg",2],["salade","leaf",8]],
 ing:["Wrap complet 60 g (1 wrap)", "Jambon de dinde 90 g (déjà cuit)", "Œufs 110 g (2 œufs durs)", "Salade verte 60 g", "Tomate 80 g", "Skyr 0 % 80 g", "Moutarde, ciboulette"],
 st:["Cuis les œufs 10 minutes, puis écale-les et coupe-les en tranches.", "Mélange le skyr avec la moutarde et la ciboulette.", "Étale la sauce sur le wrap, garnis de salade, de tomate, de jambon et d'œuf, puis roule."]},
{c:"froid",n:"Taboulé de semoule, dinde et concombre",k:445,p:44.8,g:46.6,l:7.8,f:5.4,t:25,v:"bowl",b:"",
 it:[["sem","dot",14],["dinde","chunk",6],["conc","slice",8],["tomate","dot",4]],
 ing:["Dinde crue 150 g en dés", "Semoule complète 60 g crue", "Concombre 120 g", "Tomate 100 g (crue)", "Huile d'olive 5 g", "Menthe, persil"],
 st:["Gonfle la semoule 5 minutes avec de l'eau bouillante salée, puis égraine-la.", "Fais dorer la dinde en dés dans la moitié de l'huile 6 minutes.", "Mélange tout avec le concombre, la tomate en dés, la menthe et le persil, et laisse reposer 15 minutes au frais."]},
{c:"froid",n:"Salade de riz, crevettes, concombre et maïs",k:442,p:47,g:52.4,l:3.8,f:2.8,t:25,v:"bowl",b:"",
 it:[["riz","grain",28],["crev","chunk",6],["conc","slice",8],["pc","dot",6]],
 ing:["Crevettes cuites 160 g", "Riz basmati 50 g cru", "Concombre 120 g", "Maïs 60 g égoutté (conserve)", "Skyr 0 % 70 g", "Aneth, poivre"],
 st:["Cuis le riz 11 minutes, puis rince-le à l'eau froide.", "Mélange le skyr avec l'aneth.", "Assemble le riz, les crevettes, le concombre en dés et le maïs, puis nappe de sauce."]},
{c:"froid",n:"Salade de haricots blancs, thon et oignon rouge",k:450,p:45,g:44,l:8,f:13,t:15,v:"bowl",b:"",
 it:[["blanc","dot",10],["thon","chunk",6],["tomate","dot",5]],
 ing:["Haricots blancs 150 g égouttés (conserve)", "Thon au naturel 120 g égoutté (boîte)", "Tomate 100 g (crue)", "Oignon 40 g", "Salade verte 60 g", "Huile d'olive 5 g", "Pain complet 35 g (à côté)", "Vinaigre, persil, poivre"],
 st:["Rince les haricots blancs et égoutte-les.", "Émince l'oignon très finement et coupe la tomate en dés.", "Mélange tout avec le thon émietté, l'huile, le vinaigre et le persil, et sers sur la salade avec le pain."]},
{c:"raclette",n:"Raclette légère, pommes de terre, jambon de dinde et Grisons",k:523,p:48.1,g:45.9,l:15.6,f:6.2,t:30,v:"dish",b:"#F2D274",
 it:[["pdt","chunk",8],["fromage","slab",2],["jambon","chunk",6]],
 ing:["Pommes de terre 250 g (crues)", "Fromage à raclette 45 g", "Jambon de dinde 90 g (déjà cuit)", "Viande des Grisons 50 g", "Salade verte 80 g", "Cornichons, oignons grelots, poivre"],
 st:["Cuis les pommes de terre 20 minutes à l'eau avec leur peau.", "Fais fondre le fromage à raclette sur l'appareil ou 3 minutes sous le grill du four.", "Sers avec le jambon, la viande des Grisons, la salade, les cornichons et les oignons."]},
{c:"raclette",n:"Tartiflette allégée, reblochon et lardons de dinde",k:514,p:42.3,g:53.4,l:14.6,f:6.4,t:45,v:"dish",b:"#E5CC92",
 it:[["pdt","chunk",8],["fromage","chunk",5],["dinde","dot",6]],
 ing:["Pommes de terre 250 g (crues)", "Reblochon 40 g", "Lardons de dinde fumés 110 g", "Oignon 80 g", "Fromage blanc 0 % 80 g", "Ail, poivre, muscade"],
 st:["Cuis les pommes de terre en rondelles 12 minutes à l'eau, puis égoutte.", "Fais revenir l'oignon et les lardons de dinde 6 minutes à sec dans une poêle.", "Mélange avec les pommes de terre, le fromage blanc, l'ail et la muscade dans un plat.", "Pose le reblochon coupé en tranches dessus et enfourne 20 minutes à 200 °C."]},
{c:"raclette",n:"Croziflette allégée, pâtes complètes et reblochon",k:554,p:44.8,g:55.4,l:15.5,f:8.7,t:40,v:"dish",b:"#E5CC92",
 it:[["pates","long",14],["fromage","chunk",5],["jambon","chunk",6]],
 ing:["Pâtes complètes 70 g crues", "Reblochon 40 g", "Jambon de dinde 90 g (déjà cuit)", "Fromage blanc 0 % 100 g", "Oignon 50 g", "Épinards 100 g (crus)", "Ail, poivre, muscade"],
 st:["Cuis les pâtes 2 minutes de moins que le temps indiqué, puis égoutte-les.", "Fais tomber l'oignon et les épinards 5 minutes à la poêle.", "Mélange avec les pâtes, le jambon en dés, le fromage blanc et la muscade dans un plat.", "Pose le reblochon dessus et enfourne 20 minutes à 200 °C."]},
{c:"raclette",n:"Fondue savoyarde légère, pain complet et crudités",k:521,p:54.5,g:41.6,l:13.6,f:9,t:25,v:"pot",b:"#F2D274",
 it:[["fromage","chunk",8],["pain","slab",3],["broc","dot",8]],
 ing:["Fromage à raclette 40 g", "Fromage blanc 0 % 100 g", "Pain complet 60 g en cubes", "Dinde crue 120 g en cubes (à tremper)", "Brocoli 100 g (cru)", "Carotte 80 g (crue)", "Ail, muscade, poivre"],
 st:["Frotte le caquelon d'ail et fais fondre le fromage à raclette à feu doux 6 minutes.", "Incorpore le fromage blanc, la muscade et le poivre en remuant.", "Trempe les cubes de pain, de dinde cuite 8 minutes au bouillon, et les crudités."]},
{c:"raclette",n:"Poêlée montagnarde, pommes de terre, chou et raclette",k:533,p:36.6,g:54.5,l:18,f:9.6,t:30,v:"pan",b:"",
 it:[["pdt","chunk",8],["chou","slice",8],["dinde","dot",6],["fromage","slab",2]],
 ing:["Pommes de terre 250 g (crues)", "Chou vert 150 g (cru)", "Lardons de dinde fumés 100 g", "Fromage à raclette 40 g", "Oignon 50 g", "Huile d'olive 4 g", "Poivre, muscade"],
 st:["Fais dorer les pommes de terre en dés dans l'huile 12 minutes à couvert.", "Ajoute l'oignon, le chou émincé et les lardons de dinde, 8 minutes.", "Recouvre de fromage à raclette, couvre 2 minutes pour le faire fondre."]},
{c:"raclette",n:"Gratin de courgettes et pommes de terre à la raclette, dinde",k:505,p:56,g:40.6,l:12.8,f:6,t:45,v:"dish",b:"#E5CC92",
 it:[["pdt","chunk",8],["cour","slice",8],["dinde","chunk",6],["fromage","dot",5]],
 ing:["Dinde crue 150 g en dés", "Pommes de terre 200 g (crues)", "Courgette 200 g (crue)", "Fromage à raclette 40 g", "Fromage blanc 0 % 60 g", "Ail, thym, poivre"],
 st:["Coupe les pommes de terre et les courgettes en rondelles fines.", "Alterne les légumes, la dinde crue en dés et le fromage blanc dans un plat, avec l'ail et le thym.", "Couvre de fromage à raclette et enfourne 35 minutes à 200 °C."]},
{c:"raclette",n:"Pierrade de dinde, légumes et sauce fromage blanc",k:462,p:55,g:45,l:6.7,f:7,t:30,v:"plate",b:"",
 it:[["dinde","slab",2],["pdt","chunk",6],["cour","slice",6],["pr","slice",5]],
 ing:["Dinde crue 170 g en lamelles", "Pommes de terre 200 g (crues)", "Courgette 100 g (crue)", "Poivrons 100 g (crus)", "Fromage blanc 0 % 100 g", "Huile d'olive 4 g", "Ail, ciboulette, paprika"],
 st:["Cuis les pommes de terre 15 minutes à l'eau.", "Fais saisir les lamelles de dinde, les courgettes et les poivrons à la poêle très chaude, 8 minutes.", "Mélange le fromage blanc avec l'ail, la ciboulette et le paprika.", "Sers la viande et les légumes avec les pommes de terre et la sauce."]},
{c:"poele",n:"Wok de poulet, brocoli et carottes",k:497,p:49.9,g:50.4,l:8.1,f:10.7,t:25,v:"pan",b:"",
 it:[["poulet","chunk",6],["pr","chunk",4],["carotte","long",6],["riz","grain",14]],
 ing:["Poulet cru 160 g en lamelles", "Brocoli 300 g (cru)", "Carotte 80 g (crue)", "Riz 40 g cru", "Sauce soja 15 g", "Huile d'olive 4 g", "Ail, paprika, poivre"],
 st:["Cuis le riz à l'eau 11 minutes.", "Fais saisir le poulet dans l'huile 6 minutes, puis réserve-le.", "Ajoute les légumes en petits morceaux et un demi-verre d'eau, cuis 8 minutes à couvert.", "Remets le poulet, ajoute la sauce soja et l'ail, et sers sur le riz."]},
{c:"mijote",n:"Soupe repas de dinde, poireaux et lentilles corail",k:448,p:51.1,g:39.6,l:7,f:13,t:30,v:"pot",b:"#C9573A",
 it:[["dinde","chunk",6],["carotte","slice",8],["tomate","dot",5]],
 ing:["Dinde crue 150 g en dés", "Poireau 150 g (cru)", "Carotte 120 g (crue)", "Lentilles corail 40 g (crues)", "Pulpe de tomates 100 g", "Huile d'olive 4 g", "Cumin, bouillon, poivre"],
 st:["Fais dorer la dinde dans l'huile 5 minutes, puis ajoute les poireaux et les carottes en rondelles.", "Ajoute les lentilles, la pulpe, le cumin et 500 ml d'eau.", "Cuis 20 minutes à feu doux, puis mixe la moitié pour que la soupe soit épaisse."]},
{c:"four",n:"Gratin de brocoli, jambon de dinde et fromage blanc",k:495,p:56.9,g:24.2,l:17.4,f:10.4,t:40,v:"dish",b:"#F2D274",
 it:[["pr","chunk",6],["jambon","chunk",6],["fromage","slab",2]],
 ing:["Brocoli 400 g (cru)", "Jambon de dinde 110 g (déjà cuit)", "Fromage blanc 0 % 150 g", "Emmental râpé 25 g", "1 œuf", "Muscade, poivre"],
 st:["Cuis le brocoli en bouquets 8 minutes à l'eau, puis égoutte-le bien.", "Mélange le fromage blanc, l'œuf, la muscade et le poivre.", "Dispose le brocoli et le jambon en morceaux dans un plat, nappe de sauce et parsème d'emmental.", "Enfourne 20 minutes à 190 °C."]},
{c:"poele",n:"Omelette géante courgette, poivron et emmental",k:486,p:41.9,g:37.3,l:17.4,f:7.5,t:20,v:"pan",b:"#F2D274",
 it:[["jaune","egg",2],["cour","slice",8],["pr","chunk",5]],
 ing:["Œufs 110 g (2 œufs)", "Courgette 200 g (crue)", "Poivron 100 g (cru)", "Oignon 40 g", "Emmental râpé 15 g", "Skyr 0 % 150 g (à côté)", "Pain complet 40 g (à côté)", "Persil, poivre"],
 st:["Fais revenir l'oignon, la courgette et le poivron en petits dés 8 minutes à la poêle antiadhésive.", "Verse les œufs battus avec le persil.", "Cuis 5 minutes à feu doux, parsème d'emmental, plie l'omelette et sers avec le pain. Sers avec le skyr à côté."]},
{c:"mijote",n:"Curry de crevettes, brocoli et petits pois",k:514,p:51.5,g:52.8,l:8.3,f:11.2,t:25,v:"pan",b:"#E8A33D",
 it:[["crev","chunk",7],["pr","chunk",5],["pois","dot",8],["riz","grain",14]],
 ing:["Crevettes cuites 180 g", "Brocoli 200 g (cru)", "Petits pois 80 g (surgelés)", "Pulpe de tomates 100 g", "Riz 40 g cru", "Huile d'olive 4 g", "Curry, ail"],
 st:["Cuis le riz à l'eau 11 minutes.", "Fais revenir le brocoli en petits bouquets dans l'huile avec le curry 5 minutes.", "Ajoute la pulpe, les petits pois et un demi-verre d'eau, cuis 8 minutes à couvert.", "Ajoute les crevettes 2 minutes et sers sur le riz."]},
{c:"mijote",n:"Chili léger de dinde, haricots rouges et poivrons",k:388,p:48.2,g:37.6,l:3.2,f:12.9,t:35,v:"pot",b:"#C9573A",
 it:[["dinde","chunk",6],["tomate","dot",8],["pr","chunk",4]],
 ing:["Dinde crue 150 g en petits dés", "Haricots rouges 100 g égouttés (conserve)", "Poivron 100 g (cru)", "Pulpe de tomates 200 g", "Oignon 50 g", "Maïs 40 g égoutté", "Paprika, cumin, piment doux"],
 st:["Fais dorer la dinde et l'oignon 6 minutes avec les épices.", "Ajoute le poivron en dés, la pulpe et 100 ml d'eau, cuis 15 minutes.", "Ajoute les haricots rouges et le maïs, cuis 8 minutes de plus."]},
{c:"mijote",n:"Ratatouille au poulet",k:369,p:43.6,g:22.5,l:8.8,f:11.1,t:40,v:"pot",b:"#C9573A",
 it:[["poulet","chunk",6],["cour","slice",8],["tomate","dot",8]],
 ing:["Poulet cru 160 g en dés", "Aubergine 150 g (crue)", "Courgette 150 g (crue)", "Poivron 100 g (cru)", "Pulpe de tomates 150 g", "Oignon 50 g", "Huile d'olive 5 g", "Thym, ail"],
 st:["Fais dorer le poulet dans l'huile 5 minutes, puis réserve-le.", "Fais revenir l'oignon, l'aubergine, la courgette et le poivron en dés 8 minutes.", "Ajoute la pulpe, le thym et l'ail, couvre et laisse mijoter 20 minutes.", "Remets le poulet 5 minutes avant de servir."]},
{c:"four",n:"Cabillaud au four, patate douce et brocoli",k:405,p:44.1,g:39.1,l:7.4,f:9.7,t:35,v:"dish",b:"",
 it:[["poisson","slab",1],["pdt","chunk",6],["pr","chunk",8]],
 ing:["Cabillaud cru 200 g", "Patate douce 150 g (crue)", "Brocoli 200 g (cru)", "Huile d'olive 5 g", "Ail, aneth, poivre"],
 st:["Coupe la patate douce en cubes et enfourne-la 10 minutes à 200 °C avec la moitié de l'huile.", "Ajoute le brocoli en bouquets et le cabillaud, arrose du reste d'huile.", "Enfourne 15 minutes de plus et assaisonne d'aneth et d'ail."]},
{c:"froid",n:"Salade géante poulet, œuf et crudités",k:445,p:55.1,g:31.3,l:9.3,f:8.1,t:20,v:"bowl",b:"",
 it:[["poulet","chunk",6],["jaune","egg",1],["salade","leaf",10],["tomate","dot",5]],
 ing:["Poulet cru 150 g", "Œuf 55 g (1 œuf dur)", "Salade verte 150 g", "Tomate 100 g", "Concombre 100 g", "Carotte 60 g (crue, râpée)", "Skyr 0 % 60 g (pour la sauce)", "Pain complet 35 g (à côté)", "Moutarde, ciboulette"],
 st:["Fais cuire le poulet 8 minutes à la poêle, puis coupe-le en lamelles. Cuis l'œuf 10 minutes à l'eau.", "Mélange le skyr avec la moutarde et la ciboulette.", "Dispose la salade, la tomate, le concombre et la carotte dans un grand bol, ajoute le poulet et l'œuf, puis nappe de sauce."]},
{c:"poele",n:"Brocoli doré à la moutarde, dinde et pommes de terre",k:393,p:45,g:36.7,l:6.5,f:8.9,t:30,v:"pan",b:"",
 it:[["dinde","chunk",6],["pdt","chunk",8],["pr","chunk",6]],
 ing:["Dinde crue 150 g en dés", "Brocoli 200 g (cru)", "Pommes de terre 150 g (crues)", "Oignon 40 g", "Huile d'olive 4 g", "Moutarde, paprika, poivre"],
 st:["Cuis les pommes de terre en dés 8 minutes à l'eau, puis égoutte-les.", "Coupe le brocoli en petits bouquets et fais-le dorer 8 minutes dans l'huile.", "Ajoute l'oignon, la dinde et les pommes de terre, cuis 8 minutes de plus avec le paprika et un peu de moutarde."]},
{c:"four",n:"Lasagnes de courgette, bœuf maigre et tomate",k:398,p:49.6,g:20.8,l:12.1,f:6.7,t:50,v:"dish",b:"#E5CC92",
 it:[["boeuf","chunk",6],["cour","slice",10],["fromage","slab",2]],
 ing:["Bœuf haché 5 % cru 140 g", "Courgettes 300 g (crues)", "Pulpe de tomates 200 g", "Mozzarella allégée 40 g", "Fromage blanc 0 % 80 g", "Oignon 40 g", "Basilic, ail, poivre"],
 st:["Coupe les courgettes en longues lamelles fines.", "Fais revenir le bœuf et l'oignon 6 minutes, ajoute la pulpe, l'ail et le basilic, 8 minutes de plus.", "Dans un plat, alterne courgettes, viande, fromage blanc, et termine par la mozzarella.", "Enfourne 25 minutes à 190 °C."]},
{c:"mijote",n:"Pot-au-feu léger de poulet",k:436,p:47.5,g:48.3,l:3.6,f:13.5,t:45,v:"pot",b:"#C9573A",
 it:[["poulet","chunk",6],["carotte","long",6],["pdt","chunk",6]],
 ing:["Poulet cru 170 g", "Carottes 150 g (crues)", "Poireau 100 g (cru)", "Chou blanc 150 g (cru)", "Pommes de terre 150 g (crues)", "Bouquet garni, moutarde, poivre"],
 st:["Porte 700 ml d'eau à ébullition avec le bouquet garni et le poulet, et laisse cuire 10 minutes.", "Ajoute les carottes, les pommes de terre, le poireau et le chou en gros morceaux.", "Laisse cuire 25 minutes à feu doux, puis sers avec un peu de moutarde."]},
{c:"poele",n:"Pita poulet, poivron et skyr au curry",k:429,p:46.1,g:41.1,l:6.8,f:7,t:20,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",6],["pr","slice",6],["tomate","dot",3]],
 ing:["Pain pita complet 70 g", "Poulet cru 130 g en dés", "Poivrons 80 g (crus)", "Oignon 30 g", "Skyr 0 % 80 g", "Huile d'olive 3 g", "Curry, ail"],
 st:["Fais dorer le poulet en dés avec l'oignon émincé, l'ail et l'huile 5 minutes.", "Ajoute le poivron en lamelles et le curry, puis cuis 4 minutes.", "Réchauffe le pita, ouvre-le, étale le skyr et garnis de poulet."]},
{c:"froid",n:"Pita crevettes, concombre et sauce façon tzatziki",k:386,p:43.7,g:40.4,l:3.8,f:6.8,t:10,v:"plate",b:"",
 it:[["wrap","slab",1],["crev","chunk",7],["conc","slice",6],["tomate","dot",3]],
 ing:["Pain pita complet 70 g", "Crevettes cuites décortiquées 130 g (déjà cuites)", "Skyr 0 % 80 g", "Concombre 100 g", "Tomate 50 g (crue)", "Carotte 30 g (crue, râpée)", "Ail, ciboulette"],
 st:["Mélange le skyr avec l'ail écrasé et la ciboulette.", "Coupe le concombre et la tomate en dés, râpe la carotte.", "Réchauffe le pita, ouvre-le, garnis de sauce, de crevettes et de crudités."]},
{c:"four",n:"Pita croque jambon, mozzarella et tomate",k:387,p:37.9,g:39.8,l:6.8,f:6.4,t:15,v:"plate",b:"#E8CF98",
 it:[["wrap","slab",1],["jambon","chunk",5],["fromage","dot",6],["tomate","slice",4]],
 ing:["Pain pita complet 70 g","Jambon de dinde 90 g (déjà cuit)","Mozzarella 30 g","Tomate 100 g (crue)","Salade verte 20 g (roquette)","Skyr 0 % 80 g (à côté)","Origan"],
 st:["Ouvre le pita et garnis-le de jambon, de tomate en rondelles et de mozzarella, puis saupoudre d'origan.", "Enfourne 8 minutes à 200 °C.", "Ajoute la roquette en sortie de four et sers avec le skyr."]},
{c:"fun",n:"Pita œufs brouillés, jambon et épinards",k:485,p:40.4,g:34.9,l:18.2,f:6.7,t:15,v:"plate",b:"#F2D274",
 it:[["wrap","slab",1],["jaune","egg",2],["jambon","chunk",4],["epi","leaf",5]],
 ing:["Pain pita complet 70 g", "2 œufs entiers (110 g)", "Jambon de dinde 100 g (déjà cuit)", "Épinards 80 g (crus)", "Huile d'olive 3 g", "Poivre, ail"],
 st:["Fais tomber les épinards avec l'ail dans l'huile 2 minutes, ajoute le jambon coupé.", "Verse les œufs battus, puis brouille 2 à 3 minutes à feu doux.", "Réchauffe le pita, ouvre-le et garnis d'œufs brouillés."]},
{c:"fun",n:"Pita burger, steak haché, oignon et sauce skyr",k:443,p:48.1,g:40.2,l:9.5,f:6.8,t:20,v:"plate",b:"",
 it:[["wrap","slab",1],["boeuf","disc",1],["tomate","slice",3],["salade","leaf",3]],
 ing:["Pain pita complet 70 g", "Steak haché 5 % cru 150 g", "Oignon 30 g", "Tomate 80 g (crue)", "Salade verte 20 g", "Skyr 0 % 80 g", "Paprika, ail, moutarde 5 g"],
 st:["Forme un steak avec la viande, le paprika et l'ail, puis fais-le cuire 4 minutes de chaque côté, sans matière grasse.", "Fais revenir l'oignon émincé 4 minutes dans la même poêle.", "Mélange le skyr avec la moutarde. Réchauffe le pita et garnis de sauce, de steak, d'oignon, de tomate et de salade."]},
{c:"pf",n:"Poulet à la moutarde et au skyr, riz basmati",k:503,p:49.8,g:56.4,l:7.5,f:1.7,t:25,v:"plate",b:"",
 it:[["riz","grain",40],["poulet","chunk",7],["tomate","dot",3]],
 ing:["Poulet cru 160 g en dés", "Riz basmati 65 g cru", "Skyr 0 % 70 g", "Oignon 30 g", "Moutarde 10 g", "Huile d'olive 4 g", "Ail, poivre"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais dorer le poulet avec l'oignon émincé, l'ail et l'huile 6 minutes.", "Baisse le feu, ajoute le skyr mélangé à la moutarde et laisse chauffer 2 minutes sans bouillir. Sers avec le riz."]},
{c:"pf",n:"Pâtes blanches thon, tomate et mozzarella",k:492,p:42.9,g:58.3,l:8.7,f:4.1,t:20,v:"plate",b:"",
 it:[["pates","long",18],["thon","chunk",6],["tomate","dot",6],["fromage","dot",4]],
 ing:["Pâtes blanches 75 g crues", "Thon au naturel 110 g égoutté (boîte)", "Pulpe de tomates 120 g", "Mozzarella 25 g", "Huile d'olive 4 g", "Ail, origan"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais chauffer l'ail dans l'huile 1 minute, ajoute la pulpe et l'origan, puis laisse réduire 6 minutes.", "Ajoute le thon émietté et les pâtes, parsème de mozzarella et laisse fondre 1 minute."]},
{c:"pf",n:"Riz sauté aux crevettes et à l'œuf",k:520,p:40.3,g:59.7,l:12.1,f:2.4,t:20,v:"pan",b:"#F2D274",
 it:[["riz","grain",40],["crev","chunk",7],["jaune","egg",1],["carotte","dot",6]],
 ing:["Riz basmati 70 g cru", "Crevettes cuites décortiquées 130 g (déjà cuites)", "1 œuf entier (55 g)", "Carotte 50 g (crue)", "Huile d'olive 4 g", "Sauce soja 10 g", "Ail, paprika, poivre"],
 st:["Cuis le riz à l'eau et laisse-le refroidir 5 minutes.", "Fais sauter la carotte en petits dés avec l'ail dans l'huile 4 minutes, ajoute les crevettes 2 minutes.", "Pousse sur le côté, brouille l'œuf, puis mélange avec le riz et la sauce soja."]},
{c:"pf",n:"Cabillaud poêlé, purée de pommes de terre au skyr",k:427,p:49.9,g:42.8,l:5.9,f:4.8,t:30,v:"plate",b:"",
 it:[["cab","slab",1],["pdt","dot",12],["tomate","dot",3]],
 ing:["Cabillaud cru 220 g", "Pommes de terre 240 g (crues)", "Skyr 0 % 50 g", "Huile d'olive 4 g", "Ail, muscade"],
 st:["Cuis les pommes de terre à l'eau, puis écrase-les avec le skyr et la muscade.", "Poêle le cabillaud dans l'huile 3 minutes par face avec l'ail.", "Sers le poisson sur la purée."]},
{c:"pf",n:"Omelette jambon-mozzarella et riz",k:558,p:42.4,g:56,l:16.9,f:1.8,t:20,v:"pan",b:"#F2D274",
 it:[["riz","grain",30],["jaune","egg",2],["jambon","chunk",5],["fromage","dot",4]],
 ing:["2 œufs entiers (110 g)", "Jambon de dinde 100 g (déjà cuit)", "Mozzarella 30 g", "Riz basmati 65 g cru", "Tomate 80 g (crue)", "Poivre, ciboulette"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Bats les œufs avec la ciboulette, verse dans une poêle antiadhésive et cuis 2 minutes.", "Ajoute le jambon, la mozzarella et la tomate en dés, plie l'omelette et cuis 2 minutes. Sers avec le riz."]},
{c:"pf",n:"Steak haché, pâtes blanches et sauce tomate",k:504,p:42.1,g:56.9,l:11.8,f:4.4,t:25,v:"plate",b:"",
 it:[["pates","long",18],["boeuf","disc",1],["tomate","dot",6]],
 ing:["Steak haché 5 % cru 150 g", "Pâtes blanches 70 g crues", "Pulpe de tomates 120 g", "Oignon 30 g", "Huile d'olive 3 g", "Ail, basilic, origan"],
 st:["Cuis les pâtes, puis égoutte-les.", "Fais revenir l'oignon émincé et l'ail dans l'huile 3 minutes, ajoute le steak haché émietté et cuis 5 minutes.", "Verse la pulpe, l'origan et laisse mijoter 6 minutes. Mélange avec les pâtes et parsème de basilic."]},
{c:"pf",n:"Poulet rôti et pommes de terre au four",k:409,p:43.7,g:39.1,l:7.8,f:4.6,t:40,v:"dish",b:"",
 it:[["poulet","chunk",7],["pdt","chunk",9],["tomate","dot",3]],
 ing:["Poulet cru 170 g (blanc)", "Pommes de terre 230 g (crues)", "Huile d'olive 5 g", "Ail, thym, paprika"],
 st:["Coupe les pommes de terre en quartiers, huile-les avec le thym et le paprika.", "Enfourne-les 15 minutes à 210 °C, puis ajoute le poulet en gros morceaux avec l'ail.", "Cuis encore 20 minutes en retournant à mi-cuisson."]},
{c:"pf",n:"Gratin de pâtes blanches au jambon de dinde et skyr",k:446,p:35.8,g:54,l:8.8,f:2.1,t:30,v:"dish",b:"#E5CC92",
 it:[["pates","long",16],["jambon","chunk",6],["fromage","dot",6]],
 ing:["Pâtes blanches 70 g crues", "Jambon de dinde 70 g (déjà cuit)", "Skyr 0 % 80 g", "Emmental 20 g", "Muscade, poivre"],
 st:["Cuis les pâtes 2 minutes de moins que le temps indiqué.", "Mélange avec le jambon en dés, le skyr, la muscade et le poivre dans un plat.", "Parsème d'emmental et enfourne 15 minutes à 200 °C."]},
{c:"pf",n:"Colin à la tomate et riz basmati",k:468,p:42.4,g:57.9,l:6.2,f:3.2,t:25,v:"pan",b:"",
 it:[["colin","slab",1],["tomate","dot",8],["riz","grain",30]],
 ing:["Colin cru 200 g", "Riz basmati 65 g cru", "Pulpe de tomates 120 g", "Oignon 30 g", "Huile d'olive 4 g", "Ail, basilic"],
 st:["Cuis le riz à l'eau, puis égoutte-le.", "Fais revenir l'oignon et l'ail dans l'huile 3 minutes, ajoute la pulpe et laisse mijoter 5 minutes.", "Pose le colin dans la sauce, couvre et cuis 8 minutes. Ajoute le basilic et sers avec le riz."]},
{c:"pf",n:"Crevettes à l'ail et pâtes blanches",k:438,p:36.8,g:52.1,l:8.1,f:3,t:20,v:"plate",b:"",
 it:[["pates","long",18],["crev","chunk",7],["tomate","dot",3]],
 ing:["Pâtes blanches 70 g crues", "Crevettes cuites décortiquées 130 g (déjà cuites)", "Pulpe de tomates 60 g", "Huile d'olive 5 g", "Ail, persil"],
 st:["Cuis les pâtes, puis égoutte-les en gardant un peu d'eau.", "Fais chauffer l'ail dans l'huile 1 minute, ajoute la pulpe, puis les crevettes 2 minutes.", "Mélange avec les pâtes et le persil."]},
{c:"pf",n:"Salade de riz, thon, œuf et concombre",k:474,p:43.1,g:56.7,l:7.5,f:2.1,t:20,v:"bowl",b:"",
 it:[["riz","grain",30],["thon","chunk",6],["jaune","egg",1],["conc","slice",6]],
 ing:["Riz basmati 65 g cru", "Thon au naturel 100 g égoutté (boîte)", "1 œuf entier (55 g)", "Concombre 80 g", "Tomate 60 g (crue)", "Skyr 0 % 50 g", "Moutarde 5 g", "Ciboulette"],
 st:["Cuis le riz et l'œuf (10 minutes), puis refroidis-les.", "Mélange le skyr avec la moutarde et la ciboulette.", "Assemble le riz, le thon émietté, l'œuf en quartiers, le concombre et la tomate en dés avec la sauce."]},
{c:"pf",n:"Escalope de dinde crémeuse et pommes de terre vapeur",k:425,p:52.1,g:40.2,l:6.4,f:4.6,t:30,v:"plate",b:"",
 it:[["dinde","slab",2],["pdt","dot",12],["tomate","dot",3]],
 ing:["Dinde crue 170 g (escalope)", "Pommes de terre 220 g (crues)", "Skyr 0 % 60 g", "Moutarde 8 g", "Huile d'olive 4 g", "Ail, persil, poivre"],
 st:["Cuis les pommes de terre à la vapeur ou à l'eau 18 minutes.", "Fais dorer l'escalope dans l'huile avec l'ail 4 minutes par face.", "Baisse le feu, ajoute le skyr mélangé à la moutarde et chauffe 2 minutes. Sers avec les pommes de terre et le persil."]},
{c:"pf",n:"Pâtes blanches, poulet et sauce crémeuse au skyr",k:519,p:52.9,g:56.7,l:7.7,f:2.4,t:20,v:"plate",b:"",
 it:[["pates","long",16],["poulet","chunk",6],["fromage","dot",5]],
 ing:["Poulet cru 150 g en dés", "Pâtes blanches 75 g crues", "Skyr 0 % 80 g", "Moutarde 5 g", "Huile d'olive 4 g", "Ail, persil, poivre"],
 st:["Cuis les pâtes dans l'eau salée, puis égoutte-les.", "Fais dorer le poulet dans l'huile avec l'ail 7 minutes.", "Baisse le feu, ajoute le skyr mélangé à la moutarde et chauffe 1 minute sans bouillir. Mélange avec les pâtes et le persil."]},
{c:"pf",n:"Risotto express au poulet et au grana padano",k:502,p:43,g:57,l:9.7,f:1.4,t:30,v:"pot",b:"",
 it:[["riz","grain",30],["poulet","chunk",6],["fromage","dot",4]],
 ing:["Poulet cru 150 g en dés", "Riz basmati 70 g cru", "Oignon 30 g", "Grana Padano 10 g", "Huile d'olive 4 g", "Poivre, 1 cube de bouillon de volaille léger"],
 st:["Fais revenir l'oignon et le poulet dans l'huile 5 minutes.", "Ajoute le riz, mélange 1 minute, puis verse petit à petit 250 ml d'eau chaude avec le cube de bouillon.", "Laisse cuire 15 minutes à feu doux en remuant. Termine avec le grana padano et le poivre."]},
{c:"pf",n:"Pommes de terre farcies au thon et au skyr",k:436,p:49.2,g:42.6,l:7.6,f:4.8,t:45,v:"dish",b:"",
 it:[["pdt","chunk",9],["thon","chunk",6],["tomate","dot",3]],
 ing:["Pommes de terre 230 g (crues)", "Thon au naturel 120 g égoutté (boîte)", "Skyr 0 % 80 g", "Emmental 20 g", "Moutarde 5 g", "Ciboulette, poivre"],
 st:["Cuis les pommes de terre entières 40 minutes au four à 200 °C (ou 12 minutes au micro-ondes).", "Mélange le thon émietté avec le skyr, la moutarde et la ciboulette.", "Ouvre les pommes de terre en deux, écrase légèrement la chair et garnis avec le mélange et parsème d'emmental. Passe 5 minutes sous le gril."]},
{c:"pf",n:"Tortilla de pommes de terre et jambon de dinde",k:465,p:34.3,g:38.9,l:18.5,f:4.5,t:35,v:"pan",b:"",
 it:[["pdt","slice",9],["jaune","egg",3],["jambon","chunk",5]],
 ing:["2 œufs", "Pommes de terre 200 g (crues)", "Jambon de dinde 90 g (déjà cuit)", "Oignon 30 g", "Huile d'olive 5 g", "Sel, poivre"],
 st:["Coupe les pommes de terre en fines rondelles et fais-les cuire à la poêle avec l'oignon et l'huile 12 minutes, à couvert.", "Bats les œufs, ajoute le jambon en dés et les pommes de terre.", "Verse dans la poêle et cuis 5 minutes de chaque côté à feu doux."]},
{c:"pf",n:"Cabillaud en papillote, riz basmati",k:445,p:40.9,g:54.6,l:6,f:0.9,t:30,v:"plate",b:"",
 it:[["colin","slab",1],["riz","grain",30],["conc","slice",3]],
 ing:["Cabillaud cru 200 g", "Riz basmati 70 g cru", "Huile d'olive 4 g", "Aneth, poivre"],
 st:["Pose le cabillaud sur une feuille de papier cuisson avec l'huile, l'aneth et le poivre. Ferme la papillote.", "Enfourne 15 minutes à 200 °C.", "Cuis le riz à l'eau et sers avec le poisson."]},
{c:"pf",n:"Boulettes de dinde, riz basmati et sauce tomate",k:486,p:47.2,g:57.9,l:6.5,f:3.2,t:30,v:"plate",b:"",
 it:[["dinde","slab",2],["riz","grain",30],["tomate","dot",8]],
 ing:["Dinde crue hachée 170 g", "Riz basmati 65 g cru", "Pulpe de tomates 120 g", "Oignon 30 g", "Huile d'olive 4 g", "Ail, basilic, poivre"],
 st:["Mélange la dinde avec l'ail et le poivre, forme 8 boulettes.", "Fais-les dorer dans l'huile 5 minutes, ajoute l'oignon, puis la pulpe de tomates.", "Laisse mijoter 10 minutes. Sers avec le riz et le basilic."]},
{c:"pf",n:"Poulet au soja, riz basmati",k:477,p:44.8,g:55.1,l:7.1,f:1,t:25,v:"plate",b:"",
 it:[["poulet","chunk",7],["riz","grain",30],["conc","slice",3]],
 ing:["Poulet cru 170 g en lamelles", "Riz basmati 70 g cru", "Huile d'olive 4 g", "Sauce soja allégée 10 ml", "Ail, ciboulette"],
 st:["Cuis le riz à l'eau.", "Fais dorer le poulet dans l'huile 6 minutes avec l'ail.", "Ajoute la sauce soja et 2 cuillères d'eau, laisse réduire 2 minutes. Sers avec le riz et la ciboulette."]},
{c:"pf",n:"Saumon au four, pommes de terre vapeur et citron",k:461,p:35,g:40.7,l:17.2,f:4.6,t:30,v:"plate",b:"",
 it:[["saumon","slab",2],["pdt","dot",12],["conc","slice",3]],
 ing:["Saumon cru 130 g", "Pommes de terre 230 g (crues)", "Skyr 0 % 40 g", "Aneth, poivre"],
 st:["Cuis les pommes de terre à la vapeur 18 minutes.", "Pose le saumon sur une plaque avec l'aneth, cuis 12 minutes à 180 °C.", "Mélange le skyr avec l'aneth pour la sauce. Sers le tout ensemble."]},
{c:"poele",n:"Poulet et aubergine, sauce crémeuse au skyr",k:508,p:47.8,g:53.7,l:8.3,f:9.2,t:20,v:"pan",b:"",
 it:[["riz","grain",40],["poulet","chunk",8],["aub","chunk",8]],
 ing:["Poulet cru 150 g en dés", "Aubergine 250 g (crue) en dés", "Oignon 60 g", "Riz basmati 50 g cru", "Skyr 0 % 60 g", "Huile d'olive 5 g", "Bouillon : ½ cube dans 100 ml d'eau, paprika, ail, poivre"],
 st:["Cuis le riz à l'eau.", "Fais dorer le poulet 5 minutes dans l'huile, puis mets-le de côté.", "Fais cuire l'oignon et l'aubergine 8 minutes à feu moyen, remets le poulet avec le paprika et l'ail.", "Verse le bouillon et laisse mijoter 8 à 10 minutes, jusqu'à ce que l'aubergine soit fondante.", "Coupe le feu, attends 1 minute, puis mélange le skyr. Ne remets pas sur le feu. Sers avec le riz."]},
{c:"fun",n:"Wrap chaud dinde, mozzarella et moutarde",k:389,p:44.5,g:31.3,l:8.8,f:4.5,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["dinde","chunk",7],["fromage","chunk",4],["tomate","dot",4]],
 ing:["1 wrap complet 60 g", "Dinde crue 130 g en lamelles", "Mozzarella 40 g", "Tomate 60 g (crue)", "Moutarde 5 g", "Poivre, herbes de Provence"],
 st:["Fais dorer la dinde en lamelles 5 minutes avec les herbes.", "Tartine le wrap de moutarde, garnis de dinde, de tomate en rondelles et de mozzarella.", "Replie le wrap et fais-le dorer 1 minute par côté pour faire fondre le fromage."]},
{c:"fun",n:"Wrap de steak haché et oignon",k:388,p:38,g:33.3,l:11.5,f:5,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["boeuf","chunk",6],["tomate","dot",4]],
 ing:["1 wrap complet 60 g", "Steak haché 5 % cru 150 g", "Oignon 30 g", "Tomate 60 g (crue)", "Moutarde 5 g", "Poivre, paprika"],
 st:["Fais cuire le steak haché émietté avec l'oignon émincé et le paprika 6 minutes.", "Tartine le wrap de moutarde, garnis de steak, de tomate en rondelles.", "Roule le wrap et coupe-le en deux."]},
{c:"fun",n:"Wrap poulet, œuf et moutarde",k:407,p:43.4,g:30.8,l:11.2,f:3.8,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",6],["jaune","egg",1]],
 ing:["1 wrap complet 60 g", "Poulet cru 120 g en lamelles", "1 œuf", "Skyr 0 % 30 g", "Moutarde 5 g", "Poivre, paprika"],
 st:["Fais dorer le poulet avec le paprika 6 minutes, et cuis l'œuf au plat ou dur.", "Étale la moutarde mélangée au skyr sur le wrap.", "Ajoute le poulet et l'œuf, puis roule."]},
{c:"fun",n:"Wrap crevettes et skyr",k:345,p:38.7,g:32.6,l:5.8,f:4.3,t:10,v:"plate",b:"",
 it:[["wrap","slab",1],["crev","chunk",6],["tomate","dot",4]],
 ing:["1 wrap complet 60 g", "Crevettes cuites décortiquées 130 g (déjà cuites)", "Skyr 0 % 50 g", "Tomate 60 g (crue)", "Aneth, paprika"],
 st:["Mélange le skyr avec l'aneth et le paprika.", "Tartine le wrap de cette sauce, garnis de crevettes et de tomate en dés.", "Roule le wrap et coupe-le en deux."]},
{c:"fun",n:"Wrap poulet curry et oignon",k:370,p:43.4,g:33.2,l:5.8,f:4.1,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",7]],
 ing:["1 wrap complet 60 g", "Poulet cru 140 g en lamelles", "Oignon 30 g", "Skyr 0 % 50 g", "Curry, poivre"],
 st:["Fais dorer le poulet et l'oignon émincé avec le curry 7 minutes.", "Étale le skyr sur le wrap, ajoute le poulet.", "Roule le wrap et coupe-le en deux."]},
{c:"fun",n:"Wrap kebab de dinde, sauce ail-skyr",k:374,p:45.4,g:35,l:5.3,f:4.8,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["dinde","chunk",7],["tomate","dot",4]],
 ing:["1 wrap complet 60 g", "Dinde crue 140 g en lamelles", "Skyr 0 % 50 g", "Oignon 30 g", "Tomate 60 g (crue)", "Paprika, cumin, ail"],
 st:["Fais dorer la dinde en lamelles avec le paprika, le cumin et l'oignon 7 minutes.", "Mélange le skyr avec l'ail.", "Garnis le wrap de sauce, de dinde et de tomate, puis roule."]},
{c:"fun",n:"Quesadilla thon et mozzarella",k:356,p:37.8,g:30.8,l:8.2,f:3.9,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["thon","chunk",5],["fromage","chunk",4]],
 ing:["1 wrap complet 60 g", "Thon listao 100 g égoutté (boîte)", "Mozzarella 40 g", "Oignon 20 g", "Poivre, origan"],
 st:["Émiette le thon avec l'oignon haché, le poivre et l'origan.", "Répartis le thon et la mozzarella sur une moitié du wrap, puis replie en demi-lune.", "Fais dorer 2 minutes par côté à la poêle."]},
{c:"fun",n:"Wrap poulet, soja et gingembre",k:364,p:42.0,g:32.9,l:5.8,f:4.2,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",7]],
 ing:["1 wrap complet 60 g", "Poulet cru 140 g en lamelles", "Oignon 30 g", "Sauce soja allégée 10 ml", "Skyr 0 % 30 g", "Ail, poivre"],
 st:["Fais dorer le poulet et l'oignon avec l'ail 6 minutes.", "Ajoute la sauce soja et 2 cuillères d'eau, laisse réduire 1 minute.", "Étale le skyr sur le wrap, garnis de poulet et roule."]},
{c:"fun",n:"Wrap œufs brouillés et jambon de dinde",k:436,p:36.9,g:32.3,l:16.7,f:3.6,t:10,v:"plate",b:"",
 it:[["wrap","slab",1],["jambon","chunk",5],["jaune","egg",2]],
 ing:["1 wrap complet 60 g", "2 œufs", "Jambon de dinde 80 g (déjà cuit)", "Skyr 0 % 30 g", "Ciboulette, poivre"],
 st:["Fais brouiller les œufs 2 minutes à feu doux, avec le jambon coupé en dés.", "Étale le skyr et la ciboulette sur le wrap.", "Garnis avec les œufs et le jambon, puis roule."]},
{c:"fun",n:"Wrap façon cheeseburger",k:419,p:41.2,g:32.8,l:13.6,f:4.8,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["boeuf","chunk",6],["fromage","chunk",3],["tomate","dot",3]],
 ing:["1 wrap complet 60 g", "Steak haché 5 % cru 140 g", "Mozzarella 30 g", "Oignon 20 g", "Tomate 60 g (crue)", "Moutarde 5 g", "Poivre, paprika"],
 st:["Fais cuire le steak émietté avec l'oignon et le paprika 6 minutes.", "Tartine le wrap de moutarde, garnis de steak, de tomate et de mozzarella.", "Replie le wrap et fais-le dorer 1 minute par côté pour faire fondre le fromage."]},
{c:"fun",n:"Wrap poulet miel et moutarde",k:368,p:41.3,g:34.3,l:6.2,f:3.9,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",7]],
 ing:["1 wrap complet 60 g", "Poulet cru 140 g en lamelles", "Moutarde 10 g", "Miel 5 g", "Skyr 0 % 30 g", "Poivre, paprika"],
 st:["Fais dorer le poulet avec le paprika 6 minutes.", "Mélange la moutarde, le miel et le skyr.", "Tartine le wrap de cette sauce, garnis de poulet et roule."]},
{c:"fun",n:"Wrap bolognaise léger",k:412,p:39.4,g:33.9,l:13.0,f:5.1,t:20,v:"plate",b:"",
 it:[["wrap","slab",1],["boeuf","chunk",6],["tomate","dot",5],["fromage","chunk",3]],
 ing:["1 wrap complet 60 g", "Steak haché 5 % cru 130 g", "Pulpe de tomates 80 g", "Oignon 20 g", "Mozzarella 30 g", "Ail, origan, poivre"],
 st:["Fais revenir l'oignon et le steak émietté 5 minutes, ajoute la pulpe, l'ail et l'origan, puis laisse mijoter 8 minutes.", "Garnis le wrap de sauce et de mozzarella.", "Replie-le et passe-le 3 minutes à la poêle ou au four pour faire fondre le fromage."]},
{c:"fun",n:"Wrap crevettes à l'ail et au paprika",k:392,p:40.8,g:30.6,l:11.0,f:3.6,t:10,v:"plate",b:"",
 it:[["wrap","slab",1],["crev","chunk",6],["jaune","egg",1]],
 ing:["1 wrap complet 60 g", "Crevettes cuites décortiquées 120 g (déjà cuites)", "1 œuf", "Skyr 0 % 30 g", "Ail, paprika, poivre"],
 st:["Fais sauter les crevettes 2 minutes avec l'ail et le paprika, et cuis l'œuf au plat.", "Étale le skyr sur le wrap.", "Garnis de crevettes et d'œuf, puis roule."]},
{c:"fun",n:"Wrap dinde et pommes de terre rissolées",k:439,p:43,g:47.4,l:8.1,f:5.6,t:25,v:"plate",b:"",
 it:[["wrap","slab",1],["dinde","chunk",6],["pdt","dot",5]],
 ing:["1 wrap complet 60 g", "Dinde crue 130 g en lamelles", "Pommes de terre 100 g (crues)", "Skyr 0 % 40 g", "Huile d'olive 3 g", "Ail, paprika, poivre"],
 st:["Coupe les pommes de terre en petits dés et fais-les rissoler 12 minutes dans l'huile.", "Ajoute la dinde et le paprika, et cuis 6 minutes de plus.", "Étale le skyr sur le wrap, garnis et roule."]},
{c:"fun",n:"Wrap club poulet, jambon et fromage",k:406,p:45.0,g:33.0,l:9.2,f:4.5,t:15,v:"plate",b:"",
 it:[["wrap","slab",1],["poulet","chunk",5],["jambon","chunk",3],["fromage","chunk",3]],
 ing:["1 wrap complet 60 g","Poulet cru 100 g en lamelles","Jambon de dinde 40 g (déjà cuit)","Mozzarella 30 g","Tomate 60 g (crue)","Skyr 0 % 30 g","Moutarde 5 g"],
 st:["Fais dorer le poulet 5 minutes.", "Étale la moutarde et le skyr sur le wrap, garnis de poulet, de jambon, de tomate et de mozzarella.", "Roule serré et fais dorer 1 minute par côté."]},
/* AIR FRYER */
{c:"airfryer",n:"Aiguillettes de poulet croustillantes et frites de patate douce",k:560,p:57.7,g:60,l:8.8,f:7,t:30,v:"plate",b:"",
 it:[["poulet","chunk",7],["dore","long",8],["tomate","dot",3]],
 ing:["Aiguillettes de poulet 200 g (crues)", "Skyr 0 % 50 g", "Chapelure 25 g", "Patate douce 200 g (crue)", "Huile d'olive 5 g", "Paprika, ail en poudre, sel"],
 st:["Mélange le skyr avec le paprika, l'ail et le sel. Enrobe les aiguillettes, puis roule-les dans la chapelure.", "Coupe la patate douce en bâtonnets fins et mélange avec l'huile et du sel.", "Panier 1 : les frites, 200 °C, 20 minutes. Panier 2 : les aiguillettes en une seule couche, 190 °C, 12 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "À mi-cuisson, secoue les frites et retourne les aiguillettes. Coupe la plus épaisse : plus de rose au milieu."]},
{c:"airfryer",n:"Poulet tandoori au skyr, riz et haricots verts",k:479,p:56.1,g:45.8,l:6.5,f:5.1,t:30,v:"plate",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["vert","long",9]],
 ing:["Poulet cru 180 g en cubes", "Skyr 0 % 80 g", "Riz basmati 45 g cru", "Haricots verts 150 g (crus)", "Huile d'olive 3 g", "Épices tandoori, paprika, ail"],
 st:["Mélange le skyr avec les épices et l'ail, puis enrobe le poulet. Laisse mariner 15 minutes. Mets le riz à cuire à l'eau.", "Panier 1 : le poulet, 190 °C, 12 minutes. Panier 2 : les haricots verts avec l'huile, 200 °C, 8 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue le poulet à mi-cuisson, puis sers avec le riz."]},
{c:"airfryer",n:"Poulet paprika fumé, pommes de terre et poivrons",k:470,p:45.6,g:50,l:8.3,f:8,t:35,v:"plate",b:"",
 it:[["poulet","chunk",7],["pdt","chunk",9],["pr","slice",6],["pj","slice",4]],
 ing:["Poulet cru 170 g en cubes", "Pommes de terre 250 g (crues)", "Poivrons 150 g (crus)", "Huile d'olive 5 g", "Paprika fumé, ail, sel"],
 st:["Coupe les pommes de terre en cubes et mélange-les avec la moitié de l'huile. Coupe les poivrons en lanières.", "Mélange le poulet avec le reste de l'huile, le paprika fumé, l'ail et le sel.", "Panier 1 : les pommes de terre, 200 °C, 25 minutes. Panier 2 : le poulet et les poivrons, 190 °C, 15 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les deux paniers à mi-cuisson."]},
{c:"airfryer",n:"Poulet croustillant aux flocons d'avoine, patate douce et brocoli",k:586,p:58.1,g:51.6,l:14.7,f:10.9,t:35,v:"plate",b:"",
 it:[["poulet","chunk",7],["dore","long",6],["broc","dot",9]],
 ing:["Poulet cru 180 g en tranches fines", "1 œuf entier (55 g)", "Flocons d'avoine 25 g", "Patate douce 150 g (crue)", "Brocoli 150 g (cru)", "Huile d'olive 4 g", "Paprika, sel, poivre"],
 st:["Passe le poulet dans l'œuf battu, puis dans les flocons mixés grossièrement avec le paprika.", "Coupe la patate douce en cubes avec la moitié de l'huile. Mélange le brocoli avec le reste de l'huile.", "Panier 1 : la patate douce, 200 °C, 22 minutes. Panier 2 : le poulet et le brocoli, 190 °C, 12 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Retourne le poulet et secoue la patate douce à mi-cuisson."]},
{c:"airfryer",n:"Poulet teriyaki, brocoli et riz",k:499,p:49.4,g:55.4,l:6.8,f:6,t:30,v:"plate",b:"",
 it:[["riz","grain",30],["poulet","chunk",7],["broc","dot",9]],
 ing:["Poulet cru 170 g en cubes", "Sauce soja 15 g", "Miel 10 g", "Riz basmati 50 g cru", "Brocoli 200 g (cru)", "Huile d'olive 3 g", "Ail, paprika, poivre"],
 st:["Mélange la sauce soja, le miel et l'ail, puis enrobe le poulet 10 minutes. Mets le riz à cuire.", "Panier 1 : le poulet, 190 °C, 12 minutes. Panier 2 : le brocoli avec l'huile, 200 °C, 8 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue le poulet à mi-cuisson. Sers avec le riz."]},
{c:"airfryer",n:"Poulet moutarde-parmesan, pommes de terre et haricots verts",k:549,p:53.2,g:53.1,l:12.3,f:9.6,t:35,v:"plate",b:"",
 it:[["poulet","chunk",7],["pdt","chunk",8],["vert","long",9]],
 ing:["Poulet cru 170 g (blanc entier)", "Moutarde 15 g", "Parmesan 15 g", "Chapelure 15 g", "Pommes de terre 200 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 4 g"],
 st:["Étale la moutarde sur le poulet, puis recouvre-le du mélange parmesan et chapelure.", "Coupe les pommes de terre en quartiers avec l'huile.", "Panier 1 : les pommes de terre, 200 °C, 25 minutes. Panier 2 : le poulet et les haricots verts, 190 °C, 15 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les pommes de terre à mi-cuisson et vérifie que le poulet n'est plus rose."]},
{c:"airfryer",n:"Poulet tikka, semoule et carottes",k:496,p:54,g:49.9,l:6.8,f:8.3,t:30,v:"plate",b:"",
 it:[["poulet","chunk",7],["sem","grain",20],["carotte","long",8]],
 ing:["Poulet cru 170 g en cubes", "Skyr 0 % 70 g", "Semoule complète 45 g crue", "Carottes 200 g (crues)", "Huile d'olive 3 g", "Épices tikka, ail"],
 st:["Enrobe le poulet de skyr, d'épices et d'ail, 15 minutes. Coupe les carottes en bâtonnets avec l'huile.", "Panier 1 : le poulet, 190 °C, 12 minutes. Panier 2 : les carottes, 200 °C, 12 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les deux paniers à mi-cuisson. Sers avec la semoule préparée à l'eau chaude."]},
{c:"airfryer",n:"Dinde moutarde-miel, pommes de terre et carottes",k:500,p:47.8,g:62.9,l:5.9,f:9.7,t:35,v:"plate",b:"",
 it:[["dinde","chunk",7],["pdt","chunk",9],["carotte","long",6]],
 ing:["Dinde crue 170 g en cubes", "Moutarde 15 g", "Miel 10 g", "Pommes de terre 250 g (crues)", "Carottes 150 g (crues)", "Huile d'olive 3 g"],
 st:["Mélange la moutarde et le miel, puis enrobe la dinde.", "Coupe les pommes de terre et les carottes avec l'huile.", "Panier 1 : pommes de terre et carottes, 200 °C, 24 minutes. Panier 2 : la dinde, 190 °C, 12 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les deux paniers à mi-cuisson."]},
{c:"airfryer",n:"Dinde façon fajitas, poivrons-oignons et riz",k:520,p:53.8,g:57.8,l:6.9,f:6,t:30,v:"plate",b:"",
 it:[["dinde","chunk",7],["pr","slice",7],["pj","slice",5],["riz","grain",25]],
 ing:["Dinde crue 170 g en lanières", "Poivrons 200 g (crus)", "Oignon 80 g", "Riz basmati 50 g cru", "Skyr 0 % 60 g", "Huile d'olive 4 g", "Cumin, paprika, ail"],
 st:["Mélange la dinde avec les épices et l'ail. Coupe les poivrons et l'oignon en lanières avec l'huile. Mets le riz à cuire.", "Panier 1 : la dinde, 195 °C, 12 minutes. Panier 2 : poivrons et oignon, 195 °C, 12 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les deux paniers à mi-cuisson. Sers sur le riz avec le skyr en sauce fraîche."]},
{c:"airfryer",n:"Steak haché maison, frites de pommes de terre et haricots verts",k:490,p:43.7,g:52.4,l:12.1,f:10,t:30,v:"plate",b:"",
 it:[["boeuf","disc",1],["pdt","long",9],["vert","long",9]],
 ing:["Steak haché 5 % cru 170 g", "Oignon 30 g", "Pommes de terre 250 g (crues)", "Haricots verts 150 g (crus)", "Huile d'olive 3 g", "Sel, poivre, paprika"],
 st:["Mélange le steak haché avec l'oignon haché finement, le sel et le poivre, puis forme un steak épais.", "Coupe les pommes de terre en bâtonnets avec l'huile.", "Panier 1 : les frites, 200 °C, 20 minutes. Panier 2 : le steak et les haricots verts, 190 °C, 10 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Secoue les frites et retourne le steak à mi-cuisson. Le steak haché doit être cuit à cœur."]},
{c:"airfryer",n:"Boulettes de bœuf façon kefta, semoule et poivrons",k:498,p:49.6,g:44.2,l:12.3,f:6.2,t:30,v:"plate",b:"",
 it:[["boeuf","ball",6],["sem","grain",20],["pr","slice",6]],
 ing:["Bœuf haché 5 % cru 160 g", "Oignon 30 g", "Semoule complète 45 g crue", "Poivrons 150 g (crus)", "Skyr 0 % 80 g", "Huile d'olive 3 g", "Cumin, paprika, persil, ail"],
 st:["Mélange le bœuf avec l'oignon, le cumin, le paprika, le persil et l'ail, puis forme 8 boulettes. Coupe les poivrons avec l'huile.", "Panier 1 : les boulettes, 190 °C, 10 minutes. Panier 2 : les poivrons, 200 °C, 8 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Retourne les boulettes à mi-cuisson. Sers avec la semoule et le skyr en sauce."]},
{c:"airfryer",n:"Bavette, pommes de terre et brocoli",k:498,p:42.1,g:50.5,l:13.1,f:10.2,t:30,v:"plate",b:"",
 it:[["rouge","slab",1],["pdt","chunk",9],["broc","dot",9]],
 ing:["Bavette crue 150 g", "Pommes de terre 250 g (crues)", "Brocoli 200 g (cru)", "Huile d'olive 3 g", "Ail, poivre, sel"],
 st:["Coupe les pommes de terre en cubes avec l'huile. Sale et poivre la bavette, ajoute l'ail.", "Panier 1 : les pommes de terre, 200 °C, 20 minutes. Panier 2 : la bavette et le brocoli, 200 °C, 8 minutes pour une cuisson saignante à point. Active la synchronisation : les deux paniers finissent en même temps.", "Laisse reposer la viande 3 minutes, puis tranche-la."]},
{c:"airfryer",n:"Filet mignon de porc moutarde-miel, patate douce et haricots verts",k:473,p:42.2,g:55.9,l:9.2,f:11,t:35,v:"plate",b:"",
 it:[["jambon","slab",1],["dore","chunk",7],["vert","long",9]],
 ing:["Filet mignon de porc cru 170 g", "Moutarde 15 g", "Miel 10 g", "Patate douce 200 g (crue)", "Haricots verts 150 g (crus)", "Huile d'olive 3 g"],
 st:["Badigeonne le filet de moutarde et de miel. Coupe la patate douce en cubes avec l'huile.", "Panier 1 : la patate douce, 200 °C, 25 minutes. Panier 2 : le filet et les haricots verts, 180 °C, 15 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Retourne le filet à mi-cuisson. Laisse-le reposer 5 minutes, puis tranche : le centre ne doit jamais être cru."]},
{c:"airfryer",n:"Saumon miel-soja, brocoli et riz",k:541,p:38,g:49.9,l:19.4,f:5.9,t:25,v:"plate",b:"",
 it:[["crev","slab",1],["broc","dot",9],["riz","grain",25]],
 ing:["Saumon cru 140 g", "Sauce soja 15 g", "Miel 8 g", "Riz basmati 45 g cru", "Brocoli 200 g (cru)", "Ail, paprika, poivre"],
 st:["Mélange la sauce soja, le miel et l'ail, puis badigeonne le saumon. Mets le riz à cuire.", "Panier 1 : le saumon, 180 °C, 10 minutes. Panier 2 : le brocoli, 180 °C, 6 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Sers avec le riz."]},
{c:"airfryer",n:"Cabillaud croustillant chapelure-parmesan, pommes de terre et petits pois",k:608,p:52.7,g:73,l:9.9,f:11.3,t:30,v:"plate",b:"",
 it:[["cab","slab",1],["pdt","chunk",8],["pois","dot",10]],
 ing:["Cabillaud cru 200 g", "Chapelure 25 g", "Parmesan 10 g", "Moutarde 10 g", "Pommes de terre 250 g (crues)", "Petits pois 100 g (surgelés)", "Huile d'olive 4 g"],
 st:["Badigeonne le cabillaud de moutarde et recouvre-le de chapelure mélangée au parmesan. Coupe les pommes de terre en cubes avec l'huile.", "Panier 1 : les pommes de terre, 200 °C, 22 minutes. Panier 2 : le cabillaud, 190 °C, 10 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Fais chauffer les petits pois à l'eau et sers."]},
{c:"airfryer",n:"Crevettes ail-paprika, patate douce et courgettes",k:490,p:53.7,g:47,l:9.1,f:8.5,t:25,v:"plate",b:"",
 it:[["crev","chunk",8],["dore","chunk",7],["cour","slice",7]],
 ing:["Crevettes cuites décortiquées 200 g (déjà cuites)", "Patate douce 200 g (crue)", "Courgettes 250 g (crues)", "Skyr 0 % 50 g", "Huile d'olive 5 g", "Ail, paprika"],
 st:["Coupe la patate douce en cubes avec la moitié de l'huile. Mélange les courgettes en rondelles et les crevettes avec le reste de l'huile, l'ail et le paprika.", "Panier 1 : la patate douce, 200 °C, 18 minutes. Panier 2 : courgettes et crevettes, 200 °C, 6 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Sers avec le skyr."]},
{c:"airfryer",n:"Croquettes de thon et pommes de terre",k:549,p:57.9,g:60.5,l:7.9,f:6.6,t:35,v:"plate",b:"",
 it:[["thon","ball",6],["pdt","chunk",8],["salade","leaf",4]],
 ing:["Thon au naturel 150 g égoutté (boîte)", "Pommes de terre 250 g (crues)", "1 œuf entier (55 g)", "Chapelure 20 g", "Skyr 0 % 50 g", "Salade verte 50 g", "Persil, poivre"],
 st:["Cuis les pommes de terre à l'eau 15 minutes, écrase-les, puis mélange avec le thon émietté, l'œuf, le persil et le poivre.", "Forme 6 croquettes et roule-les dans la chapelure.", "Panier 1 : les croquettes, 190 °C, 12 minutes, en les retournant à mi-cuisson. Un seul panier suffit.", "Sers avec la salade et le skyr."]},
{c:"airfryer",n:"Croque-monsieur complet jambon-emmental et tomate",k:460,p:41.5,g:42.9,l:13,f:6.2,t:15,v:"plate",b:"#E8CF98",
 it:[["pain","slab",2],["jambon","chunk",5],["fromage","dot",6],["tomate","slice",4]],
 ing:["Pain de mie complet 80 g", "Jambon de dinde 80 g (déjà cuit)", "Emmental 25 g", "Tomate 100 g (crue)", "Skyr 0 % 100 g (à côté)", "Moutarde 5 g, poivre"],
 st:["Tartine le pain de moutarde, garnis de jambon, de tomate en rondelles et d'emmental, puis referme.", "Panier 1 : le croque-monsieur, 190 °C, 7 à 8 minutes, en le retournant à mi-cuisson. Un seul panier suffit.", "Sers avec le skyr."]},
{c:"airfryer",n:"Œufs cocotte jambon-épinards et pain complet",k:493,p:53,g:30.1,l:15.8,f:6.8,t:20,v:"dish",b:"#F2D274",
 it:[["jaune","egg",2],["jambon","chunk",4],["epi","leaf",5],["pain","slab",1]],
 ing:["2 œufs entiers (110 g)", "Jambon de dinde 120 g (déjà cuit)", "Épinards 150 g (crus)", "Skyr 0 % 80 g", "Pain complet 50 g", "Muscade, poivre"],
 st:["Fais tomber les épinards à la poêle 2 minutes, répartis-les dans deux ramequins avec le jambon coupé.", "Casse un œuf entier par ramequin, ajoute la muscade et le poivre.", "Panier 1 : les ramequins, 180 °C, 9 minutes. Panier 2 : le pain en tranches, 180 °C, 3 minutes. Active la synchronisation : les deux paniers finissent en même temps.", "Sers avec le pain et le skyr."]},
{c:"airfryer",n:"Boulettes de pois chiches et skyr, semoule et tomate",k:624,p:43.1,g:68.7,l:19.5,f:15.1,t:30,v:"plate",b:"",
 it:[["pc","ball",7],["sem","grain",20],["tomate","slice",4]],
 ing:["Pois chiches 180 g (conserve égouttés)", "Skyr 0 % 80 g", "2 œufs entiers (110 g)", "Oignon 40 g", "Semoule complète 40 g crue", "Tomate 100 g (crue)", "Huile d'olive 3 g", "Cumin, persil, ail"],
 st:["Écrase grossièrement les pois chiches, puis mélange avec l'œuf, l'oignon, les épices et un peu de skyr.", "Forme 8 boulettes et badigeonne d'huile.", "Panier 1 : les boulettes, 190 °C, 12 minutes, en les retournant à mi-cuisson. Un seul panier suffit.", "Sers avec la semoule, la tomate et le reste du skyr."]},
{c:"airfryer",n:"Pois chiches croustillants, skyr et fruits rouges",k:333,p:29.5,g:35.5,l:7.5,f:14.2,t:20,v:"bowl",b:"",
 it:[["pc","dot",10],["blanc","dot",8],["chr","dot",6]],
 ing:["Pois chiches 150 g (conserve égouttés)", "Huile d'olive 3 g", "Skyr 0 % 150 g", "Fruits rouges 80 g", "Paprika, sel"],
 st:["Égoutte et sèche bien les pois chiches, puis mélange avec l'huile, le paprika et le sel.", "Panier 1 : les pois chiches, 200 °C, 12 à 15 minutes, en secouant deux fois, jusqu'à ce qu'ils soient croustillants. Un seul panier suffit.", "Sers avec le skyr et les fruits rouges."]},
{c:"airfryer",n:"Pommes rôties, skyr et amandes",k:339,p:25.8,g:39,l:8.6,f:6.6,t:20,v:"bowl",b:"",
 it:[["rouge","dot",8],["blanc","dot",8],["dore","dot",5]],
 ing:["Pommes 200 g", "Skyr 0 % 200 g", "Amandes 15 g", "Miel 8 g"],
 st:["Coupe les pommes en quartiers.", "Panier 1 : les pommes, 180 °C, 10 à 12 minutes, jusqu'à ce qu'elles soient tendres. Un seul panier suffit.", "Sers tièdes avec le skyr, les amandes concassées et le miel."]},
{c:"poele",n:"Pâtes au canard, sauce tomate, poivrons et parmesan",k:539,p:48.3,g:62.3,l:8.9,f:6.2,t:25,v:"plate",b:"",
 it:[["pates","long",18],["boeuf","chunk",6],["tomate","dot",5],["pr","slice",4]],
 ing:["Aiguillettes de canard 150 g (crues)", "Pâtes 70 g (crues)", "Tomates concassées 150 g", "Poivrons 80 g (crus)", "Oignon 40 g", "Parmesan 10 g", "Huile d'olive 3 g", "Ail, basilic, poivre"],
 st:["Fais cuire les pâtes dans l'eau salée, puis égoutte-les en gardant un peu d'eau de cuisson.", "Fais dorer les aiguillettes dans l'huile 4 minutes. Sors-les.", "Fais revenir l'oignon, les poivrons en dés et l'ail 4 minutes. Ajoute les tomates et laisse mijoter 8 minutes.", "Remets le canard et les pâtes dans la sauce, ajoute un peu d'eau de cuisson, puis le basilic. Sers avec le parmesan."]},
{c:"poele",n:"Pâtes crémeuses au canard, moutarde-skyr et haricots verts",k:526,p:52.4,g:60.4,l:6.3,f:6.4,t:20,v:"plate",b:"",
 it:[["pates","long",18],["boeuf","chunk",6],["vert","long",9]],
 ing:["Aiguillettes de canard 150 g (crues)", "Pâtes 70 g (crues)", "Skyr 0 % 70 g", "Moutarde 10 g", "Haricots verts 100 g (crus)", "Oignon 30 g", "Huile d'olive 3 g", "Ail, poivre, ciboulette"],
 st:["Fais cuire les pâtes avec les haricots verts coupés en deux pendant les 6 dernières minutes. Égoutte en gardant un peu d'eau.", "Fais dorer les aiguillettes avec l'oignon émincé et l'ail dans l'huile 5 minutes.", "Baisse le feu, ajoute le skyr mélangé à la moutarde et 3 cuillères d'eau de cuisson. Ne fais pas bouillir.", "Ajoute les pâtes et les haricots verts, mélange et ajoute la ciboulette."]},
{c:"poele",n:"Canard laqué miel-soja, riz et brocoli",k:466,p:47.7,g:52.5,l:5.8,f:4.6,t:25,v:"plate",b:"",
 it:[["riz","grain",26],["boeuf","chunk",7],["broc","dot",9]],
 ing:["Aiguillettes de canard 170 g (crues)", "Sauce soja 12 g", "Miel 8 g", "Riz basmati 50 g cru", "Brocoli 150 g (cru)", "Huile d'olive 3 g", "Ail, poivre"],
 st:["Mélange la sauce soja, le miel et l'ail, puis enrobe les aiguillettes 10 minutes.", "Fais cuire le riz à l'eau. Cuis le brocoli à la vapeur ou à l'eau 5 minutes.", "Fais dorer le canard dans l'huile 4 minutes, puis verse la marinade et laisse laquer 1 minute.", "Sers sur le riz avec le brocoli."]},
{c:"poele",n:"Wok de canard, poivrons et nouilles de riz",k:458,p:46.4,g:50.1,l:5.8,f:6.1,t:20,v:"plate",b:"",
 it:[["dore","long",14],["boeuf","chunk",7],["pr","slice",6],["pj","slice",4]],
 ing:["Aiguillettes de canard 170 g (crues)", "Poivrons 120 g (crus)", "Oignon 40 g", "Brocoli 100 g (cru)", "Nouilles de riz 45 g (crues)", "Sauce soja 12 g", "Huile d'olive 3 g", "Ail, poivre"],
 st:["Fais cuire les nouilles de riz selon le paquet, puis égoutte-les.", "Fais saisir les aiguillettes à feu vif dans l'huile 3 minutes. Sors-les.", "Ajoute l'oignon, les poivrons en lanières, le brocoli en petits bouquets et l'ail. Fais sauter 5 minutes.", "Remets le canard et les nouilles, ajoute la sauce soja et mélange 1 minute."]},
{c:"airfryer",n:"Aiguillettes de canard à l'air fryer, patate douce et brocoli",k:422,p:47.4,g:40.9,l:6.6,f:9.0,t:30,v:"plate",b:"",
 it:[["dore","long",8],["boeuf","chunk",7],["broc","dot",9]],
 ing:["Aiguillettes de canard 180 g (crues)", "Patate douce 170 g (crue)", "Brocoli 150 g (cru)", "Huile d'olive 4 g", "Paprika, ail en poudre, sel, poivre"],
 st:["Coupe la patate douce en bâtonnets, mélange avec la moitié de l'huile et du sel. Lance 12 minutes à 200 °C en secouant à mi-cuisson.", "Enrobe les aiguillettes avec le reste de l'huile, le paprika et l'ail. Ajoute-les dans le panier avec le brocoli.", "Cuis 10 à 12 minutes en retournant à mi-cuisson, jusqu'à ce que le canard soit bien doré.", "Avec un air fryer à deux paniers : panier 1 pour la patate douce, panier 2 pour le canard et le brocoli, puis active la synchronisation."]},
{c:"airfryer",n:"Brochettes de canard, poivrons-oignons et semoule",k:466,p:53.2,g:45.8,l:6.3,f:5.8,t:30,v:"plate",b:"",
 it:[["sem","grain",24],["boeuf","chunk",6],["pr","slice",6],["pj","slice",4]],
 ing:["Aiguillettes de canard 170 g (crues)", "Poivrons 120 g (crus)", "Oignon 50 g", "Courgette 80 g (crue)", "Semoule complète 45 g crue", "Skyr 0 % 60 g", "Huile d'olive 3 g", "Cumin, paprika, ail, sel"],
 st:["Mélange le canard avec l'huile, le cumin, le paprika et l'ail. Laisse mariner 10 minutes.", "Enfile sur des piques en alternant canard, poivrons, oignon et courgette en gros morceaux.", "Cuis 12 à 14 minutes à 190 °C en retournant à mi-cuisson.", "Prépare la semoule à l'eau chaude. Mélange le skyr avec du sel pour la sauce, puis sers."]},
{c:"mijote",n:"Curry de canard, lentilles corail et épinards",k:420,p:56.3,g:28.9,l:5.9,f:8.0,t:30,v:"plate",b:"",
 it:[["lent","grain",30],["boeuf","chunk",6],["epi","leaf",6]],
 ing:["Aiguillettes de canard 160 g (crues)", "Lentilles corail 40 g (crues)", "Épinards 100 g (crus)", "Oignon 40 g", "Tomates concassées 80 g", "Skyr 0 % 60 g", "Huile d'olive 3 g", "Curry, cumin, ail, sel"],
 st:["Fais revenir l'oignon émincé dans l'huile 3 minutes, avec l'ail, le curry et le cumin.", "Ajoute les lentilles corail, les tomates et 200 ml d'eau. Laisse cuire 12 minutes à feu doux.", "Ajoute les aiguillettes coupées en morceaux et cuis 6 minutes. Ajoute les épinards et laisse-les tomber 2 minutes.", "Hors du feu, ajoute le skyr, mélange et rectifie le sel."]},
{c:"dessert",n:"Pommes poêlées au miel et flocons",k:250,p:3.5,g:54.3,l:1.9,f:8.0,t:15,v:"pan",b:"#F0E4C8",
 it:[["pj","slice",6],["sem","grain",14]],
 ing:["Pommes 250 g", "Miel 15 g", "Flocons d'avoine 20 g"],
 st:["Coupe les pommes en dés, sans les éplucher.", "Fais-les cuire 8 minutes à feu moyen dans une poêle antiadhésive, sans matière grasse, avec 2 cuillères à soupe d'eau.", "Ajoute les flocons et le miel, mélange 2 minutes et sers chaud."]},
{c:"dessert",n:"Bananes poêlées au miel",k:239,p:2.3,g:57.4,l:0.6,f:5.2,t:10,v:"pan",b:"#F8EBC8",
 it:[["jaune","slice",8],["dore","dot",5]],
 ing:["Bananes 200 g (pelées)", "Miel 20 g"],
 st:["Coupe les bananes en rondelles épaisses.", "Fais-les dorer dans une poêle antiadhésive, sans matière grasse, 2 minutes de chaque côté.", "Ajoute le miel et laisse caraméliser 1 minute."]},
{c:"dessert",n:"Galettes de riz, confiture et banane",k:280,p:3.6,g:63.1,l:1.1,f:3.8,t:5,v:"plate",b:"#F3E4C4",
 it:[["pc","disc",3],["jaune","slice",4],["rouge","dot",3]],
 ing:["Galettes de riz soufflé 30 g (3 galettes)", "Confiture 30 g", "Banane 100 g (pelée)"],
 st:["Étale la confiture sur les galettes.", "Ajoute la banane en rondelles."]},
{c:"dessert",n:"Compote, flocons d'avoine et miel",k:241,p:4.7,g:49.3,l:2.3,f:6.0,t:3,v:"bowl",b:"#F4EAD2",
 it:[["pj","chunk",6],["sem","grain",14]],
 ing:["Compote de pommes sans sucre ajouté 200 g", "Flocons d'avoine 30 g", "Miel 15 g"],
 st:["Mets la compote dans un bol.", "Ajoute les flocons et le miel, mélange et laisse gonfler 2 minutes."]},
{c:"dessert",n:"Salade de fruits banane, raisin et pomme",k:240,p:2.1,g:58.7,l:0.7,f:5.9,t:5,v:"bowl",b:"#F6ECD0",
 it:[["jaune","slice",5],["chr","dot",8],["pj","slice",4]],
 ing:["Banane 100 g (pelée)", "Raisin 100 g", "Pomme 100 g", "Miel 10 g"],
 st:["Coupe la banane et la pomme en dés, coupe les grains de raisin en deux.", "Mélange avec le miel dans un bol."]},
{c:"dessert",n:"Smoothie banane, fraises et jus de pomme",k:234,p:2.5,g:53.2,l:0.9,f:6.2,t:3,v:"bowl",b:"#F6DDE0",
 it:[["jaune","ball",3],["rouge","dot",6]],
 ing:["Banane 150 g (pelée)", "Fraises surgelées 100 g", "Jus de pomme 150 ml"],
 st:["Mets tout dans un blender.", "Mixe 1 minute jusqu'à obtenir une texture lisse."]},
{c:"dessert",n:"Porridge à l'eau, banane et miel",k:321,p:7.9,g:62.8,l:3.8,f:7.6,t:5,v:"bowl",b:"#F3E8CC",
 it:[["sem","grain",20],["jaune","slice",4]],
 ing:["Flocons d'avoine 50 g", "Eau 150 ml", "Banane 100 g (pelée)", "Miel 15 g"],
 st:["Chauffe les flocons et l'eau 3 minutes à la casserole ou au micro-ondes, en remuant.", "Ajoute la banane en rondelles et le miel."]},
{c:"dessert",n:"Poires au micro-ondes et miel",k:188,p:1.0,g:44.8,l:0.2,f:7.8,t:6,v:"bowl",b:"#F2E6C6",
 it:[["dore","slice",6]],
 ing:["Poires 250 g", "Miel 15 g"],
 st:["Coupe les poires en quartiers sans les éplucher.", "Mets-les dans un bol couvert et cuis 4 minutes au micro-ondes.", "Ajoute le miel et mélange."]},
{c:"dessert",n:"Tartines de baguette, confiture et banane",k:353,p:7.5,g:77.7,l:1.0,f:4.7,t:5,v:"plate",b:"#F1E0BC",
 it:[["pc","slab",3],["rouge","dot",3],["jaune","slice",4]],
 ing:["Baguette 70 g", "Confiture 30 g", "Banane 100 g (pelée)"],
 st:["Coupe la baguette en tranches et fais-les griller.", "Étale la confiture, puis ajoute la banane en rondelles."]},
{c:"dessert",n:"Semoule sucrée au miel et raisins secs",k:281,p:6.9,g:61.3,l:1.0,f:3.0,t:5,v:"bowl",b:"#F4E6C4",
 it:[["sem","grain",24],["chr","dot",4]],
 ing:["Semoule 50 g crue", "Eau bouillante 70 ml", "Raisins secs 20 g", "Miel 15 g"],
 st:["Mets la semoule dans un bol et verse l'eau bouillante. Couvre 3 minutes.", "Égrène à la fourchette, puis ajoute les raisins secs et le miel."]},
{c:"dessert",n:"Compote de poires maison",k:211,p:1.2,g:49.0,l:0.3,f:9.3,t:15,v:"bowl",b:"#F2E4BE",
 it:[["dore","chunk",6]],
 ing:["Poires 300 g", "Sucre 10 g", "Eau 3 cuillères à soupe"],
 st:["Coupe les poires en dés sans les éplucher.", "Mets-les dans une casserole avec le sucre et l'eau. Couvre et cuis 10 minutes à feu doux.", "Écrase à la fourchette. Mange tiède ou froid."]},
{c:"dessert",n:"Bol de riz soufflé, lait de riz et banane",k:335,p:4.1,g:72.9,l:2.7,f:3.8,t:3,v:"bowl",b:"#F6EFDC",
 it:[["cab","dot",14],["jaune","slice",4]],
 ing:["Riz soufflé nature 40 g", "Lait de riz 200 ml", "Banane 100 g (pelée)"],
 st:["Mets le riz soufflé dans un bol.", "Verse le lait de riz et ajoute la banane en rondelles."]},
{c:"dessert",n:"Fruits rouges tièdes au miel et galettes de riz",k:244,p:4.0,g:53.0,l:1.4,f:6.9,t:5,v:"bowl",b:"#F3DCDD",
 it:[["rouge","dot",12],["pc","disc",2]],
 ing:["Fruits rouges surgelés 150 g", "Miel 20 g", "Galettes de riz soufflé 30 g (3 galettes)"],
 st:["Mets les fruits rouges dans un bol et chauffe-les 2 minutes au micro-ondes.", "Ajoute le miel et mélange.", "Mange avec les galettes de riz."]},
{c:"dessert",n:"Ananas poêlé au miel",k:171,p:1.3,g:44.8,l:0.2,f:3.5,t:8,v:"pan",b:"#F8EBB8",
 it:[["jaune","chunk",6]],
 ing:["Ananas 250 g (frais, ou en boîte au naturel et égoutté)", "Miel 15 g"],
 st:["Coupe l'ananas en morceaux.", "Fais-les dorer 4 minutes dans une poêle antiadhésive, sans matière grasse.", "Ajoute le miel et laisse caraméliser 1 minute."]},
{c:"dessert",n:"Smoothie mangue, banane et jus de pomme",k:243,p:2.6,g:58.1,l:1.1,f:5.7,t:3,v:"bowl",b:"#F8E3B0",
 it:[["dore","ball",3],["jaune","slice",3]],
 ing:["Mangue surgelée 150 g", "Banane 120 g (pelée)", "Jus de pomme 100 ml"],
 st:["Mets tout dans un blender.", "Mixe 1 minute jusqu'à obtenir une texture lisse."]},
{c:"dessert",n:"Smoothie banane et framboises",k:216,p:2.9,g:51.0,l:1.1,f:10.4,t:3,v:"bowl",b:"#F6DDE2",
 it:[["jaune","ball",3],["rouge","dot",6]],
 ing:["Banane 150 g (pelée)", "Framboises surgelées 100 g", "Miel 10 g", "Eau 100 ml"],
 st:["Mets tout dans un blender.", "Mixe 1 minute jusqu'à obtenir une texture lisse."]},
{c:"dessert",n:"Compote de pomme et banane au miel",k:239,p:1.7,g:56.8,l:0.7,f:7.4,t:12,v:"bowl",b:"#F3E6C2",
 it:[["pj","chunk",6],["jaune","slice",3]],
 ing:["Pommes 200 g", "Banane 100 g (pelée)", "Miel 15 g", "Eau 2 cuillères à soupe"],
 st:["Coupe les pommes en dés sans les éplucher.", "Cuis-les 8 minutes à feu doux dans une casserole couverte avec l'eau.", "Ajoute la banane en morceaux et écrase le tout à la fourchette.", "Ajoute le miel. Mange tiède ou froid."]},
{c:"dessert",n:"Poêlée pomme, banane et framboises au miel",k:254,p:2.6,g:60.4,l:1.2,f:11.4,t:10,v:"pan",b:"#F6E2CC",
 it:[["pj","slice",5],["jaune","slice",4],["rouge","dot",6]],
 ing:["Pomme 150 g", "Banane 100 g (pelée)", "Framboises surgelées 80 g", "Miel 15 g"],
 st:["Coupe la pomme en dés. Fais-la cuire 5 minutes dans une poêle antiadhésive, sans matière grasse, avec 2 cuillères à soupe d'eau.", "Ajoute la banane en rondelles et cuis 2 minutes.", "Ajoute les framboises et le miel, mélange 1 minute et sers chaud."]}
];
R.forEach((r,i)=>{r.i=i+1});
/* v291 : doublons retirés (les numéros des autres recettes ne changent pas) */
const RMN=new Set(["Wrap de steak haché et oignon", "Galettes de riz, skyr et fruits rouges", "Salade de haricots blancs, thon et oignon rouge", "Burrito bowl poulet, riz et haricots rouges", "Chili de dinde aux haricots rouges", "Riz sauté au blanc de poulet, œuf et petits pois", "Pâtes à la dinde et aux épinards", "Pâtes complètes, dinde et haricots verts", "Poulet citron, riz et carottes", "Poulet pimenté, poivrons et riz", "Poêlée de dinde, haricots verts et pommes de terre", "Saumon, patate douce et épinards au four", "Maquereau, pommes de terre et haricots verts au four", "Saumon, riz et épinards au citron", "Saumon au four, pommes de terre vapeur et citron", "Taboulé de semoule, thon, pois chiches et œuf dur", "Salade de riz, thon, œuf et concombre", "Salade thon, œuf et haricots verts", "Bol de poulet, riz et pois chiches", "Salade de riz au poulet, maïs et tomate", "Wrap poulet curry et oignon", "Wrap poulet, soja et gingembre", "Wrap poulet miel et moutarde", "Wrap crevettes à l'ail et au paprika", "Wrap œufs brouillés et jambon de dinde", "Gratin de dinde, courgettes et pâtes complètes", "Poulet au four, courgettes, pommes de terre et petits pois", "Dinde au four, haricots verts et patate douce", "Pot-au-feu léger à la dinde", "Pot-au-feu express de dinde", "Ratatouille au poulet", "Dinde aux lentilles corail et tomate", "Poulet au curry, courgettes et riz", "Cabillaud au four, patate douce et brocoli", "Cabillaud, haricots verts et tomates au four", "Cabillaud à la tomate, riz et courgette", "Compote de pomme et banane au miel", "Sauce citron-ail-persil", "Sauce soja-gingembre-citron"]);const RMI=R.filter(r=>RMN.has(r.n)).map(r=>r.i);for(let j=R.length-1;j>=0;j--)if(RMN.has(R[j].n))R.splice(j,1);
R.forEach(r=>{const d=STX[r.n];if(d){r.st=d.st;r.tip=d.tip}});

const PROF={h:{p:170,l:55,pal:[{k:1800,g:157},{k:1900,g:182},{k:2000,g:207},{k:2100,g:232},{k:2200,g:257},{k:2300,g:282},{k:2400,g:307}]},f:{p:120,l:45,pal:[{k:1400,g:129},{k:1500,g:154},{k:1600,g:179},{k:1700,g:204},{k:1800,g:229},{k:1900,g:254},{k:2000,g:279}]}};
let SEX=(()=>{try{return JSON.parse(localStorage.getItem('cp-sexe')||'"h"')==='f'?'f':'h'}catch(e){return 'h'}})();
const PALIERS=PROF[SEX].pal.map(x=>Object.assign({},x));
const PAL_START=[['2026-11-16',0],['2026-11-23',1],['2026-11-30',2],['2026-12-07',3],['2026-12-14',4],['2026-12-21',5],['2027-01-11',6]];
let PALAUTO=true;
const PROF0=JSON.parse(JSON.stringify(PROF));
let PU=(()=>{try{return JSON.parse(localStorage.getItem('cp-pu')||'null')}catch(e){return null}})();
const PU_ACT={sed:1.2,leg:1.375,act:1.55,spo:1.725},PU_ACTL={sed:'Sédentaire (peu de sport)',leg:'Légèrement actif (1 à 3 séances)',act:'Actif (3 à 5 séances)',spo:'Très actif (6 séances ou plus)'},PU_GL={perte:'Perdre du gras',maintien:'Maintenir mon poids',muscle:'Prendre du muscle'};
function puCalc(u){
  const bmr=10*u.w+6.25*u.h-5*u.age+(u.sex==='f'?-161:5),tdee=bmr*(PU_ACT[u.act]||1.55);
  const st=u.goal==='perte'?tdee-500:u.goal==='muscle'?tdee+100:tdee-150,r50=x=>Math.round(x/50)*50;
  const p=Math.round(u.w*(u.goal==='perte'?2.2:2)/5)*5,l=Math.max(35,Math.round(u.w*0.8/5)*5);
  const pal=[0,1,2,3].map(i=>{const k=r50(st+100*i);return{k,g:Math.max(60,Math.round((k-4*p-9*l)/4))}});
  const f=Math.min(30,Math.max(22,Math.round(14*pal[1].k/1000)));
  return{bmr:Math.round(bmr),tdee:Math.round(tdee),pal,p,l,f,pi:u.goal==='maintien'?1:0};
}
function puApplyData(u){const c=puCalc(u);PROF[u.sex]={p:c.p,l:c.l,f:c.f,pal:c.pal};SEX=u.sex;PALIERS.splice(0,PALIERS.length,...c.pal.map(x=>Object.assign({},x)));return c}
if(PU&&PU.on){try{puApplyData(PU)}catch(e){PU=null}}
function autoPal(){const t=today();let k=0;PAL_START.forEach(([d,i])=>{if(t>=d)k=i});return k}
function nextPal(){const t=today();return PAL_START.find(([d])=>d>t)||null}

function rng(seed){let a=(seed*2654435761)>>>0;return function(){a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}


function food(ck,shape,x,y,rnd,f,des,st){
  const col=COL[ck],rot=f(rnd()*360);
  const T='<g transform="translate('+f(x)+' '+f(y)+') rotate('+rot+')">';
  const hl='rgba(255,255,255,.4)',k=.85+rnd()*.5;
  switch(ck){
    case 'poulet':case 'dinde':case 'dindeh':
      return T+'<g transform="scale('+f(k)+')"><path d="M-11,-5 q5,-7 14,-3 q8,3 6,10 q-3,7 -12,6 q-9,-1 -8,-13z" fill="'+col+'"'+st+'/><path d="M-6,-3 l9,6 M-2,-6 l9,6" stroke="rgba(140,80,30,.5)" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="-3" cy="-4" rx="5" ry="1.8" fill="'+hl+'"/></g></g>';
    case 'boeuf':
      if(des)return T+'<circle r="5" fill="#6B3E2A"'+st+'/><circle cx="-2" cy="-2" r="1.6" fill="'+hl+'"/></g>';
      return T+'<circle cx="-5" cy="-2" r="4.6" fill="'+col+'"'+st+'/><circle cx="4" cy="-3" r="4" fill="'+col+'"'+st+'/><circle cx="1" cy="4" r="4.4" fill="'+col+'"'+st+'/><circle cx="-6" cy="-3.5" r="1.4" fill="'+hl+'"/></g>';
    case 'pois':
      return T+'<circle r="5.6" fill="'+col+'"'+st+'/><circle cx="-1.8" cy="-2" r="1.8" fill="rgba(255,255,255,.55)"/></g>';
    case 'carotte':
      return T+'<circle r="9" fill="'+col+'"'+st+'/><circle r="5.4" fill="rgba(255,255,255,.22)"/><circle r="1.6" fill="rgba(160,70,0,.35)"/></g>';
    case 'pdt':
      return T+'<rect x="-9" y="-9" width="18" height="18" rx="4" fill="'+col+'"'+st+'/><rect x="-9" y="-9" width="18" height="7" rx="3.5" fill="rgba(255,255,255,.35)"/><circle cx="3" cy="3" r="1" fill="rgba(160,110,20,.5)"/><circle cx="-4" cy="4" r="1" fill="rgba(160,110,20,.5)"/></g>';
    case 'vert':
      if(shape==='dot')return T+'<circle r="5" fill="'+col+'"'+st+'/></g>';
      return T+'<path d="M-15,2 q7,-8 15,-1 t15,-2" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="6.5" stroke-linecap="round"/><path d="M-15,2 q7,-8 15,-1 t15,-2" fill="none" stroke="'+col+'" stroke-width="5.5" stroke-linecap="round"/><path d="M-12,0 q6,-6 12,-1" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6" stroke-linecap="round"/></g>';
    case 'epi':
      return T+'<g transform="scale('+f(k)+')"><path d="M-13,0 q6,-10 13,-9 q7,1 13,9 q-6,9 -13,9 q-7,0 -13,-9z" fill="'+col+'"'+st+'/><path d="M-10,0 H10 M-3,0 l4,-4 M3,0 l4,4" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linecap="round" fill="none"/></g></g>';
    case 'tomate':
      if(shape==='slice')return T+'<circle r="10.5" fill="'+col+'"'+st+'/><circle r="7" fill="rgba(255,150,120,.5)"/><circle cx="-3" cy="-2" r="1.3" fill="#FFE9A8"/><circle cx="3" cy="-1" r="1.3" fill="#FFE9A8"/><circle cx="0" cy="3" r="1.3" fill="#FFE9A8"/></g>';
      return T+'<circle r="7" fill="'+col+'"'+st+'/><circle cx="-2.2" cy="-2.6" r="2" fill="rgba(255,255,255,.5)"/><path d="M-3,-6.2 l3,2 l3,-2" stroke="#2E7D32" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>';
    case 'pr':case 'pj':
      if(ck==='pj'&&shape==='dot'&&!des)return T+'<circle r="3.4" fill="'+col+'"'+st+'/><circle cx="-1" cy="-1" r="1" fill="'+hl+'"/></g>';
      if(ck==='pj'&&des)return T+'<circle r="10" fill="#F6E3A1"'+st+'/><circle r="6.4" fill="#FBEFC3"/><circle r="1.4" fill="rgba(120,80,0,.35)"/></g>';
      return T+'<path d="M-13,3 q7,-12 13,-4 t13,2" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="8" stroke-linecap="round"/><path d="M-13,3 q7,-12 13,-4 t13,2" fill="none" stroke="'+col+'" stroke-width="7" stroke-linecap="round"/><path d="M-10,0 q5,-8 10,-3" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.8" stroke-linecap="round"/></g>';
    case 'cour':
      return T+'<circle r="10.5" fill="#6FA03C"'+st+'/><circle r="8" fill="'+col+'"/><circle cx="-2" cy="-1" r="1" fill="#F5F1C8"/><circle cx="2.5" cy="1.5" r="1" fill="#F5F1C8"/><circle cx="0" cy="-4" r="1" fill="#F5F1C8"/></g>';
    case 'broc':case 'chf':
      return T+'<rect x="-1.6" y="2" width="3.2" height="7" rx="1.4" fill="'+(ck==='broc'?'#9CC66B':'#E8DFC2')+'"/><circle cx="-5" cy="-1" r="5.6" fill="'+col+'"'+st+'/><circle cx="5" cy="-2" r="5.6" fill="'+col+'"'+st+'/><circle cx="0" cy="-6" r="5.8" fill="'+col+'"'+st+'/><circle cx="-2" cy="-7.4" r="1.8" fill="'+hl+'"/></g>';
    case 'chou':case 'chr':
      return T+'<path d="M-13,0 q4,-9 9,-3 t9,3 t9,-3" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="6" stroke-linecap="round"/><path d="M-13,0 q4,-9 9,-3 t9,3 t9,-3" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/><path d="M-10,-1 q3,-5 6,-2" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.3" stroke-linecap="round"/></g>';
    case 'aub':
      return T+'<rect x="-8" y="-8" width="16" height="16" rx="3.5" fill="'+col+'"'+st+'/><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#F1E6BE"/><circle cx="-1" cy="0" r="1" fill="rgba(90,70,20,.5)"/></g>';
    case 'conc':
      return T+'<circle r="10" fill="#6FA03C"'+st+'/><circle r="8" fill="'+col+'"/><circle r="5" fill="rgba(255,255,255,.35)"/><circle cx="-1.5" cy="-1" r=".9" fill="#F5F1C8"/><circle cx="2" cy="1" r=".9" fill="#F5F1C8"/></g>';
    case 'pates':
      return T+'<path d="M-12,2 q3,-9 6,-2 t6,-2 t6,-2 t6,3" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="7" stroke-linecap="round"/><path d="M-12,2 q3,-9 6,-2 t6,-2 t6,-2 t6,3" fill="none" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/><path d="M-9,-1 l2,-2 M-3,-2 l2,-2 M3,-3 l2,-2" stroke="rgba(160,110,20,.45)" stroke-width="1.3" stroke-linecap="round"/></g>';
    case 'thon':
      return T+'<path d="M-9,-3 l7,-5 l8,3 l4,7 l-6,5 l-9,-2z" fill="'+col+'"'+st+'/><path d="M-5,-2 l8,3 M-2,-5 l5,6" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/></g>';
    case 'crev':
      if(shape==='slab')return null;
      return T+'<path d="M-9,6 q-10,-14 4,-16 q14,0 12,14" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="8" stroke-linecap="round"/><path d="M-9,6 q-10,-14 4,-16 q14,0 12,14" fill="none" stroke="'+col+'" stroke-width="7" stroke-linecap="round"/><path d="M-8,0 q3,-7 9,-7" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.6" stroke-linecap="round"/><path d="M7,7 l5,3 l-1,-6z" fill="#E87550"/></g>';
    case 'jambon':
      return T+'<rect x="-10" y="-7" width="20" height="14" rx="6" fill="'+col+'"'+st+'/><path d="M-6,-1 q6,-5 12,0" stroke="rgba(255,255,255,.5)" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>';
    case 'fromage':
      return T+'<path d="M-9,-3 q4,-7 11,-3 q8,2 5,8 q-4,6 -12,3 q-6,-2 -4,-8z" fill="'+col+'"'+st+'/><ellipse cx="-2" cy="-3" rx="4" ry="1.6" fill="rgba(255,255,255,.5)"/></g>';
    case 'pc':
      return T+'<circle r="5.4" fill="'+col+'"'+st+'/><circle cx="-1.6" cy="-1.8" r="1.7" fill="'+hl+'"/></g>';
    case 'rouge':
      if(des)return T+'<circle r="6" fill="#D93A5B"'+st+'/><circle cx="-2" cy="-2" r="1.2" fill="rgba(255,255,255,.55)"/><circle cx="2" cy="-1" r="1.2" fill="rgba(255,255,255,.4)"/><circle cx="0" cy="2.4" r="1.2" fill="rgba(255,255,255,.4)"/></g>';
      return T+'<ellipse rx="6.4" ry="4" fill="'+col+'"'+st+'/><ellipse cx="-1.6" cy="-1.4" rx="3" ry="1.1" fill="'+hl+'"/></g>';
    case 'lent':
      return T+'<circle r="3.6" fill="'+col+'"'+st+'/></g>';
    case 'poireau':
      return T+'<circle r="7" fill="'+col+'"'+st+'/><circle r="3.6" fill="rgba(255,255,255,.55)"/></g>';
    case 'sem':
      return T+'<circle cx="-2" r="1.9" fill="'+col+'"/><circle cx="2.4" cy="1.4" r="1.9" fill="'+col+'"/><circle cx="1" cy="-2.2" r="1.7" fill="'+col+'"/></g>';
    case 'blanc':
      if(des)return T+'<circle r="9" fill="'+col+'"'+st+'/><circle cx="-2.4" cy="-2.6" r="3" fill="rgba(255,255,255,.9)"/></g>';
      return null;
    case 'riz':
      return T+'<ellipse rx="6.4" ry="2.7" fill="'+col+'"'+st+'/><ellipse cx="-1" cy="-.8" rx="3.2" ry=".9" fill="rgba(255,255,255,.8)"/></g>';
  }
  return null;
}

const CATC={poele:'#2F6FED',mijote:'#D32F3F',four:'#7A3FE0',froid:'#2F9BD1',fun:'#4B3FC9',dessert:'#9B5DE5',collation:'#1F5FA8',sauce:'#B07A00',raclette:'#C99A06'};
function art(r){
  const rnd=rng(r.i*7919+11), cx=200, cy=150;
  const f=x=>x.toFixed(1);
  const id='a'+r.i;
  let s='<defs>'+
   '<radialGradient id="'+id+'b" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></radialGradient>'+
   '<pattern id="'+id+'p" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="22" height="44" fill="'+(CATC[r.c]||'#E9A23B')+'" opacity=".17"/><rect width="44" height="22" fill="'+(CATC[r.c]||'#E9A23B')+'" opacity=".17"/></pattern>'+
   '<radialGradient id="'+id+'m" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#68726F"/><stop offset="1" stop-color="#1B201F"/></radialGradient>'+
   '<radialGradient id="'+id+'s" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#E4EAEC"/><stop offset="1" stop-color="#8E9A9E"/></radialGradient>'+
   '<radialGradient id="'+id+'i" cx="50%" cy="38%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient>'+
   '<filter id="'+id+'f" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="1.2" dy="2.6" stdDeviation="1.7" flood-color="#000" flood-opacity=".34"/></filter></defs>';
  const cc=CATC[r.c]||'#2F6FED';
  s+='<defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="'+cc+'" stop-opacity=".28"/></linearGradient><linearGradient id="'+id+'w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46547F"/><stop offset="1" stop-color="#1B2342"/></linearGradient><radialGradient id="'+id+'h" cx="30%" cy="18%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
   '<rect width="400" height="300" style="fill:var(--c-'+r.c+')"/><rect width="400" height="300" fill="url(#'+id+'g)"/>';
  for(let q=0;q<5;q++){s+='<circle cx="'+f(rnd()*400)+'" cy="'+f(rnd()*300)+'" r="'+f(26+rnd()*50)+'" fill="#fff" opacity="'+f(.12+rnd()*.12)+'"/>'}
  s+='<g transform="rotate(-3 200 150)"><rect x="24" y="22" width="358" height="268" rx="30" fill="#000" opacity=".14"/><rect x="20" y="12" width="358" height="268" rx="30" fill="url(#'+id+'w)"/><rect x="20" y="12" width="358" height="268" rx="30" fill="url(#'+id+'h)"/>';
  for(let q=0;q<7;q++){const yy=30+q*36+rnd()*10;s+='<path d="M34 '+f(yy)+' q160 '+f(-6+rnd()*12)+' 330 '+f(-4+rnd()*8)+'" stroke="#fff" stroke-opacity=".07" stroke-width="2" fill="none"/>'}
  s+='</g>';
  let Rc=84;
  const soft=(R,dx,dy)=>'<circle cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" r="'+(R+8)+'" fill="#000" opacity=".05"/><circle cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" r="'+(R+4)+'" fill="#000" opacity=".08"/><circle cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" r="'+R+'" fill="#000" opacity=".16"/>';
  const cutlery='<g transform="translate(30 66) rotate(-6)"><rect x="9" y="44" width="9" height="150" rx="4.5" fill="url(#'+id+'s)"/><rect x="0" y="0" width="27" height="54" rx="9" fill="url(#'+id+'s)"/><rect x="5" y="-12" width="4" height="30" rx="2" fill="url(#'+id+'s)"/><rect x="11.5" y="-14" width="4" height="32" rx="2" fill="url(#'+id+'s)"/><rect x="18" y="-12" width="4" height="30" rx="2" fill="url(#'+id+'s)"/></g><g transform="translate(352 60) rotate(5)"><rect x="6" y="60" width="10" height="140" rx="5" fill="url(#'+id+'s)"/><path d="M8 0 q22 14 14 66 h-14z" fill="url(#'+id+'s)"/></g>';
  if(r.v==='pan'||r.v==='pot'){
    const big=r.v==='pot';
    s+=cutlery+soft(120,6,10)+'<circle cx="'+cx+'" cy="'+cy+'" r="120" style="fill:var(--plate)"/><circle cx="'+cx+'" cy="'+cy+'" r="120" fill="url(#'+id+'i)" opacity=".45"/><circle cx="'+cx+'" cy="'+cy+'" r="111" fill="none" stroke="'+cc+'" stroke-width="5" opacity=".75"/><circle cx="'+cx+'" cy="'+cy+'" r="100" style="fill:var(--plate-in)"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(big?96:92)+'" fill="'+(r.b||'#E6C892')+'"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(big?96:92)+'" fill="url(#'+id+'i)"/><path d="M'+(cx-96)+' '+(cy-30)+' A100 100 0 0 1 '+(cx-30)+' '+(cy-96)+'" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/>';Rc=big?90:86;
  }else if(r.v==='bowl'){
    s+=cutlery+soft(118,6,10)+'<circle cx="'+cx+'" cy="'+cy+'" r="118" style="fill:var(--plate)"/><circle cx="'+cx+'" cy="'+cy+'" r="118" fill="url(#'+id+'i)" opacity=".5"/><circle cx="'+cx+'" cy="'+cy+'" r="109" fill="none" stroke="'+cc+'" stroke-width="5" opacity=".75"/><circle cx="'+cx+'" cy="'+cy+'" r="102" style="fill:'+(r.b||'var(--plate-in)')+'"/><circle cx="'+cx+'" cy="'+cy+'" r="102" fill="url(#'+id+'i)"/>';Rc=90;
  }else if(r.v==='plate'){
    s+=cutlery+soft(124,6,10)+'<circle cx="'+cx+'" cy="'+cy+'" r="124" style="fill:var(--plate)"/><circle cx="'+cx+'" cy="'+cy+'" r="124" fill="url(#'+id+'i)" opacity=".45"/><circle cx="'+cx+'" cy="'+cy+'" r="112" fill="none" stroke="'+cc+'" stroke-width="5" opacity=".75"/><circle cx="'+cx+'" cy="'+cy+'" r="98" style="fill:var(--plate-in)"/><circle cx="'+cx+'" cy="'+cy+'" r="98" fill="url(#'+id+'i)" opacity=".7"/>';Rc=80;
  }else{
    s+='<rect x="40" y="62" width="332" height="196" rx="26" fill="#000" opacity=".08"/><rect x="36" y="56" width="332" height="196" rx="26" fill="#000" opacity=".12"/><rect x="34" y="52" width="332" height="196" rx="24" fill="url(#'+id+'s)"/><rect x="48" y="66" width="304" height="168" rx="14" fill="'+(r.b||'#E4E7E3')+'"/><rect x="48" y="66" width="304" height="168" rx="14" fill="url(#'+id+'i)"/>';
  }
  const pos=()=>{
    if(r.v==='dish')return[64+rnd()*272,84+rnd()*132];
    const a=rnd()*6.283,d=Math.sqrt(rnd())*Rc*0.86;
    return[cx+Math.cos(a)*d,cy+Math.sin(a)*d];
  };
  const st=' stroke="rgba(0,0,0,.2)" stroke-width="1"';
  s+='<g filter="url(#'+id+'f)">';
  r.it.forEach(([ck,shape,n])=>{
    const col=COL[ck];
    if(shape==='slab'){
      s+='<g transform="rotate(-7 '+cx+' '+cy+')"><rect x="'+(cx-78)+'" y="'+(cy-44)+'" width="156" height="88" rx="18" fill="'+col+'"'+st+'/><rect x="'+(cx-66)+'" y="'+(cy-34)+'" width="132" height="34" rx="14" fill="rgba(255,255,255,.2)"/>'+(ck==='poulet'||ck==='dinde'||ck==='dindeh'?'<path d="M'+(cx-50)+' '+(cy-30)+' l40 60 M'+(cx-20)+' '+(cy-34)+' l40 64 M'+(cx+10)+' '+(cy-34)+' l36 60" stroke="rgba(120,60,20,.35)" stroke-width="5" stroke-linecap="round"/>':(ck==='crev'?'<path d="M'+(cx-55)+' '+(cy-20)+' q55 -14 110 0 M'+(cx-55)+' '+(cy)+' q55 -14 110 0 M'+(cx-55)+' '+(cy+20)+' q55 -14 110 0" stroke="rgba(255,255,255,.55)" stroke-width="4" fill="none" stroke-linecap="round"/>':'<path d="M'+(cx-40)+' '+(cy-10)+' q20 -10 40 0 M'+(cx-10)+' '+(cy+14)+' q20 -10 40 0" stroke="rgba(0,0,0,.1)" stroke-width="3" fill="none" stroke-linecap="round"/>'))+'<path d="M'+(cx-50)+' '+(cy+10)+' q30 12 100 0" stroke="rgba(0,0,0,.14)" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
      return;
    }
    for(let j=0;j<n;j++){
      let x,y;
      if(shape==='disc'&&ck==='pain'){
        const bx=n===1?cx:cx+(j-(n-1)/2)*Math.min(90,120/(n-1)),by=cy+(j%2?10:-10);
        s+='<g transform="translate('+f(bx)+' '+f(by)+') rotate('+f((j-1)*7)+')"><path d="M-30,-24 q-10,-14 6,-22 q24,-8 48,0 q16,8 6,22 v44 q0,8 -8,8 h-44 q-8,0 -8,-8z" fill="#B97834"'+st+'/><path d="M-25,-22 q-6,-9 4,-14 q21,-6 42,0 q10,5 4,14 v40 h-50z" fill="#F3DFB0"/><path d="M-16,-20 h32" stroke="rgba(255,255,255,.5)" stroke-width="4" stroke-linecap="round"/></g>';
        continue;
      }
      if(shape==='disc'){
        const dr=n>2?30:38;if(n===1){x=cx;y=cy}else{x=cx+(j-(n-1)/2)*Math.min(100,130/(n-1));y=cy+(j%2?12:-12)}
        s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+dr+'" fill="'+col+'"'+st+'/><circle cx="'+f(x-8)+'" cy="'+f(y-10)+'" r="'+f(dr*.58)+'" fill="rgba(255,255,255,.2)"/>';
        for(let q=0;q<7;q++){s+='<circle cx="'+f(x+(rnd()-.5)*50)+'" cy="'+f(y+(rnd()-.5)*50)+'" r="'+f(2+rnd()*2.5)+'" fill="rgba(0,0,0,.14)"/>'}
        continue;
      }
      if(shape==='egg'){
        const a=rnd()*6.283,d=rnd()*Rc*0.45;
        x=cx+Math.cos(a)*d+(n>1?(j?32:-32):0);y=cy+Math.sin(a)*d*(r.v==='dish'?.6:1);
        s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="23" fill="'+COL.blanc+'"'+st+'/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="10" fill="'+COL.jaune+'"/><circle cx="'+f(x-3)+'" cy="'+f(y-3)+'" r="3" fill="rgba(255,255,255,.7)"/>';
        continue;
      }
      [x,y]=pos();
      const fd=food(ck,shape,x,y,rnd,f,r.c==='dessert',st);
      if(fd){s+=fd;continue}
      const rot=f(rnd()*180);
      if(shape==='chunk'){const w=14+rnd()*8,h=10+rnd()*7;s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+rot+')"><rect x="'+f(-w/2)+'" y="'+f(-h/2)+'" width="'+f(w)+'" height="'+f(h)+'" rx="4" fill="'+col+'"'+st+'/><rect x="'+f(-w/2+2)+'" y="'+f(-h/2+1.5)+'" width="'+f(w-6)+'" height="'+f(h/2-1)+'" rx="2" fill="rgba(255,255,255,.28)"/></g>'}
      else if(shape==='dot'){const rr=4.5+rnd()*3;s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(rr)+'" fill="'+col+'"'+st+'/><circle cx="'+f(x-rr*.3)+'" cy="'+f(y-rr*.35)+'" r="'+f(rr*.3)+'" fill="rgba(255,255,255,.5)"/>'}
      else if(shape==='ball'){s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="15" fill="'+col+'"'+st+'/><circle cx="'+f(x-4)+'" cy="'+f(y-5)+'" r="5" fill="rgba(255,255,255,.32)"/>'}
      else if(shape==='long'){const l=24+rnd()*10;s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+rot+')"><rect x="'+f(-l/2)+'" y="-3" width="'+f(l)+'" height="6" rx="3" fill="'+col+'"'+st+'/><rect x="'+f(-l/2+3)+'" y="-2" width="'+f(l-8)+'" height="1.8" rx=".9" fill="rgba(255,255,255,.4)"/></g>'}
      else if(shape==='grain'){s+='<ellipse rx="6" ry="2.6" transform="translate('+f(x)+' '+f(y)+') rotate('+rot+')" fill="'+col+'"'+st+'/>'}
      else if(shape==='leaf'){s+='<g transform="translate('+f(x)+' '+f(y)+') rotate('+rot+')"><ellipse rx="12" ry="5.5" fill="'+col+'"'+st+'/><path d="M-9 0 H9" stroke="rgba(255,255,255,.35)" stroke-width="1"/></g>'}
      else if(shape==='slice'){s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="10.5" fill="'+col+'"'+st+'/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="6" fill="rgba(255,255,255,.38)"/><circle cx="'+f(x)+'" cy="'+f(y)+'" r="2" fill="rgba(0,0,0,.12)"/>'}
    }
  });
  s+='</g>';
  /* garnish */
  if(r.c==='dessert'){
    for(let q=0;q<10;q++){const p=pos();s+='<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="'+f(1.2+rnd()*1.6)+'" fill="#fff" opacity=".7"/>'}
  }else{
    for(let q=0;q<9;q++){const p=pos();s+='<ellipse rx="4.2" ry="1.7" transform="translate('+f(p[0])+' '+f(p[1])+') rotate('+f(rnd()*180)+')" fill="#3F9142" opacity=".9"/>'}
    for(let q=0;q<7;q++){const p=pos();s+='<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="1.3" fill="#2A211B" opacity=".55"/>'}
  }
  if(r.c==='poele'||r.c==='mijote'||r.c==='four'){
    s+='<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="5" opacity=".5"><path d="M170 96 q-14-22 0-40 t0-34"/><path d="M204 90 q-14-22 0-40 t0-34"/><path d="M238 96 q-14-22 0-40 t0-34"/></g>';
  }
  return '<svg viewBox="0 0 400 300" role="img" aria-label="Illustration : '+esc(r.n)+'" preserveAspectRatio="xMidYMid slice">'+s+'</svg>';
}

const norm=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
R.forEach(r=>{r.s=norm(r.n+' '+r.ing.join(' '))});
const state={cat:'tous',q:'',sort:'n',pal:0,grp:'prot'};
const $=id=>document.getElementById(id);

function card(r){
  const f=POR2[r.i]||1,fv=FAV.has(r.i),ed=false;
  const V=x=>f===1?x:num(x*f,1);
  const pers=['k','p','g','l','f'].some(k=>r[k]!==r.o[k]);
  return '<article class="card k-'+r.c+'"><div class="art">'+(PH[r.i]?'<img src="'+PH[r.i]+'" alt="Photo : '+esc(r.n)+'">':art(r)+'<span class="pill pk">'+Math.round(r.k*f)+' kcal</span><span class="pill pp">'+V(r.p)+' g prot</span>')+'</div><div class="prow">'+(PH[r.i]?'<span class="pinfo"><span class="pill pk">'+Math.round(r.k*f)+' kcal</span><span class="pill pp">'+V(r.p)+' g prot</span></span>':'')+(PH[r.i]?'<button type="button" class="pbtn pdel" data-i="'+r.i+'" data-del="1">Retirer la photo</button>':'')+'<label class="pbtn plab">'+(PH[r.i]?'Changer la photo':'Ajouter ma photo')+'<input type="file" accept="image/*" class="pfile" data-i="'+r.i+'"></label></div><div class="body">'+
    '<div class="meta"><span class="tag" style="background:var(--c-'+r.c+')">'+CATS[r.c]+'</span><span>'+(r.cu?'Ma recette':'N° '+String(r.i).padStart(2,'0'))+' · '+r.t+' min</span><button type="button" class="fav" data-fav="'+r.i+'" aria-label="Favori" aria-pressed="'+fv+'">'+(fv?'★':'☆')+'</button></div>'+
    '<h3>'+esc(r.n)+'</h3>'+
    '<div class="macros"><div class="kcal"><b>'+Math.round(r.k*f)+'</b><span>kcal</span></div><div><b>'+V(r.p)+'</b><span>Prot</span></div><div><b>'+V(r.g)+'</b><span>Gluc</span></div><div><b>'+V(r.l)+'</b><span>Lip</span></div><div><b>'+V(r.f)+'</b><span>Fibres</span></div></div>'+
    (pers?'<p class="mnote">Macros modifiées par toi</p>':'')+
    '<div class="brow"><button type="button" class="cbtn2" data-cook="'+r.i+'">Cuisiner</button></div>'+
    '<details class="advd"'+((ed||state.mcalc===r.i)?' open':'')+'><summary>Avancé</summary><div class="brow"><button type="button" class="cbtn'+(SEL.has(r.i)?' on':'')+'" data-i="'+r.i+'">'+(SEL.has(r.i)?'Dans ma liste de courses ✓':'+ Ajouter aux courses')+'</button>'+(((typeof MCS!=='undefined'&&MCS[r.i])||(MAC[r.i]&&!MAC[r.i].__auto))?'<button type="button" class="gbtn" data-mreset="'+r.i+'">↺ Revenir à la recette de base</button>':'')+'<button type="button" class="gbtn" data-mcalc="'+r.i+'">'+(state.mcalc===r.i?'Fermer':'⚖ Mes marques')+'</button>'+(r.cu?'<button type="button" class="gbtn" data-cdel="'+r.i+'">Supprimer ma recette</button>':'')+'</div>'+recNotes(r.i)+'</details>'+
    (state.mcalc===r.i?mcPanel(r):'')+
    (ed?'<div class="pf"><p class="note">Saisis les valeurs réelles (FatSecret) pour une portion.</p><div class="pfg"><label>kcal<input id="mk" inputmode="decimal" value="'+r.k+'"></label><label>Prot<input id="mp" inputmode="decimal" value="'+r.p+'"></label><label>Gluc<input id="mg" inputmode="decimal" value="'+r.g+'"></label><label>Lip<input id="ml" inputmode="decimal" value="'+r.l+'"></label><label>Fibres<input id="mf" inputmode="decimal" value="'+r.f+'"></label></div><div class="brow"><button type="button" data-msave="'+r.i+'">Enregistrer</button>'+(pers?'<button type="button" data-mreset="'+r.i+'">Rétablir mes valeurs d\'origine</button>':'')+'</div></div>':'')+
    '<details data-i="'+r.i+'"><summary>Voir la recette</summary><div class="rec"><h4>Ingrédients'+(f!==1?' (portion ×'+String(f).replace('.',',')+')':'')+'</h4><ul>'+r.ing.map(x=>'<li>'+esc(scaleLine(mcShowLine(r,x),f))+'</li>').join('')+'</ul><h4>Étapes</h4><ol>'+r.st.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+(r.tip?'<p class="tip">💡 '+esc(r.tip)+'</p>':'')+subsHTML(r)+recMedia(r.i)+'<h4>Batch cooking</h4><div class="seg bseg" data-bi="'+r.i+'">'+[2,3,4,5,6].map(n=>'<button type="button" data-bn="'+n+'" aria-pressed="false">×'+n+'</button>').join('')+'</div><div class="bout" data-bo="'+r.i+'" hidden></div></div></details>'+
    '</div></article>';
}

/* ===== Recalcul avec mes marques ===== */
const MCR=[[/lait de riz|boisson (au )?riz/,"Lait de riz","lait de riz"],[/jus de pomme/,"Jus de pomme","jus de pomme"],[/compote/,"Compote de pommes sans sucre","compote"],[/galettes? de riz|riz souffle/,"Galettes de riz soufflé","galettes? de riz|riz souffle"],[/canard/,"Aiguillettes de canard crues","canard"],[/baguette/,"Baguette","baguette"],[/confiture/,"Confiture","confiture"],[/raisins? secs?/,"Raisins secs","raisins? secs?"],[/raisin/,"Raisin","raisin"],[/poires?\b/,"Poire","poires?"],[/ananas/,"Ananas","ananas"],[/mangue/,"Mangue","mangue"],[/fraise/,"Fraises","fraise"],[/^sucre\b/,"Sucre","sucre(?! ajout)"],[/^eau\b/,"Eau","eau"],[/steak de thon/,"Thon au naturel égoutté","thon"],[/farine t ?45|farine blanche/,"Farine de blé T45","farine"],[/^(?!.*jambon).*(dinde.*deja cuit|deja cuit.*dinde)/,"Blanc de dinde cuit (rôti)","dinde"],[/^(?!.*jambon).*(poulet.*deja cuit|deja cuit.*poulet)/,"Blanc de poulet cuit (rôti)","poulet"],[/boeuf hach/,"Bœuf haché 5 % cru","boeuf hach"],[/raclette/,"Fromage à raclette","raclette"],[/reblochon/,"Reblochon","reblochon"],[/lardons de dinde/,"Lardons de dinde fumés","lardons"],[/grisons/,"Viande des Grisons","grisons"],[/foie de lapin/,"Foie de lapin cru","foie de lapin"],[/foie de veau|foie de genisse/,"Foie de veau cru","foie de veau"],[/foie de boeuf/,"Foie de bœuf cru","foie de boeuf"],[/ml d.?eau/,"Eau","eau"],[/levure/,"Levure chimique","levure"],[/moutarde/,"Moutarde","moutarde"],[/semoule/,"Semoule complète crue","semoule"],[/jus de citron/,"Jus de citron","jus de citron"],[/concombre/,"Concombre","concombre"],[/chou-?fleur/,"Chou-fleur cru","chou-fleur"],[/choux de bruxelles/,"Choux de Bruxelles crus","bruxelles"],[/chou (rouge|vert|blanc)/,"Chou cru (rouge, vert, blanc)","chou "],[/aubergine/,"Aubergine crue","aubergine"],[/sardine/,"Sardines au naturel égouttées","sardine"],[/maquereau/,"Maquereau cru","maquereau"],[/rumsteck/,"Rumsteck cru","rumsteck"],[/bavette/,"Bavette crue","bavette"],[/veau/,"Veau cru","veau"],[/filet mignon/,"Filet mignon de porc cru","filet mignon"],[/lasagne/,"Feuilles de lasagne complètes sèches","lasagne"],[/parmesan/,"Grana Padano","parmesan"],[/curry/,"Curry en poudre","curry"],[/sauce soja/,"Sauce soja","soja"],[/cabillaud|colin|merlu|\blieu\b/,"Cabillaud cru","cabillaud"],[/saumon/,"Saumon cru","saumon"],[/haricots rouges/,"Haricots rouges (conserve égouttés)","haricots rouges"],[/jambon/,"Jambon de dinde","jambon"],[/blanc d.?oeuf/,"Blanc d'œuf","blancs? d.?oeufs?"],[/(^|[^b])oeuf/,"Œuf entier","oeuf"],[/poulet/,"Blanc de poulet cru","poulet"],[/dinde/,"Blanc de dinde cru","dinde"],[/steak/,"Steak haché 5 % cru","steak"],[/thon/,"Thon au naturel égoutté","thon"],[/crevette/,"Crevettes cuites","crevette"],[/skyr/,"Skyr nature","skyr"],[/fromage blanc/,"Fromage blanc 0 %","fromage blanc"],[/mozzarella/,"Mozzarella allégée","mozzarella"],[/grana/,"Grana Padano","grana"],[/emmental/,"Emmental râpé","emmental"],[/lait/,"Lait demi-écrémé","lait"],[/riz/,"Riz cru","riz"],[/pates completes/,"Pâtes complètes crues","pates"],[/pates/,"Pâtes crues","pates"],[/patate douce/,"Patate douce crue","patate"],[/pommes? de terre/,"Pomme de terre crue","pomme de terre"],[/flocons/,"Flocons d'avoine","flocons"],[/pain de mie/,"Pain de mie complet","pain de mie|mie complet"],[/pain/,"Pain complet","pain"],[/wrap/,"Wrap complet","wrap"],[/lentilles corail|corail/,"Lentilles corail crues","corail"],[/lentilles/,"Lentilles cuites (conserve égouttée)","lentilles"],[/pois chiches/,"Pois chiches (conserve égouttés)","pois chiches"],[/haricots blancs/,"Haricots blancs (conserve égouttés)","haricots blancs"],[/haricots verts/,"Haricots verts crus","haricots verts"],[/petits pois/,"Petits pois surgelés","petits pois"],[/pulpe/,"Pulpe de tomates","pulpe"],[/brocoli/,"Brocoli cru","brocoli"],[/carotte/,"Carotte crue","carotte"],[/courgette/,"Courgette crue","courgette"],[/tomate/,"Tomate","tomate"],[/poivron/,"Poivron","poivron"],[/epinards/,"Épinards crus","epinards"],[/oignon/,"Oignon","oignon"],[/banane/,"Banane","banane"],[/pomme/,"Pomme","pomme"],[/framboise|fruits rouges/,"Framboises","framboise"],[/huile/,"Huile d'olive","huile"],[/cacahuete/,"Beurre de cacahuète","cacahuete"],[/amande/,"Amandes","amande"],[/chocolat/,"Chocolat noir 70 %","chocolat"],[/chapelure/,"Chapelure","chapelure"],[/farine/,"Farine complète","farine"],[/miel/,"Miel","miel"],[/mais/,"Maïs égoutté (conserve)","mais"],[/salade/,"Salade verte","salade"],[/poireau/,"Poireau cru","poireau"],[/cacao/,"Cacao maigre en poudre","cacao"]];
/* v374 : choix du produit pour un ingrédient. Avant, un simple morceau de mot suffisait (« blanc d » trouvait « Blanc de poulet », « lait » trouvait « Noir-Lait-Blanc », « pain » trouvait la baguette pour du pain complet). Maintenant : mot entier, jamais un produit dérivé (chocolat, barre, sauce…), cru/cuit et complet respectés. */
const MCX_ALL=/sans sucre|a diluer|chocolat|chocolaterie|cacao|cookie|\bbarre|biscuit|whey|isolate|protein|prozis|boisson|\bjus\b|sirop|gateau|glace|bonbon|bouillon|mayonnaise|ketchup|sauce|panure/;
const MCX_SP={'Tomate':/puree|pulpe|concentre|coulis|seche|ketchup/,'Œuf entier':/blancs? d.?oeuf|jaune/,'Lait demi-écrémé':/lait (de|d.)(riz|coco|soja|avoine|amande)|fromage|yaourt|creme/};
function mcFit(rule,f){
  const nf=nrm(String(f.n||'')),kw=rule[2],rn=nrm(rule[1]);
  if(!new RegExp('(^|[^a-z0-9])(?:'+kw+')'+(kw.length<=6?'(?:s|x)?(?![a-z])':'')).test(nf))return false;
  const d=nf.match(MCX_ALL);if(d&&!rn.includes(d[0].trim()))return false;
  const x=MCX_SP[rule[1]];if(x&&x.test(nf))return false;
  if(/complet/.test(rn)&&!/complet/.test(nf)&&/blanc|baguette|pita|brioche|burger|campagne/.test(nf))return false;
  if(/\bcrus?\b/.test(rn)&&/\bcuit|roti|dore au four|jambon|fume/.test(nf))return false;
  if(/\bcuit/.test(rn)&&/\bcrus?\b/.test(nf))return false;
  return true}
function mcPick(rule){
  const ok=[];FOODS.forEach((f,i)=>{if(f&&f.per===100&&mcFit(rule,f))ok.push(i)});
  if(!ok.length)return -1;
  if(/complet/.test(nrm(rule[1]))){const c=ok.find(i=>/complet/.test(nrm(String(FOODS[i].n||''))));if(c!==undefined)return c}
  return ok[0]}
var PREF=(function(){try{const o=JSON.parse(localStorage.getItem('cp-pref')||'{}');return o&&typeof o==='object'?o:{}}catch(e){return {}}})();
function mcParse(r){const rows=[];
  r.ing.forEach(line=>{String(line).split(/\s\+\s/).flatMap(pt=>{const w=(pt.match(/\d+(?:[.,]\d+)?\s*(?:g|ml)\b/g)||[]).length;return w>1?pt.split(/,\s+(?=[^,]*\d)/):[pt]}).forEach(part=>{
    const n=nrm(part),m=n.match(/(\d+(?:[.,]\d+)?)\s*(?:g|ml)\b/);let g=0;
    if(m)g=parseFloat(m[1].replace(',','.'));
    else{const c=n.match(/^(\d+)\s*(blancs? d.?oeufs?|oeufs?|wraps?)/);if(c)g=(+c[1])*(/^wrap/.test(c[2])?45:/^blanc/.test(c[2])?33:55)}
    if(!g){if(!/(^|[^a-z])(sel|poivre|epices?|paprika|curry|herbes?|persil|basilic|cumin|ail|origan|thym|cannelle|vanille|muscade|piment|coriandre|ciboulette|curcuma|romarin|laurier|citron|vinaigre|eau|facultatif|gout|assaisonnement|spray|ras el hanout|harissa|aneth|menthe|estragon|sauge)([^a-z]|$)/.test(n)&&n.length>2)rows.push({t:part.trim(),g:0,sel:'',u:1});return}
    const rule=MCR.find(x=>x[0].test(n));
    let sel='';
    if(rule){const bi=F100.findIndex(f=>f[0]===rule[1]);const pn=(typeof PREF!=='undefined'&&PREF[rule[1]])||'',pi=pn?FOODS.findIndex(f=>f&&f.per===100&&f.n===pn):-1;const mi=pi>=0?pi:mcPick(rule);sel=mi>=0?'m:'+mi:(bi>=0?'b:'+bi:'')}
    rows.push({t:part.trim(),g,sel})})});
  return rows}
const VEGRX=/brocoli|courgette|aubergine|carotte|tomate|poivron|haricots verts|epinard|\bchou|salade|oignon|poireau|concombre|legume|petits pois|champignon/;
const VEGNO=/pomme|patate|banane|framboise|haricots (blancs|rouges)|pois chiches|lentille|sauce|jus |puree de tomate|concentre/;
const VEGC={};
function vegG(r){if(r.c==='dessert'||r.c==='sauce'||r.c==='collation')return 0;const k=r.i+'|'+r.n;if(VEGC[k]!=null)return VEGC[k];let t=0;try{mcParse(r).forEach(w=>{const n=nrm(w.t);if(w.g&&VEGRX.test(n)&&!VEGNO.test(n))t+=w.g})}catch(e){}return VEGC[k]=t}
const VEGMIN=351;
function mcVals(sel){if(!sel)return null;const [t,i]=sel.split(':'),x=t==='m'?FOODS[+i]:null;if(t==='m'&&x)return [x.k,x.p,x.g,x.l,x.f];if(t==='b'){const f=F100[+i];return f?[f[1],f[2],f[3],f[4],f[5]]:null}return null}
function mcTot(rows){const T=[0,0,0,0,0];rows.forEach(w=>{const v=mcVals(w.sel);if(v)v.forEach((a,k)=>T[k]+=a*w.g/100)});return T}
const MG_G=[['pw','Whey, barres & compléments',/whey|prozis|isolat|casein|proteine en poudre|barre|creatine|shaker|gainer/],['sc','Sucré & gourmandises',/chocolat|biscuit|cookie|miel|confiture|sucre|gateau|bonbon|nutella|sirop|dessert|glace/],['gr','Matières grasses & sauces',/huile|\boil\b|olive|mayo|sauce|ketchup|moutarde|vinaigre|pesto|beurre|margarine/],
   ['lt','Laitages & fromages',/skyr|fromage|yaourt|yogourt|\blait\b|mozzarella|emmental|raclette|parmesan|feta|cottage|creme|faisselle|petit suisse|gruyere|comte|chevre|brie|camembert/],
   ['vp','Viandes, poissons & œufs',/poulet|dinde|boeuf|veau|porc|jambon|lardon|steak|saucisse|thon|saumon|cabillaud|poisson|crevette|surimi|foie|bacon|viande|oeuf|merguez|colin|sardine|maquereau|canard|lapin|agneau/],
   ['fe','Féculents & céréales',/\briz\b|pate|pates|coquillette|vermicelle|nouille|tagliatelle|fusilli|farfalle|lasagne|ravioli|couscous|polenta|pomme de terre|patate|quinoa|semoule|flocon|avoine|pain|wrap|tortilla|granola|muesli|boulgour|lentille|pois chiche|haricots rouges|torti|spaghetti|farine|biscotte|galette|cereale|fiorini|penne|macaroni|gnocchi/],
   ['lg','Légumes & fruits',/legume|brocoli|courgette|aubergine|carotte|tomate|poivron|haricot|pois|epinard|\bchou|salade|laitue|oignon|champignon|banane|pomme|fruit|framboise|myrtille|cerise|poire|peche|abricot|mangue|ananas|kiwi|raisin|prune|clementine|mandarine|pasteque|melon|orange|fraise|avocat|puree|concombre|poireau|compote|citron|ail\b/]];
const MG_N=Object.fromEntries(MG_G.map(g=>[g[0],g[1]]).concat([['ot','Autres']]));
function mgKey(f){if(f&&f.gp&&(f.gp==='ot'||MG_G.some(g=>g[0]===f.gp)))return f.gp;const t=nrm(String((f&&f.n)||''));for(const g of MG_G)if(g[2].test(t))return g[0];return 'ot'}
const MG_ORDER=['vp','lt','fe','lg','pw','sc','gr','ot'];
function mcOpts(sel,hint){const fl=FOODS.map((f,i)=>[f,i]).filter(([f])=>f&&f.per===100),by={};
  fl.forEach(x=>{const k=mgKey(x[0]);(by[k]=by[k]||[]).push(x)});
  let ord=MG_ORDER.filter(k=>by[k]);const ht=nrm(String(hint||''));
  if(ht){const hk=(MG_G.find(g=>g[2].test(ht))||[])[0];if(hk&&ord.includes(hk))ord=[hk].concat(ord.filter(k=>k!==hk))}
  const o=(v,t,sl)=>'<option value="'+v+'"'+(sel===v?' selected':'')+'>'+t+'</option>';
  return '<option value="">— ignorer —</option>'+ord.map(k=>'<optgroup label="★ '+esc(MG_N[k])+'">'+by[k].sort((p,q)=>String(p[0].n).localeCompare(String(q[0].n),'fr')).map(([f,i])=>o('m:'+i,esc(String(f.n||'Sans nom')))).join('')+'</optgroup>').join('')+'<optgroup label="Base moyenne">'+F100.map((f,i)=>[f,i]).sort((p,q)=>String(p[0][0]).localeCompare(String(q[0][0]),'fr')).map(([f,i])=>o('b:'+i,esc(f[0]))).join('')+'</optgroup>'}
function mcTotHtml(rows){const T=mcTot(rows),skip=rows.filter(w=>!mcVals(w.sel)).length;return '<div class="res"><div class="rs1">Portion calculée</div><div class="rs2"><b>'+Math.round(T[0])+'</b> kcal</div><div class="rs3"><span class="m-p">P '+num(T[1],1)+'</span><span class="m-g">G '+num(T[2],1)+'</span><span class="m-l">L '+num(T[3],1)+'</span><span class="m-f">F '+num(T[4],1)+'</span></div>'+(skip?'<div class="rs1" style="margin-top:6px">'+skip+' ingrédient'+(skip>1?'s':'')+' ignoré'+(skip>1?'s':'')+'</div>':'')+'</div>'}
function mcName(sel){if(!sel)return '';const [t,i]=sel.split(':');return t==='m'?(FOODS[+i]||{}).n||'':(F100[+i]||[])[0]||''}
function mcRow(w,k){const v=mcVals(w.sel),my=w.sel&&w.sel[0]==='m',kc=v?Math.round(v[0]*w.g/100):0;
  return '<div class="mcr '+(!v?'ig':my?'my':'bs')+'" data-row="'+k+'"><div class="mcn">'+esc(w.t)+'</div><div class="mcb">'+(!v?'<span class="bd bi">IGNORÉ</span>':my?'<span class="bd bm">★ MA MARQUE</span>':'<span class="bd bb">BASE · MOYENNE</span>')+'<b>'+esc(mcName(w.sel)||'Aucun aliment choisi')+'</b></div><div class="mcl"><button type="button" class="mcpk" data-mcpk="'+k+'" aria-label="Changer d\'aliment"><span>'+(my?'★ ':'')+esc(mcName(w.sel)||'Choisir un aliment')+'</span><i aria-hidden="true">▾</i></button><select class="mcsel" hidden data-mcs="'+k+'" aria-label="Aliment">'+mcOpts(w.sel,w.t)+'</select><input data-mcg="'+k+'" inputmode="decimal" value="'+w.g+'" aria-label="Poids"><span>g</span></div><div class="mck">'+(v?kc+' kcal · P '+num(v[1]*w.g/100,1):'non compté')+'</div></div>'}
function mcSum(rows){const my=rows.filter(w=>w.sel&&w.sel[0]==='m').length,bs=rows.filter(w=>w.sel&&w.sel[0]==='b').length;return '<div class="mcs"><span class="bd bm">★ '+my+' ma marque</span><span class="bd bb">'+bs+' base moyenne</span></div>'}
/* ===== v218 : sélecteur d'aliment avec groupes pliables ===== */
(function(){
  let SEL=null,SRC=null,OPEN=new Set(),Q='';
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  function close(){const p=document.getElementById('xpk');if(p)p.remove();document.body.classList.remove('lock');SEL=null;SRC=null}
  function draw(){
    const L=document.getElementById('xls');if(!L||!SEL)return;L.textContent='';
    const q=nrm(Q.trim()),cur=SEL.value;
    const none=SEL.querySelector('option[value=""]');
    if(none&&!q){const b=el('button','xop'+(cur===''?' on':''),none.textContent);b.type='button';b.dataset.xv='';L.appendChild(b)}
    [...SEL.querySelectorAll('optgroup')].forEach((g,gi)=>{
      const os=[...g.querySelectorAll('option')].filter(o=>!q||nrm(o.textContent).includes(q));
      if(!os.length)return;
      const key=g.label,open=q?true:OPEN.has(key);
      const h=el('button','xgh'+(open?' open':''));h.type='button';h.dataset.xgh=key;
      h.appendChild(el('b','',g.label));h.appendChild(el('small','',os.length+(os.length>1?' aliments':' aliment')));h.appendChild(el('i','',open?'▴':'▾'));
      L.appendChild(h);
      if(open){const w=el('div','xgb');os.forEach(o=>{const b=el('button','xop'+(o.value===cur?' on':''),o.textContent);b.type='button';b.dataset.xv=o.value;w.appendChild(b)});L.appendChild(w)}
    });
    if(!L.children.length)L.appendChild(el('p','note','Aucun aliment trouvé.'))
  }
  function openSheet(sel){
    const keep=SRC;close();SRC=keep;SEL=sel;Q='';OPEN=new Set();
    const gs=[...sel.querySelectorAll('optgroup')];
    const cur=sel.querySelector('option:checked'),cg=cur&&cur.parentElement&&cur.parentElement.tagName==='OPTGROUP'?cur.parentElement.label:null;
    if(cg)OPEN.add(cg);else if(gs[0])OPEN.add(gs[0].label);
    const p=el('div','xpk');p.id='xpk';
    const sh=el('div','xsh');
    const hd=el('div','xhd');hd.appendChild(el('b','','Choisir un aliment'));const x=el('button','xcl','Fermer');x.type='button';x.dataset.xcl='1';hd.appendChild(x);
    const i=el('input','xqi');i.id='xqi';i.type='search';i.placeholder='Chercher un aliment…';i.setAttribute('autocomplete','off');
    const L=el('div','xls');L.id='xls';
    sh.appendChild(hd);sh.appendChild(i);sh.appendChild(L);p.appendChild(sh);document.body.appendChild(p);document.body.classList.add('lock');draw();
    const on=L.querySelector('.xop.on');if(on)setTimeout(()=>{try{on.scrollIntoView({block:'center'})}catch(e){}},30);
  }
  document.addEventListener('click',e=>{
    const t=e.target;if(!t||!t.closest)return;
    const pk=t.closest('[data-mcpk]');
    if(pk){e.preventDefault();const s=pk.parentElement.querySelector('select');if(s){SRC=pk;openSheet(s)}return}
    if(!document.getElementById('xpk'))return;
    const g=t.closest('[data-xgh]');if(g){const k=g.dataset.xgh;if(OPEN.has(k))OPEN.delete(k);else OPEN.add(k);draw();return}
    const v=t.closest('[data-xv]');if(v&&SEL){const s=SEL,bt=SRC,val=v.dataset.xv,o=[...s.options].find(x=>x.value===val),mine=o&&o.parentElement&&o.parentElement.tagName==='OPTGROUP'&&/^★/.test(o.parentElement.label);s.value=val;if(bt&&bt.isConnected){const sp=bt.querySelector('span');if(sp)sp.textContent=(mine?'★ ':'')+(o?o.textContent:'')}close();s.dispatchEvent(new Event('change',{bubbles:true}));return}
    if(t.closest('[data-xcl]')||t.id==='xpk')close();
  });
  document.addEventListener('input',e=>{if(e.target&&e.target.id==='xqi'){Q=e.target.value;draw()}});
})();

function mcPanel(r){if(!state.mcrows||state.mcrows.i!==r.i)state.mcrows={i:r.i,rows:mcParse(r)};const rows=state.mcrows.rows;
  return '<div class="pf nf mcp" data-mc="'+r.i+'"><div class="nfc"><div class="nft">Mes marques</div><p class="note" style="margin:0">Chaque ligne indique d\'où viennent les valeurs. Pour passer à ta marque, change l\'aliment dans la liste. Crée tes marques dans Plus &gt; Mes aliments.</p><div class="mcsum">'+mcSum(rows)+'</div>'+(rows.length?rows.map(mcRow).join(''):'<p class="note">Aucun ingrédient pesé dans cette recette.</p>')+'<div class="mct">'+mcTotHtml(rows)+'</div><button type="button" class="nfadd" data-mcok="'+r.i+'">Utiliser ces valeurs pour cette recette</button></div></div>'}
function mcRefresh(t,full){const P=t.closest('.mcp'),rows=state.mcrows.rows,k=+(t.dataset.mcs!==undefined?t.dataset.mcs:t.dataset.mcg),row=P.querySelector('[data-row="'+k+'"]');
  if(full){row.outerHTML=mcRow(rows[k],k)}else{const v=mcVals(rows[k].sel);row.querySelector('.mck').textContent=v?Math.round(v[0]*rows[k].g/100)+' kcal · P '+num(v[1]*rows[k].g/100,1):'non compté'}
  P.querySelector('.mct').innerHTML=mcTotHtml(rows);P.querySelector('.mcsum').innerHTML=mcSum(rows)}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.mcs!==undefined&&state.mcrows){state.mcrows.rows[+t.dataset.mcs].sel=t.value;mcRefresh(t,true)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.mcg!==undefined&&state.mcrows){state.mcrows.rows[+t.dataset.mcg].g=parseFloat(String(t.value).replace(',','.'))||0;mcRefresh(t,false)}});

function render(){
  const op=new Set([...document.querySelectorAll('#grid details[open]')].map(d=>+d.dataset.i));
  let list=R.filter(r=>(state.cat==='tous'||(state.cat==='fav'?FAV.has(r.i):state.cat==='perso'?r.cu:state.cat==='leg'?vegG(r)>=VEGMIN:r.c===state.cat))&&(!state.q||fzOk(r,state.q))&&(!state.frest||(r.k*(POR2[r.i]||1)<=(state.frk||0)+40&&r.p*(POR2[r.i]||1)>=Math.min(25,(state.frp||0)*0.6)))&&(!state.ft||r.t<=state.ft)&&(!state.fp||r.p>=state.fp)&&(!state.fk||r.k<=state.fk)&&FXOK(r)&&(!(state.fa&&state.fa.length)||state.fa.every(c=>r.par.some(x=>x[0]===c))));
  if(state.sort==='p')list.sort((a,b)=>b.p-a.p||a.i-b.i);
  else if(state.sort==='k')list.sort((a,b)=>a.k-b.k||a.i-b.i);
  else if(state.sort==='f')list.sort((a,b)=>b.f-a.f||a.i-b.i);
  else if(state.sort==='l'){const ex=r=>(r.c==='sauce'||r.c==='dessert'||r.c==='collation')?1:0;list.sort((a,b)=>ex(a)-ex(b)||a.l-b.l||b.p-a.p||a.i-b.i)}
  else list.sort((a,b)=>(PORD.indexOf(protKey(a))-PORD.indexOf(protKey(b)))||b.p-a.p||a.i-b.i);
  if(state.frest)list.sort((a,b)=>b.p-a.p||a.i-b.i);
  /* v380 : on range d'abord TOUTE la liste par groupe, puis on coupe par 30 : les nouvelles recettes arrivent toujours en bas (avant, elles s'insérant au-dessus et tout sautait) */
  if(state.grp!=='none'){const go=groupOrder(),gi=r=>{const x=go.indexOf(groupKey(r));return x<0?999:x};const ck=Object.keys(CATS),ci=r=>ck.indexOf(r.c),sub=state.grp==='prot'&&['p','k','f','l'].indexOf(state.sort)<0&&!state.frest;list.sort((a,b)=>gi(a)-gi(b)||(sub?ci(a)-ci(b):0))}
  const sig=[state.frest?1:0,state.cat,state.q,state.ft,state.fp,state.fk,JSON.stringify(state.fx||{}),(state.fa||[]).join(','),state.sort].join('|');
  if(state.lsig!==sig){state.lsig=sig;state.lim=30}
  const LIM=state.lim||30,shown=list.slice(0,LIM);
  state.sc={};list.forEach(r=>{const k=groupKey(r)+'|'+r.c;state.sc[k]=(state.sc[k]||0)+1});
  const gh=groupHtml(shown),mh=(list.length>LIM?'<button type="button" class="more-r" id="morer" data-morer="1">Afficher '+Math.min(30,list.length-LIM)+' recettes de plus <small>('+(list.length-LIM)+' restantes)</small></button>':'');
  let done=false;
  if(window.__app){window.__app=0;try{
    const g=$('grid'),t=document.createElement('template');t.innerHTML=gh;
    const sg=n=>n.tagName+'|'+(n.matches&&n.matches('article')?(n.querySelector('details[data-i]')||{getAttribute:()=>''}).getAttribute('data-i'):(n.firstChild?n.firstChild.textContent:''));
    const old=[...g.children].filter(n=>n.id!=='morer'),nw=[...t.content.children];
    if(old.length&&nw.length>old.length&&old.every((n,k)=>sg(n)===sg(nw[k]))){
      const m=$('morer');if(m)m.remove();
      old.forEach((n,k)=>{if(n.tagName==='H2'||n.tagName==='H3')n.innerHTML=nw[k].innerHTML});
      const fr=document.createDocumentFragment();nw.slice(old.length).forEach(n=>fr.appendChild(n));
      g.appendChild(fr);if(mh)g.insertAdjacentHTML('beforeend',mh);done=true}
  }catch(e){done=false}}
  if(!done)$('grid').innerHTML=gh+mh;
  try{if(window.__mio)window.__mio.disconnect();const mb=$('morer');if(mb&&'IntersectionObserver' in window){window.__mio=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){window.__mio.disconnect();state.lim=(state.lim||30)+30;window.__app=1;keepAnchor(render)}},{rootMargin:'1500px 0px'});window.__mio.observe(mb)}}catch(e){}
  op.forEach(i=>{const d=document.querySelector('#grid details[data-i="'+i+'"]');if(d)d.open=true});
  try{let jb=$('jmp');if(!jb){jb=document.createElement('div');jb.id='jmp';jb.className='jmp';$('grid').insertAdjacentElement('beforebegin',jb)}
    const cn={};list.forEach(r=>{const k=groupKey(r);cn[k]=(cn[k]||0)+1});const ks=groupOrder().filter(k=>cn[k]);
    jb.hidden=state.grp==='none'||ks.length<2;jb.innerHTML=ks.map(k=>'<button type="button" data-jmp="'+k.replace(/"/g,'&quot;')+'">'+k+' <small>'+cn[k]+'</small></button>').join('')}catch(e){}
  const nf=(state.ft?1:0)+(state.fp?1:0)+(state.fk?1:0)+Object.values(state.fx||{}).filter(v=>v).length+(state.fa?state.fa.length:0);
  if($('fltsum'))$('fltsum').textContent='Trier, classer, filtrer'+(nf?' ('+nf+' filtre'+(nf>1?'s':'')+')':'');
  $('count').textContent=(list.length>LIM?LIM+' affichées sur ':'')+list.length+' recette'+(list.length>1?'s':'')+' sur '+R.length;
  $('empty').hidden=list.length>0;
  phBanner();
}

function renderChips(){
  const all=[['tous','Tous ('+R.length+')'],['fav','★ Favoris ('+FAV.size+')']].concat(R.some(r=>r.cu)?[['perso','Mes recettes ('+R.filter(r=>r.cu).length+')']]:[]).concat([['leg','🥦 Légumes (plus de 350 g) ('+R.filter(r=>vegG(r)>=VEGMIN).length+')']]).concat(Object.keys(CATS).map(k=>[k,CATS[k]+' ('+R.filter(r=>r.c===k).length+')']));
  $('chips').innerHTML='<select id="catsel" aria-label="Catégorie de recettes">'+all.map(([k,l])=>'<option value="'+k+'"'+(state.cat===k?' selected':'')+'>'+l+'</option>').join('')+'</select>';
}
function renderSex(){const e=$('sexsel');if(e)e.value=SEX}
function setSex(k){
  if(k===SEX)return;SEX=k;lsw('cp-sexe',k);
  PALIERS.splice(0,PALIERS.length,...PROF[k].pal.map(x=>Object.assign({},x)));state.pal=PALAUTO?autoPal():0;
  if(BODY.zmin===67&&BODY.zmax===69){const S=bodyStats();BODY.zmin=S?Math.round((S.a7-1)*2)/2:(k==='f'?55:67);BODY.zmax=S?Math.round((S.a7+1)*2)/2:(k==='f'?58:69);lsw('cp-body',BODY)}
  renderSex();renderPalier();render();if(state.view==='jr')renderDay();if(state.view==='poids')renderWeight();
}
function renderPalier(){
  $('seg').innerHTML=PALIERS.map((p,i)=>'<button type="button" data-p="'+i+'" aria-pressed="'+(state.pal===i)+'">'+p.k+'</button>').join('');
  const p=PALIERS[state.pal];
  $('palsum').textContent='Mon palier : '+p.k+' kcal';
  $('palierInfo').innerHTML='<strong>Objectif du jour : '+p.k+' kcal</strong> · protéines '+PROF[SEX].p+' g · glucides '+p.g+' g · lipides '+PROF[SEX].l+' g · fibres 25 à 30 g. '+(state.pal?'Par rapport au palier précédent, ajoute 30 g de riz crus (≈ +105 kcal) ou 150 g de pommes de terre à un repas.':'Les macros sont fixes d\'un palier à l\'autre, seuls les glucides montent.')+(PALAUTO&&nextPal()?' Palier automatique : prochain changement le '+nextPal()[0].slice(8)+'/'+nextPal()[0].slice(5,7)+' ('+PALIERS[nextPal()[1]].k+' kcal).':'');
  $('palauto').checked=!!PALAUTO;
}

const PROT=[['Poulet',['poulet','blancpoulet']],['Dinde',['dinde','dindeh','jambon','blancdinde']],['Bœuf',['boeuf','rumsteck']],['Veau et porc',['veau','porc']],['Thon',['thon','thonfrais']],['Saumon, sardines et autres poissons',['saumon','sardine','cabillaud','colin','merlu','lieu','maquereau']],['Crevettes',['crevettes']]];
const FEC=[['Riz',['riz']],['Pâtes',['pates']],['Pommes de terre et patate douce',['pdt','patate']],['Pain, wraps et pita',['pain','pita','wrap','mie','galettes']],['Semoule',['semoule']],['Légumineuses (lentilles, pois chiches, haricots)',['corail','lent','pc','rouge','blancs']],['Flocons d\'avoine',['flocons']]];
const LEG=['brocoli','chf','bruxelles','chourouge','chou','aubergine','courgette','poivron','epi','vert','pois','poireau','concombre','carotte','salade','tomate'];
const PORD=['Poulet','Dinde','Bœuf','Veau et porc','Canard','Foie','Thon','Saumon, sardines et autres poissons','Crevettes','Œufs','Sans viande ni poisson'];
function protKey(r){
  const n=nrm(r.n);
  if(/\bfoie\b/.test(n))return 'Foie';
  if(/canard/.test(n))return 'Canard';
  if(r.c!=='dessert'&&r.c!=='sauce'&&/oeuf|omelette|frittata|quiche|tortilla|shakshuka|mimosa/.test(n)&&!/poulet|dinde|boeuf|thon|saumon|crevette|steak|bavette|sardine|cabillaud|colin|veau|porc/.test(n))return 'Œufs';
  const ids=r.par.map(x=>x[0]);
  for(const id of ids){const g=PROT.find(p=>p[1].includes(id));if(g)return g[0]}
  if(r.c!=='dessert'&&r.c!=='sauce'&&/oeuf|omelette|frittata|quiche|tortilla|shakshuka|mimosa/.test(n))return 'Œufs';
  return 'Sans viande ni poisson'}
function groupKey(r){
  const ids=r.par.map(x=>x[0]);
  if(state.grp==='cat')return CATS[r.c];
  if(state.grp==='prot')return protKey(r);
  if(state.grp==='fec'){for(const id of ids){const g=FEC.find(p=>p[1].includes(id));if(g)return g[0]}return 'Sans féculent'}
  if(state.grp==='leg'){const id=LEG.find(k=>ids.includes(k));return id?IT[id][1]:'Sans légume'}
  return '';
}
function groupOrder(){
  if(state.grp==='cat')return Object.values(CATS);
  if(state.grp==='prot')return PORD;
  if(state.grp==='fec')return FEC.map(p=>p[0]).concat(['Sans féculent']);
  if(state.grp==='leg')return LEG.map(k=>IT[k][1]).concat(['Sans légume']);
  return [];
}
function groupHtml(list){
  if(state.grp==='none')return list.map(card).join('');
  const b={};list.forEach(r=>{(b[groupKey(r)]=b[groupKey(r)]||[]).push(r)});
  const sub=state.grp==='cat'&&['p','k','f','l'].indexOf(state.sort)<0&&!state.frest;
  const sp=state.grp==='prot'&&['p','k','f','l'].indexOf(state.sort)<0&&!state.frest;
  const body=a=>{if(sp){let pc='';return a.map(r=>{const h=r.c!==pc?'<h3 class="gh2">'+(CATS[r.c]||r.c)+' <small>'+((state.sc||{})[groupKey(r)+'|'+r.c]||'')+'</small></h3>':'';pc=r.c;return h+card(r)}).join('')}if(!sub)return a.map(card).join('');const ks=new Set(a.map(protKey));if(ks.size<2)return a.map(card).join('');let pv='';return a.map(r=>{const k=protKey(r),h=k!==pv?'<h3 class="gh2">'+k+'</h3>':'';pv=k;return h+card(r)}).join('')};
  return groupOrder().filter(k=>b[k]).map(k=>'<h2 class="gh">'+k+' <small>'+b[k].length+'</small></h2>'+body(b[k])).join('');
}
try{const g0=localStorage.getItem('cp-grp');if(g0&&['cat','prot','fec','leg','none'].includes(g0)){state.grp=g0;$('grp').value=g0}}catch(e){}
$('grp').addEventListener('change',e=>{state.grp=e.target.value;try{localStorage.setItem('cp-grp',state.grp)}catch(er){}render()});

$('chips').addEventListener('change',e=>{if(e.target.id!=='catsel')return;state.cat=e.target.value;renderChips();render()});
$('sexsel').addEventListener('change',e=>setSex(e.target.value));
$('palauto').addEventListener('change',e=>{PALAUTO=e.target.checked;lsw('cp-palauto',PALAUTO);if(PALAUTO)state.pal=autoPal();renderPalier();if(state.view==='jr')renderDay();if(state.view==='sem')renderWeek();if(state.view==='ajd')renderHome()});
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;PALAUTO=false;lsw('cp-palauto',false);state.pal=+b.dataset.p;renderPalier();if(state.view==='jr')renderDay();if(state.view==='sem')renderWeek();if(state.view==='ajd')renderHome()});
$('q').addEventListener('input',e=>{state.q=e.target.value.trim();render()});
$('sort').addEventListener('change',e=>{state.sort=e.target.value;render()});
/* Photos perso : enregistrées dans le navigateur de l'appareil (IndexedDB), jamais envoyées ailleurs */
let DB=null; const PH={};let PHN=0;try{PHN=parseInt(localStorage.getItem('ph-new'),10)||0}catch(e){}
function phBanner(){const e=document.getElementById('phbn');if(!e)return;const n=Object.keys(PH).length?PHN:0;e.hidden=!n;e.innerHTML=n?'<div class="al al-warn" style="margin:0 0 10px"><p style="margin:0 0 8px">📷 <b>'+n+' photo'+(n>1?'s':'')+' pas encore sauvegardée'+(n>1?'s':'')+'.</b> Si l\'appareil vide sa mémoire, elle'+(n>1?'s seraient perdues':' serait perdue')+'.</p><button type="button" class="pri" data-phsave>Sauvegarder maintenant</button></div>':''}
document.addEventListener('click',e=>{if(!e.target.closest('[data-phsave]'))return;state.view='sav';renderViews();window.scrollTo(0,0)});
function dbOpen(){return new Promise(res=>{try{const q=indexedDB.open('carnet-proteine',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)}catch(e){res(null)}})}
function dbOpenRetry(n){return dbOpen().then(d=>d||(n>0?new Promise(r=>setTimeout(r,900)).then(()=>dbOpenRetry(n-1)):null))}
function dbAll(){return new Promise(res=>{try{const s=DB.transaction('p').objectStore('p');const ks=s.getAllKeys(),vs=s.getAll();vs.onsuccess=()=>{ks.result.forEach((k,i)=>{PH[k]=vs.result[i]});res()};vs.onerror=()=>res()}catch(e){res()}})}
function dbPut(k,v){try{if(!DB){if(window.toast)toast("Photo non enregistrée : stockage indisponible. Ferme puis rouvre l'appli.",true);return}const t=DB.transaction('p','readwrite'),s=t.objectStore('p');v?s.put(v,k):s.delete(k);t.onabort=t.onerror=()=>{if(window.toast)toast('Photo non enregistrée (stockage plein ?).',true)}}catch(e){if(window.toast)toast('Photo non enregistrée.',true)}}

/* ===== Remplacements possibles (même poids, écart indicatif) ===== */
const SUBS={
 poulet:[['Dinde','même poids, même cuisson (±5 kcal)'],['Blanc de dinde ou de poulet déjà cuit','plus rapide : réchauffe 2 min seulement']],
 dinde:[['Poulet','même poids, même cuisson (±5 kcal)'],['Veau (escalope)','même poids, plus tendre, +0 à 10 kcal']],
 blancpoulet:[['Blanc de dinde','même poids']],blancdinde:[['Blanc de poulet','même poids']],
 dindeh:[['Steak haché 5 %','même poids, +5 kcal, cuire à cœur'],['Poulet haché','même poids, ±5 kcal']],
 boeuf:[['Steak haché de dinde','même poids, ≈ −5 kcal, plus maigre'],['Bavette ou rumsteck en dés','même poids, +10 à 25 kcal/100 g, plus tendre']],
 rumsteck:[['Bavette','+20 kcal/100 g, plus de lipides'],['Veau ou filet mignon de porc','−20 à −30 kcal/100 g, plus maigre'],['Steak haché 5 %','même poids, plus simple']],
 veau:[['Filet mignon de porc','même poids, +10 kcal'],['Poulet ou dinde','même poids, +10 kcal']],
 porc:[['Veau','même poids, −10 kcal'],['Poulet ou dinde','même poids, ≈ −5 kcal']],
 cabillaud:[['Colin, merlu ou lieu noir','même poids, même cuisson (±5 kcal)'],['Saumon','−30 % de poids pour les mêmes kcal, plus de lipides']],
 colin:[['Cabillaud, merlu ou lieu noir','même poids, même cuisson']],merlu:[['Cabillaud, colin ou lieu noir','même poids, même cuisson']],lieu:[['Cabillaud, colin ou merlu','même poids, même cuisson']],
 saumon:[['Maquereau','même poids, ≈ égal'],['Cabillaud ou thon frais','−100 kcal/100 g, moins gras (ajoute 5 g d\'huile pour le moelleux)']],
 maquereau:[['Saumon','même poids, ≈ égal'],['Sardines en boîte (égouttées)','même poids, un peu moins gras']],
 thonfrais:[['Saumon','+100 kcal/100 g, plus gras'],['Cabillaud','même poids, cuisson 3 min par face']],
 thon:[['Saumon en boîte (au naturel)','+60 kcal/100 g'],['Poulet cuit effiloché','même poids, ≈ −5 kcal'],['Sardines au naturel','+35 kcal/100 g']],
 sardine:[['Thon au naturel','−45 kcal/100 g'],['Maquereau en boîte','même poids']],
 crevettes:[['Poisson blanc cuit en dés','même poids, un peu plus de kcal'],['Poulet cuit en dés','même poids, +10 kcal/100 g']],
 oeuf:[['2 blancs d\'œuf pour 1 œuf','−45 kcal, −5 g de lipides, −2 g de protéines']],
 skyr:[['Fromage blanc 0 %','même poids, −3 g de protéines'],['Yaourt grec 0 %','même poids, ≈ égal']],
 emmental:[['Mozzarella light','même poids, −150 kcal/100 g'],['Grana Padano','moitié moins : plus de goût pour moins de kcal']],
 mozza:[['Emmental','moitié moins, plus de goût']],
 riz:[['Pâtes complètes','même poids cru, +fibres, cuisson selon paquet'],['Semoule complète','même poids, 5 min à l\'eau chaude'],['Patate douce','pour 50 g de riz cru : 200 g de patate douce crue']],
 pates:[['Riz','même poids cru, −fibres'],['Semoule complète','même poids']],
 semoule:[['Riz','même poids cru'],['Pâtes complètes','même poids cru, +fibres']],
 pdt:[['Patate douce','même poids, +fibres, cuit un peu plus vite'],['Riz','pour 250 g de pommes de terre : 60 g de riz cru']],
 patate:[['Pommes de terre','même poids, −fibres'],['Carottes (en purée)','même poids, −50 kcal/100 g']],
 lent:[['Pois chiches ou haricots blancs','même poids égoutté']],pc:[['Lentilles ou haricots','même poids égoutté']],rouge:[['Haricots blancs ou lentilles','même poids égoutté']],blancs:[['Pois chiches ou lentilles','même poids égoutté']],
 vert:[['Brocoli','même poids, cuisson 4–5 min'],['Courgettes','même poids, cuisson 5 min'],['Petits pois','même poids, +40 kcal/100 g']],
 brocoli:[['Chou-fleur','même poids, cuisson 4–5 min'],['Haricots verts','même poids']],
 courgette:[['Aubergine','même poids, absorbe plus d\'huile'],['Poivrons','même poids, +10 kcal/100 g']],
 poivron:[['Courgettes','même poids, −10 kcal/100 g'],['Tomates','même poids']],
 epi:[['Épinards surgelés','même poids cru, égoutte bien'],['Salade ou chou','même poids, cuire plus longtemps']],
 carotte:[['Courgettes','même poids, −25 kcal/100 g'],['Chou rouge','même poids']],
 pois:[['Haricots verts','même poids, −40 kcal/100 g'],['Brocoli','même poids']],
 pain:[['Pain de mie complet','même poids'],['Wrap ou pita complet','même poids']],
 wrap:[['Pain pita complet','même poids'],['2 tranches de pain complet','≈ égal']],
 pita:[['Wrap complet','même poids']],
 banane:[['Pomme','même poids, −45 kcal/100 g'],['Framboises','même poids, −70 kcal/100 g']],
 pomme:[['Banane','+45 kcal/100 g'],['Poire','même poids']],
 miel:[['Édulcorant','0 kcal : retire ~20 kcal par cuillère à café']],
 farine:[['Flocons d\'avoine mixés','même poids, +fibres']],flocons:[['Farine complète','même poids, −fibres']],
 huile:[['Spray d\'huile','≈ 5 kcal au lieu de 90 par cuillère à soupe']],
 lait:[['Boisson végétale non sucrée','−20 kcal/100 ml, moins de protéines']]
};
function subsHTML(r){
  const seen=new Set(),rows=[];
  (r.par||[]).forEach(x=>{const c=x[0];if(seen.has(c)||!SUBS[c])return;seen.add(c);const it=ITEMS.find(y=>y[0]===c)||[c,c];rows.push('<li><b>'+esc(it[1])+'</b> → '+SUBS[c].map(a=>esc(a[0])+' <small>('+esc(a[1])+')</small>').join(' · ')+'</li>')});
  if(!rows.length)return '';
  return '<details class="rvd"><summary>↔ Remplacer un ingrédient</summary><ul class="subs">'+rows.join('')+'</ul><p class="note">Écarts indicatifs, au même poids cru. Si tu changes beaucoup, ajuste ensuite dans Journée.</p></details>';
}

/* ===== Import pas + poids depuis le presse-papiers (raccourci iPhone) ===== */
function nsteps(x){let t=String(x).replace(/[\s\u00a0\u202f]/g,'');if(/^\d{1,3}([.,]\d{3})+$/.test(t))t=t.replace(/[.,]/g,'');return parseFloat(t.replace(',','.'))}
async function clipImport(){
  let t='';
  try{t=await navigator.clipboard.readText()}catch(e){if(window.toast)toast('Impossible de lire le presse-papiers : autorise « Coller » puis réessaie.',false);return}
  const num=x=>parseFloat(String(x).replace(/[\s  ]/g,'').replace(',','.'));
  const pm=t.match(/pas\s*[=:]\s*([\d][\d\s  .,]*)/i),wm=t.match(/poids\s*[=:]\s*(\d+(?:[.,]\d+)?)/i),dm=t.match(/date\s*[=:]\s*(\d{4}-\d{2}-\d{2})/i);
  const d=dm?dm[1]:today(),st=pm?Math.round(nsteps(pm[1])):null,w=wm?num(wm[1]):null;
  const okS=st!==null&&st>=0&&st<100000,okW=w!==null&&w>=30&&w<=300;
  if(!okS&&!okW){if(window.toast)toast('Rien à importer : copie d\'abord le texte du raccourci (pas=… poids=…).',false);return}
  applyImport(d,okS?st:null,okW?w:null);
}
/* v380 : quand on ajoute un repas / aliment au jour, la ligne « + Recette » du repas reste à la même place à l'écran (avant, tout se décalait) */
document.addEventListener('click',e=>{const j=e.target.closest&&e.target.closest('[data-jmp]');if(!j)return;e.preventDefault();const k=j.dataset.jmp;
  const find=()=>[...document.querySelectorAll('#grid h2.gh')].find(h=>h.firstChild&&h.firstChild.textContent.trim()===k);
  let h=find();if(!h){state.lim=9999;render();h=find()}
  if(h)h.scrollIntoView({block:'start'})});
function FXOK(r){const x=state.fx||{};return (!x.fpx||r.p<=x.fpx)&&(!x.fkn||r.k>=x.fkn)&&(!x.fln||r.l>=x.fln)&&(!x.flx||r.l<=x.flx)&&(!x.fgn||r.g>=x.fgn)&&(!x.fgx||r.g<=x.fgx)&&(!x.ffn||r.f>=x.ffn)&&(!x.ffx||r.f<=x.ffx)}
function keepSlot(sl,fn){
  const sel='[data-pick="'+sl+'"]';let top=null;
  try{const b=document.querySelector(sel);if(b)top=b.getBoundingClientRect().top}catch(e){}
  fn();
  try{if(top!==null){const b=document.querySelector(sel);if(b){const y=b.getBoundingClientRect().top;if(y<70||y>innerHeight-160)document.body.scrollTop+=y-Math.round(innerHeight*0.3);else if(Math.abs(y-top)>1)document.body.scrollTop+=y-top}}}catch(e){}
}
/* v322 : quand 30 recettes de plus se chargent, la carte que tu regardes reste à la même place à l'écran (avant, l'écran sautait) */
function keepAnchor(fn){
  let key=null,top=0;
  try{const g=document.getElementById('grid'),hd=130;
    if(g){const cs=g.querySelectorAll('article.card');for(const c of cs){const r=c.getBoundingClientRect();if(r.bottom>hd){const d=c.querySelector('details[data-i]');if(d){key=d.getAttribute('data-i');top=r.top}break}}}}catch(e){}
  fn();
  try{if(key!==null){const d=document.querySelector('#grid details[data-i="'+key+'"]'),c=d&&d.closest('article');if(c){const dl=c.getBoundingClientRect().top-top;if(Math.abs(dl)>1)document.body.scrollTop+=dl}}}catch(e){}
}
function refreshAll(){['renderHome','renderDay','renderWeight','renderAct','renderHist','renderWeek'].forEach(f=>{try{if(typeof window[f]==='function')window[f]()}catch(e){}})}
function applyImport(d,st,w,ex){
  const out=[];
  if(st!==null){actDay(d).st=st;saveAct();out.push(fmtN(st)+' pas')}
  if(w!==null){const old=WT.find(x=>x.d===d&&!x.s)||{};WT=WT.filter(x=>!(x.d===d&&!x.s));WT.push(Object.assign({},old,{d,s:false,w},ex?Object.fromEntries(Object.entries(ex).filter(e=>e[1]>0)):{}));lsw('cp-w',WT);out.push(String(w).replace('.',',')+' kg')}
  if(window.toast)toast('✓ Importé : '+out.join(' et '));
  refreshAll();
}

/* ===== Lire une capture d'écran (Huawei Santé, balance…) : OCR + confirmation ===== */
function ocrParse(t){
  const n=String(t).replace(/[\u00a0\u202f]/g,' ');let w=null,st=null,d=null;
  /* poids : on prend la plus grande valeur en kg (le poids total dépasse toujours muscle, eau, os…) */
  const rk=/(?<![\d.,])(\d{2,3}(?:[.,]\d{1,2})?)\s*(?:kg|kgs)\b/gi;let m;
  while((m=rk.exec(n))){const v=parseFloat(m[1].replace(',','.'));if(v>=30&&v<=300&&(w===null||v>w))w=v}
  /* secours : le « kg » est parfois mal lu ; le poids est le gros chiffre juste après l'heure de la mesure (« à 07:33 66,1 ») */
  {const fb=n.match(/\d{1,2}[:h]\d{2}\s+(?<![\d.,])(\d{2,3}[.,]\d)(?![\d.,]*\s*(?:%|kcal))/);if(fb){const v=parseFloat(fb[1].replace(',','.'));if(v>=30&&v<=300)w=v}}
  /* pas : « 3 440/10 000 pas » -> 3 440 (le second nombre est l'objectif) */
  const num=s=>parseInt(String(s).replace(/[ .,]/g,''),10);
  const g=n.match(/(\d{1,3}(?:[ .,]\d{3})+|\d{1,6})\s*\/\s*(\d{1,3}(?:[ .,]\d{3})+|\d{1,6})\s*(?:pas|steps)/i);
  if(g){const v=num(g[1]);if(v>=0&&v<100000)st=v}
  else{
    const c=[],re=/(\d{1,3}(?:[ .,]\d{3})+|\d{3,5})(?!\d)(?!\s*(?:kg|kcal|km|min|%|m\b))/gi;let x;
    while((x=re.exec(n))){if(n.slice(Math.max(0,x.index-2),x.index).indexOf('/')>=0)continue;const v=num(x[1]);if(v>=100&&v<=60000){const ctx=n.slice(Math.max(0,x.index-40),x.index+x[0].length+40).toLowerCase();c.push({v,s:/\bpas\b|steps/.test(ctx)?2:0})}}
    c.sort((a,b)=>b.s-a.s||b.v-a.v);if(c.length&&c[0].s===2)st=c[0].v;
  }
  /* date : « ven. 20 nov. » */
  const MO=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];
  const dm=n.toLowerCase().replace(/é/g,'é').match(/\b(\d{1,2})\s+(janv|f[ée]vr|mars|avr|mai|juin|juil|ao[uû]t|sept|oct|nov|d[ée]c)/);
  if(dm){const mi=MO.findIndex(k=>dm[2].replace('é','e').replace('û','u').indexOf(k.replace('é','e').replace('û','u').slice(0,3))===0);
    if(mi>=0){const now=new Date();let y=now.getFullYear();const dt=new Date(y,mi,+dm[1]);if(dt>new Date(now.getTime()+864e5))y--;d=y+'-'+String(mi+1).padStart(2,'0')+'-'+String(+dm[1]).padStart(2,'0')}}
  return {w,st,d};
}
function ocrLoad(){return new Promise((ok,ko)=>{if(window.Tesseract)return ok();const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=ok;sc.onerror=()=>ko(new Error('load'));document.head.appendChild(sc)})}
function ocrBox(h){let e=document.getElementById('ocrov');if(!e){e=document.createElement('div');e.id='ocrov';e.setAttribute('role','dialog');document.body.appendChild(e)}e.innerHTML='<div class="ocrc">'+h+'</div>'}
function ocrClose(){const e=document.getElementById('ocrov');if(e)e.remove()}
async function ocrRun(file){
  ocrBox('<h3>Lecture de la capture…</h3><p class="note">Un instant, la première fois c\'est un peu plus long (téléchargement du lecteur). Il faut une connexion.</p>');
  let txt='';
  try{await ocrLoad();const wk=await Tesseract.createWorker('eng');const r=await wk.recognize(file);txt=r.data.text||'';try{await wk.terminate()}catch(e){}}
  catch(e){ocrBox('<h3>Lecture impossible</h3><p class="note">Le lecteur n\'a pas pu se charger (connexion ?). Tu peux saisir les valeurs à la main.</p>'+ocrForm(null,null)+'');return}
  const r=ocrParse(txt);
  ocrBox('<h3>Vérifie les valeurs</h3><p class="note">'+((r.st!==null||r.w!==null)?'Voici ce que j\'ai lu. Corrige si besoin, puis enregistre.':'Je n\'ai rien reconnu. Saisis les valeurs ou réessaie avec une capture plus nette.')+'</p>'+ocrForm(r.st,r.w,r.d));
}
function ocrForm(st,w,d){return '<div class="fm" style="border:0;padding:0"><label>Pas<input id="ocst" type="number" inputmode="numeric" value="'+(st===null?'':st)+'"></label><label>Poids (kg)<input id="ocw" type="text" inputmode="decimal" value="'+(w===null?'':String(w).replace('.',','))+'"></label><label>Date<input id="ocd" type="date" value="'+(d||today())+'"></label></div><div class="dact"><button type="button" class="pri" data-ocsave>Enregistrer</button><button type="button" data-occlose>Annuler</button></div>'}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ocrfile'){const f=e.target.files&&e.target.files[0];e.target.value='';if(f){if(OCRM==='fs')fsRun(f);else ocrRun(f)}}});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-ocr]')){const i=document.getElementById('ocrfile');if(i)i.click();return}
  if(e.target.closest('[data-occlose]')){ocrClose();return}
  if(e.target.closest('[data-ocsave]')){
    const st=parseInt(document.getElementById('ocst').value,10),w=parseFloat(String(document.getElementById('ocw').value).replace(',','.')),d=document.getElementById('ocd').value||today();
    const okS=!isNaN(st)&&st>=0&&st<100000,okW=!isNaN(w)&&w>=30&&w<=300;
    if(!okS&&!okW){if(window.toast)toast('Saisis au moins un pas ou un poids valide.',false);return}
    ocrClose();applyImport(d,okS?st:null,okW?w:null)}
});
/* ===== Import auto : une ou plusieurs captures (Huawei Santé, FatSecret), reconnues automatiquement ===== */
function fsApply(k,p,g,l,f){
  try{const dt=new Date();localStorage.setItem('cp-fs-at',String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0'))}catch(e){}
  const M=window.FSM;window.FSM=null;
  const sk=M?Object.values(M).reduce((a,x)=>a+(x.k||0),0):0;
  if(M&&sk>0&&sk<=k*1.1){
    const NM={pdj:'Petit déjeuner',dej:'Déjeuner',din:'Dîner',col:'Snacks / autre'};DAY={pdj:[],dej:[],col:[],din:[]};
    const sm={p:0,g:0,l:0,f:0};
    for(const sl in M){const x=M[sl];if(x&&x.k>0){DAY[sl].push({x:'FatSecret · '+NM[sl],k:x.k,p:x.p||0,g:x.g||0,l:x.l||0,f:x.f||0,q:1});sm.p+=x.p||0;sm.g+=x.g||0;sm.l+=x.l||0;sm.f+=x.f||0}}
    const rk=k-sk;
    if(rk>Math.max(30,k*0.05))DAY.col.push({x:'FatSecret · reste du jour (repas non lu)',k:rk,p:Math.max(0,p-sm.p),g:Math.max(0,g-sm.g),l:Math.max(0,l-sm.l),f:Math.max(0,f-sm.f),q:1});
  }else DAY={pdj:[],dej:[],col:[],din:[{x:'Journal FatSecret',k,p,g,l,f,q:1}]};
  saveDay();
  LOG[today()]={k:Math.round(k),p:Math.round(p*10)/10,g:Math.round(g*10)/10,l:Math.round(l*10)/10,f:Math.round(f*10)/10};saveLog();
}
/* ===== Huawei Santé « Données de mesure corporelle » : lecture par étiquette ===== */
function bodyParse(t){
  const n=String(t).replace(/[  ]/g,' ');
  const F=[ /* champ, étiquette, forme de la valeur, min, max */
    ['imc',/\bIMC\b/i,'d',10,50],
    ['b',/graisse\s+corporelle/i,'d',3,60],
    ['m',/musculai(?!re)/i,'kg',10,80],
    ['mt',/masse\s+musculaire/i,'kg',10,100],
    ['vf',/graisse\s+visc/i,'d',1,30],
    ['bmr',/taux\s+m[ée]tabol/i,'k',800,4500],
    ['wa',/masse\s+hydrique/i,'d',30,80],
    ['pr',/prot[ée]ines/i,'d',5,40],
    ['bn',/densit[ée]\s+min/i,'kg',1,6]];
  const nums=[];let m;
  const re=/(?<![\d.,])(\d{1,2}\s?\d{3}|\d{1,3}[.,]\d{1,2}(?![\d])|\d{1,3})(?![\d,.]*\d)(\s*(?:kg|kcal|%)?)/gi;
  while((m=re.exec(n))){const raw=m[1],tok=raw.replace(/\s/g,'');const v=/\d\s\d{3}$/.test(raw)||/^\d{4,5}$/.test(tok)?parseInt(tok,10):parseFloat(tok.replace(',','.'));
    const u=(m[2]||'').trim().toLowerCase();const dec=/[.,]\d$/.test(raw);
    nums.push({i:m.index,v,u,dec,used:false})}
  const pos=F.map(f=>{const mm=n.match(f[1]);return mm?{f,i:mm.index}:null}).filter(Boolean).sort((a,b)=>a.i-b.i);
  const out={};
  pos.forEach(({f,i})=>{
    const c=nums.find(x=>!x.used&&x.i>i&&x.v>=f[3]&&x.v<=f[4]&&(f[2]==='kg'?x.u==='kg':f[2]==='k'?x.u==='kcal':x.dec));
    if(c){c.used=true;out[f[0]]=c.v}});
  const cnt=['b','m','mt','vf','bmr','wa','pr','bn'].filter(k=>out[k]!==undefined).length;
  return cnt>=3?out:null;
}
/* lecture par position : chaque valeur est la ligne alignée à gauche juste sous son nom */
function layoutBody(words){
  if(!Array.isArray(words)||words.length<10)return null;
  const W=words.map(x=>({t:String(x.text||'').toLowerCase().replace(/[^a-zà-ÿ0-9.,%:\/'-]/g,''),raw:String(x.text||''),x0:x.bbox.x0,y0:x.bbox.y0,x1:x.bbox.x1,y1:x.bbox.y1}));
  const L=[
    ['imc',[/^imc$/],'d',10,50],
    ['b',[/^graisse$/,/^corporelle/],'d',3,60],
    ['m',[/^masse$/,/^musculai(?!re)/],'kg',10,80],
    ['mt',[/^masse$/,/^musculaire/],'kg',10,100],
    ['vf',[/^graisse$/,/^visc/],'d',1,30],
    ['bmr',[/^taux$/,/^m[eé]tabol/],'k',800,4500],
    ['wa',[/^masse$/,/^hydrique/],'d',30,80],
    ['pr',[/^prot[eé]ines$/],'d',5,40],
    ['bn',[/^densit[eé]$/,/^min/],'kg',1,6]];
  const out={};
  L.forEach(([k,seq,ty,lo,hi])=>{
    for(let i=0;i+seq.length<=W.length;i++){
      if(!seq.every((re,j)=>re.test(W[i+j].t)))continue;
      const ws=W.slice(i,i+seq.length),lx=Math.min(...ws.map(x=>x.x0)),ly1=Math.max(...ws.map(x=>x.y1)),lh=Math.max(20,ly1-Math.min(...ws.map(x=>x.y0)));
      const below=W.filter(x=>x.y0>=ly1-6&&x.y0-ly1<=Math.max(170,lh*5)&&Math.abs(x.x0-lx)<=45);
      if(!below.length)continue;
      const y=Math.min(...below.map(x=>x.y0)),first=below.filter(x=>Math.abs(x.y0-y)<=lh*0.6).sort((a,b)=>a.x0-b.x0)[0];
      const line=W.filter(x=>Math.abs(x.y0-first.y0)<=lh*0.6&&x.x0>=first.x0-4&&x.x0<=first.x0+360).sort((a,b)=>a.x0-b.x0).map(x=>x.raw).join(' ');
      let m,v=null;
      if(ty==='k'){m=line.match(/(\d[\d ]{0,3}\d{3})/);if(m)v=parseInt(m[1].replace(/\s/g,''),10)}
      else if(ty==='kg'){m=line.match(/^\s*(\d{1,3}[.,]\d{1,2})/);if(m)v=parseFloat(m[1].replace(',','.'))}
      else{m=line.match(/^\s*(\d{1,3}[.,]\d)(?!\d)/);if(m)v=parseFloat(m[1].replace(',','.'))}
      if(v!==null&&v>=lo&&v<=hi){out[k]=v;break}
    }});
  const cnt=['b','m','mt','vf','bmr','wa','pr','bn'].filter(k=>out[k]!==undefined).length;
  return cnt>=3?out:null;
}
function autoMerge(txts,wds){
  const R={st:null,w:null,d:null,fs:null,body:null};
  txts.forEach((t,ti)=>{
    const kv=String(t).match(/pas\s*[=:]\s*(\d{1,6})/i),kw=String(t).match(/poids\s*[=:]\s*(\d{2,3}(?:[.,]\d{1,2})?)/i);
    if(kv&&R.st===null)R.st=+kv[1];if(kw&&R.w===null)R.w=parseFloat(kw[1].replace(',','.'));
    const f=fsParse(t),fm=window.FSM,isFs=!!(f&&[f.p,f.g,f.l].filter(x=>x!==null).length>=2),bd=isFs?null:(layoutBody(wds&&wds[ti])||bodyParse(t));
    if(isFs){if(!R.fs){R.fs=f;R.fsm=fm}else if(!R.fsm&&fm)R.fsm=fm}
    else if(bd){const a=ocrParse(t);if(!R.body)R.body=bd;if(R.w===null&&a.w!==null)R.w=a.w;if(a.d&&!R.d)R.d=a.d}
    else{const a=ocrParse(t);if(a.st!==null&&R.st===null)R.st=a.st;if(a.w!==null&&R.w===null)R.w=a.w;if(a.d&&!R.d)R.d=a.d}
  });
  window.FSM=R.fsm||null;
  return R;
}
function autoForm(r,raw){
  const v=(x,d)=>x===null||x===undefined?'':String(d===2?Math.round(x*100)/100:d?Math.round(x*10)/10:Math.round(x)).replace('.',',');
  const f=(id,lab,x,d,ty)=>'<label>'+lab+'<input id="'+id+'" type="'+(ty||'text')+'" inputmode="decimal" value="'+(ty==='date'?x:v(x,d))+'"></label>';
  const fs=r.fs||{},bd=r.body||{};
  const hasS=r.st!==null,hasW=r.w!==null||!!r.body,hasF=!!r.fs,none=!hasS&&!hasW&&!hasF;
  const sec=(title,on,inner)=>on||none?(title?'<h4 style="margin:10px 0 4px">'+title+'</h4>':'')+inner:'<details class="flt" style="margin-top:8px"><summary>'+(title||'Autres champs')+' (non reconnu)</summary><div style="padding-top:6px">'+inner+'</div></details>';
  const G=(x)=>'<div class="fm" style="border:0;padding:0">'+x+'</div>';
  const sSt=sec('Pas',hasS,G(f('aust','Pas',r.st,0)));
  const sW=sec('Pesée',hasW,G(f('aucw','Poids (kg)',r.w,1))+'<details class="flt"'+(r.body?' open':'')+'><summary>Impédancemètre (Huawei)</summary><div class="fm" style="border:0;padding:8px 0 0">'+f('aub','Graisse corporelle (%)',bd.b,1)+f('aum','Muscle squelettique (kg)',bd.m,1)+f('aumt','Masse musculaire (kg)',bd.mt,1)+f('auvf','Graisse viscérale',bd.vf,1)+f('aubmr','Taux métabolique (kcal)',bd.bmr,0)+f('auwa','Eau (%)',bd.wa,1)+f('aupr','Protéines (%)',bd.pr,1)+f('aubn','Densité minérale (kg)',bd.bn,2)+'</div></details>');
  const sD='<div class="fm" style="border:0;padding:0;margin-top:8px">'+f('aucd','Date (pas, pesée et journal)',r.d||today(),0,'date')+'</div>';
  const sF=sec('Journal FatSecret (aujourd\'hui)',hasF,G(f('auk','Calories',fs.k,0)+f('aup','Protéines (g)',fs.p,1)+f('aug','Glucides (g)',fs.g,1)+f('aul','Lipides (g)',fs.l,1)+f('auf','Fibres (g)',fs.f,1)));
  return sSt+sW+sD+sF
   +'<p class="note">Seuls les champs remplis sont enregistrés : le reste n\'est pas modifié.</p><div class="dact"><button type="button" class="pri" data-ausave>💾 Valider l\'import</button><button type="button" data-occlose>Annuler</button></div>'+(raw?'<details style="margin-top:8px"><summary class="note">Texte lu sur la capture</summary><pre style="white-space:pre-wrap;font-size:11px">'+esc(String(raw).slice(0,1800))+'</pre></details>':'')}
async function autoRun(files){
  const n=files.length;
  ocrBox('<h3>Lecture '+(n>1?'des '+n+' captures':'de la capture')+'…</h3><p class="note">Un instant, la première fois c\'est un peu plus long. Il faut une connexion.</p>');
  const txts=[],wds=[];let wk=null;
  try{await ocrLoad();wk=await Tesseract.createWorker('eng');
    for(const f of files){const r=await wk.recognize(f);txts.push(r.data.text||'');wds.push(r.data.words||null)}
    try{await wk.terminate()}catch(e){}}
  catch(e){ocrBox('<h3>Lecture impossible</h3><p class="note">Le lecteur n\'a pas pu se charger (connexion ?). Tu peux saisir les valeurs à la main.</p>'+autoForm({st:null,w:null,d:null,fs:null}));return}
  const r=autoMerge(txts,wds),any=r.st!==null||r.w!==null||r.fs||r.body;
  const got=[r.st!==null?'pas':'',r.w!==null?'poids':'',r.body?'impédancemètre':'',r.fs?'journal FatSecret':''].filter(Boolean).join(', ');
  ocrBox('<h3>Vérifie les valeurs</h3><p class="note">'+(any?'J\'ai reconnu : '+got+'. Corrige si besoin, puis enregistre.':'Je n\'ai rien reconnu. Saisis les valeurs ou réessaie avec une capture plus nette.')+'</p>'+autoForm(r,txts.join('\n---\n')));
}

/* ===== Photo d'étiquette nutritionnelle ===== */
/* ===== lecture d'étiquette nutritionnelle ===== */
function nutriCands(num,unit,dec){
  const sep=/[.,]/.test(num),n=parseFloat(num.replace(',','.'));if(isNaN(n))return [];
  if(unit==='mg')return [{v:n/1000}];
  const out=[];const add=(v,sus)=>{if(!isNaN(v)&&v>=0&&v<=100&&!out.some(o=>o.v===v))out.push({v,sus:!!sus})};
  if(!sep&&!unit&&num.length===3&&n>100&&!/9$/.test(num)){const st=num.slice(0,-1);add(parseFloat(st),1);add(parseFloat(st.slice(0,-1)+'.'+st.slice(-1)),1);return out}
  if(/^(g|9|q|8)$/.test(unit)){
    add(n);
    if(dec&&!sep&&num.length===2)add(n/10,1);   /* virgule perdue : « 45 g » pour 4,5 g */
    return out}
  if(/9$/.test(num)&&num.replace(/[.,]/g,'').length>=2){
    const st=num.slice(0,-1).replace(/[.,]$/,''),sv=parseFloat(st.replace(',','.'));
    if(n>100||(sep&&/[.,]\d{2}$/.test(num)))add(sv,1);else{add(n);add(sv,1)}
    if(!sep&&st.length>=2)add(parseFloat(st.slice(0,-1)+'.'+st.slice(-1)),1);
  }else{add(n);if(dec&&!sep&&num.length===2)add(n/10,1)}
  return out;
}
function nutriParse(t){
  const L=String(t).replace(/[  ]/g,' ').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().split(/\n+/);
  const LAB={p:[/prot[a-z]*/],g:[/glucides|hydrates? de carbone|carbohydrat[a-z]*/,/sucre|dont/],l:[/matieres? grasses?|lipides|\bfat\b/,/satur|dont/],f:[/fibres?/],s:[/sucres?/],a:[/satur[a-z]*/],e:[/\bsel\b|salt/]};
  const grab=key=>{
    const [ok,no]=LAB[key];
    for(let i=0;i<L.length;i++){const l=L[i];const m=ok.exec(l);if(!m||(no&&no.test(l)))continue;
      let r=l.slice(m.index+m[0].length).replace(/\bkj\b|k\)/g,' ');
      const re=/(?<![\d.,])(\d{1,4}(?:[.,]\d{1,3})?)\s?([a-z9]{0,2})(?![\d,.])/;
      let t=re.exec(r);
      if(!t&&L[i+1]&&!/[a-z]{4,}/.test(L[i+1]))t=re.exec(L[i+1]);
      if(t){const c=nutriCands(t[1],t[2],key==='a'||key==='s');if(c.length)return c}}
    return null};
  let k=null;
  for(const l of L){const m=/(\d{2,4})\s*(?:kcal|keal|kcai|k cal|kca)/.exec(l);if(m){const v=+m[1];if(v>=5&&v<=950){k=v;break}}}
  if(k===null){for(const l of L){if(!/energi|energy|valeur/.test(l))continue;const m=/(\d[\d ]{2,5})\s*(?:kj|k\)|kl|ki)/.exec(l);if(m){const v=Math.round(parseInt(m[1].replace(/ /g,''),10)/4.184);if(v>=5&&v<=950){k=v;break}}}}
  const C={};for(const x of ['p','g','l','f','s','a','e'])C[x]=grab(x);
  return {k,C};
}
/* lecture par position : colonne « pour 100 g », lignes dans l'ordre habituel (graisses, saturés, glucides, sucres, fibres, protéines, sel) */
function nutriLayout(words){
  if(!Array.isArray(words)||words.length<8)return null;
  const W=words.map(w=>({cf:typeof w.confidence==='number'?w.confidence:100,t:String(w.text||'').trim(),x:(w.bbox.x0+w.bbox.x1)/2,y:(w.bbox.y0+w.bbox.y1)/2,h:w.bbox.y1-w.bbox.y0})).filter(w=>w.t);
  let yE=-1,kc=null;
  W.forEach(w=>{if(/kcal|kj|^\(\d{3}$/i.test(w.t)||/^\(?\d{3,4}$/.test(w.t)&&false){yE=Math.max(yE,w.y)}});
  const m=W.find(w=>/^\(?(\d{2,4})$/.test(w.t)&&W.some(z=>/kcal/i.test(z.t)&&Math.abs(z.y-w.y)<w.h&&z.x>w.x));if(m)kc=+m.t.replace('(','');
  const num=W.filter(w=>/^\d[\d.,]*[a-z9]?\.?$/i.test(w.t)&&!/^\(/.test(w.t)&&!(/^\d{4,}$/.test(w.t)&&!/[a-z]$/i.test(w.t)&&w.t.length>=4));
  if(num.length<4)return {k:kc,C:null};
  const hs=num.map(w=>w.h).sort((a,b)=>a-b),mh=hs[hs.length>>1];
  /* colonnes : on regroupe par abscisse, on garde la plus à gauche qui a au moins 4 valeurs */
  const cl=[];num.slice().sort((a,b)=>a.x-b.x).forEach(w=>{const c=cl.find(c=>Math.abs(c.x-w.x)<mh*2.2);if(c){c.w.push(w);c.x=c.w.reduce((a,z)=>a+z.x,0)/c.w.length}else cl.push({x:w.x,w:[w]})});
  const col=cl.filter(c=>c.w.length>=4).sort((a,b)=>a.x-b.x)[0];if(!col)return {k:kc,C:null};
  let rows=col.w.filter(w=>yE<0||w.y>yE+mh*0.8).sort((a,b)=>a.y-b.y);
  const R=[];rows.forEach(w=>{const r=R[R.length-1];if(r&&Math.abs(r.y-w.y)<mh*0.9)r.w.push(w);else R.push({y:w.y,w:[w]})});
  const F=['l','a','g','s','f','p','e'];let asg={};
  if(R.length===7)R.forEach((r,i)=>asg[F[i]]=r);
  else if(yE>=0&&R.length>=3){const d=[];for(let i=1;i<R.length;i++)d.push(R[i].y-R[i-1].y);const pitch=Math.min(...d.filter(v=>v>mh*1.5))||Infinity;
    if(isFinite(pitch))R.forEach(r=>{const i=Math.round((r.y-yE)/pitch)-1;if(i>=0&&i<7&&!asg[F[i]])asg[F[i]]=r})}
  const C={},CF={};
  for(const x in asg){const r=asg[x];const parts=r.w.map(z=>z.t).join('');
    const mm=/^(\d[\d.,]*?)([a-z9]{0,2})\.?$/i.exec(parts.replace(/[\s]/g,''));if(!mm)continue;
    const c=nutriCands(mm[1].replace(/[.,]$/,''),mm[2].toLowerCase(),x==='a'||x==='s'||x==='p'||x==='f'||x==='g'||x==='l');if(c.length){c.forEach(o=>o.cf=Math.min(...r.w.map(z=>z.cf)));C[x]=c}}
  return {k:kc,C:Object.keys(C).length>=3?C:null};
}
function nutriMerge(texts,wordsList){
  const R=texts.map(nutriParse);
  (wordsList||[]).forEach(w=>{const r=nutriLayout(w);if(r)R.push({k:r.k,C:r.C||{},lay:true})});
  const kl=R.map(r=>r.k).filter(v=>v!==null&&v>=5&&v<=950);
  const kc={};kl.forEach(v=>kc[v]=(kc[v]||0)+1);const kmax=Math.max(1,...Object.values(kc));
  const T={};
  const lay=R.filter(r=>r.lay&&r.C&&Object.keys(r.C).length>=5);
  ['p','g','l','f','s','a','e'].forEach(x=>{const m={};
    (lay.length&&lay.some(r=>r.C[x])?lay:R).forEach(r=>{const c=r.C&&r.C[x];if(c)c.forEach((o,i)=>{const b=m[o.v]||(m[o.v]={v:o.v,w:0,sus:true,cf:100});if(o.cf!==undefined)b.cf=Math.min(b.cf,o.cf);b.w+=(i===0?1:0.6)*(r.lay?1.2:1);if(!o.sus)b.sus=false})});
    T[x]=Object.values(m).sort((a,b)=>b.w-a.w).slice(0,3)});
  const M=['p','g','l','f'].filter(x=>T[x].length);
  const kopts=Object.keys(kc).length?Object.keys(kc).map(v=>({k:+v,pen:0.1*(1-kc[v]/kmax)})):[{k:null,pen:0}];
  const solve=(extra)=>{let best=null,bs=1e9,K=null;
    kopts.forEach(ko=>{
      const walk=(i,cur,pen)=>{if(i===M.length){const v=x=>cur[x]===undefined?0:cur[x];const est=4*v('p')+4*v('g')+9*v('l')+2*v('f');
          const sc=(ko.k?Math.abs(est-ko.k)/ko.k:0)+pen+ko.pen;if(sc<bs-1e-9){bs=sc;best=Object.assign({},cur);K=ko.k;best._e=ko.k?Math.abs(est-ko.k)/ko.k:0}return}
        const mx=T[M[i]][0].w;T[M[i]].forEach(c=>{cur[M[i]]=c.v;walk(i+1,cur,pen+0.1*(1-c.w/mx)+(c.sus?0.12:0))})};
      if(M.length)walk(0,{},0);else K=ko.k});
    return {best,K}};
  let {best,K}=solve();
  const out={k:K,p:null,g:null,l:null,f:null,s:null,a:null,e:null,_derived:null};
  if(best)for(const x of M)out[x]=best[x];
  const est0=()=>4*(out.p||0)+4*(out.g||0)+9*(out.l||0)+2*(out.f||0);
  /* si les macros ne collent pas avec les calories : on recalcule la valeur la plus douteuse à partir des autres */
  if(K&&M.length>=3&&Math.abs(est0()-K)/K>0.10){
    const cf={p:4,g:4,l:9,f:2};let pick=null,ps=1e9;
    const minA=T.a.length?Math.min(...T.a.map(o=>o.v)):0,minS=T.s.length?Math.min(...T.s.map(o=>o.v)):0;
    M.forEach((x,ix)=>{const rest=est0()-cf[x]*out[x];const d=(K-rest)/cf[x];if(d<0||d>100)return;
      const top=T[x].find(o=>o.v===out[x])||T[x][0];
      const viol=(x==='l'&&minA>out.l+0.01)||(x==='g'&&minS>out.g+0.01)?0:1;   /* 0 = incohérent avec « dont saturés / sucres » */
      const allSus=T[x].every(o=>o.sus)?0:1;
      const sc=viol*1000+allSus*500+(top.cf===undefined?100:top.cf)*2+top.w*0.1+ix*0.001;
      if(sc<ps){ps=sc;pick={x,d}}});
    if(pick){const x0=T[pick.x].map(o=>o.v).find(v=>Math.abs(v-pick.d)<=Math.max(0.3,pick.d*0.12));const v=x0!==undefined?x0:Math.round(pick.d*10)/10;out[pick.x]=Math.abs(v-Math.round(v))<0.25?Math.round(v):v;out._derived=pick.x}}
  if(T.s.length){const c=T.s.find(o=>out.g===null||o.v<=out.g+0.01);out.s=(c||T.s[0]).v}
  if(T.a.length){const c=T.a.find(o=>out.l===null||o.v<=out.l+0.01);out.a=(c||T.a[0]).v}
  if(T.e.length){const c=T.e.find(o=>o.v<=15);out.e=c?c.v:null}
  if(out.k===null&&M.length>=3)out.k=Math.round(est0());
  out._lay=lay.length>=1;
  out._err=out.k&&M.length>=3?Math.abs(est0()-out.k)/out.k:null;
  return out;
}

/* prépare la photo : redimensionne, niveaux de gris, puis 3 versions (brute, fond égalisé, noir et blanc) */
async function nutriImgs(file){
  let bmp;try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){bmp=await new Promise((ok,ko)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=ko;im.src=URL.createObjectURL(file)})}
  const sw=bmp.width,sh=bmp.height,W=Math.max(1400,Math.min(1800,sw)),H=Math.round(sh*W/sw);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(bmp,0,0,W,H);
  const id=cx.getImageData(0,0,W,H),d=id.data,n=W*H,gray=new Float32Array(n);
  for(let i=0;i<n;i++)gray[i]=0.299*d[i*4]+0.587*d[i*4+1]+0.114*d[i*4+2];
  const put=f=>{for(let i=0;i<n;i++){const v=f(i);d[i*4]=d[i*4+1]=d[i*4+2]=v;d[i*4+3]=255}cx.putImageData(id,0,0);return new Promise(ok=>cv.toBlob(ok,'image/png'))};
  const A=await put(i=>gray[i]);
  /* moyenne locale (image intégrale) pour supprimer les ombres et l'éclairage inégal */
  const S=new Float64Array((W+1)*(H+1));
  for(let y=0;y<H;y++){let row=0;for(let x=0;x<W;x++){row+=gray[y*W+x];S[(y+1)*(W+1)+x+1]=S[y*(W+1)+x+1]+row}}
  const r=22,mean=new Float32Array(n);
  for(let y=0;y<H;y++){const y0=Math.max(0,y-r),y1=Math.min(H,y+r+1);for(let x=0;x<W;x++){const x0=Math.max(0,x-r),x1=Math.min(W,x+r+1);
    mean[y*W+x]=(S[y1*(W+1)+x1]-S[y0*(W+1)+x1]-S[y1*(W+1)+x0]+S[y0*(W+1)+x0])/((y1-y0)*(x1-x0))}}
  const B=await put(i=>Math.max(0,Math.min(255,gray[i]/Math.max(mean[i],1)*215)));
  const C=await put(i=>gray[i]<mean[i]*0.88?0:255);
  try{bmp.close&&bmp.close()}catch(e){}
  return [[A,3],[B,4],[C,6]];
}
async function nutriScan(file,mode){
  const st=document.getElementById('nphs');const say=h=>{if(st){st.hidden=false;st.innerHTML=h}};
  say('Lecture de l\'étiquette… un instant (la première fois, le lecteur se télécharge).');
  const texts=[],wl=[];let r=null;
  const RT='<br><button type="button" class="nretry" data-nphoto="'+mode+'">📷 Reprendre une photo</button>';
  const good=x=>x&&x._lay&&['k','p','g','l','f','s','a','e'].every(k=>x[k]!==null&&x[k]!==undefined)&&x._err!==null&&x._err<=0.10;
  try{
    await ocrLoad();const imgs=await nutriImgs(file);const wk=await Tesseract.createWorker('fra');
    const plan=[[0,3],[0,11],[1,4],[2,6]];
    for(let i=0;i<plan.length;i++){say('Lecture de l\'étiquette… '+(i+1)+'/'+(i<2?2:plan.length));
      try{await wk.setParameters({tessedit_pageseg_mode:String(plan[i][1])})}catch(e){}
      const rr=await wk.recognize(imgs[plan[i][0]][0]);texts.push(rr.data.text||'');wl.push(rr.data.words||null);
      if(i>=1){r=nutriMerge(texts,wl);if(good(r))break}}
    try{await wk.terminate()}catch(e){}
  }catch(e){if(!texts.length){say('Lecture impossible (connexion ?). Réessaie ou saisis les valeurs à la main.'+RT);return}}
  if(!r)r=nutriMerge(texts,wl);
  const ID=mode==='w'?{k:'wfk',p:'wfp',g:'wfg',l:'wfl',f:'wff'}:{k:'xk',p:'xp',g:'xg',l:'xl',f:'xf',s:'xs',a:'xa',e:'xe'};
  let n=0;for(const key in ID){const el=document.getElementById(ID[key]);if(el&&r[key]!==null&&r[key]!==undefined){el.value=String(Math.round(r[key]*(key==='e'?100:10))/(key==='e'?100:10)).replace('.',',');el.dispatchEvent(new Event('input',{bubbles:true}));n++}}
  const fm=document.getElementById(mode==='w'?'wfm':'fm');if(fm&&n){fm.value='100';fm.dispatchEvent(new Event('change',{bubbles:true}))}
  const lab=document.querySelector('.lab');if(lab&&(r.s!==null||r.a!==null||r.e!==null))lab.open=true;
  const bad=r._err!==null&&r._err>0.2,NM={p:'protéines',g:'glucides',l:'lipides',f:'fibres'};
  say(n>=3?(bad?'⚠ Valeurs lues (pour 100 g), mais elles ne collent pas bien avec les calories : vérifie chaque chiffre avant d\'enregistrer.'+RT:r._derived?'✓ Valeurs lues (pour 100 g). Les '+NM[r._derived]+' étaient illisibles : je les ai recalculées avec les calories, vérifie-les.'+RT:'✓ Valeurs lues (pour 100 g). Vérifie-les, puis donne un nom et la quantité.'+RT):'Je n\'ai pas bien lu l\'étiquette. Recadre sur le tableau des valeurs nutritionnelles, bien net, ou saisis à la main.'+RT);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nphoto]');if(!b)return;const i=document.getElementById('nphf');if(i){i.dataset.mode=b.dataset.nphoto;i.click()}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='nphf'){const f=e.target.files&&e.target.files[0],m=e.target.dataset.mode;e.target.value='';if(f)nutriScan(f,m)}});

/* liste de suggestions */
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-sugo]');
  if(o){const [k,i]=o.dataset.sugo.split(':'),id=+i;state['so'+k]=state['so'+k]===id?null:id;k==='w'?renderWeek():renderDay();return}
  const a=e.target.closest('[data-sugall]');
  if(a){const k=a.dataset.sugall;state['sa'+k]=!state['sa'+k];k==='w'?renderWeek():renderDay();return}
  const sl=e.target.closest('[data-sugsl]');
  if(sl){const [k,v]=sl.dataset.sugsl.split(':');if(k==='w')state.wsl=v;else state.sug=v;const se=document.getElementById(k==='w'?'wsugsel':'sugsel');if(se)se.value=v;sl.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===sl)));return}
});
document.addEventListener('input',e=>{
  if(!e.target.matches||!e.target.matches('[data-sgq]'))return;
  const q=e.target.value.trim().toLowerCase(),box=e.target.parentNode;
  box.classList.toggle('sgsearch',!!q);
  box.querySelectorAll('.sgr').forEach(r=>{r.hidden=!!q&&r.dataset.n.indexOf(q)<0})
});

/* sécurité : double appui pour supprimer */
(function(){
  const SEL='[data-wdel],[data-asdel],[data-hldel],[data-cdel],.pdel';
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest(SEL);
    if(!b)return;
    if(b.dataset.armed==='1'){b.dataset.armed='0';return}   /* 2e appui : l'action normale se déroule */
    e.stopImmediatePropagation();e.preventDefault();
    document.querySelectorAll('[data-armed="1"]').forEach(x=>{x.dispatchEvent(new Event('disarm'))});
    const old=b.innerHTML;b.dataset.armed='1';b.classList.add('cfm');b.innerHTML='Supprimer ?';
    const off=()=>{if(b.dataset.armed==='1'){b.dataset.armed='0';b.classList.remove('cfm');b.innerHTML=old}};
    b.addEventListener('disarm',off,{once:true});setTimeout(off,3500);
  },true);
})();
document.addEventListener('change',e=>{if(e.target&&e.target.id==='autofile'){const fl=Array.from(e.target.files||[]).slice(0,6);e.target.value='';if(fl.length)autoRun(fl)}});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-auto]')){const i=document.getElementById('autofile');if(i)i.click();return}
  if(e.target.closest('[data-ausave]')){
    const rd=id=>{const x=parseFloat(String(document.getElementById(id).value).replace(',','.'));return isNaN(x)?0:x};
    const st=Math.round(rd('aust')),w=rd('aucw'),d=document.getElementById('aucd').value||today(),k=rd('auk');
    const okS=st>0&&st<100000,okW=w>=30&&w<=300,okF=k>0;
    if(!okS&&!okW&&!okF){if(window.toast)toast('Saisis au moins une valeur.',false);return}
    const out=[];
    if(okF){if(d===today())fsApply(k,rd('aup'),rd('aug'),rd('aul'),rd('auf'));else{const r1=x=>Math.round(rd(x)*10)/10;LOG[d]={k:Math.round(k),p:r1('aup'),g:r1('aug'),l:r1('aul'),f:r1('auf')};saveLog()}out.push('journal FatSecret')}
    const ex={b:rd('aub'),m:rd('aum'),mt:rd('aumt'),vf:rd('auvf'),bmr:rd('aubmr'),wa:rd('auwa'),pr:rd('aupr'),bn:rd('aubn')};
    ocrClose();
    if(okS||okW){applyImport(d,okS?st:null,okW?w:null,okW?ex:null)}
    else{if(window.toast)toast('✓ Journal FatSecret importé');refreshAll()}
    if(okF)refreshAll();
  }
},true);
function autoText(txts){
  const r=autoMerge(txts),any=r.st!==null||r.w!==null||r.fs||r.body;
  const got=[r.st!==null?'pas':'',r.w!==null?'poids':'',r.body?'impédancemètre':'',r.fs?'journal FatSecret':''].filter(Boolean).join(', ');
  ocrBox('<h3>Vérifie les valeurs</h3><p class="note">'+(any?'J\'ai reconnu : '+got+'. Corrige si besoin, puis enregistre.':'Rien reconnu dans ce texte. Saisis les valeurs à la main.')+'</p>'+autoForm(r));
}
function autoPasteBox(msg){
  ocrBox('<h3>Coller</h3><p class="note">'+(msg||'')+'Touche longuement le cadre ci-dessous puis « Coller » : une capture d\'écran copiée ou du texte (ex. « pas=3440 poids=66,1 »).</p><textarea id="aupaste" rows="4" style="width:100%;box-sizing:border-box" placeholder="Touche longuement ici, puis Coller"></textarea><div class="dact"><button type="button" data-autotxt>Lire le texte</button><button type="button" data-occlose>Annuler</button></div>');
  setTimeout(()=>{const t=document.getElementById('aupaste');if(t)t.focus()},50);
}
async function autoClip(){
  try{
    const items=await navigator.clipboard.read(),imgs=[],txt=[];
    for(const it of items){
      const ty=it.types.find(x=>x.indexOf('image/')===0);
      if(ty){imgs.push(await it.getType(ty))}
      else if(it.types.indexOf('text/plain')>=0){txt.push(await (await it.getType('text/plain')).text())}
    }
    if(imgs.length){autoRun(imgs);return}
    if(txt.length&&txt.join('').trim()){autoText(txt);return}
    autoPasteBox('Le presse-papiers est vide. ');
  }catch(e){autoPasteBox('')}
}
document.addEventListener('paste',e=>{
  const t=e.target,cd=e.clipboardData;if(!cd)return;
  const inField=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable);
  if(inField&&t.id!=='aupaste')return;
  const imgs=Array.from(cd.files||[]).filter(f=>f.type.indexOf('image/')===0);
  if(imgs.length){e.preventDefault();autoRun(imgs.slice(0,6));return}
  const tx=cd.getData('text');
  if(tx&&tx.trim()&&(t&&t.id==='aupaste'||document.getElementById('home')&&!document.getElementById('home').hidden&&!document.getElementById('ocrov'))){e.preventDefault();autoText([tx])}
});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-autoclip]')){autoClip();return}
  if(e.target.closest('[data-autotxt]')){const t=document.getElementById('aupaste');if(t&&t.value.trim())autoText([t.value]);return}
},true);
/* ===== Lire le journal FatSecret (capture) : total du jour -> Ma journée ===== */
let OCRM='';

/* répartition par repas : « Petit Déjeuner 484 Calories … Fibre: 8,4g, Lipid: 14,92g, Glu: 59,6g, Prot: 23,8g » */
function fsMeals(t){
  const n=String(t).replace(/[  ]/g,' ');
  const L=[['pdj',/petit\s*d[ée]j\w*/i],['dej',/(?<!petit\s)\bd[ée]jeuner/i],['din',/\bd[iîi]ner/i],['col',/\bsnacks?\b/i]];
  const pos=L.map(([sl,re])=>{const m=re.exec(n);return m?{sl,i:m.index,e:m.index+m[0].length}:null}).filter(Boolean).sort((a,b)=>a.i-b.i);
  if(pos.length<2)return null;
  const grab=(seg,lab,hi)=>{const re=new RegExp(lab+'[a-zé]*\\s*[:;.]?\\s*(\\d{1,3}(?:[.,]\\d{1,3})?)(\\s?[gq9]?)','gi');let m,best=null;
    while((m=re.exec(seg))){let tok=m[1],suf=m[2]||'';const dec=(tok.split(/[.,]/)[1]||'').length;const hu=/^\s?[gq]$/i.test(suf);
      if(!hu&&(dec>2||(dec>=1&&/9$/.test(tok)&&!/[gq]/i.test(suf))))tok=tok.slice(0,-1);
      const v=parseFloat(tok.replace(',','.'));if(!isNaN(v)&&v>=0&&v<=hi&&(best===null||v>best))best=v}
    return best};
  const out={};let cnt=0;
  pos.forEach((q,j)=>{
    const seg=n.slice(q.e,Math.min(j+1<pos.length?pos[j+1].i:n.length,q.e+260));
    const P=grab(seg,'prot',300),G=grab(seg,'glu',500),Lp=grab(seg,'lip',250),F=grab(seg,'fib',100);
    if(P===null||G===null||Lp===null)return;
    const est=Math.round(P*4+G*4+Lp*9+(F||0)*2);
    const cs=[];let mm;const rn=/(?<![\d.,])(\d{2,4})(?![\d.,]|\s*g\b)/g;while((mm=rn.exec(seg)))cs.push(+mm[1]);
    const near=cs.filter(v=>Math.abs(v-est)<=est*0.08).sort((x,y)=>Math.abs(x-est)-Math.abs(y-est));
    const k=near.length?near[0]:est;if(k<20||k>4000)return;
    out[q.sl]={k,p:P,g:G,l:Lp,f:F};cnt++});
  return cnt>=1?out:null;
}
function fsParse(t){
  const n=String(t).replace(/[  ]/g,' ');
  /* la lettre « g » est souvent lue « 9 » : « 126,27g » devient « 126,279 ». On le corrige. */
  const grab=(lab,hi)=>{
    const re=new RegExp(lab+'[a-z\\u00e9]*\\s*[:;.]?\\s*(\\d{1,3}(?:[.,]\\d{1,3})?)(\\s?[gq9]?)','gi');let m,best=null;
    while((m=re.exec(n))){
      let tok=m[1],suf=m[2]||'';const dec=(tok.split(/[.,]/)[1]||'').length;
      const hasUnit=/^\s?[gq]$/i.test(suf);
      if(!hasUnit&&(dec>2||(dec>=1&&/9$/.test(tok)&&!/[gq]/i.test(suf))))tok=tok.slice(0,-1);
      const v=parseFloat(tok.replace(',','.'));
      if(!isNaN(v)&&v>=0&&v<=hi&&(best===null||v>best))best=v;
    }
    return best};
  const o={p:grab('prot',500),g:grab('glu',900),l:grab('lip',400),f:grab('fib',150)};
  let k=null;const kc=[];let m;
  const a1=/calories?\s*[:;]?\s*(\d{3,4})(?![\d,.]*\s*[g9])/gi,b1=/(?<![\d.,])(\d{3,4})\s*calories?/gi;
  while((m=a1.exec(n)))kc.push(+m[1]);while((m=b1.exec(n)))kc.push(+m[1]);
  const ok=kc.filter(v=>v>=200&&v<=6000);if(ok.length)k=Math.max(...ok);
  const est=(o.p!==null&&o.g!==null&&o.l!==null)?Math.round(o.p*4+o.g*4+o.l*9+(o.f||0)*2):null;
  if(est!==null){
    /* contrôle de cohérence : on retient le nombre lu le plus proche de l'estimation par les macros (à 12 % près) */
    const all=kc.slice(),sr=/(?<![\d.,])(\d{3,4})(?![\d.,]|\s*(?:g\b|kg|cal\b|%))/g;while((m=sr.exec(n)))all.push(+m[1]);
    const c2=all.filter(v=>v>=200&&v<=6000&&Math.abs(v-est)<=est*0.12).sort((x,y)=>Math.abs(x-est)-Math.abs(y-est));
    k=c2.length?c2[0]:est;
  }
  window.FSM=fsMeals(t);
  return o.p===null&&o.g===null&&o.l===null&&k===null?null:{k,p:o.p,g:o.g,l:o.l,f:o.f};
}
function fsForm(r){
  r=r||{};const v=(x,d)=>x===null||x===undefined?'':String(d?Math.round(x*10)/10:Math.round(x)).replace('.',',');
  const f=(id,lab,x,d)=>'<label>'+lab+'<input id="'+id+'" type="text" inputmode="decimal" value="'+v(x,d)+'"></label>';
  return '<div class="fm" style="border:0;padding:0">'+f('fsk','Calories',r.k,0)+f('fsp','Protéines (g)',r.p,1)+f('fsg','Glucides (g)',r.g,1)+f('fsl','Lipides (g)',r.l,1)+f('fsf','Fibres (g)',r.f,1)+'</div><p class="note">En enregistrant, ces totaux remplacent le contenu de « Ma journée » d\'aujourd\'hui et sont ajoutés à l\'historique.'+(window.FSM?' Les repas lus sur ta capture (petit déj, déjeuner, dîner, snacks) seront rangés chacun à sa place.':'')+'</p><div class="dact"><button type="button" class="pri" data-fssave>Enregistrer</button><button type="button" data-occlose>Annuler</button></div>'}
async function fsRun(file){
  ocrBox('<h3>Lecture du journal…</h3><p class="note">Un instant, la première fois c\'est un peu plus long. Il faut une connexion.</p>');
  let txt='';
  try{await ocrLoad();const wk=await Tesseract.createWorker('eng');const r=await wk.recognize(file);txt=r.data.text||'';try{await wk.terminate()}catch(e){}}
  catch(e){ocrBox('<h3>Lecture impossible</h3><p class="note">Le lecteur n\'a pas pu se charger (connexion ?). Tu peux saisir les totaux à la main.</p>'+fsForm(null));return}
  const r=fsParse(txt);
  ocrBox('<h3>Vérifie les totaux</h3><p class="note">'+(r?'Voici le total du jour lu sur ta capture. Corrige si besoin.':'Je n\'ai rien reconnu. Saisis les totaux ou réessaie avec une capture du haut du Journal (là où s\'affiche « Journal alimentaire »).')+'</p>'+fsForm(r))}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-ocrfs]')){OCRM='fs';const i=document.getElementById('ocrfile');if(i)i.click();return}
  if(e.target.closest('[data-ocr]')){OCRM=''}
  if(e.target.closest('[data-fssave]')){
    const rd=id=>{const x=parseFloat(String(document.getElementById(id).value).replace(',','.'));return isNaN(x)?0:x};
    const k=rd('fsk'),p=rd('fsp'),g=rd('fsg'),l=rd('fsl'),f=rd('fsf');
    if(!(k>0)){if(window.toast)toast('Indique au moins les calories.',false);return}
    fsApply(k,p,g,l,f);ocrClose();if(window.toast)toast('✓ Journal FatSecret importé');renderHome();try{renderViews()}catch(x){}}
},true);
function recNotes(i){
  const n=NOTES[i]||'';let h='';
  if(n)h+='<h4>Mes notes</h4><p class="mynote">'+esc(n).replace(/\n/g,'<br>')+'</p>';
  h+='<details class="rvd rv" data-ri="'+i+'"><summary>'+(n?'Modifier mes notes':'Ajouter mes notes')+'</summary><div class="rvf"><label>Mes notes de confection<textarea class="rvn" rows="4" placeholder="ex. mélanger le riz avant le four, 30 g de mozzarella…">'+esc(n)+'</textarea></label><button type="button" data-rsave="'+i+'">Enregistrer</button></div></details>';
  return h}
function recMedia(i){
  return '<button type="button" class="vbtn ckbtn" data-cook="'+i+'">👨‍🍳 Mode cuisine</button> ';}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rsave]');if(!b)return;
  const i=+b.dataset.rsave,box=b.closest('.rv');let u=(box.querySelector('.rvu')||{value:VID[i]||''}).value.trim(),n=box.querySelector('.rvn').value.trim();
  if(u&&!/^https?:\/\//i.test(u))u='https://'+u;
  if(u){try{const x=new URL(u);if(!/^https?:$/.test(x.protocol))throw 0}catch(err){if(window.toast)toast('Lien invalide : colle l\'adresse complète.',true);return}}
  if(u)VID[i]=u;else delete VID[i];
  if(n)NOTES[i]=n;else delete NOTES[i];
  lsw('cp-vid',VID);lsw('cp-notes',NOTES);render();if(window.toast)toast('✓ Enregistré')});

/* ===== Mode cuisine : plein écran, étape par étape, minuteurs ===== */
let COOK=null,COOKI=0,COOKAU=null;
function ckBeep(){try{COOKAU=COOKAU||new (window.AudioContext||window.webkitAudioContext)();const o=COOKAU.createOscillator(),g=COOKAU.createGain();o.connect(g);g.connect(COOKAU.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>o.stop(),500)}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function ckTimes(t){const out=[],re=/(\d+)(?:\s*(?:à|-)\s*(\d+))?\s*(minutes?|min|secondes?)/gi;let m;while((m=re.exec(t))){const v=+(m[2]||m[1]),sec=/^s/i.test(m[3])?v:v*60;if(sec>=20&&!out.some(x=>x.s===sec))out.push({s:sec,l:v+(/^s/i.test(m[3])?' s':' min')})}return out.slice(0,3)}
function ckFmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function ckRender(){
  let el=document.getElementById('ckov');if(!COOK){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='ckov';el.setAttribute('role','dialog');el.setAttribute('aria-label','Mode cuisine');document.body.appendChild(el)}
  const r=COOK.r,n=r.st.length,i=COOK.s;
  let b='';
  if(i<0){b='<h3>Prépare tes ingrédients</h3><ul class="cking">'+r.ing.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p class="note">Sors tout avant de commencer : tu n\'auras plus à y revenir.</p>'}
  else{
    b='<p class="ckst">'+esc(r.st[i])+'</p>';
    const ts=ckTimes(r.st[i]);
    if(ts.length)b+='<div class="cktms">'+ts.map(x=>'<button type="button" data-cktm="'+x.s+'">⏱ '+x.l+'</button>').join('')+'</div>';
    b+='<p class="note" style="margin:10px 0 4px">Autre durée :</p><div class="cktms">'+[1,3,5,10,15].filter(m=>!ts.some(x=>x.s===m*60)).map(m=>'<button type="button" data-cktm="'+(m*60)+'">⏱ '+m+' min</button>').join('')+'</div>';
    if(i===n-1&&r.tip)b+='<p class="tip">💡 '+esc(r.tip)+'</p>';
  }
  const pct=Math.round((i+1)/(n+1)*100);
  el.innerHTML='<div class="ckh"><b>'+esc(r.n)+'</b><button type="button" data-ckclose aria-label="Fermer">✕</button></div><div class="ckbar"><i style="width:'+pct+'%"></i></div><p class="ckn">'+(i<0?'Avant de commencer':'Étape '+(i+1)+' sur '+n)+'</p><div class="ckb">'+b+'</div><div class="ckf"><button type="button" data-ckprev'+(i<0?' disabled':'')+'>← Précédent</button><button type="button" class="pri" data-cknext>'+(i>=n-1?'Terminé ✓':'Suivant →')+'</button></div>';
}
function ckvTickOld(){if(!COOK||!COOK.tm)return;const left=(COOK.tm.end-Date.now())/1000,e=document.getElementById('ckcd');if(e)e.textContent=ckFmt(left);if(left<=0){const st=COOK.tm.step;COOK.tm=null;ckBeep();if(window.toast)toast('⏰ Minuteur terminé',false);if(COOK.s===st)ckRender()}}
function ckOpen(i){const r=R.find(x=>x.i===i);if(!r||!r.st||!r.st.length)return;COOK={r,s:-1,tm:null};ckRender();try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(COOK)COOK.wl=w;else w.release()}).catch(()=>{})}catch(e){}}
function ckClose(){if(COOK&&COOK.wl){try{COOK.wl.release()}catch(e){}}COOK=null;clearInterval(COOKI);ckRender()}
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-cook]');if(o){ckOpen(+o.dataset.cook);return}
  if(!COOK)return;
  if(e.target.closest('[data-ckclose]')){ckClose();return}
  if(e.target.closest('[data-ckprev]')){if(COOK.s>-1){COOK.s--;ckRender()}return}
  if(e.target.closest('[data-cknext]')){if(COOK.s>=COOK.r.st.length-1){ckClose();if(window.toast)toast('Bon appétit !');return}COOK.s++;ckRender();return}
});
document.addEventListener('keydown',e=>{if(COOK&&e.key==='Escape')ckClose()});
/* ===== v231 : minuteurs multiples, visibles partout, avec pause / +1 min / sonnerie qui insiste ===== */
let TMS=(()=>{try{const a=JSON.parse(localStorage.getItem('cp-tms')||'[]');return Array.isArray(a)?a.filter(t=>t&&t.id&&(t.pause!=null||Date.now()-t.end<600000)):[]}catch(e){return[]}})(),TMI=0,TMR=0;
function tmSave(){try{localStorage.setItem('cp-tms',JSON.stringify(TMS))}catch(e){}}
function tmLeft(t){return t.pause!=null?t.pause:t.end-Date.now()}
function tmAudio(){try{COOKAU=COOKAU||new (window.AudioContext||window.webkitAudioContext)();if(COOKAU.state==='suspended')COOKAU.resume()}catch(e){}}
function tmRing(){try{tmAudio();[0,.3,.6].forEach(d=>{const o=COOKAU.createOscillator(),g=COOKAU.createGain();o.frequency.value=880;g.gain.value=.25;o.connect(g);g.connect(COOKAU.destination);o.start(COOKAU.currentTime+d);o.stop(COOKAU.currentTime+d+.18)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([400,150,400,150,400])}catch(e){}}
function tmStart(sec,lab){tmAudio();TMS.push({id:Date.now()+Math.random(),lab:lab,end:Date.now()+sec*1000,pause:null,rung:false});tmSave();tmEnsure();tmDraw()}
function tmEnsure(){if(!TMI)TMI=setInterval(tmTick,500)}
function tmTick(){
  let ring=false;TMS.forEach(t=>{if(t.pause==null&&tmLeft(t)<=0){if(!t.rung){t.rung=true;t.ringAt=Date.now();tmSave()}ring=true}});
  const anyDone=TMS.some(t=>t.rung&&t.pause==null);
  if(anyDone&&Date.now()-TMR>2200){TMR=Date.now();const ok=TMS.some(t=>t.rung&&t.pause==null&&Date.now()-(t.ringAt||0)<180000);if(ok)tmRing()}
  tmDraw();if(!TMS.length){clearInterval(TMI);TMI=0}
}
function tmDraw(){
  let el=document.getElementById('tmbar');
  if(!TMS.length){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='tmbar';el.setAttribute('aria-live','polite');document.body.appendChild(el)}
  const h=TMS.map(t=>{const l=tmLeft(t),done=t.rung&&t.pause==null&&l<=0;
    return '<div class="tmi'+(done?' done':'')+'" data-tid="'+t.id+'"><span class="tml">'+esc(t.lab)+'</span><span class="tmt">'+(done?'Terminé':ckFmt(l/1000))+'</span>'+(done?'<button type="button" data-tmx="'+t.id+'">Arrêter</button>':'<button type="button" data-tmp="'+t.id+'" aria-label="'+(t.pause!=null?'Reprendre':'Pause')+'">'+(t.pause!=null?'▶':'❚❚')+'</button><button type="button" data-tm1="'+t.id+'" aria-label="Ajouter 1 minute">+1</button><button type="button" data-tmx="'+t.id+'" aria-label="Supprimer">✕</button>')+'</div>'}).join('');
  if(el.dataset.h!==h||!el.firstChild){el.innerHTML=h;el.dataset.h=h}
}
document.addEventListener('click',e=>{
  const g=a=>{const b=e.target.closest&&e.target.closest('['+a+']');return b?b.getAttribute(a):null},
    f=id=>TMS.find(t=>String(t.id)===String(id));
  let id;
  if((id=g('data-tmp'))!==null){const t=f(id);if(t){if(t.pause!=null){t.end=Date.now()+t.pause;t.pause=null}else{t.pause=Math.max(0,tmLeft(t))}tmSave();tmDraw()}return}
  if((id=g('data-tm1'))!==null){const t=f(id);if(t){if(t.pause!=null)t.pause+=60000;else t.end+=60000;t.rung=false;tmSave();tmDraw()}return}
  if((id=g('data-tmx'))!==null){TMS=TMS.filter(t=>String(t.id)!==String(id));tmSave();tmDraw();return}
  const c=e.target.closest&&e.target.closest('[data-cktm]');
  if(c&&COOK){{const sc=+c.dataset.cktm,du=sc%60?ckFmt(sc):(sc/60)+' min';tmStart(sc,'Étape '+(COOK.s+1)+' · '+du+' · '+COOK.r.n)}}
},true);
if(TMS.length)setTimeout(()=>{tmEnsure();tmDraw()},0);

function shrink(file){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const m=900,sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.onerror=()=>res(null);im.src=fr.result};fr.onerror=()=>res(null);fr.readAsDataURL(file)})}
$('grid').addEventListener('click',e=>{
  const b=e.target.closest('.pdel');if(!b)return;const i=+b.dataset.i;
  delete PH[i];dbPut(i,null);if(PHN>0){PHN--;lsw('ph-new',PHN)}render();
});
$('grid').addEventListener('change',async e=>{
  const inp=e.target.closest('.pfile');if(!inp)return;const i=+inp.dataset.i;
  const f=inp.files&&inp.files[0];if(!f)return;
  const d=await shrink(f);if(!d)return;PH[i]=d;dbPut(i,d);PHN++;lsw('ph-new',PHN);render();if(window.toast)toast('📷 Photo enregistrée. Pense à la sauvegarder.')
});

/* ===== Liste de courses et fréquence des aliments ===== */
const ITEMS=[
 ["thonfrais","Thon frais (steak)","Viandes et poissons",/thon frais|steak de thon/i,"g","thon frais"],
 ["rumsteck","Bœuf à griller (rumsteck, bavette)","Viandes et poissons",/rumsteck|bavette|entrecôte/i,"g","rumsteck"],
 ["veau","Veau","Viandes et poissons",/\bveau\b/i,"g","veau"],
 ["porc","Filet mignon de porc","Viandes et poissons",/porc/i,"g","porc"],
 ["merlu","Merlu","Viandes et poissons",/merlu/i,"g","merlu"],
 ["lieu","Lieu noir","Viandes et poissons",/lieu noir/i,"g","lieu"],
 ["maquereau","Maquereau (filets)","Viandes et poissons",/maquereau/i,"g","maquereau"],
 ["moutarde","Moutarde","Conserves et épicerie",/moutarde/i,"g","moutarde"],
 ["soja","Sauce soja","Conserves et épicerie",/sauce soja/i,"g","soja"],
 ["oignon","Oignon","Légumes",/oignons?(?! en poudre)/i,"g","oignon"],
 ["blancdinde","Blanc de dinde (tranches)","Viandes et poissons",/blanc de dinde/i,"g","blanc de dinde"],
 ["blancpoulet","Blanc de poulet (tranches)","Viandes et poissons",/blanc de poulet/i,"g","blanc de poulet"],
 ["saumon","Saumon","Viandes et poissons",/saumon/i,"g","saumon"],
 ["sardine","Sardines","Viandes et poissons",/sardines?/i,"g","sardine"],
 ["mie","Pain de mie complet","Féculents et pain",/pain de mie/i,"g","pain de mie"],
 ["jambon","Jambon de dinde","Viandes et poissons",/jambon/i,"g","jambon"],
 ["dindeh","Steak haché de dinde","Viandes et poissons",/steak haché de dinde/i,"g","dinde"],
 ["boeuf","Steak haché 5 %","Viandes et poissons",/steak haché/i,"g","steak"],
 ["poulet","Poulet","Viandes et poissons",/poulet/i,"g","poulet"],
 ["dinde","Dinde","Viandes et poissons",/dinde/i,"g","dinde"],
 ["cabillaud","Cabillaud","Viandes et poissons",/cabillaud/i,"g","cabillaud"],
 ["colin","Colin","Viandes et poissons",/colin/i,"g","colin"],
 ["thon","Thon en boîte","Viandes et poissons",/thon/i,"g","thon"],
 ["crevettes","Crevettes cuites","Viandes et poissons",/crevettes/i,"g","crevettes"],
 ["blanc","Blanc d'œuf","Œufs et produits laitiers",/blancs? d'œuf/i,"g","blanc d'œuf"],
 ["oeuf","Œufs","Œufs et produits laitiers",/œufs?/i,"u","œuf"],
 ["skyr","Skyr 0 %","Œufs et produits laitiers",/skyr/i,"g","skyr"],
 ["emmental","Emmental","Œufs et produits laitiers",/emmental/i,"g","emmental"],
 ["mozza","Mozzarella","Œufs et produits laitiers",/mozzarella/i,"g","mozzarella"],
 ["grana","Grana Padano / parmesan","Œufs et produits laitiers",/grana|parmesan/i,"g","grana"],
 ["lait","Lait demi-écrémé","Œufs et produits laitiers",/lait/i,"g","lait"],
 ["pulpe","Pulpe de tomates","Conserves et épicerie",/pulpe de tomates/i,"g","pulpe"],
 ["tomate","Tomates","Légumes",/tomates?/i,"g","tomate"],
 ["pdt","Pommes de terre","Légumes",/pommes de terre/i,"g","pommes de terre"],
 ["patate","Patate douce","Légumes",/patate douce/i,"g","patate douce"],
 ["carotte","Carottes","Légumes",/carottes?/i,"g","carotte"],
 ["courgette","Courgettes","Légumes",/courgettes?/i,"g","courgette"],
 ["poivron","Poivrons","Légumes",/poivrons?/i,"g","poivron"],
 ["brocoli","Brocoli","Légumes",/brocolis?/i,"g","brocoli"],
 ["chf","Chou-fleur","Légumes",/chou-fleur/i,"g","chou-fleur"],
 ["bruxelles","Choux de Bruxelles","Légumes",/choux de bruxelles/i,"g","bruxelles"],
 ["chourouge","Chou rouge","Légumes",/chou rouge/i,"g","chou rouge"],
 ["chou","Chou blanc / vert","Légumes",/chou (blanc|vert)/i,"g","chou"],
 ["aubergine","Aubergines","Légumes",/aubergines?/i,"g","aubergine"],
 ["concombre","Concombre","Légumes",/concombres?/i,"g","concombre"],
 ["vert","Haricots verts","Légumes",/haricots verts/i,"g","haricots verts"],
 ["pois","Petits pois (surgelés)","Légumes",/petits pois/i,"g","petits pois"],
 ["epi","Épinards","Légumes",/épinards/i,"g","épinards"],
 ["poireau","Poireaux","Légumes",/poireaux?/i,"g","poireau"],
 ["salade","Salade verte","Légumes",/salade/i,"g","salade"],
 ["ail","Ail","Légumes",/\bail\b/i,"g","ail"],
 ["rouge","Haricots rouges (conserve)","Conserves et épicerie",/haricots rouges/i,"g","haricots rouges"],
 ["blancs","Haricots blancs (conserve)","Conserves et épicerie",/haricots blancs/i,"g","haricots blancs"],
 ["pc","Pois chiches (conserve)","Conserves et épicerie",/pois chiches/i,"g","pois chiches"],
 ["corail","Lentilles corail (sèches)","Féculents et pain",/lentilles corail/i,"g","lentilles"],
 ["lent","Lentilles (conserve)","Conserves et épicerie",/lentilles/i,"g","lentilles"],
 ["mais","Maïs (conserve)","Conserves et épicerie",/maïs/i,"g","maïs"],
 ["galettes","Galettes de riz soufflé","Féculents et pain",/galettes de riz/i,"g","galettes"],
 ["riz","Riz (cru)","Féculents et pain",/\briz\b/i,"g","riz"],
 ["pates","Pâtes complètes","Féculents et pain",/pâtes|lasagne/i,"g","pâtes"],
 ["semoule","Semoule complète","Féculents et pain",/semoule/i,"g","semoule"],
 ["flocons","Flocons d'avoine","Féculents et pain",/flocons/i,"g","flocons"],
 ["farine","Farine","Féculents et pain",/farine/i,"g","farine"],
 ["chapelure","Chapelure","Féculents et pain",/chapelure/i,"g","chapelure"],
 ["pain","Pain complet","Féculents et pain",/pain complet/i,"g","pain complet"],
 ["pita","Pain pita complet","Féculents et pain",/pita/i,"g","pita"],
 ["wrap","Wraps complets","Féculents et pain",/wrap/i,"u","wrap"],
 ["banane","Bananes","Fruits",/banane/i,"g","banane"],
 ["pomme","Pommes","Fruits",/pommes?\b/i,"g","pomme"],
 ["framb","Framboises / fruits rouges","Fruits",/framboises|fruits rouges/i,"g","framboises"],
 ["citron","Citron","Fruits",/citron/i,"g","citron"],
 ["huile","Huile d'olive (ou spray)","Conserves et épicerie",/huile/i,"g","huile"],
 ["cacao","Cacao maigre","Conserves et épicerie",/cacao/i,"g","cacao"],
 ["miel","Miel / édulcorant","Conserves et épicerie",/miel|édulcorant/i,"g","miel"],
 ["levure","Levure chimique","Conserves et épicerie",/levure/i,"g","levure"],
 ["epices","Épices et herbes","Épices et herbes",/\b(sel|poivre|paprika|cumin|curry|thym|laurier|origan|persil|basilic|ciboulette|menthe|muscade|gingembre|curcuma|piment|aneth|cannelle|vanille|oignon en poudre)/i,"g","paprika"]
];
const GROUPS=["Viandes et poissons","Œufs et produits laitiers","Légumes","Féculents et pain","Fruits","Conserves et épicerie","Épices et herbes"];
function parseIng(line){
  const out=[];
  line.replace(/panure\s*:/gi,'').split(/,\s+|\s\+\s/).forEach(seg0=>{
    const inside=(seg0.match(/\(([^)]*)\)/)||[,''])[1];
    let seg=seg0.replace(/panure\s*:/gi,'').replace(/\([^)]*\)/g,' ');
    const mg=seg.match(/(\d+(?:[.,]\d+)?)\s*(?:g|ml)\b/)||inside.match(/(\d+(?:[.,]\d+)?)\s*(?:g|ml)\b/);
    const g=mg?parseFloat(mg[1].replace(',','.')):null;
    const lead=(seg.match(/^\s*(\d+)\s/)||[,null])[1];
    let first=true;
    ITEMS.forEach(it=>{
      if(it[3].test(seg)){
        seg=seg.replace(it[3],' ');
        let q=null;
        if(it[4]==='u') q=lead?parseInt(lead,10):1;
        else if(first) q=g;
        first=false;
        out.push([it[0],q]);
      }
    });
  });
  return out;
}
R.forEach(r=>{r.par=[];r.ing.forEach(l=>parseIng(l).forEach(x=>r.par.push(x)))});
const ls=(k,d)=>{try{const s=localStorage.getItem(k);if(!s)return d;const v=JSON.parse(s);if(v===null||v===undefined)return d;if(Array.isArray(d))return Array.isArray(v)?v.filter(x=>x!==null&&x!==undefined):d;if(d&&typeof d==='object')return(typeof v==='object'&&!Array.isArray(v))?v:d;if(d!==null&&typeof d!==typeof v)return d;return v}catch(e){return d}};
const lsw=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const FAV=new Set(ls('cp-fav',[]));RMI.forEach(i=>FAV.delete(i));
let VID=ls('cp-vid',{}),NOTES=ls('cp-notes',{}),POR2=(function(){/* v268 : les recettes sont toujours à ×1 ; la portion se règle sur le repas */try{if(ls('cp-por2',{})&&Object.keys(ls('cp-por2',{})).length)lsw('cp-por2',{})}catch(e){}return {}})(),MAC=ls('cp-mac',{}),CR=ls('cp-cr',[]),SVD=ls('cp-days',[]),WT=ls('cp-w',[]),WEEK=ls('cp-week',[[],[],[],[],[],[],[]]);
if(!Array.isArray(WEEK)||WEEK.length!==7)WEEK=[[],[],[],[],[],[],[]];
let WOFF=0;
const wMonISO=off=>{const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7)+7*off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let WEEKS=ls('cp-weeks',null);
if(!WEEKS||typeof WEEKS!=='object'||Array.isArray(WEEKS)){WEEKS={};if(WEEK.some(d=>d.length))WEEKS[wMonISO(0)]=WEEK}
function loadWeek(){let w=WEEKS[wMonISO(WOFF)];if(!Array.isArray(w)||w.length!==7){w=[[],[],[],[],[],[],[]]}for(let i=0;i<7;i++)if(!Array.isArray(w[i]))w[i]=[];WEEKS[wMonISO(WOFF)]=w;WEEK=w}
loadWeek();
R.forEach(r=>{r.o={k:r.k,p:r.p,g:r.g,l:r.l,f:r.f}});
function mkCustom(c){const r={c:c.c||'poele',n:c.n,k:c.k,p:c.p,g:c.g,l:c.l,f:c.f,t:c.t||0,v:'bowl',b:'',it:[['dore','dot',8],['pj','dot',5],['epi','leaf',4]],ing:c.ing,st:c.st,cu:true};r.i=1000+c.id;r.o={k:c.k,p:c.p,g:c.g,l:c.l,f:c.f};r.s=norm(r.n+' '+r.ing.join(' '));r.par=[];r.ing.forEach(l=>parseIng(l).forEach(x=>r.par.push(x)));return r}
CR.forEach(c=>R.push(mkCustom(c)));
R.forEach(r=>{const m=MAC[r.i];if(m)Object.assign(r,m)});

const IT={};ITEMS.forEach(it=>{IT[it[0]]=it});
let SEL=new Set(),DONE=new Set();
try{SEL=new Set(JSON.parse(localStorage.getItem('cp-sel')||'[]').filter(i=>R.some(r=>r.i===i)));DONE=new Set(JSON.parse(localStorage.getItem('cp-done')||'[]'))}catch(e){}
function saveSel(){try{localStorage.setItem('cp-sel',JSON.stringify([...SEL]));localStorage.setItem('cp-done',JSON.stringify([...DONE]))}catch(e){}}
state.view='ajd';try{const lv=sessionStorage.getItem('cp-lv');if(lv)state.view=lv}catch(e){}state.cconf=false;state.ctx='';state.cmode='ray';
let PORT={},XTRA=[];
try{PORT=JSON.parse(localStorage.getItem('cp-por')||'{}');XTRA=JSON.parse(localStorage.getItem('cp-xtra')||'[]')}catch(e){}
function saveX(){try{localStorage.setItem('cp-por',JSON.stringify(PORT));localStorage.setItem('cp-xtra',JSON.stringify(XTRA))}catch(e){}}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=(id,q,u)=>{if(u==='u')return q+' '+(id==='oeuf'?(q>1?'œufs':'œuf'):(q>1?'wraps':'wrap'));if(!q)return'';return q>=1000?(q/1000).toFixed(2).replace('.',',').replace(/0$/,'')+' kg':Math.round(q/5)*5+' g'};
const ICONS={"rec": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 8h6M9 12h6M9 16h3\"/></svg>", "jr": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/></svg>", "sem": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "crs": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 4h2.5l2.2 10.5h10.6L20.5 8H6.4\"/><circle cx=\"9.5\" cy=\"19\" r=\"1.3\"/><circle cx=\"17\" cy=\"19\" r=\"1.3\"/></svg>", "more": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"5.5\" cy=\"12\" r=\"1.6\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.6\"/></svg>"};
const VIEWS=[['ajd','Accueil'],['rec','Recettes'],['jr','Journée'],['sem','Semaine'],['crs','Courses']];
ICONS.ajd='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>';
const MI={"moi": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"3.6\"/><path d=\"M5 20c.8-3.8 3.6-5.6 7-5.6s6.2 1.8 7 5.6\"/></svg>", "hist": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4M12 8v4l3 2\"/></svg>", "poids": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"4\"/><path d=\"M8.5 10a4.5 3 0 0 1 7 0M12 10l1.6-1.8\"/></svg>", "act": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 20c-1.5 0-2-1.4-1.6-3l1.5-5c.5-1.7.8-3.5.6-5.3C7.4 4.6 8.6 3.5 10 4c1.2.5 1.6 2 1.4 3.6-.2 1.6-1 3.2-1 5 0 2.5 1.6 3.4 3.6 4.4\"/></svg>", "frg": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"3\"/><path d=\"M6 10h12M9 6v2M9 13v3\"/></svg>", "new": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 8v8M8 12h8\"/></svg>", "aide": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5M12 17h.01\"/></svg>", "sav": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v10M8 10l4 4 4-4M5 18h14\"/></svg>"},MLAB={moi:'Moi',recap:'Récap global',hist:'Historique',poids:'Poids',act:'Pas',prog:'Programme',fix:'Corriger un jour',frg:'Frigo',new:'Mes recettes et aliments',imp:'Importer',sav:'Sauvegarde',aide:'Mode d\'emploi'},MSUB={aide:'Comment tout utiliser',moi:'Infos et objectifs',recap:'Tableaux : poids, repas, plan',prog:'Séances, charges, repères',imp:'Captures, Hevy, produits',fix:'Pas, poids, séances, repas'};
MI.recap='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 10v10M15 10v10"/></svg>';
MI.prog='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>';
MI.fix='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>';
MI.imp='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>';
const MORE=[['moi','Moi'],['recap','Récap global'],['hist','Historique'],['poids','Poids'],['act','Pas'],['prog','Programme'],['fix','Corriger un jour'],['frg','Frigo'],['new','Mes recettes et aliments'],['imp','Importer'],['sav','Sauvegarde'],['aide','Mode d\'emploi']];
const MGRP={recap:'Suivi',frg:'Cuisine',imp:'Données',aide:'Aide'};
if(!VIEWS.some(v=>v[0]===state.view)&&!MORE.some(m=>m[0]===state.view)&&state.view!=='mes')state.view='ajd';
const secT=(t,sm)=>'<div class="sech" style="margin:18px 0 8px"><h3>'+t+'</h3>'+(sm?'<small>'+sm+'</small>':'')+'</div>';
const addSeg=v=>'<div class="seg2"><button type="button" data-hgo="new" class="'+(v==='new'?'on':'')+'">Une recette</button><button type="button" data-hgo="mes" class="'+(v==='mes'?'on':'')+'">Un aliment</button></div>';
function renderViews(){
  try{sessionStorage.setItem('cp-lv',state.view)}catch(e){}
  /* v245 : en arrivant dans « Mes aliments / marques », tous les onglets sont repliés */
  if(state.view==='mes'&&window.__lvw!=='mes'){['m-add','m-fs','m-bulk','m-list'].forEach(k=>{OPEN[k]=false})}
  window.__lvw=state.view;
  try{const lb0=ls('cp-lastbak',0);MSUB.sav=lb0?'Dernière : '+calAgo(lb0):'Jamais sauvegardé'}catch(e){}
  document.documentElement.dataset.tab=VIEWS.some(v=>v[0]===state.view)?state.view:'plus';
  const inMore=MORE.some(m=>m[0]===state.view)||state.view==='mes';
  $('views').innerHTML=VIEWS.map(([k,l])=>'<button type="button" data-v="'+k+'" aria-pressed="'+(state.view===k&&$('more').hidden)+'">'+ICONS[k]+'<span>'+l+'</span></button>').join('')+'<button type="button" data-v="more" aria-pressed="'+(inMore||!$('more').hidden)+'" aria-expanded="'+(!$('more').hidden)+'">'+ICONS.more+'<span>Plus</span></button>';
  $('more').innerHTML=MORE.map(([k,l])=>(MGRP[k]?'<p class="mg">'+MGRP[k]+'</p>':'')+'<button type="button" class="mt mt-'+k+'" data-v="'+k+'" aria-pressed="'+(state.view===k||(k==='new'&&state.view==='mes'))+'"><i>'+MI[k]+'</i><span><b>'+MLAB[k]+'</b>'+(MSUB[k]?'<small>'+MSUB[k]+'</small>':'')+'</span></button>').join('')+'<button type="button" class="mt mt-ref" data-refresh><i><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5"/></svg></i><span><b>Actualiser</b><small>Vérifie s\'il y a une nouvelle version</small></span></button>';
  document.querySelector('header.top').hidden=state.view!=='rec';
  $('palier').hidden=state.view!=='moi';
  const rec=state.view==='rec';
  if(rec&&state.mcalc!=null){state.mcrows=null;render()}
  $('chips').hidden=!rec;document.querySelector('.tools').hidden=!rec;$('count').hidden=!rec;$('grid').hidden=!rec;
  $('empty').hidden=!rec||document.querySelectorAll('#grid .card').length>0;
  const map={aide:'help',ajd:'home',hist:'history',recap:'recap',frg:'fridge',jr:'day',sem:'week',crs:'courses',act:'activity',poids:'weight',new:'addr',frq:'freq',sav:'bak',mes:'myfoods',moi:'me',prog:'prog',imp:'imp',fix:'fix'};
  Object.keys(map).forEach(k=>{$(map[k]).hidden=state.view!==k});
  if(state.view==='jr')renderDay();
  if(state.view==='sem')renderWeek();
  if(state.view==='crs')renderCourses();
  if(state.view==='poids')renderWeight();
  if(state.view==='act')renderAct();
  if(state.view==='prog')renderProg();
  if(state.view==='imp')renderImp();
  if(state.view==='fix')renderFix();
  if(state.view==='aide')renderHelp();
  if(state.view==='ajd')renderHome();
  if(state.view==='mes')renderMy();
  if(state.view==='hist')renderHist();
  if(state.view==='recap')renderRecap();
  if(state.view==='frg')renderFridge();
  if(state.view==='new')renderAdd();
  if(state.view==='frq')renderFreq();
  if(state.view==='sav')renderBak();
  if(state.view==='moi')renderMoi();else palHome();
}


/* ===== Mode d'emploi dans l'appli (v241) ===== */
function renderHelp(){
  const L=a=>'<ul class="plist">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  let h='<h2>Mode d\'emploi</h2><p class="note">Tout ce qu\'il faut savoir, en bref. Touche un titre pour l\'ouvrir.</p>';
  h+=blk('ai-1','star','Ta routine de chaque jour','3 gestes',L([
    '<b>Le matin :</b> pèse-toi à jeun, après être passé aux toilettes. Entre le poids dans « Plus > Poids » ou avec « Importer mes données » sur l\'Accueil.',
    '<b>Dans la journée :</b> ajoute tes repas dans l\'onglet « Journée ».',
    '<b>Le soir :</b> note tes pas dans « Plus > Pas ».',
    'Tout s\'enregistre tout seul sur ton téléphone. À minuit, la journée part dans l\'Historique.']),true);
  h+=blk('ai-2','list','Accueil','ton résumé du jour',L([
    'Tu vois ta journée d\'un coup d\'œil : calories, protéines, glucides, lipides, fibres, et ce qu\'il te reste.',
    'Touche une carte pour ouvrir l\'écran qui correspond.',
    '« Importer mes données » : prends une capture (Huawei, FatSecret) ou colle une image copiée. L\'appli lit les chiffres pour toi.',
    'Le palier (en haut) est ton objectif de calories du moment. Il monte tout seul selon ton plan.']));
  h+=blk('ai-3','list','Recettes','200 recettes protéinées',L([
    'Cherche avec la loupe, ou filtre par type. L\'étoile ★ garde tes préférées dans « Favoris ».',
    'Ouvre une recette : tu peux changer le nombre de portions, les quantités se recalculent.',
    '« Ajouter à la journée » met la recette dans le repas de ton choix. « Ajouter à ma liste » l\'envoie dans les Courses.',
    '« Cuisiner » ouvre le mode cuisine, étape par étape, avec des minuteurs. Tu peux en lancer plusieurs en même temps.']));
  h+=blk('ai-4','cal','Journée','tes 4 repas',L([
    'Pour chaque repas : « + Recette » ou « + Aliment ».',
    'Pour changer une quantité, touche-la et corrige-la.',
    '« Gagner du temps » : copie le repas d\'hier ou crée des repas habituels que tu ajoutes en un geste.',
    '« Eau » : touche pour ajouter un verre. L\'objectif se règle dans le bloc.',
    'Tout en bas : « Fin de journée » te propose de quoi finir tes calories et tes protéines.']));
  h+=blk('ai-5','cal','Semaine','planifier à l\'avance',L([
    'Choisis un jour, puis ajoute tes repas comme dans Journée. Tu peux copier un jour vers un autre.',
    '« Journée » : met le jour choisi dans ta journée.',
    '« Courses » : envoie tous les repas de la semaine dans ta liste de courses.',
    'Le planning d\'aujourd\'hui et celui de Journée restent liés.']));
  h+=blk('ai-6','list','Courses','ta liste',L([
    'La liste se remplit avec les recettes que tu ajoutes. Coche ce que tu as acheté.',
    'Tu peux ajouter un article à la main, tout en bas.']));
  h+=blk('ai-7','bars','Plus : suivi du corps','poids, pas, historique',L([
    '<b>Moi :</b> ta taille, ton palier, ton poids cible. « Calculer mes objectifs » les fait pour toi.',
    '<b>Poids :</b> tes pesées du matin, la moyenne sur 7 jours et la courbe. C\'est la moyenne qui compte, pas un jour isolé.',
    '<b>Pas :</b> note tes pas, l\'appli estime les calories brûlées.',
    '<b>Historique :</b> les courbes, le bilan de la semaine et du mois, la série de jours à tes protéines, le calendrier.',
    '<b>Corriger un jour :</b> pour réparer une erreur de pas, de poids ou de repas.']));
  h+=blk('ai-8','flame','Plus : muscu et cuisine','programme, frigo',L([
    '<b>Programme :</b> tes 4 séances. Note la charge et les répétitions sous chaque exercice, ou importe-les depuis Hevy. Un 🏆 s\'affiche quand tu bats ton record.',
    '<b>Frigo :</b> coche ce que tu as, l\'appli propose les recettes faisables.',
    '<b>Mes recettes et aliments :</b> ajoute tes propres plats et tes produits.',
    '<b>Importer :</b> tout ce qui entre dans le carnet : captures, Hevy, listes de produits.']));
  h+=blk('ai-9','dl','Sauvegarde : à ne pas oublier','important',L([
    'Tes données sont <b>sur ton téléphone</b>, nulle part ailleurs.',
    '<b>Si tu supprimes l\'icône de l\'écran d\'accueil, tout est effacé.</b> Fais d\'abord une sauvegarde.',
    'Va dans « Plus > Sauvegarde », touche « Sauvegarder maintenant » et garde le texte ou le fichier dans tes notes.',
    'Pour restaurer : même écran, « Restaurer ». Une fois par semaine suffit.']));
  h+=blk('ai-10','bulb','Astuces','gagner du temps',L([
    'Tire l\'écran vers le bas pour actualiser l\'appli.',
    'Le bouton ↑ (en bas à droite) te ramène en haut d\'une longue page.',
    '« Version du carnet » (dans Sauvegarde) te dit quelle version tu as. « Actualiser » charge la dernière.',
    'Les valeurs des recettes sont par portion. Viandes, poissons, légumes, pâtes et riz se pèsent crus.']));
  $('help').innerHTML=h;
}
/* bouton pour remonter en haut des longues pages */
(function(){
  const b=document.createElement('button');b.type='button';b.id='totop';b.setAttribute('aria-label','Remonter en haut');b.textContent='↑';b.hidden=true;document.body.appendChild(b);
  const y=()=>Math.max(document.body.scrollTop||0,document.documentElement.scrollTop||0,window.pageYOffset||0);
  const upd=()=>{b.hidden=!(y()>700)};
  document.addEventListener('scroll',upd,true);window.addEventListener('resize',upd);
  b.addEventListener('click',()=>{try{document.body.scrollTo({top:0,behavior:'smooth'})}catch(e){}try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){window.scrollTo(0,0)}setTimeout(upd,500)});
  document.addEventListener('click',()=>setTimeout(upd,120),true);
})();

/* croix pour effacer vite une recherche (v242) */
(function(){
  const b=document.createElement('button');b.type='button';b.id='sclr';b.setAttribute('aria-label','Effacer la recherche');b.textContent='✕';b.hidden=true;document.body.appendChild(b);
  let cur=null;
  const vis=el=>el&&el.isConnected&&el.offsetParent!==null;
  const pick=()=>{const a=document.activeElement;if(a&&a.tagName==='INPUT'&&a.type==='search'&&vis(a))return a;const q=document.getElementById('q');return (vis(q)&&q.value)?q:null};
  const place=()=>{cur=pick();if(!cur||!cur.value){b.hidden=true;return}
    const r=cur.getBoundingClientRect();if(r.width<40||r.bottom<0||r.top>innerHeight){b.hidden=true;return}
    b.style.left=Math.round(r.right-40)+'px';b.style.top=Math.round(r.top+(r.height-34)/2)+'px';b.hidden=false};
  b.addEventListener('pointerdown',e=>e.preventDefault());
  b.addEventListener('click',e=>{e.preventDefault();const i=cur||pick();if(!i)return;i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));try{i.focus()}catch(er){}place()});
  ['input','focusin','focusout','click','keyup'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(place,30),true));
  document.addEventListener('scroll',place,true);window.addEventListener('resize',place);
  setInterval(place,500);
})();

/* ===== Programme (v144) ===== */
const PSEA=[
 {k:'lun',d:1,j:'Lundi',t:'Pectoraux / Triceps',m:'55-65 min',x:[['Développé couché barre','4 x 8-10','2 min'],['Développé incliné haltères','4 x 8-12','90 s'],['Écartés haltères','3 x 12-15','60 s'],['Pompes','3 x max','60 s'],['Barre au front','3 x 10-12','60 s'],['Extension triceps haltère','3 x 12-15','45-60 s']]},
 {k:'mar',d:2,j:'Mardi',t:'Dos / Biceps',m:'55-65 min',x:[['Rowing barre','4 x 8-10','2 min'],['Rowing haltère un bras','4 x 10-12','90 s'],['Pull-over haltère','3 x 12','60 s'],['Oiseau haltères','3 x 15','45-60 s'],['Curl barre','4 x 10','60 s'],['Curl marteau','3 x 12','45-60 s'],['Curl incliné haltères','3 x 10-12','60 s']]},
 {k:'jeu',d:4,j:'Jeudi',t:'Jambes / Abdos',m:'65-75 min',x:[['Squat barre','4 x 8-12','2-3 min'],['Fentes haltères','3 x 10 / jambe','90 s'],['Soulevé de terre jambes tendues','4 x 10','2 min'],['Hip thrust barre','3 x 12','90 s'],['Mollets','4 x 15-20','45 s'],['Gainage','3 x 45-60 s','45 s']]},
 {k:'sam',d:6,j:'Samedi',t:'Épaules / Full body',m:'55-65 min',x:[['Développé militaire','4 x 8-10','90-120 s'],['Élévations latérales','4 x 15','45-60 s'],['Développé couché léger','3 x 12','90 s'],['Rowing léger','3 x 12','60-90 s'],['Curl biceps','3 x 12','60 s'],['Abdos','3 séries','45 s']]},
 {k:'vac',d:-1,j:'Vacances',t:'Maintien · 3 séances courtes',m:'25-30 min',x:[['Pompes','4 séries','60 s'],['Squats poids du corps','4 x 20','60 s'],['Fentes','3 x 15 / jambe','45-60 s'],['Gainage','3 x 45 s','45 s'],['Abdos','3 séries','45 s']]}
];
let PG=ls('cp-prog',{});
function savePG(){try{localStorage.setItem('cp-prog',JSON.stringify(PG))}catch(e){}}

/* ===== Import Hevy (v145) ===== */
const HMAP=[
 ['Curl incliné haltères',/curl.*incline|incline.*curl/],
 ['Développé incliné haltères',/incline.*(haltere|dumbbell)|(haltere|dumbbell).*incline/],
 ['Développé couché barre',/(developpe couche|bench press).*(barre|barbell)|^(developpe couche|bench press)\s*$/],
 ['Écartés haltères',/^(ecarte|fly|flye|dumbbell fly)|ecartes/],
 ['Pompes',/pompe|push.?up/],
 ['Barre au front',/barre au front|skull|lying triceps/],
 ['Extension triceps haltère',/extension.*triceps|triceps extension|overhead triceps/],
 ['Rowing haltère un bras',/(rowing|row).*(haltere|dumbbell)|(haltere|dumbbell).*(rowing|row)/],
 ['Rowing barre',/(rowing|row).*(barre|barbell)|bent over row/],
 ['Pull-over haltère',/pull.?over/],
 ['Oiseau haltères',/oiseau|reverse fly|rear delt|face pull/],
 ['Curl marteau',/marteau|hammer/],
 ['Curl barre',/curl.*(barre|barbell)/],
 ['Curl biceps',/curl/],
 ['Squat barre',/squat/],
 ['Fentes haltères',/fente|lunge/],
 ['Soulevé de terre jambes tendues',/jambes tendues|romanian|stiff|souleve de terre/],
 ['Hip thrust barre',/hip thrust|poussee de hanche/],
 ['Mollets',/mollet|calf/],
 ['Gainage',/gainage|plank/],
 ['Développé militaire',/militaire|overhead press|shoulder press|military/],
 ['Élévations latérales',/elevation.*laterale|lateral raise/],
 ['Abdos',/crunch|abdo|sit.?up|releve de jambe|leg raise/]
];
const hnorm=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
function hMatch(title){const n=hnorm(title);const h=HMAP.find(m=>m[1].test(n));return h?h[0]:null}
function hSets(sets){
  const f=v=>String(Math.round(v*100)/100).replace('.',',');
  const w=sets.map(x=>x.w);
  if(w.every(v=>v===w[0]))return (w[0]?f(w[0])+' kg':'poids du corps')+' · '+sets.map(x=>x.r).join('-');
  return sets.map(x=>(x.w?f(x.w):'PC')+'×'+x.r).join(' · ');
}
function hCsv(t){
  const rows=[];let r=[],c='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch==='"')q=true;
    else if(ch===','||ch===';'){r.push(c);c=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.length>1||r[0]!=='')rows.push(r);r=[]}
    else c+=ch}
  if(c!==''||r.length){r.push(c);rows.push(r)}
  return rows;
}
const HMO={jan:0,fev:1,feb:1,mar:2,avr:3,apr:3,mai:4,may:4,jun:5,juin:5,jul:6,juil:6,aou:7,aug:7,sep:8,oct:9,nov:10,dec:11};
function hDate(s,i){
  const iso=Date.parse(s);if(!isNaN(iso))return iso;
  const m=String(s).match(/(\d{1,2})\s+([A-Za-zÀ-ÿ]+)\.?\s+(\d{4}),?\s+(\d{1,2}):(\d{2})/);
  if(m){const k=hnorm(m[2]).slice(0,4).replace(/\.$/,'');const mo=HMO[k]!==undefined?HMO[k]:HMO[k.slice(0,3)];if(mo!==undefined)return new Date(+m[3],mo,+m[1],+m[4],+m[5]).getTime()}
  return i;
}
const HJ={dimanche:0,lundi:1,mardi:2,mercredi:3,jeudi:4,vendredi:5,samedi:6,sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};
function hParse(t){
  const out=[];  // {t:titre normalisé, sets:[], day:0-6|null}
  const first=(t.split(/\r?\n/)[0]||'').toLowerCase();
  if(/exercise_title/.test(first)||(/exercise|titre/.test(first)&&first.includes(','))){
    const rows=hCsv(t),hd=rows[0].map(x=>hnorm(x));
    const ix=n=>hd.findIndex(x=>x.includes(n));
    const iT=ix('exercise_title')>=0?ix('exercise_title'):ix('exercise'),iS=ix('start_time'),iW=ix('weight'),iR=ix('reps'),iY=ix('set_type');
    if(iT<0||iW<0||iR<0)return null;
    const best={};
    rows.slice(1).forEach((r,n)=>{
      const ti=hnorm(r[iT]);if(!ti)return;
      if(iY>=0&&/warm|echauf/i.test(r[iY]||''))return;
      const reps=parseInt(r[iR]);if(!reps)return;
      const w=parseFloat(String(r[iW]||'0').replace(',','.'))||0;
      const ts=hDate(r[iS]||'',n);
      const o=best[ti]||(best[ti]={t:ti,ts:-1,sets:[],day:null});
      if(ts>o.ts){o.ts=ts;o.sets=[];o.day=ts>1e11?new Date(ts).getDay():null}
      if(ts===o.ts)o.sets.push({w:w,r:reps});
    });
    Object.keys(best).forEach(k=>out.push(best[k]));
  }else{
    // texte copié depuis Hevy : jour, puis titre d'exercice et lignes « Série 1: 22 kg x 10 »
    let cur=null,day=null;
    t.split(/\r?\n/).forEach(l=>{
      l=l.trim();if(!l)return;
      const m=l.match(/(\d+(?:[.,]\d+)?)\s*kg\s*[x×*]\s*(\d+)/i);
      if(m){if(cur)cur.sets.push({w:parseFloat(m[1].replace(',','.')),r:+m[2]});return}
      const n=hnorm(l);
      if(!out.length&&!cur){const wk=n.match(/\b(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/);if(wk&&day===null){day=HJ[wk[1]];return}}
      if(/^(serie|set|poids et r|duree|volume)/.test(n)||/^\d+$/.test(n)||/\b20\d\d\b/.test(n))return;
      cur={t:n,sets:[],day:day};out.push(cur);
    });
  }
  return out.filter(o=>o.sets.length);
}
function hSlotRe(name){
  if(name==='Développé couché léger')return /(developpe couche|bench press)/;
  if(name==='Rowing léger')return /rowing|row\b/;
  const h=HMAP.find(m=>m[0]===name);return h?h[1]:null;
}
function hApply(t){
  const list=hParse(t);
  if(!list)return {n:0,msg:'Fichier non reconnu : prends le fichier CSV exporté depuis Hevy, ou colle le texte de ta séance.'};
  const done=[],skip=[],used={};let sess=null;
  list.forEach(o=>{
    const se=(o.day!=null&&PSEA.find(x=>x.d===o.day))||PSEA.find(x=>x.k===state.pk);
    let hit=-1;
    se.x.forEach((e,i)=>{if(hit<0&&!used[se.k+i]){const re=hSlotRe(e[0]);if(re&&re.test(o.t))hit=i}});
    if(hit>=0){PG[se.k+hit]=hSets(o.sets);used[se.k+hit]=1;done.push(se.x[hit][0]);if(!sess)sess=se.k;return}
    const nm=hMatch(o.t);
    if(nm){let ok=0;PSEA.forEach(s2=>s2.x.forEach((e,i)=>{if(e[0]===nm&&s2.k!==se.k&&!used[s2.k+i]){PG[s2.k+i]=hSets(o.sets);used[s2.k+i]=1;ok=1}}));if(ok){done.push(nm);return}}
    skip.push(o.t);
  });
  savePG();
  if(sess)state.pk=sess;
  let msg=done.length?done.length+' exercice'+(done.length>1?'s':'')+' mis à jour dans '+PSEA.find(x=>x.k===state.pk).j.toLowerCase()+' : '+done.join(', ')+'.':'Aucun exercice reconnu dans cette séance.';
  if(skip.length)msg+=' Non reconnu : '+skip.join(', ')+'.';
  return {n:done.length,msg:msg};
}
function renderProg(){
  const wd=new Date().getDay();
  if(!state.pk||!PSEA.some(x=>x.k===state.pk)){const t=PSEA.find(x=>x.d===wd);state.pk=t?t.k:(PSEA.find(x=>x.d>wd)||PSEA[0]).k}
  const cur=PSEA.find(x=>x.k===state.pk),isToday=cur.d===wd;
  let h='<h2>Programme</h2><p class="note">Musculation 4 séances par semaine. Note sous chaque exercice la charge et les répétitions de ta dernière séance.</p>';
  h+='<details class="blk hv"'+(state.hopen?' open':'')+'><summary><span class="bi"></span><span>Mettre à jour depuis Hevy <small>charges de ta dernière séance</small></span></summary><div class="bb"><p class="note" style="margin:0 0 8px">Choisis le fichier CSV exporté d\'Hevy (Profil > Réglages > Exporter), ou colle ici le texte de ta séance (nom de l\'exercice puis « 22 kg x 10 »).</p><input type="file" id="hvf" accept=".csv,text/csv,text/plain"><textarea id="hvt" rows="4" placeholder="Développé Militaire (Barre)&#10;1  22 kg x 10&#10;2  22 kg x 10"></textarea><button type="button" class="hvb" data-hvgo="1">Mettre à jour mes charges</button>'+(state.hmsg?'<p class="note hvm">'+esc(state.hmsg)+'</p>':'')+'</div></details>';
  h+='<div class="seg2" style="flex-wrap:wrap">'+PSEA.map(x=>'<button type="button" data-pk="'+x.k+'" class="'+(x.k===cur.k?'on':'')+'" style="min-width:0;flex:1 1 30%">'+(x.k==='vac'?'Vac.':x.j.slice(0,3))+(x.d===wd?' •':'')+'</button>').join('')+'</div>';
  h+='<div class="pcard"><div class="ph"><b>'+cur.j+' — '+cur.t+'</b><small>'+(isToday?'Séance du jour · ':'')+cur.m+' (échauffement inclus)</small></div>';
  h+=cur.x.map((e,i)=>{const key=cur.k+i,v=PG[key]||'';return '<div class="pex"><div class="pn"><b>'+esc(e[0])+'</b><span>'+e[1]+' · récup '+e[2]+'</span></div><input class="pin" data-pg="'+key+'" inputmode="text" placeholder="Dernière charge (ex. 30 kg · 8-8-7)" value="'+esc(v)+'" aria-label="Dernière charge '+esc(e[0])+'"></div>'}).join('')+'</div>';
  h+=secT('Avant chaque séance');
  h+='<ul class="plist"><li>5-10 min de cardio léger (vélo, rameur, marche rapide).</li><li>Premier mouvement : 1 série à vide ou très légère x 10-12, puis 1-2 séries intermédiaires (50-70 %) x 5-6.</li><li>Mobilité rapide des articulations sollicitées.</li><li>« Récup » = pause entre les séries d\'un même exercice. Entre deux exercices : 1-2 min suffisent.</li></ul>';
  h+=secT('Progresser','double progression');
  h+='<ul class="plist"><li>Tant que le haut de la fourchette n\'est pas atteint sur toutes les séries : même poids, +1-2 répétitions à chaque séance.</li><li>Dès que le haut est atteint partout (ex. 4x10 pour un 4x8-10) : augmente le poids à la séance suivante, et on repart au bas de la fourchette.</li><li>Grosses barres bas du corps : +2,5 à 5 kg. Haut du corps : +1,25 à 2,5 kg. Haltères : +1 à 2 kg seulement si trop facile.</li><li>Limite matériel : 40 kg de disques + la barre. Au plafond : plus de reps (15-20), descente lente (3-4 s), moins de repos, une série en plus, ou variante plus dure (fentes bulgares…).</li><li>Ne pas augmenter si la technique se dégrade, s\'il y a une douleur articulaire, ou après une semaine fatigante / mal dormie.</li></ul>';
  h+=secT('Ressenti','répétitions en réserve');
  h+='<div class="pcard"><div class="pex"><div class="pn"><b>Semaines 1-2</b><span>2-3 reps encore possibles, focus technique</span></div></div><div class="pex"><div class="pn"><b>Semaines 3-4</b><span>2 reps de marge, montée en répétitions</span></div></div><div class="pex"><div class="pn"><b>Semaines 5-6</b><span>1-2 reps de marge, charges qui montent</span></div></div><div class="pex"><div class="pn"><b>Semaines 7-8</b><span>0-1 rep de marge sur la dernière série</span></div></div></div>';
  h+=secT('Repères');
  h+='<ul class="plist"><li>Protéines 160-180 g par jour, même si les calories changent : ça protège le muscle.</li><li>Ne jamais sauter les séances de muscu.</li><li>10 000 à 12 000 pas par jour, au moins 7 h de sommeil, 2 à 3 L d\'eau.</li><li>Whey : 2 prises de 30 g (une en collation, une après l\'entraînement).</li><li>Jambes une seule fois par semaine : tu peux ajouter 10-15 min de jambes légères en fin de séance du samedi.</li></ul>';
  $('prog').innerHTML=h;
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pk]');if(!b)return;state.pk=b.dataset.pk;renderProg()});
document.addEventListener('toggle',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('hv'))state.hopen=e.target.open},true);
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-hvgo]');if(!b)return;
  e.preventDefault();state.hopen=true;
  const f=$('hvf').files&&$('hvf').files[0],tx=$('hvt').value;
  const fin=t=>{if(!t||!t.trim()){state.hmsg='Rien à importer : choisis un fichier ou colle le texte.';renderProg();return}
    const r=hApply(t);state.hmsg=r.msg;renderProg()};
  if(f){const fr=new FileReader();fr.onload=()=>fin(String(fr.result));fr.onerror=()=>{state.hmsg='Lecture du fichier impossible.';renderProg()};fr.readAsText(f)}else fin(tx);
});
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.pg!==undefined){PG[t.dataset.pg]=t.value;savePG()}});

/* ===== Ajuster les quantités d'une recette dans un repas (v147) ===== */
function adjRatio(e){
  if(!e||!Array.isArray(e.gr))return 1;
  const r=R.find(x=>x.i===e.r);if(!r)return 1;
  const rows=mcParse(r);if(rows.length!==e.gr.length)return 1;
  let a=0,b=0;rows.forEach((w,i)=>{if(w.g>0){a+=+e.gr[i]||0;b+=w.g}});
  return b>0?Math.max(0.25,Math.min(4,a/b)):1;
}
const effQ=e=>(e.q||1)*adjRatio(e);
function adjEntry(key){const [t,a,b]=key.split(':');return t==='d'?(DAY[a]||[])[+b]:(WEEK[+a]||[])[+b]}
function adjBuild(key){const e=adjEntry(key),A=adjBuildE(e,key);
  /* v259 : le panneau travaille sur ce que tu as VRAIMENT mangé (portion × quantité) ; à la validation on repasse en « par portion » */
  const q=e&&e.q>0&&e.q!==1?e.q:1;
  if(A&&q!==1){A.q=q;const r1=v=>Math.round(v*100)/100;A.rows.forEach(w=>{w.g=r1(w.g*q);w.g0=r1(w.g0*q)});if(A.extra)for(const c in A.extra)A.extra[c]*=q}
  return A}
function adjBuildE(e,key,opt){opt=opt||{};
  if(!e||e.r===undefined||e.x!==undefined)return null;
  const r=R.find(x=>x.i===e.r);if(!r)return null;
  /* v244 : si « Mes marques » est enregistré pour cette recette, ses calories de base viennent déjà de ces produits : le point de départ du recalcul doit être ces produits, pas les valeurs génériques (sinon l'écart marque - générique était compté deux fois) */
  const sv=(typeof MCS!=='undefined')?MCS[r.i]:null,useSaved=(!!sv&&(opt.old?!sv.__d:true))||(!opt.old&&!!(typeof MAC!=='undefined'&&MAC[r.i]&&MAC[r.i].__auto));
  const base=w=>{if(useSaved)return w.sel;const ru=MCR.find(x=>x[0].test(nrm(w.t)));if(!ru)return w.sel;const bi=F100.findIndex(f=>f[0]===ru[1]);return bi>=0?'b:'+bi:w.sel};
  const rows=mcParse(r).map(w=>({t:w.t,sel:w.sel,sel0:base(w),g0:w.g,g:w.g}));
  if(Array.isArray(e.gr)&&e.gr.length===rows.length)rows.forEach((w,i)=>{w.g=+e.gr[i]||0});
  {const ps=Array.isArray(e.ps)?e.ps:(Array.isArray(e.sl)?e.sl:null);if(ps&&ps.length===rows.length)rows.forEach((w,i)=>{const v=ps[i];if(typeof v==='string'&&v.indexOf('|')>0){const rs=mcSelResolve(v);if(rs!==null)w.sel=rs}else w.sel=v})}
  const A={key:key,r:r,rows:rows,extra:null};
  /* v246 : ce qui est dans le repas mais pas expliqué par les quantités (aliment ajouté, valeurs modifiées à la main) est gardé */
  if(e.o&&!opt.noExtra){const m=adjMac(A),x={k:e.o.k-m.k,p:e.o.p-m.p,g:e.o.g-m.g,l:e.o.l-m.l,f:e.o.f-m.f};
    if(x.k<-0.5*m.k)x.k=0;if((Math.abs(x.k)>=1||Math.abs(x.p)>=0.2||Math.abs(x.g)>=0.2||Math.abs(x.l)>=0.2||Math.abs(x.f)>=0.2)&&!(e.o.k<0.5*m.k))A.extra=x}
  return A;
}
/* v244 : une seule fois, recalcule les repas déjà validés (aujourd'hui et semaines) qui avaient des calories en trop */
function adjFixAll(){
  try{
    const done=ls('cp-fix257',0);
    let n=0;
    const fx=en=>{if(!en||en.r===undefined||en.x!==undefined||!en.o||!Array.isArray(en.gr))return;
      const A=adjBuildE(en,null,{noExtra:1});if(!A)return;
      /* l'ancien calcul (générique, ou marques sauvegardées hors « Garder ») : si l'entrée y correspond, pas d'ajout réel */
      const cmp=(a,b)=>Math.abs(a.k-b.k)<1.5&&Math.abs(a.p-b.p)<0.3&&Math.abs(a.g-b.g)<0.3&&Math.abs(a.l-b.l)<0.3&&Math.abs(a.f-b.f)<0.3;
      const mNew=adjMac(A),mOld=adjMac(adjBuildE(en,null,{noExtra:1,old:1}));
      let gen=null;{const A3=adjBuildE(en,null,{noExtra:1});A3.rows.forEach(w=>{w.sel0=(function(){const ru=MCR.find(x=>x[0].test(nrm(w.t)));if(!ru)return w.sel;const bi=F100.findIndex(f=>f[0]===ru[1]);return bi>=0?'b:'+bi:w.sel})()});gen=adjMac(A3)}
      if(done&&!(en.o.k<0.5*mNew.k))return;
      let m=mNew;if(en.o.k<0.5*mNew.k){/* valeur abîmée : on recalcule */}else if(!cmp(en.o,mNew)&&!cmp(en.o,mOld)&&!cmp(en.o,gen)){const x={k:en.o.k-mOld.k,p:en.o.p-mOld.p,g:en.o.g-mOld.g,l:en.o.l-mOld.l,f:en.o.f-mOld.f};const r1=v=>Math.round(v*10)/10;m={k:Math.max(0,Math.round(mNew.k+x.k)),p:Math.max(0,r1(mNew.p+x.p)),g:Math.max(0,r1(mNew.g+x.g)),l:Math.max(0,r1(mNew.l+x.l)),f:Math.max(0,r1(mNew.f+x.f))}}
      if(m.k!==en.o.k||m.p!==en.o.p||m.g!==en.o.g||m.l!==en.o.l||m.f!==en.o.f){en.o=m;n++}};
    SLOTS.forEach(([k])=>(DAY[k]||[]).forEach(fx));
    Object.keys(WEEKS).forEach(k=>(WEEKS[k]||[]).forEach(d=>(d||[]).forEach(fx)));
    if(n){rawSaveDay();const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(d=>d.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}
    /* jours déjà archivés dans l'historique : on recalcule leurs repas puis leur total */
    Object.keys(LOGD).forEach(d=>{const dl={k:0,p:0,g:0,l:0,f:0};let c=0;
      const f2=en=>{const o0=en&&en.o?Object.assign({},en.o):null,b=n;fx(en);if(n>b&&o0){const q=en.q||1;['k','p','g','l','f'].forEach(m=>{dl[m]+=(en.o[m]-o0[m])*q});c++}};
      SLOTS.forEach(([k])=>((LOGD[d]||{})[k]||[]).forEach(f2));
      if(c&&LOG[d]&&LOG[d].k>0){const r1=v=>Math.round(v*10)/10;LOG[d]={k:Math.max(0,Math.round(LOG[d].k+dl.k)),p:Math.max(0,r1((LOG[d].p||0)+dl.p)),g:Math.max(0,r1((LOG[d].g||0)+dl.g)),l:Math.max(0,r1((LOG[d].l||0)+dl.l)),f:Math.max(0,r1((LOG[d].f||0)+dl.f))};saveLog()}
      if(c)lsw('cp-logd',LOGD)});
    lsw('cp-fix257',1);
    if(n)setTimeout(()=>{try{renderViews();if(window.toast)toast('✓ '+n+' repas recalculé'+(n>1?'s':'')+' (calories en trop corrigées)')}catch(e){}},400)
  }catch(e){}
}
setTimeout(()=>{try{recHeal()}catch(e){}adjFixAll();
  try{if(!ls('cp-sync255',0)){const ch=syncPast();lsw('cp-sync255',1);if(ch.length)setTimeout(()=>{try{renderViews();if(window.toast)toast('✓ Historique aligné sur la Semaine : '+ch.map(c=>c[0].slice(8)+'/'+c[0].slice(5,7)+' '+c[1]+'→'+c[2]).join(', '))}catch(e){}},700)}}catch(e){}},0);
/* v252 : une recette « gardée » est toujours recalculée depuis la recette d'origine + tes produits (répare les valeurs abîmées par l'ancien bug) */
function recHeal(){
  try{let n=0;
    R.forEach(r=>{const id=r.i,sv=MCS[id];if(!r.o||!(r.o.k>0))return;
      const absurd=r.k<r.o.k*0.4||r.k>r.o.k*2.5||(r.g<=0&&r.o.g>15)||(r.l<=0&&r.o.l>5)||(r.p<=0&&r.o.p>10);
      if(!sv){if(absurd&&MAC[id]&&!MAC[id].__auto){delete MAC[id];Object.assign(r,r.o);n++}return}
      if(!sv.__d&&!absurd)return;
      delete MCS[id];let rows0;try{rows0=mcParse(r)}finally{MCS[id]=sv}
      const gen=w=>{const ru=MCR.find(x=>x[0].test(nrm(w.t)));if(!ru)return w.sel;const bi=F100.findIndex(f=>f[0]===ru[1]);return bi>=0?'b:'+bi:w.sel};
      const T0=mcTot(rows0.map(w=>({sel:gen(w),g:w.g}))),T1=mcTot(mcParse(r));
      const m=[0,1,2,3,4].map(i=>r.o[['k','p','g','l','f'][i]]+T1[i]-T0[i]);
      if(!(m[0]>r.o.k*0.4&&m[0]<r.o.k*2.5))return;
      const v={k:Math.round(m[0]),p:Math.max(0,Math.round(m[1]*10)/10),g:Math.max(0,Math.round(m[2]*10)/10),l:Math.max(0,Math.round(m[3]*10)/10),f:Math.max(0,Math.round(m[4]*10)/10)};
      if(Math.abs(v.k-r.k)<1&&Math.abs(v.p-r.p)<0.2&&Math.abs(v.g-r.g)<0.2&&Math.abs(v.l-r.l)<0.2)return;
      MAC[r.i]=v;Object.assign(r,v);n++});
    if(n){lsw('cp-mac',MAC);setTimeout(()=>{try{renderViews();if(window.toast)toast('✓ '+n+' recette'+(n>1?'s':'')+' recalculée'+(n>1?'s':'')+' (valeurs corrigées)')}catch(e){}},500)}
  }catch(e){}
}

/* v250 : pour chaque ligne, ce qu'elle compte vraiment, et un avertissement si les valeurs de l'aliment sont douteuses */
function adjRowInfo(w){try{const v=mcVals(w.sel);if(!v)return '<small style="color:#B7791F">Aucun aliment : cette ligne n\'est pas comptée.</small>';
  let h='<small>'+Math.round(v[0]*w.g/100)+' kcal · P '+num(v[1]*w.g/100)+' · G '+num(v[2]*w.g/100)+' · L '+num(v[3]*w.g/100)+' · F '+num(v[4]*w.g/100)+'</small>';
  const m=/^m:(\d+)$/.exec(w.sel||'');if(m&&FOODS[+m[1]]){const c=mchk(FOODS[+m[1]]);if(c)h+='<div style="color:#B7791F;font-size:12.5px">⚠ '+esc(FOODS[+m[1]].n)+' : '+esc(c)+' Corrige-le dans Plus &gt; Mes aliments.</div>'}
  return h}catch(e){return ''}}
function adjMac(A){
  const T0=mcTot(A.rows.map(w=>({sel:w.sel0,g:w.g0}))),T1=mcTot(A.rows);
  const X=A.extra||{k:0,p:0,g:0,l:0,f:0};
  const Q=A.q||1,f=(b,i,d,x)=>Math.max(0,Math.round((b*Q+T1[i]-T0[i]+x)*Math.pow(10,d))/Math.pow(10,d));
  return {k:f(A.r.k,0,0,X.k),p:f(A.r.p,1,1,X.p),g:f(A.r.g,2,1,X.g),l:f(A.r.l,3,1,X.l),f:f(A.r.f,4,1,X.f)};
}
function adjFib(A){
  const nm=[];A.rows.forEach(w=>{const m=String(w.sel||'').match(/^m:(\d+)$/);if(m&&FOODS[+m[1]]&&FOODS[+m[1]].nf)nm.push(FOODS[+m[1]].n)});
  return nm.length?'<div class="adjn" style="color:#B7791F">Fibres non renseignées pour : '+nm.map(esc).join(', ')+'. Le total de fibres est donc sous-estimé.</div>':'';
}
function adjNoG(A){
  const have=A.rows.map(w=>w.t),oth=[];
  (A.r.ing||[]).forEach(l=>String(l).split(/\s\+\s/).forEach(pt=>{pt=pt.trim();if(pt&&!have.includes(pt))oth.push(pt)}));
  return oth.length?'<div class="adjn"><b>Aussi dans la recette</b> <small>(non pesé, pas compté)</small><br>'+oth.map(esc).join(' · ')+'</div>':'';
}
/* v260 : ce qui est compté en plus des lignes ci-dessus (ancien ajout, valeurs modifiées) est maintenant visible et peut être retiré */
function adjXtra(A){const x=A.extra;if(!x||(Math.abs(x.k)<1&&Math.abs(x.p)<0.2&&Math.abs(x.g)<0.2))return '';
  const sg=v=>(v>=0?'+':'−')+num(Math.abs(Math.round(v*10)/10));
  return '<div class="adjn" id="adjx" style="color:#B7791F"><b>Compté en plus des lignes</b> : '+sg(x.k)+' kcal · P '+sg(x.p)+' · G '+sg(x.g)+' · L '+sg(x.l)+' · F '+sg(x.f)+'<br><small>Un ancien ajout ou une valeur modifiée à la main dans ce repas.</small> <button type="button" class="adjb" data-adxr="1" style="margin-top:6px">Retirer ce supplément</button></div>'}
function adjTot(A){const m=adjMac(A);return '<b>'+m.k+'</b> kcal · P '+num(m.p)+' · G '+num(m.g)+' · L '+num(m.l)+' · F '+num(m.f)+'<small> ('+((A.q||1)!==1?'ce que tu manges, ×'+String(A.q).replace('.',','):'pour 1 portion')+')</small>'}
function qtyParse(e){const m=String(e.x).match(/^(.*?)\s*\((\d+(?:[.,]\d+)?)\s*(g|ml)\)\s*$/);return m?{base:m[1],q:parseFloat(m[2].replace(',','.')),u:m[3]}:null}
function qtyUI(kind,a,b,e){
  const P=qtyParse(e);if(!P||!(P.q>0))return '';const key=kind+':'+a+':'+b,tot=Math.round(P.q*(e.q||1)*10)/10;
  return '<div class="adjp"><label style="display:block;font-size:13.5px">Quantité mangée ('+P.u+')<input type="text" inputmode="decimal" id="qi-'+key+'" value="'+String(tot).replace('.',',')+'" style="width:100%;font:inherit;min-height:44px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);margin-top:4px"></label><button type="button" class="adjb" data-qchg="'+key+'">Valider la quantité</button></div>'}
document.addEventListener('click',ev=>{
  const bt=ev.target.closest&&ev.target.closest('[data-qchg]');if(!bt)return;ev.preventDefault();
  const [kd,x,y]=bt.dataset.qchg.split(':'),inp=document.getElementById('qi-'+bt.dataset.qchg),nq=pnum(inp&&inp.value);
  const e=kd==='d'?(DAY[x]||[])[+y]:(WEEK[+x]||[])[+y];if(!e)return;const P=qtyParse(e);
  if(!P||!(nq>0)||nq>5000){if(window.toast)toast('Entre une quantité valide (en '+(P?P.u:'g')+').',true);return}
  const f=nq/P.q;['k','p','g','l','f','s','a','e'].forEach(c=>{if(e[c]!==undefined)e[c]=Math.round(e[c]*f*100)/100});
  e.q=1;e.x=P.base+' ('+String(Math.round(nq*10)/10).replace('.',',')+' '+P.u+')';
  if(kd==='d'){saveDay();renderDay()}else{saveWeek();renderWeek()}
  if(window.toast)toast('✓ Quantité mise à jour : '+Math.round(nq*10)/10+' '+P.u)
});
function adjUI(kind,a,b,e){
  if(e.x!==undefined)return qtyUI(kind,a,b,e);
  if(e.r===undefined)return '';
  const key=kind+':'+a+':'+b,open=!!(state.adj&&state.adj.key===key&&state.adj.r&&state.adj.r.i===e.r);
  let h='<button type="button" class="adjb" data-adj="'+key+'">'+(open?'Fermer':'⚖ Ajuster les quantités')+'</button><button type="button" class="adjb" data-seerec="'+e.r+'">📖 Voir la recette</button>';
  if(open){
    const A=state.adj;
    h+='<div class="adjp"><p class="note" style="margin:0 0 6px">Mets les grammes que tu as vraiment utilisés. Les calories et macros se recalculent.</p>'
      +A.rows.map((w,i)=>'<div class="adjr"><span>'+esc(w.t)+'</span><div class="adjl"><button type="button" class="mcpk" data-mcpk="a'+i+'" aria-label="Produit ou marque"><span>'+(w.sel&&w.sel[0]==='m'?'★ ':'')+esc(mcName(w.sel)||'Choisir un aliment')+'</span><i aria-hidden="true">▾</i></button><select class="mcsel" hidden data-ads="'+i+'" aria-label="Produit ou marque">'+mcOpts(w.sel,w.t)+'</select><input data-adg="'+i+'" inputmode="decimal" value="'+w.g+'" aria-label="Grammes"><u>g</u></div><div class="adjv" data-adv="'+i+'">'+adjRowInfo(w)+'</div></div>').join('')
      +adjNoG(A)+adjFib(A)+adjXtra(A)+'<div class="adjt" id="adjt">'+adjTot(A)+'</div>'
      +'<div class="adja"><button type="button" class="adjok" data-adok="'+key+'">Valider les quantités</button>'+(e.o?'<button type="button" class="adjrs" data-adrs="'+key+'">Recette d\'origine</button>':'')+'</div></div>';
  }
  return h;
}
function adjRender(key){if(key[0]==='d')renderDay();else renderWeek()}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-adj],[data-adok],[data-adrs],[data-adxr]');if(!b)return;
  if(b.dataset.adxr){if(state.adj){state.adj.extra=null;const x=$('adjx');if(x)x.remove();const t=$('adjt');if(t)t.innerHTML=adjTot(state.adj)}return}
  e.preventDefault();
  if(b.dataset.adj){const k=b.dataset.adj,e0=adjEntry(k);if(state.adj&&state.adj.key===k&&state.adj.r&&e0&&state.adj.r.i===e0.r)state.adj=null;else state.adj=adjBuild(k);adjRender(k);return}
  if(b.dataset.adrs){const k=b.dataset.adrs,en=adjEntry(k);if(en){delete en.o;delete en.gr;delete en.ps;if(Array.isArray(en.sl))delete en.sl}state.adj=null;if(k[0]==='d')saveDay();else saveWeek();adjRender(k);if(window.toast)toast('✓ Recette d\'origine rétablie');return}
  if(b.dataset.adok){const k=b.dataset.adok,en=adjEntry(k),A=state.adj;if(!en||!A||A.key!==k||!A.r||A.r.i!==en.r)return;
    if(!A.extra&&A.rows.every(w=>w.g===w.g0&&w.sel===w.sel0)){delete en.o;delete en.gr;delete en.ps;if(Array.isArray(en.sl))delete en.sl}
    else{const Q=A.q||1,mm=adjMac(A),r2=v=>Math.round(v/Q*100)/100;en.o=Q===1?mm:{k:r2(mm.k),p:r2(mm.p),g:r2(mm.g),l:r2(mm.l),f:r2(mm.f)};en.gr=A.rows.map(w=>Q===1?w.g:Math.round(w.g/Q*10000)/10000);en.ps=A.rows.map(w=>w.sel&&w.sel[0]==='m'?mcSelKey(w.sel):w.sel);if(Array.isArray(en.sl))delete en.sl}
    state.adj=null;if(k[0]==='d')saveDay();else saveWeek();adjRender(k);if(window.toast)toast('✓ Quantités enregistrées');return}
});
document.addEventListener('change',e=>{const t=e.target;if(!(t&&t.dataset&&t.dataset.ads!==undefined)||!state.adj)return;state.adj.rows[+t.dataset.ads].sel=t.value;{const r0=document.querySelector('[data-adv="'+t.dataset.ads+'"]');if(r0)r0.innerHTML=adjRowInfo(state.adj.rows[+t.dataset.ads])}
  /* v247 : retient la marque choisie pour cet ingrédient, elle sera proposée d'office la fois suivante */
  try{const w=state.adj.rows[+t.dataset.ads],ru=MCR.find(x=>x[0].test(nrm(w.t)));if(ru){const m=/^m:(\d+)$/.exec(t.value||'');if(m&&FOODS[+m[1]])PREF[ru[1]]=FOODS[+m[1]].n;else delete PREF[ru[1]];localStorage.setItem('cp-pref',JSON.stringify(PREF))}}catch(x){}const el=$('adjt');if(el)el.innerHTML=adjTot(state.adj)});
document.addEventListener('input',e=>{const t=e.target;if(!(t&&t.dataset&&t.dataset.adg!==undefined)||!state.adj)return;
  state.adj.rows[+t.dataset.adg].g=Math.max(0,parseFloat(String(t.value).replace(',','.'))||0);{const r0=document.querySelector('[data-adv="'+t.dataset.adg+'"]');if(r0)r0.innerHTML=adjRowInfo(state.adj.rows[+t.dataset.adg])}
  const el=$('adjt');if(el)el.innerHTML=adjTot(state.adj)});

/* ===== Déplacer un élément vers un autre repas (v152) ===== */
function mvUI(kind,a,b){
  const key=kind+':'+a+':'+b,open=state.mv===key;
  const cur=kind==='d'?a:wsl((WEEK[+a]||[])[+b]||{});
  let h='<button type="button" class="mvb" data-mv="'+key+'">'+(open?'Fermer':'↔ Déplacer vers un autre repas')+'</button>';
  if(open)h+='<div class="mvp">'+SLOTS.filter(x=>x[0]!==cur).map(x=>'<button type="button" data-mvto="'+key+':'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
  return h;
}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-mv],[data-mvto]');if(!b)return;
  e.preventDefault();
  if(b.dataset.mv){const k=b.dataset.mv;state.mv=state.mv===k?null:k;state.adj=null;if(k[0]==='d')renderDay();else renderWeek();return}
  const [kind,a,j,t]=b.dataset.mvto.split(':');
  if(kind==='d'){const it=(DAY[a]||[]).splice(+j,1)[0];if(it){DAY[t].push(it)}state.mv=null;saveDay();renderDay()}
  else{const it=(WEEK[+a]||[])[+j];if(it)it.sl=t;state.mv=null;saveWeek();renderWeek()}
  const nm=(SLOTS.find(x=>x[0]===t)||[])[1]||'';if(window.toast)toast('✓ Déplacé vers '+nm.toLowerCase());
});

/* ===== Rappel de sauvegarde aussi dans Journée et Semaine, en un geste (v153) ===== */
function bakDue(){const lb=ls('cp-lastbak',0),age=lb?dAgo(lb):null;const nb=(ls('cp-w',[]).length||Object.keys(ls('cp-log',{})).length||ls('cp-foods',[]).length||Object.keys(ls('cp-days',{})).length);return nb&&(!lb||age>=7)?{lb:lb,age:age}:null}
function bakInject(id){
  const el=$(id);if(!el)return;const o=el.querySelector('#bakq');if(o)o.remove();
  const d=bakDue();if(!d)return;
  const div=document.createElement('div');div.id='bakq';div.className='al al-warn';div.style.margin='0 0 10px';
  div.innerHTML='<p style="margin:0 0 8px"><b>Sauvegarde :</b> '+(d.lb?'dernière il y a '+d.age+' jours.':'tu n\'en as encore jamais fait.')+' Un appui suffit.</p><button type="button" class="pri" data-bkq>Sauvegarder maintenant</button>';
  el.insertBefore(div,el.firstChild);
}
(function(){
  const rd=renderDay,rw=renderWeek;
  renderDay=function(){const r=rd.apply(this,arguments);try{bakInject('day')}catch(e){}return r};
  renderWeek=function(){const r=rw.apply(this,arguments);try{bakInject('week')}catch(e){}return r};
})();
document.addEventListener('click',async e=>{
  const b=e.target.closest&&e.target.closest('[data-bkq]');if(!b)return;
  e.preventDefault();b.disabled=true;b.textContent='Préparation…';
  try{
    const t=await genBackup();
    const nm='carnet-sauvegarde-'+today()+'.txt',f=new File([t],nm,{type:'text/plain'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Sauvegarde du carnet'});
    else if(navigator.share)await navigator.share({title:'Sauvegarde du carnet',text:t});
    else throw 0;
    lsw('cp-lastbak',Date.now());if(window.toast)toast('✓ Sauvegarde partagée');
    const x=$('bakq');if(x)x.remove();b.disabled=false;b.textContent='Sauvegarder maintenant';if(state.view==='sav')renderBak();
  }catch(x){
    if(x&&x.name==='AbortError'){b.disabled=false;b.textContent='Sauvegarder maintenant';return}
    state.view='sav';$('more').hidden=true;renderChips();render();renderViews();window.scrollTo(0,0);
  }
});

/* ===== Écran Importer : tous les imports au même endroit (v153) ===== */
function renderImp(){
  const B=(attr,ic,t,sm)=>'<button type="button" class="impb" '+attr+'><span class="ic">'+ic+'</span><span><b>'+t+'</b><small>'+sm+'</small></span></button>';
  const cam='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
  const clip='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V4h6v1M9 11h6M9 15h4"/></svg>';
  let h='<h2>Importer</h2><p class="note">Un seul endroit pour tout faire entrer dans le carnet. Choisis ce que tu veux importer.</p>';
  h+='<div class="impl">'
   +B('data-auto',cam,'Captures d\'écran','Pas, poids, impédancemètre Huawei, journal FatSecret')
   +B('data-autoclip',clip,'Coller une image ou un texte','Capture copiée, ou « pas=3440 poids=66,1 »')
   +B('data-impgo="prog"',MI.prog,'Séance Hevy','Mettre à jour tes charges (texte ou fichier)')
   +B('data-impgo="mes"',MI.new||clip,'Liste de produits','Ajouter plusieurs aliments avec leurs valeurs pour 100 g')
   +B('data-impgo="sav"',MI.sav||clip,'Restaurer une sauvegarde','Remettre tes données depuis un fichier ou un texte')
   +'</div><input type="file" id="autofile" accept="image/*" multiple hidden>';
  $('imp').innerHTML=h;
}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-impgo]');if(!b)return;
  e.preventDefault();const v=b.dataset.impgo;
  if(v==='prog')state.hopen=true;
  if(v==='sav'){OPEN['s-res']=true;lsw('cp-open',OPEN)}
  state.view=v;$('more').hidden=true;renderChips();render();renderViews();window.scrollTo(0,0);
});

/* ===== v153 : bandeau « nouvelle version » + historique du programme ===== */
const APPV=388;
let NEWV=false;
function updInject(){
  const old=document.getElementById('updq');if(old)old.remove();
  const GA=(typeof ghAlert==='function')?ghAlert():'';const oga=document.getElementById('ghq');if(oga)oga.remove();
  const nb=document.querySelector('#views button[data-v="more"]');if(nb)nb.classList.toggle('upd',!!NEWV||!!GA);
  const mo=document.getElementById('more');
  if(GA&&mo&&!mo.hidden){const g=document.createElement('div');g.id='ghq';g.className='al al-warn';g.style.cssText='grid-column:span 2;margin:0 0 4px';g.innerHTML='<p style="margin:0 0 8px"><b>Sauvegarde en ligne :</b> '+esc(GA)+'</p><button type="button" class="pri" data-ghgo>Voir la sauvegarde</button>';mo.insertBefore(g,mo.firstChild)}
  if(!NEWV||!mo||mo.hidden)return;
  const d=document.createElement('div');d.id='updq';d.className='al al-warn';d.style.cssText='grid-column:span 2;margin:0 0 4px';
  d.innerHTML='<p style="margin:0 0 8px"><b>Nouvelle version disponible.</b> Un appui pour la charger.</p><button type="button" class="pri" data-refresh>Mettre à jour</button>';
  mo.insertBefore(d,mo.firstChild);
}
(function(){
  const rv=renderViews;
  renderViews=function(){const r=rv.apply(this,arguments);try{updInject()}catch(e){}return r};
  if(!location.protocol.startsWith('http')||!navigator.onLine)return;
  setTimeout(()=>{fetch(location.origin+location.pathname,{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
    const m=/app\.js\?v=(\d+)/.exec(t||'');if(m&&+m[1]>APPV){NEWV=true;try{updInject()}catch(e){}}}).catch(()=>{})},2500);
})();
let PGH=ls('cp-proghist',{}),PGS=Object.assign({},PG);
/* records de charges : meilleure charge par exercice du programme (v240) */
let PRC=ls('cp-pr',{});
function savePRC(){lsw('cp-pr',PRC)}
function prName(key){let n='';PSEA.forEach(se=>se.x.forEach((e,i)=>{if(se.k+i===key)n=e[0]}));return n}
function prParse(v){
  v=String(v||'');let b=null;
  const re=/(\d+(?:[.,]\d+)?|PC)\s*[×x]\s*(\d+)/gi;let m;
  while((m=re.exec(v))){const w=m[1]==='PC'?0:parseFloat(m[1].replace(',','.')),r=+m[2];if(w>0&&(!b||w>b.w||(w===b.w&&r>b.r)))b={w:w,r:r}}
  if(b)return b;
  const k=/(\d+(?:[.,]\d+)?)\s*kg/i.exec(v);
  if(k){const w=parseFloat(k[1].replace(',','.')),rr=/·\s*(\d+)/.exec(v);if(w>0)return{w:w,r:rr?+rr[1]:0}}
  return null;
}
const prBeat=(a,o)=>!o||a.w>o.w||(a.w===o.w&&a.r>o.r);
const prFmt=x=>String(Math.round(x.w*100)/100).replace('.',',')+' kg'+(x.r?' × '+x.r:'');
function prUpdate(key,v,quiet){
  const a=prParse(v);if(!a)return false;
  const o=PRC[key];
  if(prBeat(a,o)){PRC[key]={w:a.w,r:a.r,d:today()};savePRC();
    if(o&&!quiet&&window.toast)toast('🏆 Nouveau record : '+prName(key)+' '+prFmt(a));
    return !!o}
  return false;
}
function prCsv(t){
  const rows=hCsv(t);if(rows.length<2)return;
  const hd=rows[0].map(x=>hnorm(x)),ix=n=>hd.findIndex(x=>x.includes(n));
  const iT=ix('exercise_title')>=0?ix('exercise_title'):ix('exercise'),iW=ix('weight'),iR=ix('reps'),iY=ix('set_type');
  if(iT<0||iW<0||iR<0)return;
  const best={};
  rows.slice(1).forEach(r=>{const ti=hnorm(r[iT]||'');if(!ti)return;
    if(iY>=0&&/warm|echauf/i.test(r[iY]||''))return;
    const reps=parseInt(r[iR]),w=parseFloat(String(r[iW]||'0').replace(',','.'))||0;if(!reps||!(w>0))return;
    const o=best[ti];if(!o||w>o.w||(w===o.w&&reps>o.r))best[ti]={w:w,r:reps}});
  let ch=0;
  PSEA.forEach(se=>se.x.forEach((e,i)=>{const re=hSlotRe(e[0]);if(!re)return;
    Object.keys(best).forEach(ti=>{if(re.test(ti)&&prBeat(best[ti],PRC[se.k+i])){PRC[se.k+i]={w:best[ti].w,r:best[ti].r,d:today()};ch=1}})}));
  if(ch)savePRC();
}
function logPG(){
  const d=today();let ch=0;
  Object.keys(PG).forEach(k=>{const v=(PG[k]||'').trim();if(v&&v!==(PGS[k]||'').trim()){const a=PGH[k]=PGH[k]||[];
    if(a.length&&a[a.length-1].d===d)a[a.length-1].v=v;else a.push({d:d,v:v});if(a.length>30)a.shift();ch=1;try{prUpdate(k,v)}catch(e){}}});
  PGS=Object.assign({},PG);if(ch)lsw('cp-proghist',PGH);
}
document.addEventListener('change',e=>{if(e.target&&e.target.dataset&&e.target.dataset.pg!==undefined)logPG()});
(function(){
  const hp=hApply;
  hApply=function(t){try{prCsv(t)}catch(e){}const r=hp.apply(this,arguments);try{logPG()}catch(e){}return r};
  const rp=renderProg;
  renderProg=function(){
    const r=rp.apply(this,arguments);
    try{document.querySelectorAll('#prog input[data-pg]').forEach(inp=>{
      const a=PGH[inp.dataset.pg]||[];
      const row=inp.closest('.pex');if(!row)return;
      const fr=x=>x.d.slice(8)+'/'+x.d.slice(5,7);
      const nums=a.map(x=>{const m=/(\d+(?:[.,]\d+)?)/.exec(x.v);return m?parseFloat(m[1].replace(',','.')):null});
      let sp='';const pts=nums.filter(n=>n!==null);
      if(pts.length>=2){const mn=Math.min(...pts),mx=Math.max(...pts),W=70,H=22;
        const xy=pts.map((n,i)=>(i*(W-4)/(pts.length-1)+2).toFixed(1)+','+(mx===mn?H/2:(H-3-(n-mn)*(H-6)/(mx-mn))).toFixed(1));
        sp='<svg class="spk" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true"><polyline points="'+xy.join(' ')+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        const dl=pts[pts.length-1]-pts[0];sp+='<span class="spd">'+(dl>0?'+':'')+(Math.round(dl*10)/10)+'</span>'}
      const pr=PRC[inp.dataset.pg];
      if(pr){const rc=document.createElement('div');rc.className='prec';rc.innerHTML='🏆 Record : <b>'+prFmt(pr)+'</b>'+(pr.d?' · '+pr.d.slice(8)+'/'+pr.d.slice(5,7):'');row.appendChild(rc)}
      if(!a.length)return;
      const h=document.createElement('div');h.className='phist';
      h.innerHTML=sp+'<span class="phl">'+a.slice(-4).reverse().map(x=>fr(x)+' · '+esc(x.v)).join('<br>')+'</span>';
      row.appendChild(h)})}catch(e){}
    return r};
})();

/* ===== Corriger un jour : pas, poids, séances, repas (v161) ===== */
function fxYest(){const y=new Date();y.setDate(y.getDate()-1);return y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0')}
/* v257 : une correction faite sur un jour passé est aussi écrite dans la Semaine, pour que les deux restent d'accord */
function fxWeekPush(d){try{const dt=new Date(d+'T00:00:00'),dw=(dt.getDay()+6)%7,m=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()-dw),key=m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0')+'-'+String(m.getDate()).padStart(2,'0');
  if(!WEEKS[key])WEEKS[key]=[[],[],[],[],[],[],[]];
  const arr=[];if(LOGD[d])SLOTS.forEach(([k])=>(LOGD[d][k]||[]).forEach(e=>{const c=JSON.parse(JSON.stringify(e));c.sl=k;arr.push(c)}));
  WEEKS[key][dw]=arr;if(typeof WEEK!=='undefined'&&typeof WOFF!=='undefined'&&key===wMonISO(WOFF))WEEK[dw]=arr;
  const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(x=>x.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}catch(e){}}
function fxRecalc(d){
  const t={k:0,p:0,g:0,l:0,f:0};
  SLOTS.forEach(([k])=>((LOGD[d]||{})[k]||[]).forEach(e=>{try{const x=ent(e);t.k+=x.k;t.p+=x.p;t.g+=x.g;t.l+=x.l;t.f+=x.f}catch(er){}}));
  const r=v=>Math.round(v*10)/10;
  if(t.k>0)LOG[d]={k:Math.round(t.k),p:r(t.p),g:r(t.g),l:r(t.l),f:r(t.f)};else delete LOG[d];
  saveLog();lsw('cp-logd',LOGD);fxWeekPush(d);
}
function fxEnsureD(d){
  if(LOGD[d])return;
  const l=LOG[d];LOGD[d]={pdj:[],dej:[],col:[],din:[]};
  if(l&&l.k>0)LOGD[d].dej.push({x:'Total du jour (repris)',k:l.k,p:l.p||0,g:l.g||0,l:l.l||0,f:l.f||0,q:1});
}
let FXU=null;try{FXU=JSON.parse(localStorage.getItem('cp-fxundo')||'null')}catch(e){}
function fxSnap(m){FXU={m:m,t:Date.now(),ACT:JSON.parse(JSON.stringify(ACT)),WT:JSON.parse(JSON.stringify(WT)),LOG:JSON.parse(JSON.stringify(LOG)),LOGD:JSON.parse(JSON.stringify(LOGD))};try{localStorage.setItem('cp-fxundo',JSON.stringify(FXU))}catch(e){}}
function fxGuard(b,msg){
  if(b.dataset.arm==='1'){delete b.dataset.arm;return true}
  const t0=b.textContent;b.dataset.arm='1';b.textContent='Confirmer ?';b.classList.add('arm');
  if(window.toast)toast(msg,true);
  setTimeout(()=>{if(b.isConnected&&b.dataset.arm==='1'){delete b.dataset.arm;b.textContent=t0;b.classList.remove('arm')}},5000);
  return false;
}
function renderFix(){
  const td=today();if(!state.fxd||state.fxd>td)state.fxd=fxYest();
  const d=state.fxd,a=ACT[d]||{st:0,ses:[]},past=d<td,l=LOG[d];
  const wm=WT.find(x=>x.d===d&&!x.s),ws=WT.find(x=>x.d===d&&x.s);
  const dt=new Date(d+'T00:00:00');
  let h='<h2>Corriger un jour</h2><p class="note">Choisis un jour, puis corrige ce qui est faux : pas, poids, séances ou repas. Tout est enregistré sur cet appareil.</p>';
  if(FXU)h+='<div class="sum" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:160px">Dernière correction : <b>'+esc(FXU.m)+'</b></span><button type="button" data-fx="undo">↩ Annuler</button></div>';
  h+='<div class="sum"><div class="g2 fm"><label>Jour<input type="date" id="fxd" max="'+td+'" value="'+d+'"></label><div style="align-self:end;font-weight:700">'+JRS[dt.getDay()]+' '+fdate(d)+'</div></div></div>';
  h+=secT('Pas');
  h+='<div class="sum"><div class="g2 fm"><label>Total de pas<input id="fxst" inputmode="numeric" placeholder="ex. 12400" value="'+(a.st?Math.round(a.st):'')+'"></label><button type="button" class="pri" data-fx="st" style="align-self:end">Valider les pas</button></div></div>';
  h+=secT('Poids');
  h+='<div class="sum"><div class="g2 fm"><label>Matin (kg)<input id="fxwm" inputmode="decimal" placeholder="ex. 66,1" value="'+(wm&&wm.w?String(wm.w).replace('.',','):'')+'"></label><label>Soir (kg)<input id="fxws" inputmode="decimal" placeholder="facultatif" value="'+(ws&&ws.w?String(ws.w).replace('.',','):'')+'"></label></div><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="pri" data-fx="w">Valider le poids</button>'+((wm||ws)?'<button type="button" data-fx="wdel" class="ghost">Retirer les pesées du jour</button>':'')+'</div></div>';
  h+=secT('Séances',a.ses.length?a.ses.length+' ce jour':'aucune');
  h+='<div class="sum">'+(a.ses.length?'<div class="crs">'+a.ses.map((x,i)=>'<div class="rl"><span>'+esc(x.n)+' · '+x.min+' min'+(x.sp>0?' · '+x.sp+' pas inclus':(x.sp<0?' · aucun pas inclus':''))+'</span><button type="button" data-fx="sdel" data-i="'+i+'" aria-label="Supprimer cette séance">×</button></div>').join('')+'</div>':'')
   +'<div class="g2 fm"><label>Séance<select id="fxsn">'+SPORTS.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><label>Durée (min)<input id="fxsm" inputmode="numeric" placeholder="ex. 60"></label></div><button type="button" class="pri" data-fx="sadd" style="margin-top:8px">Valider la séance</button></div>';
  h+=secT('Repas et totaux',l&&l.k?Math.round(l.k)+' kcal':'rien');
  if(!past){h+='<div class="sum"><p style="margin:0">Pour aujourd\'hui, corrige les repas dans <b>Journée</b>.</p></div>'}
  else{
    const D=LOGD[d];
    h+='<div class="sum">';
    if(D){h+='<div class="crs">'+SLOTS.map(([k,n])=>(D[k]||[]).map((e,i)=>{let x={k:0,p:0};try{x=ent(e)}catch(er){}return '<div class="rl"><span><b>'+n+'</b> · '+esc(e.x||((R.find(r=>r.i===e.r)||{}).n)||'Repas')+' · '+Math.round(x.k)+' kcal · '+num(x.p,1)+' g prot.</span><button type="button" data-fx="mdel" data-s="'+k+'" data-i="'+i+'" aria-label="Supprimer ce repas">×</button></div>'}).join('')).join('')+'</div>'}
    else h+='<p class="note" style="margin:0 0 8px">'+(l&&l.k?'Seul le total du jour est gardé : '+Math.round(l.k)+' kcal · '+num(l.p||0,1)+' g protéines.':'Rien d\'enregistré pour ce jour.')+'</p>';
    h+='<p class="note" style="margin:10px 0 6px"><b>Ajouter un repas</b> (valeurs du repas entier)</p><div class="g2 fm"><label>Repas<select id="fxsl">'+SLOTS.map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label><label>Nom<input id="fxmn" placeholder="ex. Poulet riz"></label></div><div class="g2 fm"><label>kcal<input id="fxk" inputmode="decimal"></label><label>Protéines (g)<input id="fxp" inputmode="decimal"></label><label>Glucides (g)<input id="fxg" inputmode="decimal"></label><label>Lipides (g)<input id="fxl" inputmode="decimal"></label><label>Fibres (g)<input id="fxf" inputmode="decimal"></label></div><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="pri" data-fx="madd">Valider le repas</button>'+(l?'<button type="button" data-fx="ddel" class="ghost">Vider ce jour</button>':'')+'</div></div>';
  }
  $('fix').innerHTML=h;
}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='fxd'){state.fxd=e.target.value||fxYest();renderFix()}});
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#fix [data-fx]');if(!b)return;
  const d=state.fxd,a=b.dataset.fx,n=id=>pnum(($(id)||{}).value)||0,ok=m=>{if(window.toast)toast('✓ '+m)},ko=m=>{if(window.toast)toast(m,true)};
  const jd=fdate(d);
  if(a==='undo'){if(!FXU)return;if(!fxGuard(b,'Appuie encore pour annuler « '+FXU.m+' ».'))return;
    ACT=FXU.ACT;WT=FXU.WT;LOG=FXU.LOG;LOGD=FXU.LOGD;saveAct();lsw('cp-w',WT);saveLog();lsw('cp-logd',LOGD);const m=FXU.m;FXU=null;try{localStorage.removeItem('cp-fxundo')}catch(x){}renderFix();return ok('Annulé : '+m)}
  if(a==='st'){const v=Math.round(n('fxst'));if(v<0||v>=200000)return ko('Nombre de pas incorrect.');
    if(v>40000&&!fxGuard(b,v.toLocaleString('fr-FR')+' pas, c\'est beaucoup. Appuie encore pour confirmer.'))return;
    fxSnap('pas du '+jd);actDay(d).st=v;saveAct();renderFix();return ok('Pas du '+jd+' enregistrés')}
  if(a==='w'){const m=n('fxwm'),s2=n('fxws');if(!m&&!s2)return ko('Entre le poids du matin ou du soir.');
    const bad=[m,s2].filter(x=>x&&(x<35||x>250));if(bad.length)return ko('Poids incorrect : entre une valeur en kg (entre 35 et 250).');
    const ref=WT.filter(x=>x.d!==d&&x.w).sort((x,y)=>Math.abs(new Date(x.d)-new Date(d))-Math.abs(new Date(y.d)-new Date(d)))[0];
    const far=ref&&[m,s2].some(x=>x&&Math.abs(x-ref.w)>4);
    if(far&&!fxGuard(b,'Écart de plus de 4 kg avec ta pesée du '+fdate(ref.d)+' ('+ref.w+' kg). Appuie encore pour confirmer.'))return;
    fxSnap('poids du '+jd);
    [[0,m],[1,s2]].forEach(([sv,w])=>{if(!w)return;const old=WT.find(x=>x.d===d&&!!x.s===!!sv)||{};WT=WT.filter(x=>!(x.d===d&&!!x.s===!!sv));WT.push(Object.assign({},old,{d,s:sv,w}))});
    lsw('cp-w',WT);renderFix();return ok('Poids du '+jd+' enregistré')}
  if(a==='wdel'){if(!fxGuard(b,'Appuie encore pour retirer les pesées du '+jd+'.'))return;fxSnap('pesées du '+jd);WT=WT.filter(x=>x.d!==d);lsw('cp-w',WT);renderFix();return ok('Pesées du '+jd+' retirées')}
  if(a==='sadd'){const min=Math.round(n('fxsm'));if(!min||min>600)return ko('Durée incorrecte (1 à 600 minutes).');
    if(min>240&&!fxGuard(b,min+' minutes, c\'est long. Appuie encore pour confirmer.'))return;
    fxSnap('séance du '+jd);const sp=SPORTS[+$('fxsn').value];actDay(d).ses.push({n:sp[0],m:sp[1],min,sp:0});saveAct();renderFix();return ok('Séance ajoutée')}
  if(a==='sdel'){if(!fxGuard(b,'Appuie encore pour supprimer cette séance.'))return;fxSnap('séance du '+jd);actDay(d).ses.splice(+b.dataset.i,1);saveAct();renderFix();return ok('Séance supprimée')}
  if(a==='madd'){if(d>=today())return;const k=n('fxk'),p=n('fxp'),g=n('fxg'),l=n('fxl');if(k<=0)return ko('Entre au moins les calories.');
    if(k>4000||p>300||g>600||l>250||n('fxf')>100)return ko('Valeurs trop élevées pour un seul repas. Vérifie les chiffres.');
    const est=p*4+g*4+l*9;if(est>0&&Math.abs(est-k)>k*0.35&&!fxGuard(b,'Les macros donnent environ '+Math.round(est)+' kcal, pas '+Math.round(k)+'. Appuie encore pour confirmer.'))return;
    fxSnap('repas du '+jd);fxEnsureD(d);const sl=$('fxsl').value;LOGD[d][sl].push({x:($('fxmn').value||'Repas ajouté').trim(),k:k,p:p,g:g,l:l,f:n('fxf'),q:1});fxRecalc(d);renderFix();return ok('Repas ajouté au '+jd)}
  if(a==='mdel'){if(!fxGuard(b,'Appuie encore pour supprimer ce repas.'))return;fxSnap('repas du '+jd);fxEnsureD(d);LOGD[d][b.dataset.s].splice(+b.dataset.i,1);fxRecalc(d);renderFix();return ok('Repas supprimé')}
  if(a==='ddel'){if(!fxGuard(b,'Appuie encore pour vider tous les repas du '+jd+'.'))return;fxSnap('repas vidés du '+jd);delete LOG[d];delete LOGD[d];saveLog();lsw('cp-logd',LOGD);fxWeekPush(d);renderFix();return ok('Repas du '+jd+' vidés')}
});

/* ===== v163 (test) : ajouter à la journée depuis la carte + « ce qu'il me reste » ===== */
function qdDate(k){const d=new Date();d.setDate(d.getDate()+k);return d}
function qdLabel(k){if(k===0)return 'Aujourd\'hui';if(k===1)return 'Demain';const d=qdDate(k);return DS[(d.getDay()+6)%7]+' '+wFmt(d)}
(function(){
  const c0=card;
  card=function(r){
    let h=c0(r);
    const open=state.qadd===r.i,qk=state.qday||0;
    const QIC={pdj:'☕',dej:'☀️',col:'🍎',din:'🌙'};
    const bar='<div class="qadd">'+(open?'<div class="qmenu" role="menu" style="width:100%;border-radius:16px;overflow:hidden;background:var(--surface);border:1px solid var(--line);text-align:left"><label class="qdw" style="display:flex;align-items:center;gap:10px;margin:0;padding:10px 14px"><span class="qal" style="font-weight:600">Jour</span><select class="qdsel" data-qday aria-label="Choisir le jour" style="flex:1">'+Array.from({length:21},(_,k)=>'<option value="'+k+'"'+(k===qk?' selected':'')+'>'+qdLabel(k)+'</option>').join('')+'</select></label>'+SLOTS.map(([k,n])=>'<button type="button" class="qab qrow" data-qa="'+r.i+':'+k+'" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;margin:0;border:0;border-top:1px solid var(--line);border-radius:0;background:none;font:inherit;font-weight:600;color:var(--ink);box-shadow:none"><span aria-hidden="true" style="font-size:20px">'+(QIC[k]||'＋')+'</span><span style="flex:1">'+n+'</span></button>').join('')+'<button type="button" class="qab qax" data-qa="x" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;margin:0;border:0;border-top:1px solid var(--line);border-radius:0;background:none;font:inherit;font-weight:600;color:var(--ink);box-shadow:none;justify-content:center;font-weight:500;color:var(--muted)">Annuler</button></div>':'<button type="button" class="qab qa1" data-qa="'+r.i+':?">'+(qk?'＋ Ajouter · '+qdLabel(qk):'＋ Ajouter à ma journée')+'</button>')+'</div>';
    const i=h.lastIndexOf('</article>');
    return i<0?h:h.slice(0,i)+bar+h.slice(i);
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-qa]');if(!b)return;
    e.preventDefault();const v=b.dataset.qa;
    if(v==='x'){state.qadd=null;state.qday=0;render();return}
    const [id,sl]=v.split(':'),i=+id;
    if(sl==='?'){state.qadd=i;state.qday=0;render();return}
    const f=POR2[i]||1,qk=state.qday||0;
    if(qk===0)DAY[sl].push({r:i,q:f});
    else{const dd=qdDate(qk),mon=(function(){const x=new Date(dd);x.setDate(x.getDate()-((x.getDay()+6)%7));return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')})(),di=(dd.getDay()+6)%7;
      let wk=WEEKS[mon];if(!Array.isArray(wk)||wk.length!==7)wk=[[],[],[],[],[],[],[]];for(let z=0;z<7;z++)if(!Array.isArray(wk[z]))wk[z]=[];
      wk[di].push({r:i,q:f,sl:sl});WEEKS[mon]=wk;if(wMonISO(WOFF)===mon)WEEK=wk;
      const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(x=>x.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}
    if(qk===0)saveDay();state.qadd=null;state.qday=0;render();
    const nm=(SLOTS.find(x=>x[0]===sl)||[0,sl])[1];if(window.toast)toast('✓ Ajouté à '+nm.toLowerCase()+(qk?' · '+qdLabel(qk):'')+(f!==1?' (×'+String(f).replace('.',',')+')':''));
  });
  document.addEventListener('change',e=>{const b=e.target.closest&&e.target.closest('[data-qday]');if(!b)return;state.qday=+b.value||0;render()});
  const r0=render;
  render=function(){
    const T=targets(),eat=dayTot(),rk=Math.round(T.k-eat.k),rp=Math.round(T.p-eat.p);
    state.frk=rk;state.frp=Math.max(0,rp);
    const useful=rk>=150&&eat.k>=100;if(!useful)state.frest=false;
    const r=r0.apply(this,arguments);
    try{
      let bar=document.getElementById('restbar');
      if(!bar){bar=document.createElement('div');bar.id='restbar';const g=$('grid');g.parentNode.insertBefore(bar,g)}
      bar.innerHTML=useful?'<button type="button" class="restb'+(state.frest?' on':'')+'" data-rest="1"><span><b>Il te reste '+rk+' kcal'+(rp>0?' · '+rp+' g de protéines':'')+'</b><small>'+(state.frest?'Recettes adaptées, les plus riches en protéines d\'abord. Appuie pour retirer.':'Appuie pour voir les recettes qui rentrent dans ton reste du jour.')+'</small></span></button>':'';
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rest]');if(!b)return;state.frest=!state.frest;render()});
})();

/* ===== v164 : recherche tolérante, fibres sur la carte, contrôle des jours, régularité ===== */
function fzLev(a,b,max){
  if(Math.abs(a.length-b.length)>max)return max+1;
  let prev=[];for(let j=0;j<=b.length;j++)prev[j]=j;
  for(let i=1;i<=a.length;i++){const cur=[i];let mn=i;
    for(let j=1;j<=b.length;j++){const v=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));cur[j]=v;if(v<mn)mn=v}
    if(mn>max)return max+1;prev=cur}
  return prev[b.length];
}
function fzOk(r,q){
  const nq=norm(q);if(r.s.includes(nq))return true;
  const toks=nq.split(/\s+/).filter(Boolean);if(!toks.length)return true;
  if(!r._w)r._w=Array.from(new Set(r.s.split(/[^a-z0-9]+/).filter(w=>w.length>2)));
  return toks.every(t=>{
    if(r.s.includes(t))return true;
    if(t.length<4)return false;
    const mx=t.length>=8?2:1;
    return r._w.some(w=>(w.length>=t.length-mx&&w.slice(0,t.length).includes(t.slice(0,3))||w[0]===t[0])&&(fzLev(t,w,mx)<=mx||fzLev(t,w.slice(0,t.length),mx)<=mx))
  });
}
(function(){
  const c1=card;
  card=function(r){
    const f=POR2[r.i]||1,v=f===1?r.f:num(r.f*f,1);
    return c1(r).split(' g prot</span>').join(' g prot</span><span class="pill pf">'+(Math.round(v*10)/10).toString().replace('.',',')+' g fib</span>');
  };
  const rh=renderHist;
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const T=targets(),td=today(),days=lastDays(14).filter(d=>d!==td);
      const first=days.findIndex(d=>LOG[d]||(ACT[d]||{}).st||WT.some(x=>x.d===d));
      const chk=first<0?[]:days.slice(first);
      const fl=[];
      let prevW=null;
      chk.forEach(d=>{
        const l=LOG[d],a=ACT[d]||{},m=[];
        if(!l||!l.k)m.push('repas non enregistrés');
        else{
          if(l.k<1000)m.push('seulement '+fmtN(l.k)+' kcal');
          if(l.k>targets(d).k+350)m.push(fmtN(l.k)+' kcal, bien au-dessus du palier');
          if(l.p<T.p*0.6)m.push('protéines basses ('+num(l.p,1)+' g)');
          if(!a.st)m.push('aucun pas enregistré');
        }
        if(a.st>35000)m.push(fmtN(a.st)+' pas, très élevé');
        const w=WT.find(x=>x.d===d&&!x.s);
        if(w&&w.w){if(prevW&&Math.abs(w.w-prevW.w)>2)m.push('poids '+num(w.w,1)+' kg, écart de '+num(Math.abs(w.w-prevW.w),1)+' kg avec le '+fdate(prevW.d));prevW=w}
        if(m.length)fl.push({d,m});
      });
      const dtl=d=>{const x=new Date(d+'T00:00:00');return JRS[x.getDay()]+' '+fdate(d)};
      const ctl=blk('h-ctl','flame','Contrôle des jours',fl.length?fl.length+' à vérifier':'rien de suspect',
        fl.length?'<div class="crs">'+fl.map(x=>'<div class="rl"><span><b>'+dtl(x.d)+'</b> · '+x.m.join(' · ')+'</span><button type="button" data-fxgo="'+x.d+'">Corriger</button></div>').join('')+'</div>':'<p class="note" style="margin:0">Aucune anomalie sur les derniers jours enregistrés.</p>',fl.length>0);
      const WK=wkWin(),l7=WK.days.filter(d=>LOG[d]&&LOG[d].k>0),n=l7.length;
      const cnt=f=>l7.filter(f).length;
      const avg=k=>n?Math.round(l7.reduce((t,d)=>t+(LOG[d][k]||0),0)/n):0;
      let serT='';
      try{const gl=T.p*0.95,iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'),
          back=(ds,k)=>{const x=new Date(ds+'T12:00:00');x.setDate(x.getDate()-k);return iso(x)},tdy=today();
        let d0=dayTot().p>=gl?tdy:back(tdy,1),cur=0;
        while((d0===tdy?dayTot().p>=gl:(LOG[d0]&&LOG[d0].p>=gl))){cur++;d0=back(d0,1)}
        const ks=Object.keys(LOG).filter(k=>LOG[k]&&LOG[k].p>=gl).sort();let best=0,run=0,pv=null;
        ks.forEach(k=>{run=(pv&&back(k,1)===pv)?run+1:1;if(run>best)best=run;pv=k});
        best=Math.max(best,cur);
        serT='<div><b>'+cur+' jour'+(cur>1?'s':'')+'</b><span>série en cours à '+Math.round(gl)+' g de protéines ou plus'+(best>0?' (record : '+best+' jour'+(best>1?'s':'')+')':'')+'</span></div>'}catch(e){}
      const reg=blk('h-reg','chart','Régularité '+(WK.last?'semaine dernière':'cette semaine'),n?n+' jour'+(n>1?'s':'')+' enregistré'+(n>1?'s':''):'pas de données',
        n?'<div class="kv">'+serT+'<div><b>'+cnt(d=>LOG[d].p>=T.p*0.95)+' / '+n+'</b><span>jours avec au moins '+Math.round(T.p*0.95)+' g de protéines (moyenne '+avg('p')+' g)</span></div><div><b>'+cnt(d=>LOG[d].f>=25)+' / '+n+'</b><span>jours avec au moins 25 g de fibres (moyenne '+avg('f')+' g)</span></div><div><b>'+cnt(d=>Math.abs(LOG[d].k-targets(d).k)<=100)+' / '+n+'</b><span>jours à ±100 kcal du palier ('+WK.tk+')</span></div></div>':'<p class="note" style="margin:0">Enregistre quelques journées pour voir ta régularité.</p>',true);
      const hd=document.querySelector('#history [data-k="h-days"]');
      if(hd)hd.insertAdjacentHTML('beforebegin',ctl+reg);
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-fxgo]');if(!b)return;
    e.preventDefault();state.fxd=b.dataset.fxgo;state.view='fix';$('more').hidden=true;renderViews();window.scrollTo(0,0);
  });
})();

/* ===== v169 : geste « glisser depuis le bord gauche » pour revenir à l'écran précédent ===== */
(function(){
  const stk=[],fwd=[];let busy=false;
  const snap=()=>({v:state.view,m:!$('more').hidden});
  const note=()=>{if(busy)return;const c=snap(),l=stk[stk.length-1];if(!l||l.v!==c.v||l.m!==c.m){stk.push(c);fwd.length=0;if(stk.length>25)stk.shift()}};
  const rv=renderViews;
  renderViews=function(){const r=rv.apply(this,arguments);try{note()}catch(e){}return r};
  window.__navBack=function(){
    if(stk.length<2)return false;
    fwd.push(stk.pop());const p=stk[stk.length-1];
    busy=true;
    try{state.view=p.v;$('more').hidden=!p.m;renderChips();render();renderViews();window.scrollTo(0,0)}catch(e){}
    busy=false;return true;
  };
  window.__navFwd=function(){
    if(!fwd.length)return false;
    const p=fwd.pop();stk.push(p);
    busy=true;
    try{state.view=p.v;$('more').hidden=!p.m;renderChips();render();renderViews();window.scrollTo(0,0)}catch(e){}
    busy=false;return true;
  };
  let sx=0,sy=0,st=0,on=false,side='';
  window.addEventListener('touchstart',e=>{const t=e.touches[0];side=t.clientX<=30?'l':(t.clientX>=innerWidth-30?'r':'');on=e.touches.length===1&&side!=='';sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
  window.addEventListener('touchend',e=>{
    if(!on)return;on=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
    if(dy<60&&Date.now()-st<700){if(side==='l'&&dx>70){if(window.__navBack()&&window.toast)toast('← Retour')}else if(side==='r'&&dx<-70){if(window.__navBack()&&window.toast)toast('← Retour')}}
  },{passive:true});
  window.addEventListener('touchcancel',()=>{on=false},{passive:true});
  setTimeout(note,0);
})();


/* ===== v212 : bilan de la semaine (Historique) ===== */
(function(){
  const rh=renderHist;
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const root=$('history'),W=wkWin(),T={p:W.tp,f:W.tf};if(!root)return r;const o=root.querySelector('#wbil');if(o)o.remove();
      const ds=W.days.filter(d=>LOG[d]&&LOG[d].k>0);const n=ds.length;
      let b='<div class="sum" id="wbil"><h3 style="margin:0 0 6px;font-family:var(--f-display)">Bilan de la semaine</h3>';
      if(n<2)b+='<p class="note" style="margin:0">Il faut au moins 2 jours enregistrés cette semaine (lundi au dimanche) pour faire un bilan.</p>';
      else{
        const P=ds.map(d=>LOG[d].p||0),F=ds.map(d=>LOG[d].f||0),av=a=>a.reduce((x,y)=>x+y,0)/a.length;
        const okP=P.filter(x=>x>=T.p-5).length,okF=F.filter(x=>x>=T.f).length;
        const lo=ds.reduce((m,d)=>(LOG[d].p||0)<(LOG[m].p||0)?d:m,ds[0]),jn=d=>['dim','lun','mar','mer','jeu','ven','sam'][new Date(d+'T00:00:00').getDay()]+' '+fdate(d);
        b+='<p style="margin:0 0 4px"><b>Protéines :</b> objectif atteint '+okP+' jour'+(okP>1?'s':'')+' sur '+n+' · moyenne '+fmtN(av(P))+' g (objectif '+fmtN(T.p)+' g)</p>'
         +'<p style="margin:0 0 4px"><b>Fibres :</b> '+okF+' jour'+(okF>1?'s':'')+' sur '+n+' à '+fmtN(T.f)+' g ou plus · moyenne '+num(av(F),1)+' g</p>'
         +'<p style="margin:0"><b>Jour le plus bas en protéines :</b> '+jn(lo)+' ('+fmtN(LOG[lo].p||0)+' g)</p>';
      }
      b+='</div>';
      const h=root.querySelector('.hsum');if(h)h.insertAdjacentHTML('afterend',b);
    }catch(e){}
    return r};
})();


/* ===== v330 : Récap global (section à part) ===== */
function renderRecap(){
  const root=$('recap');if(!root)return;
  const N1=v=>(Math.round(v*10)/10).toFixed(1).replace('.',','),sg=(q,d)=>(q>0?'+':q<0?'−':'')+(d?N1(Math.abs(q)):fmtN(Math.abs(Math.round(q))));
  const td=today(),T=targets(td),pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate());
  const ar=(q,d)=>q>0?'↑ '+sg(q,d).replace('+',''):q<0?'↓ '+sg(q,d).replace('−',''):'= ',dot=ok=>'<i class="rcd '+(ok?'rcb':'rco')+'"></i>';
  const card=(t,sub,body)=>'<div class="wkr wkt-w"><div class="wkh"><span class="wkl">'+t+'</span>'+(sub?'<span class="wkd">'+sub+'</span>':'')+'</div>'+body+'</div>';
  const kv=rows=>'<table class="wkt wkk"><tbody>'+rows.filter(Boolean).map(r=>'<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>').join('')+'</tbody></table>';
  const nt=t=>'<p class="note" style="margin:6px 0 0;font-size:11.5px">'+t+'</p>';
  let A=null;try{A=bodyAnalysis()}catch(e){}
  let cur=-1;PAL_START.forEach(([d],i)=>{if(td>=d)cur=i});
  const nx=PAL_START[cur+1],dleft=d=>Math.round((new Date(d+'T00:00:00')-new Date(td+'T00:00:00'))/864e5);
  /* semaines */
  const n=new Date(),dw=(n.getDay()+6)%7,WK=[];
  for(let i=5;i>=0;i--){const all=[];for(let j=0;j<7;j++)all.push(iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()-dw-7*i+j)));WK.push({all,cur:i===0,st:wkStat(all,td)})}
  WK.forEach(w=>{const t=WT.filter(x=>x.t>0&&w.all.indexOf(x.d)>=0).sort((p,q)=>p.d<q.d?-1:1);w.t=t.length?t[t.length-1].t:null});
  let h='<h2>Récap global</h2><p class="note">L\'essentiel en un coup d\'œil. Tout se met à jour tout seul.</p>';
  /* 0. verdict */
  const lw=WK[WK.length-1].st,pwk=WK[WK.length-2].st,cw=pwk.st!==null&&lw.st!==null?lw.st-pwk.st:null;
  if(A){const S=A.S,V=[];let warn=false;
    if(S.rate===null)V.push('Pas encore assez de pesées du matin pour voir ta tendance : pèse-toi chaque matin.');
    else if(S.rate<-0.25)V.push('Ton poids baisse de '+N1(Math.abs(S.rate))+' kg par semaine : tu es encore sous ton maintien, monter les calories est la bonne chose.');
    else if(S.rate<=0.25)V.push('Ton poids est stable : tu es proche de ton maintien.');
    else{V.push('Ton poids monte de '+N1(S.rate)+' kg par semaine : ne monte pas le palier tout de suite.');warn=true}
    const old=WK.filter(w=>w.st.st!==null);
    if(old.length>=3&&old[0].st.st>0&&old[old.length-1].st.st<old[0].st.st*0.85)V.push('Tu marches moins qu\'au début du suivi ('+fmtN(Math.round(old[0].st.st))+' pas par jour la semaine du '+fdate(old[0].all[0]).slice(0,5)+', '+fmtN(Math.round(old[old.length-1].st.st))+' en ce moment) : normal sans foot, ton estimation de dépense en tient compte.');
    const fw=WK.slice().reverse().find(w=>!w.cur&&w.st.l!==null);
    if(fw&&fw.st.l>targets(fw.all[0]).l+3){V.push('Tes lipides sont un peu hauts ('+Math.round(fw.st.l)+' g pour '+targets(fw.all[0]).l+' g max).');warn=true}
    h+='<div class="al '+(warn?'al-warn':'al-info')+'" style="margin:0 0 12px"><b>En clair :</b> '+V.join(' ')+'</div>'}
  /* 1. priorités */
  if(A){const S=A.S;
    const tw=WK.filter(w=>w.t!==null),dt=tw.length>=2?Math.round((tw[tw.length-1].t-tw[tw.length-2].t)*10)/10:null;
    h+=card('À surveiller en priorité','',kv([
      ['Moyenne de poids sur 7 jours',N1(S.a7)+' kg'],
      S.rate!==null?['Tendance '+dot(S.rate>=-0.6&&S.rate<=0.3),ar(Math.round(S.rate*10)/10,1)+' kg / semaine']:['Tendance','pas assez de pesées'],
      S.t?['Tour de taille '+(dt!==null?dot(dt<=0):''),N1(S.t)+' cm'+(dt!==null?' ('+ar(dt,1)+' cm vs semaine d\'avant)':'')]:null,
      cw!==null?['Pas par jour',fmtN(Math.round(lw.st))+' cette semaine<br><small>'+fmtN(Math.round(pwk.st))+' la semaine dernière</small>']:null,
      ['Palier actuel',fmtN(T.k)+' kcal'+(nx&&PALIERS[nx[1]]?' · '+fmtN(PALIERS[nx[1]].k)+' le '+fdate(nx[0]).slice(0,5):' · dernier palier')],
      td<'2027-01-11'?['Prochaine décision','lundi 11 janv. (dans '+dleft('2027-01-11')+' j)']:null])+nt('<i class="rcd rcb"></i> bien · <i class="rcd rco"></i> à surveiller. Tendance et taille avec « ↓ » : tu perds du poids et du ventre.'))}
  /* 2. alimentation par semaine */
  let seen=false;const tw0=w=>targets(w.all[0]);
  const R1=WK.map(w=>{const S=w.st,has=S.n>0;if(has)seen=true;if(!seen)return '';
    return '<tr'+(w.cur?' class="wka"':'')+'><th>'+fdate(w.all[0]).slice(0,5)+(w.cur?'*':'')+'</th><td'+(S.k!==null&&Math.abs(S.k-tw0(w).k)>100?' class="wkx"':'')+'>'+(S.k!==null?fmtN(Math.round(S.k)):'–')+'</td><td'+(S.p!==null&&S.p<tw0(w).p*0.95?' class="wkx"':'')+'>'+(S.p!==null?Math.round(S.p):'–')+'</td><td>'+(S.g!==null?Math.round(S.g):'–')+'</td><td'+(S.l!==null&&S.l>tw0(w).l+0.5?' class="wkx"':'')+'>'+(S.l!==null?Math.round(S.l):'–')+'</td><td'+(S.f!==null&&S.f<tw0(w).f?' class="wkx"':'')+'>'+(S.f!==null?Math.round(S.f):'–')+'</td></tr>'}).join('');
  h+=card('Alimentation','moyenne par jour','<table class="wkt"><thead><tr><th>Lundi</th><th>kcal</th><th>P</th><th>G</th><th>L</th><th>F</th></tr></thead><tbody>'+R1+'</tbody></table>'+nt('<b class="wkx">Orange</b> = loin de l\'objectif de cette semaine-là (kcal à plus de 100, protéines ou fibres en dessous, lipides au-dessus). Objectif du jour : '+fmtN(T.k)+' kcal · P '+T.p+' · L max '+T.l+' · F '+T.f+'. * semaine en cours (jours finis seulement).'));
  /* 3. corps et activité par semaine */
  let pw=null;seen=false;
  const R2=WK.map(w=>{const S=w.st,has=S.n>0||S.w!==null;if(has)seen=true;if(!seen)return '';let dl='–';if(S.w!==null&&pw!==null)dl=ar(Math.round((S.w-pw)*10)/10,1);if(S.w!==null)pw=S.w;
    return '<tr'+(w.cur?' class="wka"':'')+'><th>'+fdate(w.all[0]).slice(0,5)+(w.cur?'*':'')+'</th><td>'+(S.w!==null?N1(S.w):'–')+'</td><td>'+dl+'</td><td>'+(w.t!==null?N1(w.t):'–')+'</td><td>'+(S.st!==null?fmtN(Math.round(S.st)):'–')+'</td><td>'+(S.ses>0?S.ses:'–')+'</td></tr>'}).join('');
  const pts=WK.filter(w=>w.st.w!==null);let chart='';
  if(pts.length>=2){const vs=pts.map(w=>w.st.w),mn=Math.min(...vs)-0.4,mx=Math.max(...vs)+0.4,X=i=>30+i*(240/(pts.length-1)),Y=v=>14+(mx-v)/(mx-mn)*56;
    chart='<svg viewBox="0 0 300 96" class="rcg" role="img" aria-label="Poids moyen par semaine"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" points="'+pts.map((w,i)=>X(i).toFixed(1)+','+Y(w.st.w).toFixed(1)).join(' ')+'"/>'+pts.map((w,i)=>'<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(w.st.w).toFixed(1)+'" r="3.5" fill="var(--accent)"/><text x="'+X(i).toFixed(1)+'" y="'+(Y(w.st.w)-8).toFixed(1)+'" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">'+N1(w.st.w)+'</text><text x="'+X(i).toFixed(1)+'" y="90" text-anchor="middle" font-size="10" fill="var(--muted)">'+fdate(w.all[0]).slice(0,5)+'</text>').join('')+'</svg>'}
  h+=card('Corps et activité','par semaine',chart+'<table class="wkt"><thead><tr><th>Lundi</th><th>Kg</th><th>Δ</th><th>Taille</th><th>Pas</th><th>Séances</th></tr></thead><tbody>'+R2+'</tbody></table>'+nt('Le graphique montre ton poids moyen de chaque semaine : une courbe qui descend = tu perds du poids. Δ : ↓ = moins lourd que la semaine d\'avant. Taille en cm (dernière mesure de la semaine). Pas = moyenne par jour.'));
  /* 4. corps détail */
  if(A){const L=A.L,S=A.S;
    h+=card('Dernière pesée','du '+fdate(L.d).slice(0,5),kv([['Poids du matin',N1(L.w)+' kg'],L.b?['Graisse',N1(L.b)+' %']:null,L.m?['Muscle',N1(L.m)+' kg']:null,L.wa?['Eau',N1(L.wa)+' %']:null,A.real?['Dépense réelle estimée',fmtN(Math.round(A.real))+' kcal / jour']:null,(A.bal!==null&&A.bal!==undefined&&A.real)?['Écart palier / dépense',sg(A.bal,0)+' kcal / jour']:null])+nt('Graisse, muscle et eau varient d\'un jour à l\'autre : regarde la tendance sur 3 à 4 semaines, pas une pesée.'))}
  /* 5. paliers */
  const pr=PAL_START.map(([d,k],i)=>{const p=PALIERS[k];if(!p)return '';return '<tr'+(i===cur?' class="wka"':'')+'><th>'+fdate(d).slice(0,5)+'</th><td>'+fmtN(p.k)+' kcal</td><td>'+Math.round(p.g)+' g</td><td>'+(i===cur?'en cours':i<cur?'fait':'')+'</td></tr>'}).join('');
  h+=card('Plan des paliers','2300 → 10/01','<table class="wkt"><thead><tr><th>Dès le</th><th>kcal</th><th>Gluc.</th><th></th></tr></thead><tbody>'+pr+'</tbody></table>'+nt('Tu restes à 2300 pendant les fêtes. Le 11 janvier, le passage à 2400 dépend de ta moyenne de poids.'));
  /* 6. décision */
  if(td<'2027-01-12'){
    h+=card('Décision du 11 janvier','3 sem. à 2300',
     '<table class="wkt wkk"><tbody><tr><th>Baisse de plus de 0,2 kg</th><td>passer à 2400</td></tr><tr><th>Stable (à 0,2 kg près)</th><td>2300 = maintien, 2400 pour la petite prise</td></tr><tr><th>Hausse de plus de 0,2 kg</th><td>rester à 2300 une semaine de plus</td></tr></tbody></table>'
     +nt('Compare ta moyenne du matin du 4 au 10 janvier avec celle du 28 décembre au 3 janvier.')+nt('<b>Chaque dimanche :</b> moyenne de poids · tour de taille · charges Hevy.'))}
  root.innerHTML=h}

/* ===== v283 : semaine après semaine (Historique) ===== */
(function(){
  const rh=renderHist;
  const pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate());
  function weeksList(){
    const n=new Date(),td=iso(n),dw=(n.getDay()+6)%7,o=[];
    for(let i=0;i<4;i++){const all=[];for(let j=0;j<7;j++)all.push(iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()-dw-7*i+j)));o.push({all,td,cur:i===0,st:wkStat(all,td)})}
    return o;
  }
  const lab=w=>fdate(w.all[0]).slice(0,5)+' → '+fdate(w.all[6]).slice(0,5);
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const root=$('history');if(!root)return r;
      const old=root.querySelector('[data-k="h-wkcmp"]');if(old)old.remove();
      const W=weeksList(),sel=Math.min(3,Math.max(0,+state.wkSel||0)),ord=W.slice().reverse();
      const M=[['Calories','k',0,' kcal','var(--accent)'],['Protéines','p',0,' g','var(--m-p)'],['Fibres','f',1,' g','var(--m-f)'],['Poids','w',1,' kg','var(--m-g)'],['Gras','b',1,' %','var(--m-l)'],['Muscle','m',1,' kg','#E08A2E']];
      let body='<p class="note" style="margin:0 0 10px">Du lundi au dimanche, de la plus ancienne (à gauche) à la semaine en cours (à droite). La barre en pointillés = semaine en cours, pas finie.</p>';
      M.forEach(([name,k,dec,unit,bc])=>{
        const vs=ord.map(w=>w.st[k]),ok=vs.filter(v=>v!==null&&v!==undefined);
        if(!ok.length)return;
        const mn=Math.min(...ok),mx=Math.max(...ok);
        body+='<div class="wkr" style="--bc:'+bc+'"><div class="wkh"><span class="wkl">'+name+'</span><span class="wkd">'+(ok.length>1&&vs[3]!=null&&vs[2]!=null?((vs[3]-vs[2]>0?'↑ +':vs[3]-vs[2]<0?'↓ −':'= ')+(dec?num(Math.abs(vs[3]-vs[2]),dec):fmtN(Math.round(Math.abs(vs[3]-vs[2]))))+unit):'—')+'</span></div><div class="wkmini">'
          +vs.map((v,i)=>{const h=v==null?0:(mx===mn?60:Math.round(22+78*(v-mn)/(mx-mn)));return '<div class="wkc'+(i===3?' cur':'')+'"><b>'+(v==null?'':(dec?num(v,dec):fmtN(Math.round(v))))+'</b><i style="height:'+h+'%"></i></div>'}).join('')+'</div></div>';
      });
      body+='<div class="wkmlab">'+ord.map(w=>'<span>'+fdate(w.all[0]).slice(0,5)+'</span>').join('')+'</div>';
      body+='<div class="wksel">'+W.map((w,i)=>'<button type="button" data-wksel="'+i+'"'+(i===sel?' class="on"':'')+'>'+lab(w)+(w.cur?' · en cours':'')+'</button>').join('')+'</div>';
      body+=wkVisual({full:W[sel].all,td:W[sel].td,last:!W[sel].cur});
      const h=blk('h-wkcmp','chart','Semaine après semaine','4 dernières semaines',body,false);
      const o=root.querySelector('#wbil');if(o)o.insertAdjacentHTML('afterend',h);
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#history [data-wksel]');if(!b)return;state.wkSel=+b.dataset.wksel;OPEN['h-wkcmp']=true;renderHist()});
})();

/* ===== v284 : « Voir la recette » depuis un repas (Journée / Semaine) ===== */
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-seerec]');if(!b)return;
  e.preventDefault();e.stopPropagation();
  const r=R.find(x=>x.i===+b.dataset.seerec);if(!r)return;
  state.med=null;state.q=r.n;$('q').value=r.n;state.cat='tous';state.view='rec';$('more').hidden=true;
  try{renderChips()}catch(x){}
  render();try{renderViews()}catch(x){}
  window.scrollTo(0,0);
  setTimeout(()=>{const d=document.querySelector('details[data-i="'+r.i+'"]');if(d){d.open=true;d.scrollIntoView({block:'start'})}},60);
},true);

/* ===== v285 : dépense réelle estimée (calories mangées + évolution du poids) ===== */
/* ===== v287 : correction activité du quotidien */
let _neatK=null,_neatV=0;
function neatAdj(){
  try{
    const key=today()+'|'+WT.length+'|'+WT.reduce((q,x)=>q+(x.w||0),0).toFixed(1)+'|'+Object.keys(LOG).length;
    if(_neatK===key)return _neatV;
    _neatK=key;_neatV=0;
    const R_=realTDEE();if(!R_.ok)return 0;
    const pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate()),n=new Date(),L=[];
    for(let i=1;i<=28;i++){const d=iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()-i));if(d>=R_.start&&LOG[d]&&LOG[d].k>0)L.push(d)}
    if(!L.length)return 0;
    const m=L.reduce((q,d)=>q+_ac0(d).tot,0)/L.length;
    _neatV=Math.max(0,Math.min(450,Math.round((R_.T-m)/10)*10));
    return _neatV;
  }catch(e){return 0}
}
function realTDEE(){
  const pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate()),n=new Date(),td=iso(n);
  const dm=o=>iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()-o)),W=21,LAG=2;
  const iD=[];for(let i=LAG;i<W+LAG;i++)iD.push(dm(i));
  const lg=iD.filter(d=>LOG[d]&&LOG[d].k>0);
  if(!lg.length)return{ok:false,need:'Rien d\'enregistré pour le moment.',nd:0,nw:0,N:0};
  const w0=dm(W-1),ws=WT.filter(x=>!x.s&&x.w>0&&x.d>=w0&&x.d<=td).sort((a,b)=>a.d<b.d?-1:1);
  if(!ws.length)return{ok:false,nd:lg.length,nw:0,N:W,span:0};
  const start=ws[0].d,dayN=d=>Math.round((new Date(d+'T12:00:00')-new Date(start+'T12:00:00'))/864e5);
  const span=ws.length>1?dayN(ws[ws.length-1].d)-dayN(ws[0].d):0;
  if(lg.length<0.75*W||ws.length<8||span<10)return{ok:false,nd:lg.length,nw:ws.length,N:W,span};
  const reg=(xs,ys)=>{const m=xs.length,mx=xs.reduce((a,c)=>a+c,0)/m,my=ys.reduce((a,c)=>a+c,0)/m,sxx=xs.reduce((q,x)=>q+(x-mx)*(x-mx),0),
    b=xs.reduce((q,x,i)=>q+(x-mx)*(ys[i]-my),0)/sxx,sse=xs.reduce((q,x,i)=>{const e=ys[i]-(my+b*(x-mx));return q+e*e},0);
    return{b,se:Math.sqrt(sse/Math.max(1,m-2)/sxx)}};
  const I=lg.reduce((q,d)=>q+LOG[d].k,0)/lg.length,m=ws.length,rg=reg(ws.map(x=>dayN(x.d)),ws.map(x=>x.w)),
    T=I-rg.b*7700,pm=Math.max(120,Math.round(Math.sqrt(Math.pow(rg.se*7700*1.5,2)+Math.pow(0.05*I,2))/10)*10);
  const out={ok:true,I,b:rg.b,T,lo:T-pm,hi:T+pm,nd:lg.length,nw:m,N:W,start,perWeek:rg.b*7,lag:LAG};
  try{
    const fw=ws.filter(x=>x.b>0&&mgOf(x)>0);
    if(fw.length>=6&&dayN(fw[fw.length-1].d)-dayN(fw[0].d)>=10){
      const xs=fw.map(x=>dayN(x.d)),F=reg(xs,fw.map(x=>mgOf(x))),Lm=reg(xs,fw.map(x=>x.w-mgOf(x)));
      out.Tf=I-(F.b*7700+Lm.b*1800);out.pf=Math.max(200,Math.round(Math.sqrt(Math.pow(F.se*7700*1.5,2)+Math.pow(Lm.se*1800*1.5,2))/10)*10);out.dF=F.b*7;out.dL=Lm.b*7;out.nf=fw.length;
    }
  }catch(e){}
  try{
    const ad=[];for(let i=1;i<=14;i++){const d=dm(i),a=ACT[d];if(a&&(a.st>0||(a.ses&&a.ses.length)))ad.push(actCalc(d).tot)}
    if(ad.length>=7){out.Ta=ad.reduce((q,c)=>q+c,0)/ad.length;out.na=ad.length}
  }catch(e){}
  {const pts=[[out.T,Math.max(120,(out.hi-out.lo)/2)]];if(out.Tf)pts.push([out.Tf,out.pf]);if(out.Ta)pts.push([out.Ta,300]);
   let sw=0,sx=0;pts.forEach(q=>{const w=1/(q[1]*q[1]);sw+=w;sx+=w*q[0]});
   out.C=sx/sw;out.cpm=Math.max(150,Math.round(Math.sqrt(1/sw)*1.5/10)*10);out.cn=pts.length}
  return out
}
(function(){
  const rh=renderHist;
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const root=$('history');if(!root)return r;
      const old=root.querySelector('[data-k="h-real"]');if(old)old.remove();
      const R_=realTDEE(),pal=targets(today()).k;let body;
      if(!R_.ok){
        body='<p class="note" style="margin:0">'+(R_.need||'Pas encore assez de données pour un calcul fiable.')+'</p>'
          +(R_.N?'<p class="note" style="margin:8px 0 0">Il faut, sur les <b>21 derniers jours</b>, au moins <b>16 jours notés</b> et <b>8 pesées du matin</b> sur au moins <b>10 jours d\'écart</b>. Pour l\'instant : '+R_.nd+' jour'+(R_.nd>1?'s':'')+' noté'+(R_.nd>1?'s':'')+' et '+R_.nw+' pesée'+(R_.nw>1?'s':'')+'.</p>':'');
      }else{
        const pw=R_.perWeek,dif=pal-R_.C;
        body='<div class="wkr" style="--bc:var(--accent)"><div class="wkh"><span class="wkl">Dépense réelle estimée</span><span class="wkv">≈ '+fmtN(Math.round(R_.C/10)*10)+' <small>kcal / jour</small></span></div><div class="wkf" style="margin-top:6px"><span class="wkd">fourchette '+fmtN(Math.round((R_.C-R_.cpm)/10)*10)+' à '+fmtN(Math.round((R_.C+R_.cpm)/10)*10)+(R_.cn>1?' · '+R_.cn+' méthodes combinées':'')+'</span></div></div>'
          +'<div class="wkr" style="--bc:var(--m-g)"><div class="wkh"><span class="wkl">Poids</span><span class="wkv">'+(pw>0?'+':pw<0?'−':'')+num(Math.abs(pw),2)+' <small>kg / semaine</small></span></div><div class="wkf" style="margin-top:6px"><span>tendance sur '+R_.nw+' pesées du matin</span></div></div>'
          +'<div class="wkr" style="--bc:var(--m-p)"><div class="wkh"><span class="wkl">Calories mangées</span><span class="wkv">'+fmtN(Math.round(R_.I))+' <small>kcal / jour</small></span></div><div class="wkf" style="margin-top:6px"><span>moyenne sur '+R_.nd+' jours notés</span></div></div>'
          +(()=>{const v=[R_.T,R_.Ta,R_.Tf].filter(x=>x>0),A=Math.round(Math.min.apply(null,v)/10)*10,B=Math.round(Math.max.apply(null,v)/10)*10;let t='';
          if(R_.Tf)t+='<p class="note" style="margin:8px 0 0"><b>Par ta composition</b> (graisse et muscle, '+R_.nf+' mesures) : environ <b>'+fmtN(Math.round(R_.Tf/10)*10)+' kcal</b> (± '+R_.pf+'). Sur 7 jours : graisse '+(R_.dF>0?'+':R_.dF<0?'−':'')+num(Math.abs(R_.dF),2)+' kg, masse maigre '+(R_.dL>0?'+':R_.dL<0?'−':'')+num(Math.abs(R_.dL),2)+' kg. L\'impédancemètre bouge avec l\'eau, ce chiffre est moins sûr.</p>';
          if(R_.Ta)t+='<p class="note" style="margin:8px 0 0"><b>Par ton activité</b> (pas et séances des '+R_.na+' derniers jours) : environ <b>'+fmtN(Math.round(R_.Ta/10)*10)+' kcal</b>. '+(Math.abs(R_.Ta-R_.T)<=250?'Proche du calcul par le poids.':'Écart de '+fmtN(Math.round(Math.abs(R_.Ta-R_.T)/10)*10)+' kcal avec le poids : une partie du poids perdu peut être de l\'eau.')+'</p>';
          t+='<p class="note" style="margin:8px 0 0"><b>Le chiffre du haut</b> est une moyenne des méthodes, avec plus de poids pour la plus fiable (poids sur 21 jours, puis composition, puis activité).</p>';
          return t})()
          +'<p class="note" style="margin:8px 0 0">Ton palier du jour est de '+fmtN(pal)+' kcal : '+(Math.abs(dif)<60?'il est proche de ta dépense estimée.':dif<0?'il est environ '+fmtN(Math.round(-dif/10)*10)+' kcal sous ta dépense estimée (déficit).':'il est environ '+fmtN(Math.round(dif/10)*10)+' kcal au-dessus de ta dépense estimée (surplus).')+'</p>'
          +'<p class="note" style="margin:8px 0 0">Méthode : calories mangées moins l\'évolution du poids (1 kg ≈ 7 700 kcal), sur les 21 derniers jours. Les calories sont décalées de 2 jours par rapport au poids, car le poids met un peu de temps à réagir quand tu changes de palier. C\'est une estimation : l\'eau et le sel font bouger le poids de 0,3 kg d\'un jour à l\'autre. Plus tu as de semaines, plus la fourchette se resserre. Calcul depuis le '+fdate(R_.start).slice(0,5)+'. Pas un avis médical.</p>';
      }
      const h=blk('h-real','chart','Ma dépense réelle','calculée avec mon poids',body,false);
      const o=root.querySelector('[data-k="h-wkcmp"]')||root.querySelector('#wbil');if(o)o.insertAdjacentHTML('afterend',h);
    }catch(e){}
    return r};
})();
/* v294 : Repas libres (raclette, fêtes, restaurant) + budget du repas libre */
const FLC={fro:[330,22,.5,26,0],pdt:[80,2,17,.1,2],cha:[200,25,1,11,0],sal:[15,1,2,0,1],fon:[380,26,1,30,0],pai:[270,9,55,1.5,3],reb:[330,20,.5,27,0],lar:[280,17,0,23,0],oig:[40,1,9,.1,2],cre:[150,3,4,15,0],chi:[540,6,50,35,4],can:[300,9,30,15,2],cah:[600,25,10,50,8],fog:[530,7,2,55,0],cof:[250,.5,60,0,1],smk:[185,23,0,10,0],bli:[250,7,40,7,1.5],hui:[70,9,4,2,0],din:[150,29,0,3.5,0],mar:[170,2.5,36,1.5,5],gra:[150,4,13,9,1.5],hv:[30,2,4,.2,3],sau:[150,2,5,13.5,0],pfr:[350,22,1,28,0],bue:[350,4,45,18,1],cho:[540,7,57,31,2],piz:[250,11,30,9,2],bur:[250,13,22,12,1.5],fri:[300,3.5,38,15,3.5],pat:[180,7,22,7,1.5],kbb:[220,12,20,10,2],plt:[150,10,10,7,1.5],des:[300,4,40,14,1],vin:[85,0,2.5,0,0],cha2:[80,0,1.5,0,0],gfm:[150,10,6,9,.5],gri:[150,32,.5,2.5,0],jbl:[110,20,1,3,0],ros:[380,25,1,30,0],nvE:[450,22,32,25,2],nvS:[300,20,10,18,.5],nvO:[150,0,22,0,.5],nvP:[680,40,55,30,5],nvF:[180,8,6,14,0],nvC:[300,4,32,17,1],nvU:[250,9,30,9,2],bie:[43,.3,3.5,0,0],bpo:[105,21,1,2,0],cz:[450,24,2,38,0],bc:[122,21,.5,4,0],chv:[330,23,.7,26,0]};
const FLP=[
{g:'Raclette, fondue, tartiflette',m:[
 {n:'Raclette',c:[['fro',100,150,200],['pdt',200,300,350],['cha',40,80,100],['sal',50,80,100]],lab:['4 tranches','6 tranches','8 tranches']},
 {n:'Fondue savoyarde',c:[['fon',80,120,160],['pai',60,100,150],['sal',20,30,30]]},
 {n:'Tartiflette',c:[['reb',60,100,130],['pdt',200,280,350],['lar',30,50,70],['oig',30,40,50],['cre',20,30,40]]}]},
{g:'Noël et Nouvel An',m:[
 {n:'Menu gastronomique du Nouvel An (repas complet)',c:[['nvE',70,100,130],['nvS',70,100,130],['nvO',100,100,100],['nvP',70,100,130],['nvF',70,100,130],['nvC',70,100,130],['nvU',70,100,130]],lab:['léger (70 %)','normal','gros (130 %)']},
 {n:"Menu : entrée du gourmet (foie gras, saumon fumé…)",c:[['nvE',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : soufflé de poisson, sauce crustacés",c:[['nvS',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : sorbet pomme Calvados",c:[['nvO',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : chapon farci, risotto, carottes glacées",c:[['nvP',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : fromage blanc à la crème",c:[['nvF',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : chou craquelin à la praline",c:[['nvC',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:"Menu : soupe à l'oignon et pain",c:[['nvU',70,100,140]],lab:['petite portion','portion normale','grosse portion']},
 {n:'Apéritif de fête',c:[['chi',20,40,60],['can',30,60,100],['cah',10,20,30]]},
 {n:'Foie gras et toasts',c:[['fog',30,50,70],['pai',30,50,70],['cof',10,20,20]]},
 {n:'Saumon fumé et blinis',c:[['smk',50,80,100],['bli',40,60,80],['cre',15,25,30]]},
 {n:'Huîtres',c:[['hui',60,120,180]],lab:['6 huîtres','12 huîtres','18 huîtres'],pc:10,pcl:'huîtres',pd:12},
 {n:'Dinde, marrons et gratin',c:[['din',100,150,200],['mar',60,100,150],['gra',100,150,200],['hv',60,100,100],['sau',20,40,60]]},
 {n:'Gratin de fruits de mer',c:[['gfm',200,300,400]],lab:['200 g','300 g','400 g']},
 {n:'Dinde rôtie seule',c:[['din',100,150,200]],lab:['100 g','150 g','200 g']},
 {n:'Marrons',c:[['mar',60,100,150]],lab:['60 g','100 g','150 g']},
 {n:'Légumes et sauce',c:[['hv',60,100,100],['sau',20,40,60]]},
 {n:'Gratin dauphinois',c:[['gra',150,250,350]],lab:['150 g','250 g','350 g']},
 {n:'Dinde et marrons (sans gratin)',c:[['din',100,150,200],['mar',60,100,150],['hv',60,100,100],['sau',20,40,60]]},
 {n:'Plateau de fromages',c:[['pfr',30,60,90],['pai',20,40,60]]},
 {n:'Bûche de Noël',c:[['bue',60,90,130]],lab:['60 g','90 g','130 g']},
 {n:'Chocolats',c:[['cho',20,40,60]],lab:['20 g','40 g','60 g']}]},
{g:'Restaurant',m:[
 {n:'Pizza',c:[['piz',200,330,420]],lab:['petite','normale','grande']},
 {n:'Burger et frites',c:[['bur',200,250,300],['fri',100,150,200]]},
 {n:'Pâtes (carbonara, bolognaise…)',c:[['pat',300,400,500]]},
 {n:'Kebab',c:[['kbb',250,350,450]]},
 {n:'Plat et dessert',c:[['plt',350,450,550],['des',100,130,160]]}]},
{g:'Éléments à la carte',m:[
 {n:'Fromage à raclette (tranches)',c:[['fro',25,25,25]],lab:['25 g','25 g','25 g'],pc:25,pcl:'tranches',pd:6},
 {n:'Pommes de terre cuites (nombre)',c:[['pdt',100,100,100]],lab:['100 g','100 g','100 g'],pc:100,pcl:'pommes de terre',pd:4},
 {n:'Viande des Grisons (tranches)',c:[['gri',15,15,15]],lab:['15 g','15 g','15 g'],pc:15,pcl:'tranches',pd:4},
 {n:'Jambon blanc (tranches)',c:[['jbl',25,25,25]],lab:['25 g','25 g','25 g'],pc:25,pcl:'tranches',pd:2},
 {n:'Rosette, coppa, lard (tranches)',c:[['ros',12,12,12]],lab:['12 g','12 g','12 g'],pc:12,pcl:'tranches',pd:3},
 {n:'Salade et cornichons',c:[['sal',50,80,100]],lab:['50 g','80 g','100 g']},
 {n:'Chips',c:[['chi',20,40,60]],lab:['20 g','40 g','60 g']},
 {n:"Canapés et toasts d'apéritif",c:[['can',30,60,100]],lab:['30 g','60 g','100 g']},
 {n:'Cacahuètes',c:[['cah',10,20,30]],lab:['10 g','20 g','30 g']},
 {n:'Foie gras (terrine)',c:[['fog',30,50,70]],lab:['30 g','50 g','70 g']},
 {n:'Pain ou toasts (foie gras)',c:[['pai',30,50,70]],lab:['30 g','50 g','70 g']},
 {n:'Confiture de figue',c:[['cof',10,20,20]],lab:['10 g','20 g','20 g']},
 {n:'Saumon fumé',c:[['smk',50,80,100]],lab:['50 g','80 g','100 g']},
 {n:'Blinis',c:[['bli',40,60,80]],lab:['40 g','60 g','80 g']},
 {n:'Crème (blinis)',c:[['cre',15,25,30]],lab:['15 g','25 g','30 g']},
 {n:'Haricots verts',c:[['hv',60,100,150]],lab:['60 g','100 g','150 g']},
 {n:'Sauce (dinde)',c:[['sau',20,40,60]],lab:['20 g','40 g','60 g']},
 {n:'Fromages (plateau)',c:[['pfr',30,60,90]],lab:['30 g','60 g','90 g']},
 {n:'Pain (fromages)',c:[['pai',20,40,60]],lab:['20 g','40 g','60 g']}]},
{g:'Boissons',m:[
 {n:'Vin (12 cl)',c:[['vin',120,240,360]],lab:['1 verre','2 verres','3 verres']},
 {n:'Champagne (12 cl)',c:[['cha2',120,240,360]],lab:['1 coupe','2 coupes','3 coupes']},
 {n:'Bière (25 cl)',c:[['bie',250,500,750]],lab:['1 demi','2 demis','3 demis']}]}];
function flTot(m,v){const t=[0,0,0,0,0];m.c.forEach(c=>{const g=c[v+1],f=FLC[c[0]];if(!g)return;for(let i=0;i<5;i++)t[i]+=f[i]*g/100});return t.map((x,i)=>i===0?Math.round(x):Math.round(x*10)/10)}
state.fln=1;state.fsl='din';state.flg=-1;
function flIso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function flHTML(ctx){
  let t,T;
  if(ctx==='w'){t=wTot(WEEK[state.wd]||[]);T=targets(flIso(wDate(state.wd)))}else{t=dayTot();T=targets()}
  const n=state.fln,bk=Math.round(T.k-t.k-n*450),bp=Math.round(T.p-t.p-n*45),bl=Math.round(T.l-t.l-n*8);
  const fn=v=>fmtN(v);
  let h='<p class="note" style="margin:0 0 8px"><b>Repas libre :</b> un repas où tu ne peux pas peser (raclette, fête, restaurant). Dis combien d\'autres repas tu as encore à faire ce jour-là, puis choisis un repas type. Les valeurs sont des estimations prudentes.</p>';
  h+='<div style="font-size:13px;margin:6px 0 4px">Autres repas à faire ce jour-là (hors repas libre) :</div><div class="seg" style="display:flex;gap:6px;flex-wrap:wrap">'+[0,1,2,3].map(i=>'<button type="button" data-fln="'+i+'" data-fctx="'+ctx+'" aria-pressed="'+(n===i)+'" style="flex:1;min-width:48px;padding:10px 0;border-radius:12px;border:1px solid var(--line);background:'+(n===i?'var(--accent)':'var(--surface)')+';color:'+(n===i?'var(--on-accent,#fff)':'var(--fg)')+';font:inherit;font-weight:700">'+i+'</button>').join('')+'</div>';
  h+='<div class="wkr" style="--bc:var(--accent);margin-top:10px"><div class="wkh"><span class="wkl">Budget du repas libre</span><span class="wkv">'+(bk>0?fn(bk):'0')+' <small>kcal</small></span></div><div class="wkf" style="margin-top:6px"><span class="wkd">protéines : '+(bp>0?'encore '+fn(bp)+' g':'déjà atteintes')+' · lipides : '+(bl>=0?'reste '+fn(bl)+' g':fn(-bl)+' g au-dessus')+'</span></div></div>';
  h+='<p class="note" style="margin:6px 0 8px">'+(bk<=0?'Il ne te reste pas de place pour un gros repas : choisis « Léger » ou garde ce repas pour un autre jour.':'Chaque autre repas à venir est compté à 450 kcal, 45 g de protéines et 8 g de lipides (un repas léger). Les repas marqués ✓ rentrent dans le budget.')+'</p>';
  h+='<label style="display:block;font-size:13px;margin:6px 0">Ajouter dans : <select id="flsl" data-fctx="'+ctx+'" style="font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg)">'+SLOTS.map(([k,l])=>'<option value="'+k+'"'+(state.fsl===k?' selected':'')+'>'+l+'</option>').join('')+'</select></label>';
  h+=flComposer2(ctx,bk);
  return blk('j-libre','cal','Repas libre','raclette, fêtes, restaurant',h,false);
  h+='<div style="font-weight:700;margin:12px 0 2px">Ou un repas type tout prêt</div>';
  FLP.forEach((G,gi)=>{
    h+='<div style="border-top:1px solid var(--line);padding:6px 0"><button type="button" data-flg="'+gi+'" data-fctx="'+ctx+'" style="width:100%;text-align:left;font:inherit;font-weight:700;padding:10px 0;border:0;background:transparent;color:var(--fg)">'+(state.flg===gi?'▾ ':'▸ ')+esc(G.g)+'</button>';
    if(state.flg===gi)G.m.forEach((m,mi)=>{
      h+='<div style="padding:6px 0"><div style="font-size:14px;font-weight:600;margin-bottom:4px">'+esc(m.n)+'</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">';
      [0,1,2].forEach(v=>{const tt=flTot(m,v),lab=m.lab?m.lab[v]:['Léger','Normal','Gros'][v],ok=tt[0]<=bk;
        h+='<button type="button" data-flb="'+gi+':'+mi+':'+v+'" data-fctx="'+ctx+'" style="font:inherit;font-size:12.5px;padding:8px 4px;border-radius:12px;border:1px solid '+(ok?'var(--accent)':'var(--line)')+';background:var(--surface);color:var(--fg);line-height:1.3"><b>'+(ok?'✓ ':'')+esc(lab)+'</b><br>'+fmtN(tt[0])+' kcal<br><small style="color:var(--muted)">P '+num(tt[1],0)+' · G '+num(tt[2],0)+' · L '+num(tt[3],0)+' · F '+num(tt[4],0)+'</small></button>'});
      h+='</div></div>'});
    h+='</div>'});
  return blk('j-libre','cal','Repas libre','raclette, fêtes, restaurant',h,false)}
(function(){
  const rd=renderDay;
  renderDay=function(){const r=rd.apply(this,arguments);try{const root=$('day');if(!root)return r;const o=root.querySelector('[data-k="j-libre"]');if(o)o.remove();const a=root.querySelector('.sug')||root.querySelector('.sum.fin');if(a)a.insertAdjacentHTML('beforebegin',flHTML('d'));else root.insertAdjacentHTML('beforeend',flHTML('d'))}catch(e){}return r};
  const rw=renderWeek;
  renderWeek=function(){const r=rw.apply(this,arguments);try{const root=$('week');if(!root)return r;const o=root.querySelector('[data-k="j-libre"]');if(o)o.remove();root.insertAdjacentHTML('beforeend',flHTML('w'))}catch(e){}return r};
  const redo=c=>{OPEN['j-libre']=true;try{lsw('cp-open',OPEN)}catch(e){}if(c==='w')renderWeek();else renderDay()};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-flb],[data-fln],[data-flg]');if(!b)return;
    const c=b.dataset.fctx;
    if(b.dataset.fln!==undefined){state.fln=+b.dataset.fln;redo(c);return}
    if(b.dataset.flg!==undefined){const g=+b.dataset.flg;state.flg=state.flg===g?-1:g;redo(c);return}
    const [gi,mi,v]=b.dataset.flb.split(':').map(Number),G=FLP[gi],m=G&&G.m[mi];if(!m)return;
    const t=flTot(m,v),lab=m.lab?m.lab[v]:['léger','normal','gros'][v];
    const en={x:m.n+' ('+lab+')',k:t[0],p:t[1],g:t[2],l:t[3],f:t[4],q:1,fl:1};
    if(c==='w'){en.sl=state.fsl;WEEK[state.wd].push(en);saveWeek();redo('w')}else{DAY[state.fsl].push(en);saveDay();redo('d')}
    if(window.toast)toast('✓ '+en.x+' ajouté : '+t[0]+' kcal')});
  document.addEventListener('change',e=>{if(e.target.id==='flsl'){state.fsl=e.target.value}});
})();

const FLX=[];FLP.forEach(G=>G.m.forEach(m=>FLX.push(m)));
const flByName=n=>FLX.findIndex(m=>m.n===n);
const FLEV={noel:{t:'Noël',l:['Chips',"Canapés et toasts d'apéritif",'Cacahuètes','Foie gras (terrine)','Pain ou toasts (foie gras)','Confiture de figue','Saumon fumé','Blinis','Crème (blinis)','Huîtres','Gratin de fruits de mer','Dinde rôtie seule','Marrons','Gratin dauphinois','Haricots verts','Sauce (dinde)','Fromages (plateau)','Pain (fromages)','Bûche de Noël','Chocolats','Champagne (12 cl)','Vin (12 cl)','Bière (25 cl)']},
 nvan:{t:'Nouvel An',l:['Chips',"Canapés et toasts d'apéritif",'Cacahuètes','Menu : entrée du gourmet (foie gras, saumon fumé…)','Menu : soufflé de poisson, sauce crustacés','Menu : sorbet pomme Calvados','Menu : chapon farci, risotto, carottes glacées','Menu : fromage blanc à la crème','Menu : chou craquelin à la praline',"Menu : soupe à l'oignon et pain",'Chocolats','Champagne (12 cl)','Vin (12 cl)']}};
FLEV.raclette={t:'Raclette',l:['Fromage à raclette (tranches)','Pommes de terre cuites (nombre)','Viande des Grisons (tranches)','Jambon blanc (tranches)','Rosette, coppa, lard (tranches)','Salade et cornichons','Vin (12 cl)','Bière (25 cl)']};
state.fce='noel';state.fcs={};
const FLREP={'Chips':'une grosse poignée = 40 g','Canapés et toasts d\'apéritif':'1 petit canapé = 15 g','Cacahuètes':'une petite poignée = 20 g','Foie gras (terrine)':'1 tranche d\'environ 1 cm = 50 g','Pain ou toasts (foie gras)':'1 toast = 25 g','Confiture de figue':'1 cuillère à café bombée = 20 g','Saumon fumé':'1 tranche = 40 g','Blinis':'1 blini = 20 g','Crème (blinis)':'1 cuillère à soupe = 15 g','Dinde rôtie seule':'1 belle tranche (paume de la main) = 150 g','Marrons':'6 à 8 marrons = 100 g','Huîtres':'1 huître = environ 10 g de chair, 1 douzaine = 120 g','Fromage à raclette (tranches)':'1 tranche = environ 25 g','Pommes de terre cuites (nombre)':'1 pomme de terre moyenne = environ 100 g','Viande des Grisons (tranches)':'1 tranche fine = environ 15 g','Jambon blanc (tranches)':'1 tranche = environ 25 g','Rosette, coppa, lard (tranches)':'1 tranche = environ 12 g (plus gras)','Gratin dauphinois':'1 grosse louche = 250 g','Gratin de fruits de mer':'1 ramequin = 250 à 300 g','Haricots verts':'une petite assiette = 100 g','Sauce (dinde)':'1 cuillère à soupe = 15 g','Fromages (plateau)':'1 dé de fromage = 20 g','Pain (fromages)':'1 tranche de baguette = 20 g','Bûche de Noël':'une part fine = 90 g','Chocolats':'1 carré = 10 g'};
const flIsP=m=>!!m.pc;
const flIsG=m=>!!(m.lab&&m.c.length===1&&!/^nv/.test(m.c[0][0])&&m.lab.every(x=>/^\d+ g$/.test(x)));
function flTotG(m,g){const f=FLC[m.c[0][0]],t=f.map(x=>x*g/100);return t.map((x,i)=>i===0?Math.round(x):Math.round(x*10)/10)}
state.fcg={};
function flLab(m,v){return m.lab?m.lab[v]:['léger','normal','gros'][v]}
function flComposer(ctx,bk){
  const ev=FLEV[state.fce],ids=ev.l.map(flByName).filter(i=>i>=0),tot=[0,0,0,0,0];let cnt=0;
  let h='<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px"><div style="font-weight:700;margin-bottom:6px">Composer mon repas : je coche ce que je mange</div><div style="display:flex;gap:6px;margin-bottom:8px">'+Object.keys(FLEV).map(k=>'<button type="button" data-fcev="'+k+'" data-fctx="'+ctx+'" aria-pressed="'+(state.fce===k)+'" style="flex:1;padding:10px 0;border-radius:12px;border:1px solid var(--line);background:'+(state.fce===k?'var(--accent)':'var(--surface)')+';color:'+(state.fce===k?'var(--on-accent,#fff)':'var(--fg)')+';font:inherit;font-weight:700">'+FLEV[k].t+'</button>').join('')+'</div>';
  ids.forEach(i=>{const m=FLX[i],v=state.fcs[i],on=v!==undefined,isP=flIsP(m),isG=flIsG(m)||isP,gv=isG?(state.fcg[i]!==undefined?state.fcg[i]:(isP?m.pd:m.c[0][2])):0,t=on?(isP?flTotG(m,gv*m.pc):isG?flTotG(m,gv):flTot(m,v)):flTot(m,1);
    if(on){cnt++;for(let j=0;j<5;j++)tot[j]+=t[j]}
    h+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--line)"><input type="checkbox" data-fck="'+i+'" data-fctx="'+ctx+'"'+(on?' checked':'')+' style="width:22px;height:22px;flex:none"><span style="flex:1;min-width:0;font-size:13.5px;overflow-wrap:anywhere">'+esc(m.n.replace(/^Menu : /,''))+'<br><small style="color:var(--muted)">'+fmtN(t[0])+' kcal'+(on?'':' (portion normale)')+(FLREP[m.n]?' · repère : '+esc(FLREP[m.n]):'')+'</small></span>'+(on&&isG?'<span style="display:flex;align-items:center;gap:4px;flex:none"><input type="number" inputmode="decimal" min="0" step="5" data-fcg="'+i+'" data-fctx="'+ctx+'" value="'+gv+'" style="width:68px;font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);text-align:right"><b>'+(isP?m.pcl:'g')+'</b></span>':on?'<select data-fcs="'+i+'" data-fctx="'+ctx+'" style="font:inherit;font-size:12.5px;padding:6px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);max-width:42%">'+[0,1,2].map(x=>'<option value="'+x+'"'+(v===x?' selected':'')+'>'+esc(flLab(m,x))+'</option>').join('')+'</select>':'')+'</div>'});
  const tk=Math.round(tot[0]);
  h+='<div class="wkr" style="--bc:var(--accent);margin-top:10px"><div class="wkh"><span class="wkl">Mon repas ('+cnt+' élément'+(cnt>1?'s':'')+')</span><span class="wkv">'+fmtN(tk)+' <small>kcal</small></span></div><div class="wkf" style="margin-top:6px"><span class="wkd">P '+num(tot[1],0)+' g · G '+num(tot[2],0)+' g · L '+num(tot[3],0)+' g · F '+num(tot[4],0)+' g · '+(cnt?(tk<=bk?'rentre dans le budget':fmtN(tk-Math.max(bk,0))+' kcal au-dessus du budget'):'coche pour calculer')+'</span></div></div>';
  h+='<button type="button" data-fcadd="1" data-fctx="'+ctx+'"'+(cnt?'':' disabled')+' style="width:100%;margin-top:8px;padding:12px;border-radius:14px;border:0;background:var(--accent);color:var(--on-accent,#fff);font:inherit;font-weight:700;opacity:'+(cnt?1:.4)+'">Ajouter ces éléments à ma journée</button></div>';
  return h}
(function(){
  const redo=c=>{OPEN['j-libre']=true;try{lsw('cp-open',OPEN)}catch(e){}if(c==='w')renderWeek();else renderDay()};
  document.addEventListener('change',e=>{
    const t=e.target;if(!t.dataset)return;
    if(t.dataset.fck!==undefined){const i=+t.dataset.fck;if(t.checked){const mm=FLX[i];state.fcs[i]=(mm.lab&&/verre|coupe|demi/.test(mm.lab[0]))?0:1}else delete state.fcs[i];redo(t.dataset.fctx)}
    else if(t.dataset.fcg!==undefined){state.fcg[+t.dataset.fcg]=Math.max(0,Math.min(2000,parseFloat(String(t.value).replace(',','.'))||0));redo(t.dataset.fctx)}
    else if(t.dataset.fcs!==undefined){state.fcs[+t.dataset.fcs]=+t.value;redo(t.dataset.fctx)}});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-fcev],[data-fcadd]');if(!b)return;
    const c=b.dataset.fctx;
    if(b.dataset.fcev){state.fce=b.dataset.fcev;state.fcs={};state.fcg={};redo(c);return}
    const ids=Object.keys(state.fcs);if(!ids.length)return;
    ids.forEach(k=>{const m=FLX[+k],v=state.fcs[k],isP=flIsP(m),isG=flIsG(m)||isP,gv=isG?(state.fcg[k]!==undefined?state.fcg[k]:(isP?m.pd:m.c[0][2])):0,t=isP?flTotG(m,gv*m.pc):isG?flTotG(m,gv):flTot(m,v),en={x:m.n.replace(/^Menu : /,'')+' ('+(isP?gv+' '+m.pcl:isG?gv+' g':flLab(m,v))+')',k:t[0],p:t[1],g:t[2],l:t[3],f:t[4],q:1,fl:1};
      if(c==='w'){en.sl=state.fsl;WEEK[state.wd].push(en)}else DAY[state.fsl].push(en)});
    if(c==='w')saveWeek();else saveDay();
    const n=ids.length;state.fcs={};state.fcg={};redo(c);if(window.toast)toast('✓ '+n+' élément'+(n>1?'s':'')+' ajouté'+(n>1?'s':''))});
})();
/* v302 : repas spéciaux, un seul mode : je coche et je tape un nombre */
const XC=l=>{const t=[0,0,0,0,0];let G=0;l.forEach(([k,g])=>{G+=g;FLC[k].forEach((x,i)=>t[i]+=x*g/100)});return t.map(x=>x*100/G)};
FLC.tar=XC([['reb',100],['pdt',280],['lar',50],['oig',40],['cre',30]]);FLC.sod=[42,0,10.6,0,0];
const XI=[];
function X(n,f,pc,u,d,r,alt){XI.push({n,f:typeof f==='string'?FLC[f]:f,pc,u,d,r,alt})}
/* v370 : choix de l'ustensile (louche ou grosse cuillère). xa=1 : grosse cuillère ; sans xa : louche, comme avant */
const XCUI={pc:75,u:'grosses cuillères',d:3,r:'1 grosse cuillère de service ≈ 75 g'};
/* v371 : huîtres nature ou gratinées. Par huître : 10 g de chair + 3 g de fromage + 1 g de panure. xa = numéro de la version (sans xa : nature) */
const XHUI=[{l:'Saint-Marcellin',h:1,t:'Huîtres gratinées au Saint-Marcellin',f:[194.0,15.0,11.5,9.75,0.4],r:'1 huître + 3 g de Saint-Marcellin + 1 g de panure'},{l:'Bleu',h:1,t:'Huîtres gratinées au bleu',f:[279.5,20.2,11.45,16.9,.4],r:'1 huître + 5 g de bleu + 1 g de panure'},
 {l:'Saint-Félicien',t:'Huîtres gratinées au Saint-Félicien',f:[200.6,14.4,11.5,10.8,0.4],r:'1 huître + 3 g de Saint-Félicien + 1 g de panure'},
 {l:'Parmesan',t:'Huîtres gratinées au parmesan',f:[227.0,20.1,11.2,11.1,0.4],r:'1 huître + 3 g de parmesan + 1 g de panure'},
 {l:'Gorgonzola',t:'Huîtres gratinées au gorgonzola',f:[203.0,15.9,11.35,10.5,0.4],r:'1 huître + 3 g de gorgonzola + 1 g de panure'},
 {l:'Roquefort',t:'Huîtres gratinées au roquefort',f:[216.8,15.9,11.35,12.0,0.4],r:'1 huître + 3 g de roquefort + 1 g de panure'}];
/* v373 : h=1 : version retirée du choix (Saint-Marcellin, bleu), gardée à sa place pour les lignes déjà notées. Ne pas changer l'ordre de la liste */
/* mélange : m={numéro de version:nombre}, 0 = nature. xMix renvoie l'aliment moyen, donc xTot(xMix(x,m),total) est juste */
const xSum=m=>Object.keys(m).reduce((t,j)=>t+(+m[j]||0),0);
const xMix=(x,m)=>{const ks=Object.keys(m).filter(j=>m[j]>0),c=xSum(m);if(!ks.length)return x;if(ks.length===1)return xV(x,+ks[0]);
  return Object.assign({},x,{f:x.f.map((v,i)=>ks.reduce((t,j)=>t+xV(x,+j).f[i]*m[j],0)/c),t:x.n+' ('+ks.map(j=>String(m[j]).replace('.',',')+' '+(+j?x.vs[j-1].l:'nature')).join(', ')+')'})};
const xStep=(m,j,v)=>{const o=Object.assign({},m);v=Math.max(0,Math.min(99,isFinite(v)?v:o[j]||0));if(v)o[j]=v;else delete o[j];return o};
const xRows=(x,m,at)=>{const bs='width:44px;height:44px;flex:none;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;';
  return '<div style="flex:1 0 100%;display:grid;gap:6px">'+[{l:'Nature'}].concat(x.vs).map((v,j)=>{const n=m[j]||0;if(v.h&&!n)return '';
    return '<div style="display:flex;align-items:center;gap:8px"><span style="flex:1;min-width:0;font-size:14px;font-weight:'+(n?700:400)+';color:'+(n?'var(--fg)':'var(--muted)')+'">'+v.l+'</span><button type="button" '+at('m',j)+' aria-label="Moins, '+v.l+'" style="'+bs+'font-size:20px">−</button><input type="text" inputmode="decimal" '+at('i',j)+' aria-label="Nombre, '+v.l+'" value="'+String(n).replace('.',',')+'" style="'+bs+'text-align:center;padding:0"><button type="button" '+at('p',j)+' aria-label="Plus, '+v.l+'" style="'+bs+'font-size:20px">+</button></div>'}).join('')+'</div>'};
const xV=(x,a)=>x.vs?(a&&x.vs[a-1]?Object.assign({},x,x.vs[a-1]):x):x.alt&&a?Object.assign({},x,x.alt):x;
const xBtn=(on,l,at)=>'<button type="button" '+at+' aria-pressed="'+on+'" style="flex:1;min-height:44px;padding:8px 6px;border-radius:12px;border:1px solid var(--line);background:'+(on?'var(--accent)':'var(--surface)')+';color:'+(on?'var(--on-accent,#fff)':'var(--fg)')+';font:inherit;font-size:13px;font-weight:700">'+l+'</button>';
X('Chips','chi',25,'poignées',2,'1 poignée ≈ 25 g');
X("Canapés d'apéritif",'can',15,'canapés',4,'1 canapé ≈ 15 g');
/* v372 : verrines d'apéritif, très petites portions */
X('Verrine avocat crevette',[132,9.2,1.2,9.3,4],20,'verrines',1,'1 mini verrine ≈ 20 g, sans mayo ni crème');
X('Verrine potimarron, parmesan, viande séchée',[80,7.6,4.8,2.9,1.6],25,'verrines',1,'1 mini verrine ≈ 25 g, sans crème');
X('Cacahuètes','cah',30,'petites poignées',1,'1 petite poignée ≈ 30 g');
X('Foie gras','fog',50,'tranches',1,'1 tranche de 1 cm ≈ 50 g, 0,5 pour une petite');
X('Toasts ou pain (foie gras)','pai',20,'toasts',2,'1 toast ≈ 20 g');
X('Confiture de figue','cof',20,'cuillères à soupe',1,'1 cuillère à soupe ≈ 20 g');
X('Saumon fumé','smk',40,'tranches',2,'1 tranche ≈ 40 g');
X('Blinis','bli',20,'blinis',3,'1 blini ≈ 20 g');
X('Crème (blinis)',[300,2.3,3,31,0],15,'cuillères à soupe',1,'1 cuillère à soupe ≈ 15 g de crème entière');
X('Huîtres','hui',10,'huîtres',6,'1 huître ≈ 10 g de chair');
XI[XI.length-1].vs=XHUI;
X('Gratin de fruits de mer','gfm',150,'louches',2,'1 louche ≈ 150 g',XCUI);
X('Dinde rôtie','din',75,'tranches',2,'1 tranche ≈ 75 g');
X('Marrons','mar',10,'marrons',7,'1 marron ≈ 10 g');
X('Gratin dauphinois','gra',125,'louches',2,'1 louche ≈ 125 g',XCUI);
X('Haricots verts','hv',25,'cuillères à soupe',4,'1 cuillère à soupe ≈ 25 g');
X('Sauce','sau',15,'cuillères à soupe',2,'1 cuillère à soupe ≈ 15 g');
X('Fromages (plateau)','pfr',30,'morceaux',2,'1 morceau ≈ 30 g');
X('Pain (fromages)','pai',20,'tranches de baguette',2,'1 tranche ≈ 20 g');
X('Bûche de Noël','bue',100,'parts',1,'1 part ≈ 100 g, 0,5 pour une part fine');
X('Chocolats','cho',10,'carrés',4,'1 carré ≈ 10 g');
X('Champagne','cha2',120,'coupes',1,'1 coupe = 12 cl');
X('Vin','vin',120,'verres',1,'1 verre = 12 cl');
X('Bière','bie',250,'demis',1,'1 demi = 25 cl');
X('Soda','sod',330,'canettes',1,'1 canette = 33 cl');
X('Menu : entrée du gourmet','nvE',100,'portions',1,'1 portion normale, 0,5 pour une demi-portion');
X('Menu : soufflé de poisson, sauce crustacés','nvS',100,'portions',1,'1 portion normale, 0,5 pour une demi-portion');
X('Menu : sorbet pomme Calvados','nvO',100,'portions',1,'1 portion normale');
X('Menu : chapon farci, risotto, carottes','nvP',100,'portions',1,'1 portion normale, 0,5 pour une demi-portion');
X('Menu : fromage blanc à la crème','nvF',100,'portions',1,'1 portion normale');
X('Menu : chou craquelin à la praline','nvC',100,'portions',1,'1 chou');
X("Menu : soupe à l'oignon et pain",'nvU',100,'portions',1,'1 portion normale');
X('Fromage à raclette','fro',25,'tranches',6,'1 tranche ≈ 25 g');
X('Pommes de terre','pdt',100,'pommes de terre',4,'1 moyenne cuite ≈ 100 g');
X('Viande des Grisons','gri',15,'tranches',4,'1 tranche fine ≈ 15 g');
X('Jambon blanc','jbl',25,'tranches',2,'1 tranche ≈ 25 g');
X('Rosette, coppa, lard','ros',12,'tranches',3,'1 tranche ≈ 12 g (plus gras)');
X('Fromage de chèvre à faire fondre','chv',20,'tranches',2,'1 tranche ≈ 20 g (2 tranches = 40 g)');
X('Blanc de poulet (tranches fines)','bpo',25,'tranches',3,'1 tranche fine ≈ 25 g');
X('Chorizo','cz',8,'tranches',4,'1 tranche ≈ 8 g');
X('Bacon fumé Carrefour','bc',24,'tranches',3,'1 tranche ≈ 24 g (bacon fumé Carrefour)');
X('Salade et cornichons','sal',80,'petites assiettes',1,'1 petite assiette ≈ 80 g');
X('Fromage de la fondue','fon',150,'portions',1,'1 portion ≈ 150 g de fromage');
X('Cubes de pain (fondue)','pai',10,'cubes',10,'1 cube ≈ 10 g');
X('Tartiflette','tar',450,'assiettes',1,'1 assiette bien garnie ≈ 450 g');
X('Pizza','piz',70,'parts (1/6 de pizza)',6,'1 part = 1/6 de pizza ≈ 70 g');
X('Burger','bur',250,'burgers',1,'1 burger ≈ 250 g');
X('Frites','fri',150,'portions',1,'1 portion ≈ 150 g');
X('Pâtes (carbonara, bolognaise…)','pat',400,'assiettes',1,'1 assiette ≈ 400 g');
X('Kebab','kbb',350,'kebabs',1,'1 kebab ≈ 350 g');
X('Plat avec accompagnement','plt',450,'plats',1,'1 plat ≈ 450 g');
X('Dessert au restaurant','des',130,'desserts',1,'1 dessert ≈ 130 g');
X('Spaghetti Alfredo, poulet croustillant au pesto',[204.717,9.434,20.0,9.6226,1.2264],530,'assiettes',1,'1 assiette ≈ 530 g, estimation');
X('Café gourmand',[342.8571,4.7619,40.0,18.0952,1.4286],35,'mignardises',3,'1 mignardise ≈ 35 g, café sans sucre, estimation');
const xId=n=>XI.findIndex(x=>x.n===n);
const XEV={
 noel:{t:'Noël',l:['Chips',"Canapés d'apéritif",'Verrine avocat crevette','Verrine potimarron, parmesan, viande séchée','Cacahuètes','Foie gras','Toasts ou pain (foie gras)','Confiture de figue','Saumon fumé','Blinis','Crème (blinis)','Huîtres','Gratin de fruits de mer','Dinde rôtie','Marrons','Gratin dauphinois','Haricots verts','Sauce','Fromages (plateau)','Pain (fromages)','Bûche de Noël','Chocolats','Champagne','Vin','Bière']},
 nvan:{t:'Nouvel An',l:['Chips',"Canapés d'apéritif",'Cacahuètes','Menu : entrée du gourmet','Menu : soufflé de poisson, sauce crustacés','Menu : sorbet pomme Calvados','Menu : chapon farci, risotto, carottes','Menu : fromage blanc à la crème','Menu : chou craquelin à la praline',"Menu : soupe à l'oignon et pain",'Chocolats','Champagne','Vin']},
 raclette:{t:'Raclette',l:['Fromage à raclette','Fromage de chèvre à faire fondre','Pommes de terre','Viande des Grisons','Jambon blanc','Blanc de poulet (tranches fines)','Rosette, coppa, lard','Chorizo','Bacon fumé Carrefour','Salade et cornichons','Vin','Bière']},
 fondue:{t:'Fondue',l:['Fromage de la fondue','Cubes de pain (fondue)','Pommes de terre','Viande des Grisons','Jambon blanc','Salade et cornichons','Vin']},
 tarti:{t:'Tartiflette',l:['Tartiflette','Salade et cornichons','Vin']},
 resto:{t:'Restaurant',l:['Pizza','Burger','Frites','Pâtes (carbonara, bolognaise…)','Spaghetti Alfredo, poulet croustillant au pesto','Kebab','Plat avec accompagnement','Dessert au restaurant','Café gourmand','Vin','Bière','Soda']}};
state.xe='noel';state.xs={};state.xa={};state.xm={};
const xCur=i=>XI[i].vs?xMix(XI[i],state.xm[i]||{}):xV(XI[i],state.xa[i]===undefined?1:state.xa[i]);
const xCm=(i,j,v)=>{state.xm[i]=xStep(state.xm[i]||{},j,v);state.xs[i]=xSum(state.xm[i])};
const XSG={tranches:'tranche',poignées:'poignée',canapés:'canapé',petites:'petite',grosses:'grosse',toasts:'toast',cuillères:'cuillère',blinis:'blini',huîtres:'huître',verrines:'verrine',louches:'louche',marrons:'marron',morceaux:'morceau',parts:'part',carrés:'carré',coupes:'coupe',verres:'verre',demis:'demi',canettes:'canette',portions:'portion',pommes:'pomme',cubes:'cube',assiettes:'assiette',burgers:'burger',kebabs:'kebab',plats:'plat',desserts:'dessert',mignardises:'mignardise'};
const xu=(x,n)=>{if(n>=2)return x.u;const w=x.u.split(' ');w[0]=XSG[w[0]]||w[0];if((w[0]==='petite'||w[0]==='grosse')&&w[1])w[1]=XSG[w[1]]||w[1];return w.join(' ')};
const xTot=(x,c)=>{const g=x.pc*c;return x.f.map((v,i)=>{const t=v*g/100;return i===0?Math.round(t):Math.round(t*10)/10})};
function flComposer2(ctx,bk){
  const ev=XEV[state.xe],ids=ev.l.map(xId).filter(i=>i>=0),tot=[0,0,0,0,0];let cnt=0;
  const nf=v=>String(v).replace('.',',');
  let h='<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px"><div style="font-weight:700;margin-bottom:6px">Quel repas ?</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">'+Object.keys(XEV).map(k=>'<button type="button" data-xev="'+k+'" data-fctx="'+ctx+'" aria-pressed="'+(state.xe===k)+'" style="flex:1 0 30%;padding:10px 4px;border-radius:12px;border:1px solid var(--line);background:'+(state.xe===k?'var(--accent)':'var(--surface)')+';color:'+(state.xe===k?'var(--on-accent,#fff)':'var(--fg)')+';font:inherit;font-weight:700">'+XEV[k].t+'</button>').join('')+'</div><p class="note" style="margin:0 0 6px">Coche ce que tu manges et tape le nombre. Le calcul se fait tout seul.</p>';
  ids.forEach(i=>{const x=xCur(i),c=state.xs[i],on=c!==undefined,cc=on?c:x.d,t=xTot(x,cc);
    if(on){cnt++;for(let j=0;j<5;j++)tot[j]+=t[j]}
    h+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--line)"><input type="checkbox" data-xk="'+i+'" data-fctx="'+ctx+'"'+(on?' checked':'')+' style="width:22px;height:22px;flex:none"><span style="flex:1;min-width:0;font-size:13.5px;overflow-wrap:anywhere">'+esc(x.t||x.n)+'<br><small style="color:var(--muted)">'+(on?fmtN(t[0])+' kcal · ':'')+esc(x.r)+'</small></span>'+(on&&x.vs?'<b style="flex:none;font-size:13.5px">'+nf(c)+' '+esc(xu(x,c))+'</b>':on?'<span style="display:flex;align-items:center;gap:4px;flex:none;max-width:46%"><input type="text" inputmode="decimal" data-xn="'+i+'" data-fctx="'+ctx+'" value="'+nf(c)+'" style="width:54px;font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);text-align:center"><small style="line-height:1.15">'+esc(xu(x,c))+'</small></span>':'')+'</div>'+(on&&x.alt?'<div style="display:flex;gap:8px;padding:0 0 9px 30px">'+xBtn(x.pc!==75,'Louche','data-xu="'+i+':0" data-fctx="'+ctx+'"')+xBtn(x.pc===75,'Grosse cuillère','data-xu="'+i+':1" data-fctx="'+ctx+'"')+'</div>':'')+(on&&x.vs?'<div style="padding:0 0 9px 30px">'+xRows(x,state.xm[i]||{},(q,j)=>'data-xc'+q+'="'+i+':'+j+'" data-fctx="'+ctx+'"')+'</div>':'')});
  const tk=Math.round(tot[0]);
  h+='<div class="wkr" style="--bc:var(--accent);margin-top:10px"><div class="wkh"><span class="wkl">Mon repas ('+cnt+' élément'+(cnt>1?'s':'')+')</span><span class="wkv">'+fmtN(tk)+' <small>kcal</small></span></div><div class="wkf" style="margin-top:6px"><span class="wkd">P '+num(tot[1],0)+' g · G '+num(tot[2],0)+' g · L '+num(tot[3],0)+' g · F '+num(tot[4],0)+' g · '+(cnt?(tk<=bk?'rentre dans le budget':fmtN(tk-Math.max(bk,0))+' kcal au-dessus du budget'):'coche pour calculer')+'</span></div></div>';
  h+='<button type="button" data-xadd="1" data-fctx="'+ctx+'"'+(cnt?'':' disabled')+' style="width:100%;margin-top:8px;padding:12px;border-radius:14px;border:0;background:var(--accent);color:var(--on-accent,#fff);font:inherit;font-weight:700;opacity:'+(cnt?1:.4)+'">Ajouter à ma journée</button></div>';
  return h}
(function(){
  const redo=c=>{OPEN['j-libre']=true;try{lsw('cp-open',OPEN)}catch(e){}if(c==='w')renderWeek();else renderDay()};
  document.addEventListener('change',e=>{
    const t=e.target;if(!t.dataset)return;
    if(t.dataset.xk!==undefined){const i=+t.dataset.xk;if(t.checked){state.xs[i]=xCur(i).d;if(XI[i].vs)state.xm[i]={0:XI[i].d}}else{delete state.xs[i];delete state.xm[i]}redo(t.dataset.fctx)}
    else if(t.dataset.xci!==undefined){const [i,j]=t.dataset.xci.split(':').map(Number);xCm(i,j,parseFloat(String(t.value).replace(',','.')));redo(t.dataset.fctx)}
    else if(t.dataset.xn!==undefined){const v=parseFloat(String(t.value).replace(',','.'));state.xs[+t.dataset.xn]=isFinite(v)?Math.max(0,Math.min(99,v)):xCur(+t.dataset.xn).d;redo(t.dataset.fctx)}});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-xev],[data-xadd],[data-xu],[data-xcm],[data-xcp]');if(!b)return;
    const c=b.dataset.fctx;
    {const q=b.dataset.xcm||b.dataset.xcp;if(q){const [i,j]=q.split(':').map(Number);xCm(i,j,((state.xm[i]||{})[j]||0)+(b.dataset.xcp?1:-1));redo(c);return}}
    if(b.dataset.xu){const [i,a]=b.dataset.xu.split(':').map(Number);state.xa[i]=a;redo(c);return}
    if(b.dataset.xev){state.xe=b.dataset.xev;state.xs={};state.xm={};redo(c);return}
    const ids=Object.keys(state.xs).filter(k=>state.xs[k]>0);if(!ids.length)return;
    ids.forEach(k=>{const x=xCur(+k),n=state.xs[k],t=xTot(x,n),en={x:(x.t||x.n)+' : '+String(n).replace('.',',')+' '+xu(x,n),k:t[0],p:t[1],g:t[2],l:t[3],f:t[4],q:1,fl:1,xn:x.n,xc:n};if(x.alt&&x.pc===75)en.xa=1;if(x.vs)en.xm=Object.assign({},state.xm[k]);
      if(c==='w'){en.sl=state.fsl;WEEK[state.wd].push(en)}else DAY[state.fsl].push(en)});
    if(c==='w')saveWeek();else saveDay();
    const n=ids.length;state.xs={};state.xm={};redo(c);if(window.toast)toast('✓ '+n+' élément'+(n>1?'s':'')+' ajouté'+(n>1?'s':''))});
})();
/* v303 : changer le nombre directement sur la ligne ajoutée */
function xGet(e){if(!e||!e.fl)return null;let n=e.xn,c=e.xc;if(n===undefined){const m=/^(.+?) : ([\d.,]+) /.exec(String(e.x||''));if(!m)return null;n=m[1];c=parseFloat(m[2].replace(',','.'))}const i=xId(n);if(i<0||!isFinite(c))return null;if(XI[i].vs){const m=e.xm||{[e.xa||0]:c};return{x:xMix(XI[i],m),c:xSum(m),m}}return{x:xV(XI[i],e.xa),c}}
function xCtl(ctx,a,b,e){const g=xGet(e);if(!g)return '';const st=g.x.pc>=100?0.5:1,k=ctx+'|'+a+'|'+b;
  if(g.x.vs)return '<div class="xq" style="display:flex;margin:8px 0 2px">'+xRows(g.x,g.m,(q,j)=>'data-xv'+q+'="'+k+'|'+j+'"')+'</div>';
  return '<div class="xq" style="display:flex;align-items:center;gap:8px;margin:8px 0 2px;flex-wrap:wrap"><span style="font-size:13px;color:var(--muted)">Nombre :</span><button type="button" data-xqm="'+k+'" aria-label="Moins" style="width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;font-size:20px">−</button><input type="text" inputmode="decimal" data-xqi="'+k+'" value="'+String(g.c).replace('.',',')+'" style="width:64px;height:44px;font:inherit;text-align:center;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg)"><button type="button" data-xqp="'+k+'" aria-label="Plus" style="width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--fg);font:inherit;font-size:20px">+</button><span style="font-size:13px">'+esc(xu(g.x,g.c))+'</span>'+(g.x.alt?'<div style="display:flex;gap:8px;flex:1 0 100%">'+xBtn(!e.xa,'Louche','data-xqu="'+k+'|0"')+xBtn(!!e.xa,'Grosse cuillère','data-xqu="'+k+'|1"')+'</div>':'')+'</div>'}
function xEnt(k){const [ctx,a,b]=k.split('|');return ctx==='w'?WEEK[+a][+b]:DAY[a][+b]}
function xSetM(q,f){const a=q.split('|'),j=a.pop(),k=a.join('|'),e=xEnt(k),g=xGet(e);if(!g||!g.m)return;e.xm=xStep(g.m,j,f(g.m[j]||0));delete e.xa;xSet(k,xSum(e.xm))}
function xSet(k,n){const e=xEnt(k),g=xGet(e);if(!g)return;n=Math.max(0,Math.min(99,n));const t=xTot(g.x,n);e.xn=g.x.n;e.xc=n;e.x=(g.x.t||g.x.n)+' : '+String(n).replace('.',',')+' '+xu(g.x,n);e.k=t[0];e.p=t[1];e.g=t[2];e.l=t[3];e.f=t[4];if(k[0]==='w'){saveWeek();renderWeek()}else{saveDay();renderDay()}}
(function(){
  const rd=renderDay,rw=renderWeek;
  renderDay=function(){const r=rd.apply(this,arguments);try{const root=$('day');if(root)root.querySelectorAll('.ent [data-dx]').forEach(b=>{const [s,j]=b.dataset.dx.split(':'),e=DAY[s]&&DAY[s][+j],h=xCtl('d',s,j,e);if(h){const em=b.closest('.ent').querySelector('.em');if(em&&!b.closest('.ent').querySelector('.xq'))em.insertAdjacentHTML('afterend',h)}})}catch(e){}return r};
  renderWeek=function(){const r=rw.apply(this,arguments);try{const root=$('week');if(root)root.querySelectorAll('.ent [data-wx]').forEach(b=>{const [d,j]=b.dataset.wx.split(':'),e=WEEK[+d]&&WEEK[+d][+j],h=xCtl('w',d,j,e);if(h){const em=b.closest('.ent').querySelector('.em');if(em&&!b.closest('.ent').querySelector('.xq'))em.insertAdjacentHTML('afterend',h)}})}catch(e){}return r};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-xqm],[data-xqp],[data-xqu],[data-xvm],[data-xvp]');if(!b)return;if(b.dataset.xvm||b.dataset.xvp){xSetM(b.dataset.xvm||b.dataset.xvp,n=>n+(b.dataset.xvp?1:-1));return}if(b.dataset.xqu){const q=b.dataset.xqu.split('|'),u=q.pop(),kk=q.join('|'),e0=xEnt(kk),g0=xGet(e0);if(!g0)return;if(+u)e0.xa=+u;else delete e0.xa;xSet(kk,(xGet(e0)||g0).c);return}const k=b.dataset.xqm||b.dataset.xqp,en=xEnt(k),g=xGet(en);if(!g)return;const st=g.x.pc>=100?0.5:1;xSet(k,Math.max(0,g.c+(b.dataset.xqp?st:-st)))});
  document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.xvi!==undefined){const v=parseFloat(String(t.value).replace(',','.'));xSetM(t.dataset.xvi,()=>v);return}if(!t.dataset||t.dataset.xqi===undefined)return;const v=parseFloat(String(t.value).replace(',','.'));const g=xGet(xEnt(t.dataset.xqi));if(!g)return;xSet(t.dataset.xqi,isFinite(v)?v:g.c)});
})();
/* v369 : portions revues ; les repas libres déjà prévus pour les jours à venir sont recalculés une seule fois */
setTimeout(function(){try{
  if(ls('cp-xfix369',0))return;
  const td=today();let n=0;
  Object.keys(WEEKS).forEach(mk=>{const q=mk.split('-').map(Number);(WEEKS[mk]||[]).forEach((arr,i)=>{
    if(!Array.isArray(arr)||flIso(new Date(q[0],q[1]-1,q[2]+i))<=td)return;
    arr.forEach(e=>{const g=xGet(e);if(!g)return;const t=xTot(g.x,g.c);if(e.k!==t[0]||e.l!==t[3]){e.k=t[0];e.p=t[1];e.g=t[2];e.l=t[3];e.f=t[4];n++}})})});
  if(n){const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(d=>d.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}
  lsw('cp-xfix369',1);if(n){loadWeek();renderWeek()}}catch(e){console.error(e)}},0);
function flDays(){const n=new Date(),k=new Set();for(let i=0;i<7;i++){const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()-i),mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)),wk=WEEKS[flIso(mon)],di=(d.getDay()+6)%7;if(wk&&wk[di]&&wk[di].some(e=>e.fl))k.add(i)}return k.size}

/* v293 : Mon maintien (poids moyen sur 7 jours, semaine par semaine) */
function mtnInfo(){
  const pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate()),n=new Date(),Y=n.getFullYear(),M=n.getMonth(),Dd=n.getDate();
  const day=o=>iso(new Date(Y,M,Dd-o)),blocks=[];
  for(let b=0;b<4;b++){
    const wd=[],kd=[];
    for(let i=0;i<7;i++){wd.push(day(b*7+i));kd.push(day(b*7+i+1))}
    const ws=WT.filter(x=>!x.s&&x.w>0&&wd.indexOf(x.d)>=0).map(x=>x.w),ks=kd.filter(d=>LOG[d]&&LOG[d].k>0).map(d=>LOG[d].k);
    blocks.push({b,from:wd[6],to:wd[0],w:ws.length>=3?ws.reduce((a,c)=>a+c,0)/ws.length:null,nw:ws.length,k:ks.length>=4?ks.reduce((a,c)=>a+c,0)/ks.length:null,nk:ks.length});
  }
  return blocks}
(function(){
  const rh=renderHist;
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const root=$('history');if(!root)return r;
      const old=root.querySelector('[data-k="h-mtn"]');if(old)old.remove();
      const B=mtnInfo(),b0=B[0],b1=B[1],pal=targets(today()).k,f0=v=>fmtN(Math.round(v/10)*10);
      let verdict;
      if(b0.w===null||b1.w===null||b0.k===null){
        verdict='<p class="note" style="margin:0">Pas encore assez de données. Il faut au moins <b>3 pesées du matin</b> sur chacune des 2 dernières semaines et <b>4 jours notés</b> sur la semaine en cours. Pour l\'instant : '+b0.nw+' pesée'+(b0.nw>1?'s':'')+' et '+b0.nk+' jour'+(b0.nk>1?'s':'')+' noté'+(b0.nk>1?'s':'')+' sur les 7 derniers jours.</p>';
      }else{
        const dW=b0.w-b1.w,RT=realTDEE(),T=RT.ok?RT.C:b0.k-dW*1100,rg=RT.ok?'(entre '+f0(RT.C-RT.cpm)+' et '+f0(RT.C+RT.cpm)+')':'(à ± 200 kcal près)',chg=b1.k!==null&&Math.abs(b0.k-b1.k)>150;
        let msg,next;
        if(Math.abs(dW)<0.2){msg='<b>Ton poids est stable.</b> Ton maintien est proche de ce que tu manges : environ <b>'+f0(b0.k)+' kcal</b> par jour (à ± 150 kcal près).';next='Garde ce palier une semaine de plus pour confirmer.'}
        else if(dW<0){msg='<b>Ton poids baisse</b> de '+num(Math.abs(dW),2)+' kg par rapport à la semaine d\'avant. Ton maintien est donc au-dessus de ton apport ('+f0(b0.k)+' kcal) : environ <b>'+f0(T)+' kcal</b> '+rg+'.';next='Continue à monter de 100 kcal par semaine : prochain palier '+f0(pal+100)+' kcal.'}
        else{msg='<b>Ton poids monte</b> de '+num(dW,2)+' kg par rapport à la semaine d\'avant. Ton maintien est donc sous ton apport ('+f0(b0.k)+' kcal) : environ <b>'+f0(T)+' kcal</b> '+rg+'.';next='Palier à tester la semaine prochaine : '+f0(Math.max(b0.k-100,T))+' kcal.'}
        verdict='<div class="wkr" style="--bc:var(--accent)"><div class="wkh"><span class="wkl">Maintien probable</span><span class="wkv">≈ '+f0(Math.abs(dW)<0.2?b0.k:T)+' <small>kcal / jour</small></span></div><div class="wkf" style="margin-top:6px"><span class="wkd">poids moyen '+(dW>0?'+':dW<0?'−':'')+num(Math.abs(dW),2)+' kg sur 7 jours</span></div></div>'
          +'<p class="note" style="margin:8px 0 0">'+msg+'</p>'
          +(RT.ok?'<p class="note" style="margin:8px 0 0">Le chiffre de maintien combine plusieurs méthodes sur 21 jours (plus fiable qu\'une seule semaine). Détail dans « Ma dépense réelle ».</p>':'')+(chg?'<p class="note" style="margin:8px 0 0">Attention : tu as changé d\'apport cette semaine ('+f0(b1.k)+' → '+f0(b0.k)+' kcal). Le poids met 1 à 2 semaines à suivre : le chiffre se précise après 7 jours à ce palier.</p>':'')
          +'<p class="note" style="margin:8px 0 0">'+next+' Ton palier du jour est de '+fmtN(pal)+' kcal.</p>';
      }
      const rows=B.map((x,i)=>'<div style="display:grid;grid-template-columns:minmax(0,1.3fr) 1fr 1fr;gap:6px;padding:6px 0;border-top:1px solid var(--line);font-size:13px"><span>'+(i===0?'7 derniers jours':i===1?'7 jours avant':'Il y a '+(i+1)+' semaines')+'</span><b>'+(x.w===null?'–':num(x.w,1)+' kg')+'</b><b>'+(x.k===null?'–':fmtN(Math.round(x.k))+' kcal')+'</b></div>').join('');
      const tab='<div style="margin-top:12px"><div style="display:grid;grid-template-columns:minmax(0,1.3fr) 1fr 1fr;gap:6px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding-bottom:4px"><span>Période</span><span>Poids moyen</span><span>Apport moyen</span></div>'+rows+'</div>'
        +(flDays()>0?'<p class="note" style="margin:10px 0 0"><b>Semaine avec repas libre</b> ('+flDays()+' jour'+(flDays()>1?'s':'')+') : le chiffre est moins fiable cette fois.</p>':'')+'<p class="note" style="margin:10px 0 0">Comment lire : le poids moyen d\'une semaine ne bouge presque pas avec l\'eau et le sel. Si il est stable d\'une semaine à l\'autre, ton apport moyen est ton maintien. Pour que ce soit juste : note tout, pèse-toi au réveil et garde le même apport 2 semaines. Pas un avis médical.</p>';
      const h=blk('h-mtn','chart','Mon maintien','poids moyen semaine par semaine',verdict+tab,false);
      const o=root.querySelector('[data-k="h-real"]')||root.querySelector('[data-k="h-wkcmp"]')||root.querySelector('#wbil');if(o)o.insertAdjacentHTML('afterend',h);
    }catch(e){}
    return r};
})();

/* ===== v172 : copier le repas d'hier + repas habituels ===== */
let TPL=ls('cp-tpl',[]);if(!Array.isArray(TPL))TPL=[];
let TPLBK=ls('cp-tplbk',null);if(typeof TPLBK!=='number'||!TPL[TPLBK])TPLBK=null;
(function(){
  const cl=o=>JSON.parse(JSON.stringify(o));
  const kc=a=>Math.round(a.reduce((t,e)=>{try{return t+ent(e).k}catch(x){return t}},0));
  const gd=(b,m)=>{if(b.dataset.arm==='1'){delete b.dataset.arm;return true}
    const t0=b.innerHTML;b.dataset.arm='1';b.textContent='Confirmer ?';b.classList.add('arm');if(window.toast)toast(m,true);
    setTimeout(()=>{if(b.isConnected&&b.dataset.arm==='1'){delete b.dataset.arm;b.innerHTML=t0;b.classList.remove('arm')}},5000);return false};
  const SN=k=>(SLOTS.find(x=>x[0]===k)||[0,k])[1];
  function html(){
    const yd=fxYest(),Y=LOGD[yd]||{};
    let h='<p class="note" style="margin:0 0 6px"><b>Copier d\'hier</b>'+(LOG[yd]?' ('+Math.round(LOG[yd].k)+' kcal)':'')+'</p><div class="fastr">'+SLOTS.map(([k,n])=>{const c=(Y[k]||[]).length;return '<button type="button" data-fast="cpy:'+k+'"'+(c?'':' disabled')+'>'+n.replace('Petit-déjeuner','Petit-déj')+(c?' ('+c+')':'')+'</button>'}).join('')+'</div>';
    if(!LOGD[yd])h+='<p class="note" style="margin:6px 0 0">'+(LOG[yd]?'Hier, seul le total est gardé, pas le détail des repas.':'Rien d\'enregistré hier.')+'</p>';
    h+='<p class="note" style="margin:14px 0 6px"><b>Copier un autre jour</b></p>';
    {const ds=Object.keys(LOGD).filter(d=>LOGD[d]&&SLOTS.some(([k])=>(LOGD[d][k]||[]).length)).sort().reverse().slice(0,14);
     h+=ds.length?'<div class="g2 fm"><label>Jour<select id="cpdd">'+ds.map(d=>'<option value="'+d+'">'+['dim','lun','mar','mer','jeu','ven','sam'][new Date(d+'T00:00:00').getDay()]+' '+fdate(d)+(LOG[d]?' · '+Math.round(LOG[d].k)+' kcal':'')+'</option>').join('')+'</select></label><label>Quoi<select id="cpds"><option value="all">Toute la journée</option>'+SLOTS.map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label></div><button type="button" class="pri" data-fast="cpd" style="margin-top:8px">Copier dans aujourd\'hui</button>':'<p class="note" style="margin:0">Pas encore de jour enregistré avec le détail des repas.</p>'}
    h+='<p class="note" style="margin:14px 0 6px"><b>Mes repas habituels</b></p>';
    h+=TPL.length?'<div class="crs">'+TPL.map((t,i)=>'<div class="rl"><span><b>'+esc(t.n)+'</b> · '+SN(t.sl).toLowerCase()+' · '+kc(t.items)+' kcal</span><span style="display:flex;gap:6px">'+(t.sl==='pdj'?'<button type="button" data-fast="tbk:'+i+'" aria-label="Petit-déj de tous les jours" aria-pressed="'+(TPLBK===i)+'">'+(TPLBK===i?'★ Tous les jours':'☆ Tous les jours')+'</button>':'')+'<button type="button" data-fast="tadd:'+i+'">Ajouter</button><button type="button" data-fast="tdel:'+i+'" aria-label="Supprimer ce repas habituel">×</button></span></div>').join('')+'</div>':'<p class="note" style="margin:0 0 6px">Aucun pour l\'instant. Remplis un repas dans Journée, puis crée un modèle ci-dessous.</p>';
    h+='<div class="g2 fm" style="margin-top:8px"><label>Repas à copier<select id="tps">'+SLOTS.map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'</select></label><label>Nom du modèle<input id="tpn" placeholder="ex. Petit-déj classique"></label></div><button type="button" class="pri" data-fast="tsave" style="margin-top:8px">Valider le modèle</button>';
    return h;
  }
  const rd=renderDay;
  renderDay=function(){
    const r=rd.apply(this,arguments);
    try{
      const root=$('day');if(!root)return r;
      const o=root.querySelector('[data-k="j-fast"]');if(o)o.remove();
      const blkH=blk('j-fast','cal','Gagner du temps','copier hier, repas habituels',html(),false);
      const hs=[...root.querySelectorAll('.sech')].find(x=>/Mes repas/.test(x.textContent));
      const tb=TPLBK!==null?TPL[TPLBK]:null,old2=root.querySelector('.bkq');if(old2)old2.remove();
      const bq=(tb&&!DAY.pdj.length)?'<div class="sum bkq"><button type="button" class="pri" data-fast="tbkadd">＋ Mon petit-déj habituel<small>'+esc(tb.n)+' · '+kc(tb.items)+' kcal</small></button></div>':'';
      if(hs)hs.insertAdjacentHTML('beforebegin',bq+blkH);else root.insertAdjacentHTML('beforeend',bq+blkH);
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#day [data-fast="cpd"]');if(!b)return;
    const d=$('cpdd')&&$('cpdd').value,w=$('cpds')&&$('cpds').value,Y=(d&&LOGD[d])||null;if(!Y)return;
    const ks=w==='all'?SLOTS.map(x=>x[0]):[w];let n=0;
    ks.forEach(k=>(Y[k]||[]).forEach(en=>{DAY[k].push(cl(en));n++}));
    if(!n){if(window.toast)toast('Rien à copier pour ce choix.',true);return}
    saveDay();OPEN['j-fast']=true;renderDay();if(window.toast)toast('✓ '+n+' élément'+(n>1?'s':'')+' copié'+(n>1?'s':'')+' du '+fdate(d));
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#day [data-fast]');if(!b)return;
    const [a,x]=b.dataset.fast.split(':'),ok=m=>{if(window.toast)toast('✓ '+m)},ko=m=>{if(window.toast)toast(m,true)};
    if(a==='cpy'){const src=(LOGD[fxYest()]||{})[x]||[];if(!src.length)return ko('Rien d\'enregistré hier pour ce repas.');
      if(DAY[x].length&&!gd(b,'Ce repas contient déjà des aliments. Appuie encore pour ajouter ceux d\'hier.'))return;
      src.forEach(en=>DAY[x].push(cl(en)));saveDay();renderDay();return ok('Repas d\'hier copié ('+SN(x).toLowerCase()+')')}
    if(a==='tsave'){const sl=$('tps').value,nm=($('tpn').value||'').trim();if(!DAY[sl].length)return ko('Ce repas est vide aujourd\'hui. Ajoute d\'abord des aliments.');if(!nm)return ko('Donne un nom au modèle.');
      TPL.push({n:nm,sl:sl,items:cl(DAY[sl])});lsw('cp-tpl',TPL);OPEN['j-fast']=true;lsw('cp-open',OPEN);renderDay();return ok('Repas habituel créé : '+nm)}
    if(a==='tadd'){const t=TPL[+x];if(!t)return;t.items.forEach(en=>DAY[t.sl].push(cl(en)));saveDay();renderDay();return ok(t.n+' ajouté à '+SN(t.sl).toLowerCase())}
    if(a==='tbk'){TPLBK=(TPLBK===+x)?null:+x;lsw('cp-tplbk',TPLBK);OPEN['j-fast']=true;lsw('cp-open',OPEN);renderDay();return ok(TPLBK===null?'Petit-déj automatique retiré':'Petit-déj de tous les jours : '+TPL[TPLBK].n)}
    if(a==='tbkadd'){const t=TPLBK!==null?TPL[TPLBK]:null;if(!t)return;t.items.forEach(en=>DAY[t.sl].push(cl(en)));saveDay();renderDay();return ok(t.n+' ajouté au petit-déjeuner')}
    if(a==='tdel'){if(!gd(b,'Appuie encore pour supprimer ce repas habituel.'))return;if(TPLBK===+x)TPLBK=null;else if(TPLBK>+x)TPLBK--;lsw('cp-tplbk',TPLBK);TPL.splice(+x,1);lsw('cp-tpl',TPL);renderDay();return ok('Repas habituel supprimé')}
  });
})();

/* ===== v173 : eau + bilan de la semaine ===== */
let WAT=ls('cp-water',{}),WGOAL=+ls('cp-watergoal',2500)||2500;
if(typeof WAT!=='object'||Array.isArray(WAT))WAT={};
(function(){
  const saveW=()=>{lsw('cp-water',WAT);lsw('cp-watergoal',WGOAL)};
  const L=ml=>(Math.round(ml/100)/10).toString().replace('.',',');
  function wHtml(){
    const td=today(),v=WAT[td]||0,pc=Math.min(100,Math.round(v*100/WGOAL));
    return '<div class="wat"><div class="watb"><b>'+L(v)+' L</b> <span>sur '+L(WGOAL)+' L</span></div><div class="watp"><i style="width:'+pc+'%"></i></div><div class="fastr" style="margin-top:10px"><button type="button" data-wat="250">+ 1 verre (250 ml)</button><button type="button" data-wat="500">+ 500 ml</button><button type="button" data-wat="-250">− 250 ml</button></div><div class="g2 fm" style="margin-top:10px"><label>Objectif (litres)<input id="watg" inputmode="decimal" value="'+L(WGOAL)+'"></label><button type="button" data-wat="goal" style="align-self:end">Valider l\'objectif</button></div></div>';
  }
  const rd=renderDay;
  renderDay=function(){
    const r=rd.apply(this,arguments);
    try{
      const root=$('day');if(!root)return r;
      SIC.drop=SIC.drop||'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z';
      const o=root.querySelector('[data-k="j-wat"]');if(o)o.remove();
      const v=WAT[today()]||0;
      const b=blk('j-wat','drop','Eau',L(v)+' / '+L(WGOAL)+' L',wHtml(),true);
      const hs=[...root.querySelectorAll('.sech')].find(x=>/Mes repas/.test(x.textContent));
      if(hs)hs.insertAdjacentHTML('beforebegin',b);else root.insertAdjacentHTML('beforeend',b);
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#day [data-wat]');if(!b)return;
    const a=b.dataset.wat,td=today();
    if(a==='goal'){const g=Math.round(pnum($('watg').value)*1000);if(!(g>=500&&g<=8000)){if(window.toast)toast('Objectif entre 0,5 et 8 litres.',true);return}WGOAL=g;saveW();renderDay();if(window.toast)toast('✓ Objectif d\'eau : '+L(g)+' L');return}
    const d=+a;WAT[td]=Math.max(0,(WAT[td]||0)+d);if(!WAT[td])delete WAT[td];saveW();renderDay();
  });
  /* bilan de la semaine dans Historique */
  const rh=renderHist;
  renderHist=function(){
    const r=rh.apply(this,arguments);
    try{
      const T=Object.assign({},targets(),{k:wkWin().tk,p:wkWin().tp}),td=today(),W=wkWin(),days=W.days;
      const ld=days.filter(d=>LOG[d]&&LOG[d].k>0),n=ld.length;
      const L2=[];
      if(n){
        const ak=Math.round(ld.reduce((t,d)=>t+LOG[d].k,0)/n),ap=Math.round(ld.reduce((t,d)=>t+LOG[d].p,0)/n),pd=ld.filter(d=>LOG[d].p>=T.p*0.95).length;
        L2.push(['Calories','moyenne '+fmtN(ak)+' kcal par jour, palier '+T.k+' ('+(ak-T.k>0?'+':'')+fmtN(ak-T.k)+')']);
        L2.push(['Protéines',pd+' jour'+(pd>1?'s':'')+' sur '+n+' à '+Math.round(T.p*0.95)+' g ou plus, moyenne '+ap+' g']);
      }else L2.push(['Repas','pas encore de journée enregistrée cette semaine']);
      const ws=WT.filter(x=>!x.s&&x.w&&W.all.includes(x.d)).sort((a,b)=>a.d<b.d?-1:1);
      if(ws.length>=2){const dl=ws[ws.length-1].w-ws[0].w;L2.push(['Poids',(dl>0?'+':'')+num(dl,1)+' kg ('+num(ws[0].w,1)+' → '+num(ws[ws.length-1].w,1)+')'])}
      else L2.push(['Poids','pas assez de pesées pour comparer']);
      const st=days.map(d=>(ACT[d]||{}).st||0).filter(x=>x>0);
      if(st.length)L2.push(['Pas','moyenne '+fmtN(Math.round(st.reduce((a,b)=>a+b,0)/st.length))+' par jour']);
      const ns=days.reduce((t,d)=>t+(((ACT[d]||{}).ses)||[]).length,0);
      L2.push(['Séances',ns+' sur la semaine']);
      const wd=days.map(d=>WAT[d]||0).filter(x=>x>0);
      if(wd.length)L2.push(['Eau','moyenne '+L(Math.round(wd.reduce((a,b)=>a+b,0)/wd.length))+' L par jour']);
      const ok=n>=4&&ld.filter(d=>LOG[d].p>=T.p*0.95).length>=Math.ceil(n*0.7);
      const verdict=n<4?'':ok?'Bon rythme : tes protéines sont tenues la plupart des jours.':'À surveiller : les protéines sont atteintes moins de 7 jours sur 10.';
      const h=blk('h-week','chart','Bilan de la semaine',W.last?'semaine dernière':'depuis lundi',(verdict?'<p class="wkv-sum">'+verdict+'</p>':'')+wkVisual(W),true);
      const hc=document.querySelector('#history [data-k="h-ctl"]');
      if(hc)hc.insertAdjacentHTML('beforebegin',h);
    }catch(e){}
    return r};
})();

/* ===== v175 : petit-déj habituel sur toute la semaine ===== */
(function(){
  let armed=false;
  const kcT=t=>{let k=0;try{t.items.forEach(en=>k+=ent(en).k)}catch(e){}return Math.round(k)};
  const need=()=>{try{loadWeek()}catch(e){}return WEEK.map((d,i)=>d.some(e=>wsl(e)==='pdj')?-1:i).filter(i=>i>=0)};
  const rw=renderWeek;
  renderWeek=function(){
    const r=rw.apply(this,arguments);
    try{
      const root=$('week');if(!root)return r;
      const o=root.querySelector('.wbk');if(o)o.remove();
      const t=(typeof TPLBK==='number'&&TPL[TPLBK])?TPL[TPLBK]:null;if(!t||t.sl!=='pdj')return r;
      const n=need().length;if(!n)return r;
      const html='<div class="sum wbk"><button type="button" class="pri" data-wbk="1" style="width:100%;text-align:left;min-height:56px">'+(armed?'Appuie encore pour confirmer':'＋ Petit-déj habituel sur '+n+' jour'+(n>1?'s':''))+'<small style="display:block;font-weight:500">'+esc(t.n)+' · '+kcT(t)+' kcal · seulement les jours sans petit-déj</small></button></div>';
      const tabs=root.querySelector('.wtabs');
      if(tabs)tabs.insertAdjacentHTML('afterend',html);else root.insertAdjacentHTML('beforeend',html);
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#week [data-wbk]');if(!b)return;
    const t=(typeof TPLBK==='number'&&TPL[TPLBK])?TPL[TPLBK]:null;if(!t)return;
    if(!armed){armed=true;renderWeek();setTimeout(()=>{if(armed){armed=false;try{renderWeek()}catch(x){}}},5000);return}
    armed=false;const days=need();
    days.forEach(i=>t.items.forEach(en=>{const c=JSON.parse(JSON.stringify(en));c.sl='pdj';WEEK[i].push(c)}));
    saveWeek();renderWeek();
    if(window.toast)toast('✓ Petit-déj ajouté sur '+days.length+' jour'+(days.length>1?'s':''));
  });
})();

/* ===== v181 : modifier n'importe quel repas (Journée et Semaine) ===== */
function medUI(kind,a,j,e){
  const key=kind+':'+a+':'+j,open=state.med===key,custom=e.x!==undefined;
  let h='<button type="button" class="adjb" data-med="'+key+'">'+(open?'Fermer':'✎ Modifier les valeurs')+'</button>';
  if(open){
    const x=ent(e),f=v=>String(Math.round((v||0)*100)/100).replace('.',',');
    const I=(id,l,v)=>'<label>'+l+'<input id="'+id+'" inputmode="decimal" value="'+f(v)+'"></label>';
    h+='<div class="adjp"><p class="note" style="margin:0 0 6px">Change les valeurs du repas entier'+(e.q&&e.q!==1?' (×'+String(e.q).replace('.',',')+' déjà compté)':'')+', comme dans FatSecret (avec une virgule : 23,8).</p>'
      +'<div class="g2 fm">'+(custom?'<label style="grid-column:1/-1">Nom<input id="medn" type="text" value="'+esc(e.x)+'"></label>':'')+I('medk','kcal',x.k)+I('medp','Protéines (g)',x.p)+I('medg','Glucides (g)',x.g)+I('medl','Lipides (g)',x.l)+I('medf','Fibres (g)',x.f)+'</div>'
      +'<div class="adja"><button type="button" class="adjok" data-medok="'+key+'">Valider les valeurs</button>'+(!custom&&e.o?'<button type="button" class="adjrs" data-medrs="'+key+'">Recette d\'origine</button>':'')+'</div></div>';
  }
  return h;
}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#day [data-med],#day [data-medok],#day [data-medrs],#week [data-med],#week [data-medok],#week [data-medrs]');if(!b)return;
  e.preventDefault();
  const ko=m=>{if(window.toast)toast(m,true)};
  const redraw=key=>{if(key[0]==='d'){saveDay();renderDay()}else{saveWeek();renderWeek()}};
  if(b.dataset.med!==undefined){state.med=state.med===b.dataset.med?null:b.dataset.med;if(b.dataset.med[0]==='d')renderDay();else renderWeek();return}
  const key=b.dataset.medok||b.dataset.medrs,en=adjEntry(key);if(!en)return;
  if(b.dataset.medrs){delete en.o;state.med=null;redraw(key);if(window.toast)toast('✓ Valeurs de la recette remises');return}
  const n=id=>pnum(($(id)||{}).value),k=n('medk'),p=n('medp'),g=n('medg'),l=n('medl'),f=n('medf');
  if(!(k>0&&k<=6000))return ko('Calories incorrectes (entre 1 et 6000).');
  if([p,g,l,f].some(v=>v<0||v>600))return ko('Une valeur de macros est incorrecte.');
  const q=en.q||1;
  if(en.x!==undefined){
    const nm=(($('medn')||{}).value||'').trim();if(!nm)return ko('Donne un nom au repas.');
    ['s','a','e'].forEach(c=>{if(en[c]!==undefined)en[c]=en[c]*q});
    en.x=nm;en.k=k;en.p=p;en.g=g;en.l=l;en.f=f;en.q=1;
  }else{
    en.o={k:k/q,p:p/q,g:g/q,l:l/q,f:f/q};
  }
  state.med=null;redraw(key);
  if(window.toast)toast('✓ Repas modifié : '+Math.round(k)+' kcal');
});

/* ===== v183 : « Ma liste » en menu déroulant + copier ma liste ===== */
/* valeur douteuse : kcal qui ne collent pas avec les macros (4/4/9, fibres ~2) */
function mchk(f){try{const k=+f.k||0,p=+f.p||0,g=+f.g||0,l=+f.l||0,fi=+f.f||0;if(f.per!==100||k<=0)return '';
  const c=4*p+4*g+9*l,lo=c-2*fi-8,hi=c+8;
  if(p+g+l>100.5)return 'Protéines + glucides + lipides dépassent 100 g pour 100 g.';
  if(k>hi*1.25+20)return 'Les kcal ('+Math.round(k)+') sont plus hautes que ce que donnent les macros (≈ '+Math.round(c)+').';
  if(k<lo*0.75-20)return 'Les kcal ('+Math.round(k)+') sont plus basses que ce que donnent les macros (≈ '+Math.round(c)+').';
  return ''}catch(e){return ''}}
let MOPEN={},MGOPEN={};
myList=function(){
  const q=nrm(state.mq||'');
  const L=FOODS.map((f,i)=>[f,i]).filter(x=>!q||nrm(x[0].n).includes(q));
  if(!L.length)return '<p class="note">'+(FOODS.length?'Aucun résultat.':'Aucun aliment enregistré pour le moment. Ajoutes-en un ci-dessus, ou coche « Enregistrer dans ma liste » dans la saisie libre de la Journée.')+'</p>';
  const one=q&&L.length===1;
  const row=([f,i])=>{
    if(state.delc==='m'+i)return '<div class="fv cf"><div>Supprimer « '+esc(f.n)+' » ?</div><button type="button" data-mact="delno">Non</button><button type="button" class="yes" data-mact="delok:'+i+'">Oui</button></div>';
    const o=!!MOPEN[i]||one,un=f.per===100?'pour 100 '+(f.un||'g'):'pour la portion';
    let h='<div class="mdi'+(o?' open':'')+'"><button type="button" class="mdh" data-mopen="'+i+'" aria-expanded="'+o+'"><span class="mdn"><b>'+esc(f.n)+'</b><small>'+Math.round(f.k)+' kcal · P '+num(f.p,1)+' · F '+num(f.f,1)+(f.nf?' ?':'')+' · '+un+(mchk(f)?' · <em class="vchk">⚠ à vérifier</em>':'')+'</small></span><i class="mdc" aria-hidden="true">'+(o?'▴':'▾')+'</i></button>';
    if(o)h+='<div class="mdb"><div class="fdm"><div class="k"><b>'+Math.round(f.k)+'</b><span>kcal</span></div><div><b>'+num(f.p,1)+'</b><span>Prot</span></div><div><b>'+num(f.g,1)+'</b><span>Gluc</span></div><div><b>'+num(f.l,1)+'</b><span>Lip</span></div><div><b>'+num(f.f,1)+'</b><span>Fibres'+(f.nf?' ?':'')+'</span></div></div>'+(f.nf?'<small class="nfx">Fibres non renseignées : à compléter avec l\'emballage (✎).</small>':'')+(mchk(f)?'<small class="nfx">'+mchk(f)+' Vérifie les chiffres avec l\'emballage (✎).</small>':'')+'<label class="mdmv">Ranger dans<select data-mgset="'+i+'"><option value=""'+(f.gp?'':' selected')+'>Automatique</option>'+MG_ORDER.map(k=>[k,MG_N[k]]).map(g=>'<option value="'+g[0]+'"'+(f.gp===g[0]?' selected':'')+'>'+g[1]+'</option>').join('')+'</select></label>'+'<div class="mda"><button type="button" data-mact="edit:'+i+'">✎ Modifier</button><button type="button" data-mact="del:'+i+'">✕ Supprimer</button></div></div>';
    return h+'</div>'};
const grp=mgKey;
  const names=MG_N;
  const order=['vp','lt','fe','lg','pw','sc','gr','ot'],by={};
  L.forEach(x=>{(by[grp(x[0])]=by[grp(x[0])]||[]).push(x)});
  return '<div class="fav2 mdd mgs">'+order.filter(k=>by[k]).map(k=>{
    const o=!!MGOPEN[k]||!!q;
    return '<div class="mgrp'+(o?' open':'')+'"><button type="button" class="mgh" data-mgrp="'+k+'" aria-expanded="'+o+'"><span class="mdn"><b>'+names[k]+'</b><small>'+by[k].length+' aliment'+(by[k].length>1?'s':'')+'</small></span><i class="mdc" aria-hidden="true">'+(o?'▴':'▾')+'</i></button>'+(o?'<div class="mgb">'+by[k].map(row).join('')+'</div>':'')+'</div>'}).join('')+'</div>';
};
(function(){
  const rm=renderMy;
  renderMy=function(){
    const r=rm.apply(this,arguments);
    try{
      const s=document.getElementById('msr');
      if(s&&!document.getElementById('mexpb')){
        s.insertAdjacentHTML('beforebegin','<div class="mtools"><button type="button" id="mexpb" data-mexp="1">Copier ma liste (texte)</button><button type="button" data-mall="1">Tout ouvrir</button><button type="button" data-mall="0">Tout fermer</button></div><textarea id="mexp" readonly rows="6" hidden style="width:100%;box-sizing:border-box;font:inherit;font-size:13px;margin:0 0 8px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)"></textarea>');
      }
    }catch(e){}
    return r};
  const f2=v=>String(Math.round((v||0)*100)/100).replace('.',',');
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#myfoods [data-mopen],#myfoods [data-mgrp],#myfoods [data-mexp],#myfoods [data-mall]');if(!b)return;
    e.preventDefault();
    if(b.dataset.mgrp!==undefined){const k=b.dataset.mgrp;if(MGOPEN[k])delete MGOPEN[k];else MGOPEN[k]=1;$('mlist').innerHTML=myList();return}
    if(b.dataset.mopen!==undefined){const i=b.dataset.mopen;if(MOPEN[i])delete MOPEN[i];else MOPEN[i]=1;$('mlist').innerHTML=myList();return}
    if(b.dataset.mall!==undefined){MOPEN={};MGOPEN={};if(b.dataset.mall==='1'){FOODS.forEach((x,i)=>MOPEN[i]=1);['vp','lt','fe','lg','pw','sc','gr','ot'].forEach(k=>MGOPEN[k]=1)}$('mlist').innerHTML=myList();return}
    const per=FOODS.filter(f=>f.per===100),por=FOODS.filter(f=>f.per!==100);
    let t=per.map(f=>[f.n,Math.round(f.k*10)/10,f2(f.p),f2(f.g),f2(f.l),f.nf?'':f2(f.f)].join(' ; ').replace(/ ; (\d+),?(\d*) ; /,(m,a,c)=>m)+(f.un==='ml'?' ; ml':'')).join('\n');
    t=per.map(f=>[f.n,f2(f.k),f2(f.p),f2(f.g),f2(f.l),f.nf?'':f2(f.f)].join(' ; ')+(f.un==='ml'?' ; ml':'')).join('\n');
    if(por.length)t+=(t?'\n':'')+'# Valeurs par portion (pas pour 100 g) :\n'+por.map(f=>'# '+[f.n,f2(f.k),f2(f.p),f2(f.g),f2(f.l),f2(f.f)].join(' ; ')).join('\n');
    const ta=$('mexp');if(!ta)return;ta.value=t||'(liste vide)';ta.hidden=false;ta.focus();ta.select();
    const done=ok=>{if(window.toast)toast(ok?'✓ Liste copiée ('+FOODS.length+' aliments)':'Texte sélectionné : copie-le à la main.',!ok)};
    try{navigator.clipboard.writeText(t).then(()=>done(true),()=>done(false))}catch(x){done(false)}
  });
})();

/* ===== v185 : options de chaque repas repliées derrière un petit « + » ===== */
function entOpen(key){return state.eo===key||state.mv===key||state.med===key||!!(state.adj&&state.adj.key===key)}
function entBtn(key){const o=entOpen(key);return '<button type="button" class="ex eob" data-eo="'+key+'" aria-expanded="'+o+'" aria-label="'+(o?'Masquer les options':'Afficher les options')+'">'+(o?'−':'＋')+'</button>'}
document.addEventListener('click',e=>{
  const x=e.target.closest&&e.target.closest('#day [data-dx],#week [data-wx]');if(x){state.eo=null;return}
},true);
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#day [data-eo],#week [data-eo]');if(!b)return;
  e.preventDefault();const k=b.dataset.eo;
  if(entOpen(k)){state.eo=null;if(state.mv===k)state.mv=null;if(state.med===k)state.med=null;if(state.adj&&state.adj.key===k)state.adj=null}
  else{state.eo=k}
  if(k[0]==='d')renderDay();else renderWeek();
});

/* ===== v186 : chaque repas (petit-déj, déjeuner…) se déplie d'un appui ===== */
let SLOTOPEN=ls('cp-slotopen',{});if(!SLOTOPEN||typeof SLOTOPEN!=='object'||Array.isArray(SLOTOPEN))SLOTOPEN={};
function slotFold(kind,rootId){
  const root=$(rootId);if(!root)return;
  root.querySelectorAll('.slot').forEach(sl=>{
    const sh=sl.querySelector(':scope > .sh');if(!sh||sl.querySelector(':scope > .slb'))return;
    const ic=sh.querySelector('i.sic');const m=ic&&/s-(\w+)/.exec(ic.className);if(!m)return;
    const sk=m[1],key=kind+':'+sk;
    const auto=kind==='d'?(state.pick===sk||state.free===sk||state.meal===sk):(state.wpick===sk||state.wfree===sk||state.wmeal===sk);
    const open=!!SLOTOPEN[key]||auto;
    const body=document.createElement('div');body.className='slb';
    [...sl.children].forEach(c=>{if(c!==sh)body.appendChild(c)});
    sl.appendChild(body);body.hidden=!open;
    const n=body.querySelectorAll('.ent2').length;
    const sm=sh.querySelector('.sht small');if(sm&&n)sm.textContent+=' · '+n+' élément'+(n>1?'s':'');
    sh.setAttribute('role','button');sh.setAttribute('tabindex','0');sh.setAttribute('aria-expanded',String(open));sh.dataset.slt=key;
    sh.insertAdjacentHTML('beforeend','<i class="slc" aria-hidden="true">'+(open?'▴':'▾')+'</i>');
    sl.classList.toggle('slopen',open);
  });
}
(function(){
  const rd=renderDay;renderDay=function(){const r=rd.apply(this,arguments);try{slotFold('d','day')}catch(e){}return r};
  const rw=renderWeek;renderWeek=function(){const r=rw.apply(this,arguments);try{slotFold('w','week')}catch(e){}return r};
  const tog=e=>{
    const sh=e.target.closest&&e.target.closest('#day .slot > .sh,#week .slot > .sh');if(!sh)return;
    if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();const k=sh.dataset.slt;if(!k)return;
    if(SLOTOPEN[k])delete SLOTOPEN[k];else SLOTOPEN[k]=1;
    lsw('cp-slotopen',SLOTOPEN);
    if(k[0]==='d')renderDay();else renderWeek();
  };
  document.addEventListener('click',tog);document.addEventListener('keydown',tog);
})();

/* ===== v188 : « Mes marques » garde tes choix par recette, et suit tes changements de produit ===== */
let MCS=ls('cp-mcsel',{});if(!MCS||typeof MCS!=='object'||Array.isArray(MCS))MCS={};
function mcSelKey(sel){if(!sel)return '';const [t,i]=sel.split(':');if(t==='m'){const f=FOODS[+i];return f?'m|'+f.n:''}const b=F100[+i];return b?'b|'+b[0]:''}
function mcSelResolve(k){if(k==='')return '';const [t,...rest]=k.split('|'),n=rest.join('|');
  if(t==='m'){const i=FOODS.findIndex(f=>f.per===100&&f.n===n);return i>=0?'m:'+i:null}
  if(t==='b'){const i=F100.findIndex(f=>f[0]===n);return i>=0?'b:'+i:null}return null}
(function(){
  const mp=mcParse;
  mcParse=function(r){const rows=mp(r),sv=MCS[r.i];
    if(sv)rows.forEach(w=>{const s=sv[w.t];if(!s)return;const rs=mcSelResolve(s.n);if(rs!==null)w.sel=rs;if(s.g>0)w.g=s.g});
    return rows};
  function recalcAll(){
    let ch=false;
    Object.keys(MCS).forEach(id=>{const r=R.find(x=>String(x.i)===String(id));if(!r)return;
      if(MCS[id]&&MCS[id].__d)return;
      const T=mcTot(mcParse(r));if(!(T[0]>0))return;
      const m={k:Math.round(T[0]),p:Math.round(T[1]*10)/10,g:Math.round(T[2]*10)/10,l:Math.round(T[3]*10)/10,f:Math.round(T[4]*10)/10};
      MAC[r.i]=m;Object.assign(r,m);ch=true});
    if(ch)lsw('cp-mac',MAC)}
  const sf=saveFoods;
  saveFoods=function(){const r=sf.apply(this,arguments);try{recalcAll()}catch(e){}return r};
  document.addEventListener('click',e=>{
    const ok=e.target.closest&&e.target.closest('[data-mcok]');
    if(ok&&state.mcrows){const i=ok.dataset.mcok,o={};state.mcrows.rows.forEach(w=>{o[w.t]={n:mcSelKey(w.sel),g:w.g}});MCS[i]=o;lsw('cp-mcsel',MCS);return}
    const rs=e.target.closest&&e.target.closest('[data-mreset]');
    if(rs&&MCS[rs.dataset.mreset]){delete MCS[rs.dataset.mreset];lsw('cp-mcsel',MCS)}
  },true);
  setTimeout(()=>{try{recalcAll();if(typeof render==='function'&&state.view==='rec')render()}catch(e){}},0);
})();

/* ===== v189 : « Mes marques » — ajouter un ingrédient (huile, amandes…) à une recette ===== */
(function(){
  const mp=mcParse;
  mcParse=function(r){const rows=mp(r),sv=MCS[r.i];
    if(sv)Object.keys(sv).forEach(k=>{if(k.indexOf('＋ Ajout')!==0||rows.some(w=>w.t===k))return;const s=sv[k],rs=mcSelResolve(s.n);rows.push({t:k,g:s.g||0,sel:rs===null?'':rs,x:1})});
    return rows};
  const mr=mcRow;
  mcRow=function(w,k){let h=mr(w,k);if(w.u&&!(w.g>0))h=h.replace('IGNORÉ','À COMPLÉTER');if(w.x){const i=h.lastIndexOf('</div>');h=h.slice(0,i)+'<button type="button" class="gbtn mcrm" data-mcrm="'+k+'">Retirer cet ingrédient</button>'+h.slice(i)}return h};
  const mpn=mcPanel;
  mcPanel=function(r){let h=mpn(r);return h.replace('<div class="mct">','<button type="button" class="gbtn mcadd" data-mcadd="'+r.i+'">＋ Ajouter un ingrédient (huile, amandes…)</button><div class="mct">')};
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('[data-mcadd]'),d=e.target.closest&&e.target.closest('[data-mcrm]');
    if(!a&&!d)return;if(!state.mcrows)return;
    const rows=state.mcrows.rows;
    if(a){let n=1;while(rows.some(w=>w.t==='＋ Ajout '+n))n++;const bi=F100.findIndex(f=>f[0]==="Huile d'olive");rows.push({t:'＋ Ajout '+n,g:5,sel:bi>=0?'b:'+bi:'',x:1})}
    else rows.splice(+d.dataset.mcrm,1);
    e.stopPropagation();render()
  },true);
})();

/* ===== v190 : ajouter un ingrédient directement dans un repas (Journée et Semaine) ===== */
(function(){
  const mu=medUI;
  medUI=function(kind,a,j,e){
    let h=mu(kind,a,j,e);const key=kind+':'+a+':'+j;
    if(state.med===key){
      h+='<div class="adjp medadd"><p class="note" style="margin:0 0 6px"><b>Ajouter un ingrédient à ce repas</b> (huile, amandes…) : ses calories et macros s\'ajoutent au repas.</p>'
        +'<button type="button" class="mcpk" data-mcpk="med" style="width:100%" aria-label="Ingrédient"><span>— choisir un aliment —</span><i aria-hidden="true">▾</i></button><select class="mcsel" hidden id="medis" aria-label="Ingrédient">'+mcOpts('').replace('— ignorer —','— choisir un aliment —')+'</select>'
        +'<div class="mcl" style="margin-top:6px"><input id="medig" inputmode="decimal" placeholder="Grammes" aria-label="Grammes"><span>g</span></div>'
        +'<div class="adja"><button type="button" class="adjok" data-medadd="'+key+'">Ajouter au repas</button></div>'+(e.x===undefined?'<button type="button" class="adjb" data-medmq="'+e.r+'">⚖ Mes marques : changer les produits de cette recette</button>':'')+'</div>';
    }
    return h};
  document.addEventListener('click',e=>{
    const mq=e.target.closest&&e.target.closest('[data-medmq]');if(mq){e.preventDefault();e.stopPropagation();const r=R.find(x=>x.i===+mq.dataset.medmq);if(!r)return;state.med=null;state.q=r.n;$('q').value=r.n;state.cat='tous';state.mcalc=r.i;state.mcrows=null;state.view='rec';$('more').hidden=true;renderChips();render();renderViews();window.scrollTo(0,0);return}
    const b=e.target.closest&&e.target.closest('[data-medadd]');if(!b)return;
    e.preventDefault();e.stopPropagation();
    const key=b.dataset.medadd,en=adjEntry(key),ko=m=>{if(window.toast)toast(m,true)};
    if(!en)return;
    const sel=($('medis')||{}).value,g=pnum(($('medig')||{}).value),v=mcVals(sel);
    if(!v)return ko('Choisis un aliment dans la liste.');
    if(!(g>0&&g<=2000))return ko('Indique les grammes (entre 1 et 2000).');
    const q=en.q||1,add=v.map(a=>a*g/100/q);
    if(en.x!==undefined){en.k+=add[0];en.p+=add[1];en.g+=add[2];en.l+=add[3];en.f+=add[4]}
    else{const r=R.find(r=>r.i===en.r),bs=en.o||r;en.o={k:bs.k+add[0],p:bs.p+add[1],g:bs.g+add[2],l:bs.l+add[3],f:bs.f+add[4]}}
    state.med=null;
    if(key[0]==='d'){saveDay();renderDay()}else{saveWeek();renderWeek()}
    if(window.toast)toast('✓ '+mcName(sel)+' '+num(g,0)+' g ajouté : +'+Math.round(v[0]*g/100)+' kcal');
  },true);
})();

/* ===== v194 : la recette affiche mes grammes ; « Garder pour la recette » depuis Ajuster les quantités ===== */
function mcShowLine(r,x){
  try{const sv=MCS&&MCS[r.i];if(!sv)return x;
    return String(x).split(/(\s\+\s)/).map(part=>{const q=sv[part.trim()];if(!q||!(q.g>0))return part;
      return part.replace(/(\d+(?:[.,]\d+)?)(\s*(?:g|ml)\b)/,(m0,n,u)=>String(Math.round(q.g*10)/10).replace('.',',')+u)}).join('')
  }catch(e){return x}
}
(function(){
  const au=adjUI;
  adjUI=function(kind,a,b,e){
    let h=au(kind,a,b,e);const key=kind+':'+a+':'+b;
    /* v273 : « Garder pour la recette » n'est plus dans « Ajuster » (risque de modifier la recette sans le vouloir) ; il reste dans Avancé > Mes marques */
    return h};
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('[data-adkeep]');if(!b)return;
    e.preventDefault();e.stopPropagation();
    const A=state.adj;if(!A||!A.r)return;const r=A.r,o={};
    A.rows.forEach(w=>{o[w.t]={n:mcSelKey(w.sel),g:w.g}});
    o.__d={n:'',g:0};MCS[r.i]=o;lsw('cp-mcsel',MCS);
    const m=adjMac(A);
    MAC[r.i]=m;Object.assign(r,m);lsw('cp-mac',MAC);
    if(window.toast)toast('✓ Recette mise à jour : '+m.k+' kcal');
  },true);
})();

/* ===== v195 : un repas ajusté ne disparait plus de la liste (le champ « sl » servait à deux choses) ===== */
(function(){
  function fix(en){if(en&&Array.isArray(en.sl)){en.ps=en.sl;delete en.sl;return 1}return 0}
  setTimeout(()=>{try{
    let ch=0,cd=0;
    Object.keys(WEEKS||{}).forEach(k=>(WEEKS[k]||[]).forEach(d=>(d||[]).forEach(en=>{ch+=fix(en)})));
    SLOTS.forEach(([k])=>(DAY[k]||[]).forEach(en=>{cd+=fix(en)}));
    if(ch){const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(d=>d.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}
    if(cd)rawSaveDay();
    if(ch||cd){if(state.view==='sem')renderWeek();if(state.view==='jr')renderDay()}
  }catch(e){}},0);
})();

/* ===== v197 : « Un aliment » ne reste plus blanc ; ma liste est réparée si une ligne est abîmée ===== */
function sanitizeFoods(){
  try{
    const src=Array.isArray(FOODS)?FOODS:[];let ch=!Array.isArray(FOODS);
    const out=src.filter(f=>{const ok=f&&typeof f==='object'&&!Array.isArray(f);if(!ok)ch=true;return ok}).map(f=>{
      if(typeof f.n!=='string'){f.n=f.n==null?'Sans nom':String(f.n);ch=true}
      ['k','p','g','l','f'].forEach(c=>{if(typeof f[c]!=='number'||!isFinite(f[c])){const v=parseFloat(String(f[c]).replace(',','.'));f[c]=isFinite(v)?v:0;ch=true}});
      if(f.per!==100&&f.per!==0){f.per=(f.per==100)?100:0;ch=true}
      return f});
    if(ch){FOODS=out;lsw('cp-foods',FOODS)}
  }catch(e){}
}
(function(){
  const rm=renderMy;
  renderMy=function(){
    sanitizeFoods();
    try{return rm.apply(this,arguments)}
    catch(err){
      try{$('myfoods').innerHTML='<h2>Ajouter</h2>'+addSeg('mes')+'<p class="note" style="color:#B42318"><b>Cette page n\'a pas pu s\'afficher.</b><br>Détail à me transmettre : '+esc(String(err&&err.message||err))+'</p>'}catch(e2){}
    }
  };
  setTimeout(sanitizeFoods,0);
})();

/* ===== v200 : les recettes au foie utilisent TON foie (Mes aliments) dès qu'il existe ===== */
function foieAuto(){
  try{
    R.filter(r=>/foie/i.test(r.n)).forEach(r=>{
      if(MAC[r.i]&&!MAC[r.i].__auto&&MCS[r.i])return;
      const rows=mcParse(r);
      if(!rows.some(w=>w.sel&&w.sel[0]==='m'&&/foie/i.test(mcName(w.sel))))return;
      const T=mcTot(rows);if(!(T[0]>0))return;
      if(MCS[r.i]&&MCS[r.i].__d)return;
      const m={k:Math.round(T[0]),p:Math.round(T[1]*10)/10,g:Math.round(T[2]*10)/10,l:Math.round(T[3]*10)/10,f:Math.round(T[4]*10)/10};
      if(MAC[r.i]&&!MAC[r.i].__auto)return;
      Object.assign(r,m);MAC[r.i]=Object.assign({__auto:1},m)})
  }catch(e){}
}
(function(){
  const sf=saveFoods;
  saveFoods=function(){const x=sf.apply(this,arguments);try{foieAuto();if(typeof render==='function'&&state.view==='rec')render()}catch(e){}return x};
  setTimeout(()=>{try{foieAuto();if(state.view==='rec')render()}catch(e){}},0);
})();

function courseData(){
  const tot={};
  R.filter(r=>SEL.has(r.i)).forEach(r=>{const m=PORT[r.i]||1;r.par.forEach(([id,q])=>{const t=tot[id]||(tot[id]={q:0,has:false,n:[]});if(!t.n.includes(r.n))t.n.push(r.n);if(q){t.q+=q*m;t.has=true}})});
  return tot;
}
function qtxt(id,t){return t.has?fmt(id,t.q,IT[id][4]):'au besoin'}
const scaleLine=(l,m)=>m===1?l:l.replace(/^(\d+) /,(x,n)=>num(n*m,1)+' ').replace(/(\d+(?:[.,]\d+)?)\s?(g|ml)\b/g,(x,n,u)=>num(parseFloat(n.replace(',','.'))*m,1)+' '+u).replace(/\b(\d+) œuf\b(?!s)/g,(x,n)=>n+(+n>1?' œufs':' œuf'));
function renderCourses(){
  const tot=courseData(),ids=Object.keys(tot),chosen=R.filter(r=>SEL.has(r.i));
  const byR=state.cmode!=='ray';
  if(state.cmode==='all'){renderAllList();return}
  let h='<h2>Liste de courses</h2>';
  if(!chosen.length){
    h+=modeBar()+'<div class="sum cempty"><b>Ta liste est vide</b><p>Ajoute des recettes : les quantités de tous les ingrédients s\'additionnent automatiquement, rangées par rayon.</p><div class="cebt"><button type="button" data-hgo="rec">Choisir des recettes</button><button type="button" data-hgo="sem">Planifier la semaine</button></div></div>';
  }else{
    h+=modeBar();
    if(byR){
      h+='<p class="note">Ingrédients exacts des '+chosen.length+' recette'+(chosen.length>1?'s':'')+' choisie'+(chosen.length>1?'s':'')+'. Le ×2, ×3… multiplie les quantités quand tu cuisines pour plusieurs jours.</p>';
      chosen.forEach(r=>{const m=PORT[r.i]||1;
        h+='<div class="grp"><div class="rh"><h3>'+esc(r.n)+'</h3><div class="stp"><button type="button" data-pq="'+r.i+':-1" aria-label="Moins">−</button><span>×'+m+'</span><button type="button" data-pq="'+r.i+':1" aria-label="Plus">+</button><button type="button" data-rm="'+r.i+'" aria-label="Retirer">✕</button></div></div><ul class="lst">'+r.ing.map((l,j)=>{const k='L'+r.i+'_'+j;return '<li class="'+(DONE.has(k)?'done':'')+'"><label><input type="checkbox" data-ck="'+k+'"'+(DONE.has(k)?' checked':'')+'><span class="nm"><b>'+esc(scaleLine(l,m))+'</b></span></label></li>'}).join('')+'</ul></div>';
      });
    }else{
      const total=ids.length,done=ids.filter(id=>DONE.has(id)).length;
      h+='<div class="sum"><div class="mh"><span>'+done+' / '+total+' articles dans le panier</span></div><div class="mb"><i style="width:'+(total?Math.round(done/total*100):0)+'%"></i></div></div>';
      h+='<div class="grp crec"><button type="button" class="crech" data-crec="1" aria-expanded="'+(!!state.crec)+'"><span><b>'+chosen.length+' recette'+(chosen.length>1?'s':'')+'</b><small>'+(state.crec?'Touche pour replier':'Quantités, retirer une recette')+'</small></span><em>'+(state.crec?'Replier':'Modifier')+'</em></button>'+(state.crec?'<div class="crs">':'<div class="crs" hidden>')+chosen.map(r=>'<div class="crow"><span>'+esc(r.n)+'</span><div class="stp"><button type="button" data-pq="'+r.i+':-1" aria-label="Moins">−</button><span>×'+(PORT[r.i]||1)+'</span><button type="button" data-pq="'+r.i+':1" aria-label="Plus">+</button><button type="button" data-rm="'+r.i+'" aria-label="Retirer">✕</button></div></div>').join('')+'</div></div>';
      GROUPS.forEach(g=>{
        const li=ids.filter(id=>IT[id][2]===g).sort((x,y)=>(DONE.has(x)-DONE.has(y))||IT[x][1].localeCompare(IT[y][1],'fr'));
        if(!li.length)return;
        h+='<div class="grp"><h3>'+g+'</h3><ul class="lst">'+li.map(id=>{const t=tot[id],it=IT[id];return '<li class="'+(DONE.has(id)?'done':'')+'"><label><input type="checkbox" data-ck="'+id+'"'+(DONE.has(id)?' checked':'')+'><span class="nm"><b>'+it[1]+'</b>'+(state.cinf&&state.cinf[id]?'<small class="for">'+t.n.map(esc).join(' · ')+'</small>':'')+'</span></label>'+(t.has?'<span class="qty">'+qtxt(id,t)+'</span>':'')+'<button type="button" class="inf" data-inf="'+esc(id)+'" aria-label="Voir les recettes">i</button></li>'}).join('')+'</ul></div>';
      });
    }
    if(byR){}else{h+='<div class="grp"><h3>Autres articles</h3><div class="xadd2"><input id="xn" type="text" placeholder="Ajouter un article (ex. lait)" aria-label="Ajouter un article"><button type="button" data-act="xadd">Ajouter</button></div>'+(XTRA.length?'<ul class="lst">'+XTRA.map((x,i)=>'<li class="'+(x.d?'done':'')+'"><label><input type="checkbox" data-xck="'+i+'"'+(x.d?' checked':'')+'><span class="nm"><b>'+esc(x.n)+'</b></span></label><button type="button" class="xrm" data-xrm="'+i+'" aria-label="Retirer">✕</button></li>').join('')+'</ul>':'')+'</div>'}
    h+='<div class="act"><button type="button" data-act="copy">Copier la liste</button><button type="button" data-act="uncheck">Tout décocher</button>'+(state.cconf?'<button type="button" data-act="crs2">Oui, tout vider</button><button type="button" data-act="crsno">Annuler</button>':'<button type="button" data-act="crsclear">Vider la liste</button>')+'</div>';
    if(state.ctx)h+='<textarea id="ctx" readonly rows="9" class="ctx">'+esc(state.ctx)+'</textarea>';
  }
  $('courses').innerHTML=h;
  if(state.ctx&&$('ctx')){$('ctx').focus();$('ctx').select()}
}
function courseText(){
  if(state.cmode!=='ray'){const o=['Liste de courses'];R.filter(r=>SEL.has(r.i)).forEach(r=>{const m=PORT[r.i]||1;o.push('','== '+r.n+(m>1?' (×'+m+')':'')+' ==');r.ing.forEach(l=>o.push('- '+scaleLine(l,m)))});return o.join('\n')}
  const tot=courseData();let out=['Liste de courses'];
  GROUPS.forEach(g=>{const li=Object.keys(tot).filter(id=>IT[id][2]===g&&!DONE.has(id)).sort((x,y)=>IT[x][1].localeCompare(IT[y][1],'fr'));if(!li.length)return;out.push('','== '+g+' ==');li.forEach(id=>out.push('- '+IT[id][1]+' : '+qtxt(id,tot[id])))});
  const xs=XTRA.filter(x=>!x.d);if(xs.length){out.push('','== Autres ==');xs.forEach(x=>out.push('- '+x.n))}
  return out.join('\n');
}
function renderFreq(){
  const cnt={};
  R.forEach(r=>{new Set(r.par.map(x=>x[0])).forEach(id=>{cnt[id]=(cnt[id]||0)+1})});
  const ids=Object.keys(cnt).filter(id=>id!=='epices').sort((a,b)=>cnt[b]-cnt[a]||IT[a][1].localeCompare(IT[b][1],'fr'));
  const mx=cnt[ids[0]];
  let h='<h2>Aliments les plus utilisés</h2><p class="note">Nombre de recettes (sur '+R.length+') où chaque aliment apparaît. Appuie sur un aliment pour voir les recettes qui l\'utilisent.</p><div class="fl">';
  h+=ids.map(id=>'<button type="button" class="frow" data-f="'+id+'"><span>'+IT[id][1]+'</span><span class="bar2"><i style="width:'+Math.round(cnt[id]/mx*100)+'%"></i></span><span class="n">'+cnt[id]+' recettes</span></button>').join('');
  h+='</div>';
  $('freq').innerHTML=h;
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#more,#views button'))$('more').hidden=true;
  const v=e.target.closest('#views button, #more button');
  if(v&&v.dataset.v){if(v.dataset.v==='more'){$('more').hidden=!$('more').hidden;renderViews();return}$('more').hidden=true;state.view=v.dataset.v;renderViews();window.scrollTo(0,0);return}
  const cb=e.target.closest('.cbtn');
  if(cb){const i=+cb.dataset.i;if(SEL.has(i))SEL.delete(i);else SEL.add(i);saveSel();const on=SEL.has(i);cb.classList.toggle('on',on);cb.textContent=on?'Dans ma liste de courses ✓':'+ Ajouter aux courses';renderViews();return}
  const rm=e.target.closest('[data-rm]');
  if(rm){SEL.delete(+rm.dataset.rm);delete PORT[+rm.dataset.rm];saveX();saveSel();renderViews();render();return}
  if(e.target.id==='clr'){SEL.clear();DONE.clear();saveSel();renderViews();render();return}
  const f=e.target.closest('[data-f]');
  if(f){state.q=IT[f.dataset.f][5];$('q').value=state.q;state.cat='tous';state.view='rec';renderChips();render();renderViews();window.scrollTo(0,0);return}
});
document.addEventListener('change',e=>{
  const c=e.target.closest('[data-ck]');
  if(c){const id=c.dataset.ck;if(c.checked)DONE.add(id);else DONE.delete(id);saveSel();renderCourses()}
});

/* ===== Ma journée ===== */
const SLOTS=[['pdj','Petit-déjeuner'],['dej','Déjeuner'],['col','Collation'],['din','Dîner']];
let DAY={pdj:[],dej:[],col:[],din:[]};
try{const d=JSON.parse(localStorage.getItem('cp-day')||'null');if(d)SLOTS.forEach(([k])=>{DAY[k]=(d[k]||[]).filter(e=>e.x!==undefined||R.some(r=>r.i===e.r))})}catch(e){}
const F100=[
["Blanc de poulet cru",110,23,0,1.5,0],["Blanc de dinde cru",105,24,0,1,0],["Steak haché 5 % cru",125,21,0,5,0],["Bœuf haché 5 % cru",130,21,0,5,0],["Saumon cru",200,20,0,13,0],["Cabillaud cru",80,18,0,.7,0],["Thon au naturel égoutté",110,25,0,1,0],["Crevettes cuites",100,21,0,1.5,0],["Jambon de dinde",105,18,1.5,2.5,0],
["Œuf entier",145,12.5,1,10,0],["Blanc d'œuf",50,11,.7,.2,0],["Skyr nature",60,11,4,.2,0],["Fromage blanc 0 %",46,8,4,.2,0],["Mozzarella allégée",160,18,1,9,0],["Emmental râpé",380,28,0,29,0],["Lait demi-écrémé",46,3.2,4.8,1.6,0,"ml"],["Lait écrémé",34,3.4,5,.1,0,"ml"],["Lait d'amande non sucré",15,.6,.1,1.2,.2,"ml"],["Boisson soja nature",40,3.3,2.5,1.8,.6,"ml"],["Jus d'orange",45,.7,10,.2,.2,"ml"],["Coca zéro / eau aromatisée",1,0,0,0,0,"ml"],["Whey (poudre)",380,78,6,6,0],
["Riz cru",355,7,78,.8,1.3],["Pâtes crues",355,12.5,71,1.5,3],["Pâtes complètes crues",340,13,64,2.5,8],["Pomme de terre crue",77,2,17,.1,2],["Patate douce crue",86,1.6,20,.1,3],["Flocons d'avoine",370,13,60,7,10],["Pain de mie complet",250,10,43,4,6],["Pain complet",250,9,45,2,7],
["Lentilles corail crues",340,25,50,1.5,11],["Lentilles cuites (conserve égouttée)",115,9,20,.4,8],["Pois chiches (conserve égouttés)",120,8,17,2.5,6],["Haricots rouges (conserve égouttés)",100,7,15,.5,6],
["Haricots verts crus",31,1.8,5,.2,3],["Brocoli cru",34,2.8,4,.4,2.6],["Carotte crue",41,.9,8,.2,2.8],["Courgette crue",17,1.2,2,.3,1],["Tomate",18,.9,3,.2,1.2],["Poivron",30,1,5,.3,2],["Épinards crus",23,2.9,1,.4,2.2],["Oignon",40,1.1,8,.1,1.7],
["Banane",90,1,20,.3,2],["Pomme",52,.3,12,.2,2.4],["Fruits rouges",45,1,8,.3,3],["Huile d'olive",900,0,0,100,0],["Beurre de cacahuète",600,25,12,50,6],["Amandes",600,21,6,52,12],["Chocolat noir 70 %",570,8,35,42,11],
["Petits pois surgelés",80,5,12,.4,5],["Pulpe de tomates",24,1.3,4,.2,1.5],["Wrap complet",290,9,48,6,6],["Grana Padano",400,33,0,29,0],["Chapelure",370,12,72,2,4],["Farine complète",340,12,64,2,10],["Miel",310,.3,76,0,0],["Maïs égoutté (conserve)",80,2.5,14,1.2,2.5],["Salade verte",15,1.3,2,.2,1.5],["Poireau cru",30,1.8,4,.3,2.5],["Framboises",45,1.2,5,.5,6.5],["Haricots blancs (conserve égouttés)",95,6.5,14,.5,5.5],["Lait demi-écrémé (g)",46,3.2,4.8,1.6,0],["Cacao maigre en poudre",350,22,12,11,28],
["Levure chimique",53,0,28,0,0],["Moutarde",66,4,5,4,3],["Semoule complète crue",350,12,69,1.5,6],["Jus de citron",22,.4,7,.2,.3],["Concombre",12,.6,1.8,.1,.5],["Chou-fleur cru",25,2,3,.3,2.5],["Chou cru (rouge, vert, blanc)",28,1.5,4.5,.2,2.5],["Choux de Bruxelles crus",43,3.5,5,.5,3.8],["Aubergine crue",24,1,3,.2,3],["Sardines au naturel égouttées",165,23,0,8,0],["Maquereau cru",200,19,0,14,0],["Rumsteck cru",125,21,0,4.5,0],["Bavette crue",140,21,0,6,0],["Veau cru",110,21,0,2.5,0],["Filet mignon de porc cru",110,21,0,3,0],["Feuilles de lasagne complètes sèches",340,13,63,2,8],["Curry en poudre",325,14,56,14,33],["Sauce soja",55,8,5,0,1],["Eau",0,0,0,0,0],
["Foie de lapin cru",127,19,4.2,3.4,0],["Foie de veau cru",135,20,3,4,0],["Foie de bœuf cru",135,20.4,3.9,3.6,0],
["Fromage à raclette",330,22,0.5,26,0],["Reblochon",330,20,0.5,27,0],["Lardons de dinde fumés",110,20,1,3,0],["Viande des Grisons",150,32,0.5,2.5,0],["Camembert",300,20,.5,24,0],["Brie",330,20,.5,27,0],["Fromage de chèvre frais",210,14,3,16,0],["Feta",260,14,1,21,0],["Comté",410,27,0,33,0],["Gouda",355,25,2,27,0],["Parmesan",400,35,0,28,0],["Mozzarella classique",250,18,1,19,0],["Cottage cheese",100,11,3,4.5,0],["Fromage frais ail et fines herbes",410,6,3,41,0],["Fromage fondu (type Vache qui rit)",235,9,5.5,20,0],["Blanc de poulet cuit (tranches)",105,21,1,2,0],["Jambon blanc découenné",110,20,1,3,0],["Jambon cru",230,27,.3,13,0],["Saucisson sec",400,28,2,31,0],["Chorizo",450,24,2,38,0],["Chocolat au lait",540,7,57,31,2],["Chocolat blanc",560,6,59,33,0],["Lindt Lindor lait",625,6.5,50,45,2.5],["Pâte à tartiner (type Nutella)",540,6,58,31,3],["Cacao sucré en poudre (type Nesquik)",380,5,76,3.5,6],["Pain blanc (baguette)",270,9,55,1.5,3],["Beurre",745,.7,.5,82,0],["Crème fraîche légère 15 %",150,3,4,15,0],["Yaourt nature",55,4,6,1.5,0],["Compote sans sucre ajouté",45,.4,10,.1,1.5],["Orange",45,1,9,.2,2],["Clémentine",47,.8,10,.2,1.7],["Kiwi",60,1.1,12,.5,3],["Fraises",32,.7,6,.3,2],["Raisin",70,.7,16,.2,1],["Poire",55,.4,12,.1,3],["Petit-beurre (biscuit)",440,7,74,12,2.5],["Galette de riz soufflé",380,8,80,3,3],["Cacahuètes",600,25,10,50,8],["Noix",700,15,7,65,7],["Noix de cajou",590,18,30,46,3],["Bière",43,.3,3.5,0,0,"ml"],["Vin rouge",85,0,2.5,0,0,"ml"],["Sirop de pêche",270,0,66,0,0,"ml"],["Farine de blé T45",350,10,73,1,3],["Aiguillettes de poulet (cru)",110,23.4,0,1.5,0],["Filet de poulet jaune (cru)",110,23.4,0,1.5,0],["Blanc de dinde cuit (rôti)",135,29,0,2,0],["Blanc de poulet cuit (rôti)",150,31,0,3,0],
["Lait de riz",47,.1,9.4,1,.2,"ml"],["Jus de pomme",46,.1,11,.1,.2,"ml"],["Compote de pommes sans sucre",42,.3,9.5,.1,1.5],["Galettes de riz soufflé",387,8,82,2.8,3],["Aiguillettes de canard crues",105,22.5,.5,1,0],["Baguette",270,9,56,1,2.5],["Confiture",250,.4,60,0,1],["Raisins secs",300,3,70,.5,4],["Ananas",50,.5,13,.1,1.4],["Mangue",60,.8,15,.4,1.6],["Sucre",400,0,100,0,0]
];
const UN={"Œuf entier":["œuf",55],"Blanc d'œuf":["blanc",33],"Banane":["banane",120],"Pomme":["pomme",150],"Pain de mie complet":["tranche",30],"Pain complet":["tranche",35],"Skyr nature":["pot",150],"Fromage blanc 0 %":["pot",100],"Carotte crue":["carotte",80],"Tomate":["tomate",120],"Oignon":["oignon",100],"Poivron":["poivron",150],"Courgette crue":["courgette",250],"Pomme de terre crue":["pomme de terre",100],"Patate douce crue":["patate douce",200],"Whey (poudre)":["dose",30],"Huile d'olive":["c. à soupe",10],"Beurre de cacahuète":["c. à soupe",15],"Flocons d'avoine":["c. à soupe",10],"Amandes":["poignée",25],"Emmental râpé":["poignée",30],"Jambon de dinde":["tranche",30],"Blanc de poulet cru":["blanc",150],"Crevettes cuites":["poignée",50]};
let CURU=null;
const nrm=t=>String(t).toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[̀-ͯ]/g,'');
const fnum=id=>{const e=$(id);return e?(parseFloat(String(e.value).replace(',','.'))||0):0};
function fcalc(){const per=$('fm')&&$('fm').value==='100',q=fnum('fq'),m=per?q/100:1,rk=fnum('xk'),rp=fnum('xp'),rg=fnum('xg'),rl=fnum('xl'),rf=fnum('xf'),rs=fnum('xs'),ra=fnum('xa'),re=fnum('xe');return{per,q,ok:!per||q>0,k:rk*m,p:rp*m,g:rg*m,l:rl*m,f:rf*m,s:rs*m,a:ra*m,e:re*m,rs,ra,re,hs:!!($('xs')&&($('xs').value||$('xa').value||$('xe').value)),rk,rp,rg,rl,rf}}
const UU=()=>($('fU')&&$('fU').value)||'g';
function setU(u){if(!$('fU'))return;$('fU').value=u||'g';const x=UU();$('fm').options[0].text='pour 100 '+x;$('fqt').textContent='Quantité '+(x==='ml'?'bue':'mangée')+' ('+x+')'}
function showUnit(){const w=$('fuw');if(!w)return;w.hidden=!CURU;if(CURU){$('fut').textContent='Ou en unités : nombre de « '+CURU[0]+' » (≈ '+CURU[1]+' '+UU()+')';$('fu').value=''}}
function fprev(){const e=$('fprev');if(!e)return;const c=fcalc(),w=$('fqw');if(w)w.hidden=!c.per;
  e.innerHTML=(!c.per||c.q>0)&&(c.rk||c.rp)?'<div class="rs1">'+(c.per?c.q+' '+UU():'Portion')+'</div><div class="rs2"><b>'+Math.round(c.k)+'</b> kcal</div><div class="rs3"><span class="m-p">P '+num(c.p,1)+'</span><span class="m-g">G '+num(c.g,1)+'</span><span class="m-l">L '+num(c.l,1)+'</span><span class="m-f">F '+num(c.f,1)+'</span></div>'+(c.hs?'<div class="rs3"><span>dont sucres '+num(c.s,1)+'</span><span>sat. '+num(c.a,1)+'</span><span>sel '+num(c.e,2)+'</span></div>':''):'Cherche un aliment ou saisis les valeurs.'}
document.addEventListener('input',e=>{const id=e.target.id;
  if(['xk','xp','xg','xl','xf','xs','xa','xe','fq'].includes(id))fprev();
  if(id==='fu'&&CURU){$('fq').value=Math.round(fnum('fu')*CURU[1]*10)/10||'';fprev()}
  if(id==='fs'){const q=nrm(e.target.value.trim()),box=$('fsr');if(!q){box.innerHTML='';return}const mine=FOODS.map((f,i)=>[f,i]).filter(x=>nrm(x[0].n).includes(q)).map(x=>'<button type="button" data-fmy="'+x[1]+'"><b>★ '+esc(x[0].n)+'</b><span>'+(x[0].per===100?'100 '+(x[0].un||'g'):'portion')+' : '+Math.round(x[0].k)+' kcal · P '+num(x[0].p,0)+'</span></button>');const r=F100.map((f,i)=>[f,i]).filter(x=>nrm(x[0][0]).includes(q)).slice(0,6);box.innerHTML=(r.length||mine.length)?mine.join('')+r.map(x=>'<button type="button" data-fsel="'+x[1]+'"><b>'+esc(x[0][0])+'</b><span>pour 100 '+(x[0][6]||'g')+' : '+x[0][1]+' kcal · P '+x[0][2]+'</span></button>').join(''):'<small>Aucun résultat : saisis les valeurs toi-même.</small>'}});
document.addEventListener('change',e=>{if(e.target.id==='fU'){setU(e.target.value);fprev()}if(e.target.id==='fm')fprev()});
document.addEventListener('click',e=>{const m=e.target.closest('[data-fmy]');if(m){const f=FOODS[+m.dataset.fmy];setU(f.un);$('fn').value=f.n;$('fm').value=f.per===100?'100':'1';['xk','xp','xg','xl','xf'].forEach((id,i)=>$(id).value=f[['k','p','g','l','f'][i]]);$('xs').value=f.s!==undefined?f.s:'';$('xa').value=f.a!==undefined?f.a:'';$('xe').value=f.e!==undefined?f.e:'';$('fsr').innerHTML='';$('fs').value='';$('fq').value=f.qty||'';CURU=f.u||null;showUnit();fprev();$('fq').focus();return}const b=e.target.closest('[data-fsel]');if(!b)return;const f=F100[+b.dataset.fsel];
  setU(f[6]);$('xs').value='';$('xa').value='';$('xe').value='';$('fn').value=f[0];$('fm').value='100';['xk','xp','xg','xl','xf'].forEach((id,i)=>$(id).value=f[i+1]);$('fsr').innerHTML='';$('fs').value='';CURU=UN[f[0]]||null;showUnit();fprev();$('fq').focus()});
let FOODS=ls('cp-foods',[]);
function saveFoods(){lsw('cp-foods',FOODS);state.mcrows=null;if(typeof render==='function'&&state.mcalc!=null&&state.view==='rec')render()}
function rawSaveDay(){try{localStorage.setItem('cp-day',JSON.stringify(DAY))}catch(e){}}
/* v267 : depuis une recette : choisir le jour et le repas (barre « Ajouter » de la carte), puis ouvrir tout de suite « Ajuster les quantités » */
(function(){
  let pend=null;
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-radd]');if(!a)return;e.preventDefault();
    const i=+a.dataset.radd;state.qadd=i;state.qday=0;state.qadj=1;render();
    setTimeout(()=>{const b=document.querySelector('.qadd .qab');if(b&&b.scrollIntoView)b.scrollIntoView({block:'center',behavior:'smooth'})},50)},true);
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qa]');pend=null;if(!b)return;if(!state.qadj){return}
    const v=b.dataset.qa;if(v==='x'){state.qadj=0;return}const [id,sl]=v.split(':');if(sl==='?'){state.qadj=0;return}if(!SLOTS.some(x=>x[0]===sl))return;
    pend={sl:sl,qk:state.qday||0,n:(state.qday||0)===0?(DAY[sl]||[]).length:-1}},true);
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qa]');if(!b||!pend)return;const P=pend;pend=null;state.qadj=0;
    try{
      if(P.qk===0){const idx=DAY[P.sl].length-1;if(idx<P.n||idx<0)return;
        SLOTOPEN['d:'+P.sl]=1;lsw('cp-slotopen',SLOTOPEN);state.view='jr';$('more').hidden=true;state.pick=null;state.free=null;state.mv=null;state.adj=adjBuild('d:'+P.sl+':'+idx);renderViews();window.scrollTo(0,0)}
      else{const dd=qdDate(P.qk),x=new Date(dd);x.setDate(x.getDate()-((x.getDay()+6)%7));
        const mon=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'),di=(dd.getDay()+6)%7;
        let w=null;for(let k=-12;k<=12;k++){if(wMonISO(k)===mon){w=k;break}}if(w===null)return;
        WOFF=w;loadWeek();const idx=WEEK[di].length-1;if(idx<0)return;
        state.wd=di;state.wpick=null;state.wmeal=null;state.wmsg='';SLOTOPEN['w:'+P.sl]=1;lsw('cp-slotopen',SLOTOPEN);
        state.view='sem';$('more').hidden=true;state.adj=adjBuild('w:'+di+':'+idx);renderViews();window.scrollTo(0,0)}
      if(window.toast)toast('✓ Ajouté. Mets tes grammes puis valide.')
    }catch(err){}
  });
})();
/* v269 : boutons de portion sur le repas */
function advMv(key,inner){if(!inner)return '';const open=state.mv===key||state.med===key;return '<details class="advd"'+(open?' open':'')+'><summary>Avancé</summary>'+inner+'</details>'}
function qpUI(kind,a,b,e){const q=e.q||1;
  if(e.r===undefined||e.x!==undefined){const ia=kind==='d'?'data-dq="'+a+':'+b+':':'data-wq="'+a+':'+b+':';
    return '<div class="stp"><button type="button" '+ia+'-1" aria-label="Moins">−</button><span>×'+num(q,2)+'</span><button type="button" '+ia+'1" aria-label="Plus">+</button></div>'}
  return '<div class="por"><span>Portion</span>'+[0.75,1,1.25,1.5].map(x=>'<button type="button" data-qp="'+kind+':'+a+':'+b+':'+x+'" aria-pressed="'+(q===x)+'">×'+String(x).replace('.',',')+'</button>').join('')+'</div>'}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-qp]');if(!t)return;ev.preventDefault();
  const [k,a,b,x]=t.dataset.qp.split(':'),v=+x;if(!(v>0))return;
  const en=k==='d'?(DAY[a]||[])[+b]:(WEEK[+a]||[])[+b];if(!en)return;
  /* v271 : si « Ajuster » est ouvert, il reste ouvert : les grammes suivent la nouvelle portion */
  const A=state.adj;if(A&&A.key===k+':'+a+':'+b){const old=A.q||1,ra=v/old,r2=z=>Math.round(z*100)/100;
    A.rows.forEach(w=>{w.g=r2(w.g*ra);w.g0=r2(w.g0*ra)});if(A.extra)for(const c in A.extra)A.extra[c]*=ra;A.q=v}
  en.q=v;if(k==='d'){saveDay();renderDay()}else{saveWeek();renderWeek()}
});
function saveDay(){rawSaveDay();dayToWeek()}
/* Journée et Semaine (aujourd'hui) partagent les mêmes repas */
function dayToWeek(){try{const fl=SLOTS.reduce((a,[k])=>a.concat((DAY[k]||[]).map(e=>Object.assign({},e,{sl:k}))),[]);
  const mk=wMonISO(0);let wk=WEEKS[mk];if(!Array.isArray(wk)||wk.length!==7)wk=[[],[],[],[],[],[],[]];
  wk[wToday()]=fl;WEEKS[mk]=wk;if(WOFF===0)WEEK=wk;const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(d=>d.length))o[k]=WEEKS[k]});lsw('cp-weeks',o)}catch(e){}}
function weekToDay(){try{if(WOFF!==0)return;const nd={pdj:[],dej:[],col:[],din:[]};
  (WEEK[wToday()]||[]).forEach(e=>{const sl=SLOTS.some(x=>x[0]===e.sl)?e.sl:'dej';const c=Object.assign({},e);delete c.sl;nd[sl].push(c)});DAY=nd;rawSaveDay()}catch(e){}}
function reconcileDay(){try{const has=SLOTS.some(([k])=>(DAY[k]||[]).length);if(has)dayToWeek();else if(WOFF===0&&(WEEK[wToday()]||[]).length)weekToDay()}catch(e){}}
state.pick=null;state.free=null;state.pq='';state.sug='din';state.conf=false;
const num=(v,d=1)=>String(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).replace('.',',');
function ent(e){const q=e.q||1;if(e.x!==undefined)return{n:e.x,k:e.k*q,p:e.p*q,g:e.g*q,l:e.l*q,f:e.f*q,s:(e.s||0)*q,a:(e.a||0)*q,e:(e.e||0)*q,d:(e.s!==undefined||e.a!==undefined||e.e!==undefined)?e.k*q:0};const r=R.find(r=>r.i===e.r)||{n:'Recette supprimée',k:0,p:0,g:0,l:0,f:0},b=e.o||r;return{n:r.n,k:b.k*q,p:b.p*q,g:b.g*q,l:b.l*q,f:b.f*q,s:0,a:0,e:0,d:0}}
function parseNutri(t,q){
  t=String(t).toLowerCase().replace(/ /g,' ').replace(/(\d),(\d)/g,'$1.$2');
  const N='(\\d+(?:\\.\\d+)?)',pick=(re)=>{const m=t.match(re);return m?parseFloat(m[1]):null};
  const o={k:pick(new RegExp(N+'\\s*kcal'))??pick(new RegExp('(?:calories?|[ée]nergie|energy)\\s*[:\\-]?\\s*'+N+'(?!\\s*kj)')),
    p:pick(new RegExp('(?:prot[ée]ines?|protein|prot)\\s*[:\\-]?\\s*'+N)),
    g:pick(new RegExp('(?:glucides?|carbohydrates?|carbs?|glu)\\s*[:\\-]?\\s*'+N)),
    l:pick(new RegExp('(?:lipides?|mati[eè]res? grasses?|graisses?|fat|lip)\\s*[:\\-]?\\s*'+N)),
    f:pick(new RegExp('(?:fibres?|fiber)(?:\\s+alimentaires?)?\\s*[:\\-]?\\s*'+N))};
  const per100=/100\s*g|100\s*ml/.test(t);
  if(per100&&q>0){for(const k in o)if(o[k]!==null)o[k]=Math.round(o[k]*q/100*10)/10}
  o.per100=per100&&!(q>0);return o;
}
function dayTot(){const t={k:0,p:0,g:0,l:0,f:0,s:0,a:0,e:0,d:0};SLOTS.forEach(([s])=>DAY[s].forEach(e=>{const x=ent(e);for(const m in t)t[m]+=x[m]}));return t}
function isoD(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
/* v249 : l'objectif d'un jour passé est celui qui était en vigueur à cette date (mode automatique) */
function targets(dt){let i=state.pal;if(dt&&typeof PALAUTO!=='undefined'&&PALAUTO){i=0;PAL_START.forEach(([d,k])=>{if(dt>=d)i=k});if(!PALIERS[i])i=state.pal}const p=PALIERS[i];return{k:p.k,p:PROF[SEX].p,g:p.g,l:PROF[SEX].l,f:PROF[SEX].f||25}}
function meter(lab,v,t,unit,limit,d){
  const over=v>t,pct=Math.min(100,Math.round(v/t*100)),rest=t-v;
  const msg=limit?(over?'dépassé de '+num(-rest,d)+' '+unit:'reste '+num(rest,d)+' '+unit):(v>=t?'objectif atteint ✓':'reste '+num(rest,d)+' '+unit);
  const bad=limit&&over;
  return '<div class="mt"><div class="mh"><span>'+lab+'</span><span class="mv">'+num(v,d)+' / '+t+' '+unit+'</span></div><div class="mb"><i class="'+(bad?'over':'')+'" style="width:'+pct+'%"></i></div><div class="mm'+(bad?' over':'')+'">'+msg+'</div></div>';
}
function suggestions(t,T,n){
  const rk=T.k-t.k,rp=Math.max(0,T.p-t.p),rl=T.l-t.l;
  if(rk<150)return[];
  return R.filter(r=>r.k<=rk+60).map(r=>({r,sc:Math.abs(rk-r.k)/rk+0.8*Math.abs(rp-r.p)/Math.max(rp,20)+(r.l>rl+3?1:0)})).sort((a,b)=>a.sc-b.sc).slice(0,n||6).map(x=>x.r);
}
let MEALS=ls('cp-meals',[]);
function suggestions2(t,T,n){
  const rk=T.k-t.k,rp=Math.max(0,T.p-t.p),rg=Math.max(0,T.g-t.g),rf=Math.max(0,T.f-t.f),rl=T.l-t.l;
  if(rk<150)return[];
  const out=[];
  R.forEach(r=>{let best=null;[0.75,1,1.25,1.5].forEach(m=>{if(r.k*m>rk+60)return;
    const sc=Math.abs(rk-r.k*m)/rk+0.8*Math.abs(rp-r.p*m)/Math.max(rp,20)+0.4*Math.abs(rg-r.g*m)/Math.max(rg,40)+0.3*Math.abs(rf-r.f*m)/Math.max(rf,8)+(r.l*m>rl+3?1:0)+(m===1?0:0.03);
    if(!best||sc<best.sc)best={r,m,sc}});if(best)out.push(best)});
  return out.sort((a,b)=>a.sc-b.sc).slice(0,n||3);
}
const SLI={"pdj": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2M8 4v2M12 4v2\"/></svg>", "dej": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4\"/></svg>", "col": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 8c-2-2-6-1-6 3 0 4 2 8 6 8s6-4 6-8c0-4-4-5-6-3zM12 8c0-2 1-3 3-4\"/></svg>", "din": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z\"/></svg>"},SLS={pdj:'Matin',dej:'Midi',col:'Goûter',din:'Soir'};
function sugList(sg,key,attr,extra){
  const op=state['so'+key],all=state['sa'+key],N=6;
  let h='<input type="search" class="sgq" data-sgq placeholder="🔍  Chercher une recette" aria-label="Chercher une recette" autocomplete="off"><div class="sgl">';
  sg.forEach((x,i)=>{const r=x.r,m=x.m,o=op===r.i;
    h+='<div class="sgr'+(i>=N&&!all?' sgx':'')+(o?' open':'')+'" data-n="'+esc(r.n.toLowerCase())+'"><button type="button" class="sgb" data-sugo="'+key+':'+r.i+'" aria-expanded="'+o+'"><span class="sgn">'+esc(r.n)+(i<3?'<em>★ adaptée</em>':'')+'</span><span class="sgm"><b>'+Math.round(r.k*m)+'</b> kcal · P '+num(r.p*m,0)+'</span></button>'+(o?sugCard(r,m,attr,extra):'')+'</div>'});
  h+='</div>';
  if(sg.length>N)h+='<button type="button" class="sgall" data-sugall="'+key+'">'+(all?'Réduire la liste':'Voir les '+sg.length+' recettes')+'</button>';
  return h
}
function sugCard(r,m,attr,extra){
  const mc=(c,l,v)=>'<span class="mc '+c+'"><b>'+num(v,0)+'</b>'+l+'</span>';
  return '<div class="sugrow"><div class="sgh"><b>'+esc(r.n)+'</b><span class="sgk">'+Math.round(r.k*m)+' kcal</span></div><div class="mcs">'+mc('c-p','Prot',r.p*m)+mc('c-g','Gluc',r.g*m)+mc('c-l','Lip',r.l*m)+mc('c-f','Fibres',r.f*m)+'</div><div class="pmh">Ajouter avec la portion (★ = conseillée) :</div><span class="pm">'+[0.75,1,1.25,1.5].map(q=>'<button type="button" class="'+(q===m?'on':'')+'" '+attr+'="'+r.i+'" '+(extra||'')+' data-q="'+q+'"><b>'+(q===m?'★ ':'')+'×'+String(q).replace('.',',')+'</b><small>'+Math.round(r.k*q)+' kcal</small></button>').join('')+'</span><button type="button" class="sgv" data-seer="'+r.i+'">Voir la recette complète →</button></div>'
}
function renderDay(){
  const t=dayTot(),T=targets();
  let h='<h2>Ma journée</h2><p class="note">Palier '+T.k+' kcal (tu le changes dans Moi). Ajoute des recettes du carnet, ou une saisie libre pour ce que tu as déjà mangé. Tout est enregistré sur cet appareil.</p>';
  {const kp=Math.round(t.k/T.k*100),rk=T.k-t.k;
   const bt=(c,lab,v,tg,lim)=>{const pc=Math.min(100,Math.round(v/tg*100)),d=tg-v,sub=lab+' · '+(d>=0?'reste '+num(d,1)+' g':(lim?'+':'')+num(-d,1)+' g au-dessus');return '<div class="bt '+c+'"><b>'+num(v,1)+' / '+fmtN(tg)+' g</b><span>'+sub+'</span><i><u style="width:'+pc+'%"></u></i></div>'};
   h+=secT('Bilan du jour','palier '+T.k+' kcal')+'<div class="sum"><div class="hero2" style="border:0;box-shadow:none;background:none;padding:0;margin:0"><div class="rw">'+ring(kp)+'<div class="rc"><b>'+fmtN(Math.abs(rk))+'</b><span>'+(rk>=0?'kcal restantes':'kcal en trop')+'</span></div></div><div class="hm"><h3>'+fmtN(t.k)+' <small style="font-size:13px;font-weight:600;color:var(--muted)">/ '+fmtN(T.k)+' kcal</small></h3><div class="pbar"><i style="width:'+Math.min(100,kp)+'%"></i></div><small>'+(t.p>=T.p?'Objectif protéines atteint.':'Encore '+num(Math.max(0,T.p-t.p),1)+' g de protéines.')+'</small></div></div><div class="bento">'+bt('t-p','Protéines',t.p,T.p,false)+bt('t-g','Glucides',t.g,T.g,false)+bt('t-l','Lipides',t.l,T.l,true)+bt('t-f','Fibres',t.f,T.f,false)+'</div></div>';}
  if(false&&t.d>0){const sat=Math.round(T.k*0.1/9);h+='<div class="sum labd"><b>Détails étiquette</b> <small>Calculés sur les aliments saisis avec étiquette ('+num(t.d,0)+' sur '+num(t.k,0)+' kcal). Les recettes du carnet n\'ont pas ces valeurs.</small><div class="mts">'+meter('Acides gras saturés (repère : moins de 10 % des kcal)',t.a,sat,'g',true,1)+meter('Sel (repère OMS)',t.e,5,'g',true,2)+'</div><p class="note" style="margin:6px 0 0">Dont sucres : '+num(t.s,1)+' g</p></div>'}
  h+=secT('Mes repas','petit-déjeuner à dîner');
  SLOTS.forEach(([s,l])=>{
    const es=DAY[s];
    h+='<div class="slot"><div class="sh"><i class="sic s-'+s+'">'+SLI[s]+'</i><div class="sht"><h3>'+l+'</h3><small>'+SLS[s]+'</small></div><span>'+num(es.reduce((a,e)=>a+ent(e).k,0),0)+' kcal</span></div>';
    es.forEach((e,j)=>{const x=ent(e);const fs=/^FatSecret/i.test(x.n)||/FatSecret/i.test(x.n);const nm=esc(String(x.n).replace(/^FatSecret\s*·\s*/i,'').replace(/^Journal FatSecret/i,'Total du jour'));
      let stp=(fs?'':qpUI('d',s,j,e,true)+adjUI('d',s,j,e));stp+=advMv('d:'+s+':'+j,mvUI('d',s,j)+medUI('d',s,j,e));
      h+='<div class="ent ent2"><div class="eh"><b>'+nm+'</b>'+(fs?'<em class="tg">FatSecret</em>':(e.o?'<em class="tg">Ajusté</em>':''))+entBtn('d:'+s+':'+j)+'<button type="button" class="ex" data-dx="'+s+':'+j+'" aria-label="Retirer">✕</button></div><div class="em"><i class="mk">'+num(x.k,0)+' kcal</i><i><u>P</u>'+num(x.p)+'</i><i><u>G</u>'+num(x.g)+'</i><i><u>L</u>'+num(x.l)+'</i><i><u>F</u>'+num(x.f)+'</i></div>'+(entOpen('d:'+s+':'+j)?stp:'')+'</div>'});
    h+='<div class="sa"><button type="button" data-pick="'+s+'">+ Recette</button><button type="button" data-free="'+s+'">+ Aliment</button><button type="button" data-meal="'+s+'">★ Repas type</button></div>';
    if(state.meal===s){h+='<div class="pf">'+(MEALS.length?MEALS.map((m,i)=>state.delc==='M'+i?'<div class="mealrow"><span style="flex:1;font-size:13.5px">Supprimer « '+esc(m.n)+' » ?</span><button type="button" data-mdelok="'+i+'">Oui</button><button type="button" data-mdelno="1">Non</button></div>':'<div class="mealrow"><button type="button" class="mb2" data-muse="'+s+':'+i+'"><b>'+esc(m.n)+'</b> <small>'+Math.round(m.e.reduce((a,e)=>a+ent(e).k,0))+' kcal · '+m.e.length+' élément'+(m.e.length>1?'s':'')+'</small></button><button type="button" data-mdel="'+i+'" aria-label="Supprimer">✕</button></div>').join(''):'<p class="note" style="margin:0">Aucun repas type pour l\'instant.</p>')+(es.length?'<div class="mealrow"><input id="mname" type="text" placeholder="Nom du repas type" style="flex:1;font:inherit;min-height:44px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-width:0"><button type="button" data-msave="'+s+'">Enregistrer ce repas</button></div>':'<p class="note" style="margin:6px 0 0">Compose d\'abord un repas pour pouvoir l\'enregistrer.</p>')+'</div>'}
    if(state.pick===s)h+='<div class="pk"><input id="pq" type="search" placeholder="Chercher une recette ou un ingrédient" value="'+esc(state.pq)+'" aria-label="Chercher une recette"><div id="pl"></div></div>';
    if(state.free===s)h+='<div class="pf">'+'<div class="nf"><h4>Nouvel aliment</h4><button type="button" class="nfph" data-nphoto="d"><span>📷</span><b>Photographier l\'étiquette</b><small>Remplit les valeurs automatiquement</small></button><input type="file" id="nphf" accept="image/*" capture="environment" hidden><div id="nphs" class="note nphs" hidden></div><div class="nfc"><div class="nft">1 · Trouver un aliment</div><button type="button" class="nfscan" data-scan="1">📷 Scanner un code-barres</button><input id="fs" type="search" placeholder="🔍  poulet, riz, skyr…" aria-label="Chercher un aliment" autocomplete="off"><div id="fsr" class="fsr"></div></div><div class="nfc"><div class="nft">2 · Détails</div><input id="fn" type="text" placeholder="Nom de l\'aliment (avec la marque)" aria-label="Nom"><div class="g2"><label>Unité<select id="fU"><option value="g">grammes (g)</option><option value="ml">millilitres (ml)</option></select></label><label>Valeurs données<select id="fm"><option value="100">pour 100 g</option><option value="1">pour la portion</option></select></label></div><div class="pfg nfm"><label class="m-k">kcal<input id="xk" inputmode="decimal" placeholder="0"></label><label class="m-p">Prot<input id="xp" inputmode="decimal" placeholder="0"></label><label class="m-g">Gluc<input id="xg" inputmode="decimal" placeholder="0"></label><label class="m-l">Lip<input id="xl" inputmode="decimal" placeholder="0"></label><label class="m-f">Fibres<input id="xf" inputmode="decimal" placeholder="0"></label></div><details class="lab"><summary>Détails de l\'étiquette (facultatif)</summary><div class="pfg"><label>dont sucres<input id="xs" inputmode="decimal" placeholder="0"></label><label>dont saturés<input id="xa" inputmode="decimal" placeholder="0"></label><label>Sel (g)<input id="xe" inputmode="decimal" placeholder="0"></label></div></details></div><div class="nfc"><div class="nft">3 · Quantité</div><label id="fuw" hidden><span id="fut">Nombre</span><input id="fu" inputmode="decimal" placeholder="ex. 2"></label><label id="fqw"><span id="fqt">Quantité mangée (g)</span><input id="fq" inputmode="decimal" placeholder="ex. 150"></label><div class="res" id="fprev">Cherche un aliment ou saisis les valeurs.</div></div><label class="ck nfs"><input type="checkbox" id="fsv" checked><span>Garder dans ma liste pour la prochaine fois</span></label><button type="button" class="nfadd" data-fadd="'+s+'">Ajouter à la journée</button></div></div>';
    h+='</div>';
  });
  const sg=suggestions2(t,T,80);
  if(sg.length){
    h+='<div class="sug"><h3>Ajouter une recette</h3><div class="fdm"><div class="k"><b>'+num(T.k-t.k,0)+'</b><span>kcal restantes</span></div><div><b>'+num(Math.max(0,T.p-t.p),0)+'</b><span>Prot</span></div><div><b>'+num(Math.max(0,T.g-t.g),0)+'</b><span>Gluc</span></div><div><b>'+num(Math.max(0,T.l-t.l),0)+'</b><span>Lip</span></div><div><b>'+num(Math.max(0,T.f-t.f),0)+'</b><span>Fibres</span></div></div><div class="addto2"><span>Ajouter à</span><div class="seg4">'+SLOTS.map(([k,l])=>'<button type="button" data-sugsl="d:'+k+'" aria-pressed="'+(state.sug===k)+'">'+SLS[k]+'</button>').join('')+'</div></div><select class="sugsel" id="sugsel" hidden>'+SLOTS.map(([k,l])=>'<option value="'+k+'"'+(state.sug===k?' selected':'')+'>'+l+'</option>').join('')+'</select><p class="note" style="margin:0">Triées selon ce qu\'il te reste à manger.</p>';
    h+=sugList(sg,'d','data-addr','data-sl="sug"');
    h+='</div>';
  }
  h+='<div class="sum fin"><div class="sech"><h3>Fin de journée</h3></div><div class="fing"><button type="button" data-act="cart"><span class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg></span><b>Courses</b><small>Mettre les recettes du jour dans ma liste</small></button><button type="button" data-act="hlog"><span class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4M12 8v4l3 2"/></svg></span><b>Historique</b><small>Enregistrer cette journée</small></button></div><label class="fdate"><span>Date pour l\'historique</span><input type="date" id="hdate" value="'+today()+'"></label>'+(state.hmsg?'<p class="msg">'+esc(state.hmsg)+'</p>':'')+'<div class="finc">'+(state.conf?'<button type="button" data-act="clear2">Oui, tout vider</button><button type="button" data-act="noclear">Annuler</button>':'<button type="button" class="lnk" data-act="clear">Vider la journée</button>')+'</div></div>';
  if(state.rctx)h+='<textarea id="rctx" readonly rows="8" class="ctx">'+esc(state.rctx)+'</textarea>';
  $('day').innerHTML=h;
  if(state.rctx&&$('rctx')){$('rctx').focus();$('rctx').select()}
  if(state.pick)fillPick();
}
function recapText(){
  const t=dayTot(),T=targets();const o=['Récap du jour ('+T.k+' kcal visées)','Total : '+num(t.k,0)+' kcal | Prot '+num(t.p)+' g | Gluc '+num(t.g)+' g | Lip '+num(t.l)+' g | Fibres '+num(t.f)+' g'];
  SLOTS.forEach(([s,l])=>{const es=DAY[s];if(!es.length)return;let k=0;es.forEach(e=>k+=ent(e).k);o.push('','== '+l+' ('+num(k,0)+' kcal) ==');es.forEach(e=>{const x=ent(e);o.push('- '+x.n+((e.q||1)!==1?' ×'+num(e.q):'')+' : '+num(x.k,0)+' kcal | P '+num(x.p)+' | G '+num(x.g)+' | L '+num(x.l)+' | F '+num(x.f))})});
  return o.join('\n');
}
function fillPick(){
  const q=norm(state.pq||'');
  const l=R.filter(r=>!q||r.s.includes(q)).sort((a,b)=>(FAV.has(b.i)?1:0)-(FAV.has(a.i)?1:0)).slice(0,60);
  $('pl').innerHTML=l.length?l.map(r=>'<button type="button" class="pi" data-addr="'+r.i+'"><span>'+(FAV.has(r.i)?'★ ':'')+esc(r.n)+'</span><small>'+r.k+' kcal · P '+r.p+' · F '+r.f+'</small></button>').join(''):'<p class="note">Aucune recette trouvée.</p>';
}
document.addEventListener('input',e=>{if(e.target.id==='pq'){state.pq=e.target.value;fillPick()}});
document.addEventListener('change',e=>{if(e.target.id==='sugsel')state.sug=e.target.value});
document.addEventListener('click',e=>{
  if(state.view!=='jr')return;
  const b=e.target.closest('#day button');if(!b)return;const d=b.dataset;
  if(d.meal){state.meal=state.meal===d.meal?null:d.meal;state.pick=null;state.free=null;renderDay();return}
  if(d.msave){const n=($('mname').value||'').trim()||('Repas '+(MEALS.length+1));MEALS.unshift({n,e:JSON.parse(JSON.stringify(DAY[d.msave]))});MEALS=MEALS.slice(0,300);lsw('cp-meals',MEALS);renderDay();return}
  if(d.muse){const [sl,i]=d.muse.split(':');(MEALS[+i]?MEALS[+i].e:[]).forEach(e=>DAY[sl].push(JSON.parse(JSON.stringify(e))));saveDay();state.meal=null;renderDay();return}
  if(d.mdel!==undefined){state.delc='M'+d.mdel;renderDay();return}
  if(d.mdelno){state.delc=null;renderDay();return}
  if(d.mdelok!==undefined){MEALS.splice(+d.mdelok,1);lsw('cp-meals',MEALS);state.delc=null;renderDay();return}
  if(d.pick){state.pick=state.pick===d.pick?null:d.pick;state.free=null;state.pq='';renderDay();return}
  if(d.free){state.free=state.free===d.free?null:d.free;state.pick=null;renderDay();return}
  if(d.addr){const sl=d.sl==='sug'?state.sug:state.pick;DAY[sl].push({r:+d.addr,q:+d.q||1});saveDay();state.pick=null;keepSlot(sl,renderDay);return}
  if(d.ffill){const o=parseNutri($('ftx').value,parseFloat(String($('fq').value).replace(',','.'))||0),mp={xk:'k',xp:'p',xg:'g',xl:'l',xf:'f'};let n=0;
    Object.keys(mp).forEach(id=>{if(o[mp[id]]!==null){$(id).value=String(o[mp[id]]).replace('.',',');n++}});
    $('fmsg').textContent=n?(n+' valeur'+(n>1?'s':'')+' trouvée'+(n>1?'s':'')+(o.per100?' · attention : valeurs pour 100 g, indique la quantité mangée puis relance.':' · vérifie puis appuie sur Ajouter.')):'Aucune valeur reconnue. Vérifie que le texte contient kcal, protéines, glucides, lipides.';return}
  if(d.fuse){const[sl,i]=d.fuse.split(':'),f=FOODS[+i];if(f){let m=1,nm=f.n;if(f.per===100){const q=parseFloat(String(($('fqty')||{}).value).replace(',','.'))||f.qty||100;state.fqty=q;m=q/100;nm=f.n+' ('+q+' '+(f.un||'g')+')'}DAY[sl].push({x:nm,k:f.k*m,p:f.p*m,g:f.g*m,l:f.l*m,f:f.f*m,q:1});saveDay();state.free=null;keepSlot(sl,renderDay)}return}
  if(d.fedit!==undefined){const f=FOODS[+d.fedit];if(f){setU(f.un);$('fn').value=f.n;$('fm').value=f.per===100?'100':'1';['xk','xp','xg','xl','xf'].forEach((id,i)=>$(id).value=f[['k','p','g','l','f'][i]]);$('xs').value=f.s!==undefined?f.s:'';$('xa').value=f.a!==undefined?f.a:'';$('xe').value=f.e!==undefined?f.e:'';$('fq').value=f.qty||'';CURU=f.u||null;showUnit();fprev();$('fsv').checked=true;$('fn').scrollIntoView({block:'center'});$('fprev').insertAdjacentHTML('beforeend','<br><small>Modifie les valeurs puis touche Ajouter : l\'aliment enregistré sera mis à jour.</small>')}return}
  if(d.fdel!==undefined){state.delc='d'+d.fdel;renderDay();return}
  if(d.fdelno!==undefined){state.delc=null;renderDay();return}
  if(d.fdelok!==undefined){FOODS.splice(+d.fdelok,1);state.delc=null;saveFoods();renderDay();return}
  if(d.fadd){const c=fcalc();if(!c.ok){$('fprev').textContent='Indique la quantité.';if(window.toast)toast('Indique la quantité mangée (en g) avant d\'ajouter.',true);const q=$('fq');if(q){q.scrollIntoView({block:'center',behavior:'smooth'});q.style.boxShadow='0 0 0 3px #D32F3F';setTimeout(()=>{q.style.boxShadow=''},2500);try{q.focus({preventScroll:true})}catch(e){}}return}const n=$('fn').value.trim()||'Aliment';const it={x:n+(c.per?' ('+c.q+' '+UU()+')':''),k:c.k,p:c.p,g:c.g,l:c.l,f:c.f,q:1};if(c.hs){it.s=c.s;it.a=c.a;it.e=c.e}DAY[d.fadd].push(it);saveDay();if($('fsv')&&$('fsv').checked&&(c.k||c.p)){const j=FOODS.findIndex(f=>f.n.toLowerCase()===n.toLowerCase());const o={n,k:c.rk,p:c.rp,g:c.rg,l:c.rl,f:c.rf,per:c.per?100:0,qty:c.q,u:CURU||undefined,un:UU()==='ml'?'ml':undefined};if(c.hs){o.s=c.rs;o.a=c.ra;o.e=c.re}if(j>=0)FOODS[j]=o;else FOODS.unshift(o);FOODS=FOODS.slice(0,1000);saveFoods()}state.free=null;renderDay();return}
  if(d.dq){const [s,j,dl]=d.dq.split(':');const e2=DAY[s][+j];e2.q=Math.max(0.25,Math.round(((e2.q||1)+0.25*(+dl))*4)/4);saveDay();renderDay();return}
  if(d.dx){const [s,j]=d.dx.split(':');DAY[s].splice(+j,1);saveDay();renderDay();return}
  if(d.act==='hlog'){const t=dayTot();if(!t.k){state.hmsg='La journée est vide : ajoute des repas avant d\'enregistrer.';renderDay();return}const dt=($('hdate')&&$('hdate').value)||today();LOG[dt]={k:Math.round(t.k),p:Math.round(t.p*10)/10,g:Math.round(t.g*10)/10,l:Math.round(t.l*10)/10,f:Math.round(t.f*10)/10};saveLog();state.hmsg='Journée enregistrée dans l\'historique au '+fdate(dt)+'.';renderDay();return}
  if(d.act==='recap'){const t=recapText();const fb=()=>{state.rctx=t;renderDay()};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}return}
  if(d.act==='rnd'){const t=dayTot(),T=targets();const sg=suggestions(t,T,12);if(sg.length){state.rnd=sg[Math.floor(Math.random()*sg.length)].i}renderDay();return}
  if(d.act==='dsave'){const n=($('sdn').value||'').trim()||('Journée '+(SVD.length+1));SVD.push({n,d:JSON.parse(JSON.stringify(DAY))});lsw('cp-days',SVD);renderDay();return}
  if(d.dload!==undefined){const x=SVD[+d.dload];if(x){SLOTS.forEach(([k])=>{DAY[k]=(x.d[k]||[]).filter(e=>e.x!==undefined||R.some(r=>r.i===e.r))});saveDay()}renderDay();return}
  if(d.ddel!==undefined){SVD.splice(+d.ddel,1);lsw('cp-days',SVD);renderDay();return}
  if(d.act==='cart'){const c={};SLOTS.forEach(([s])=>DAY[s].forEach(e=>{if(e.r!==undefined){SEL.add(e.r);c[e.r]=(c[e.r]||0)+effQ(e)}}));Object.keys(c).forEach(k=>{const n=Math.max(1,Math.min(9,Math.ceil(c[k]-0.001)));if(n>(PORT[+k]||1))PORT[+k]=n});saveSel();saveX();state.view='crs';renderViews();render();window.scrollTo(0,0);return}
  if(d.act==='clear'){state.conf=true;renderDay();return}
  if(d.act==='noclear'){state.conf=false;renderDay();return}
  if(d.act==='clear2'){SLOTS.forEach(([s])=>DAY[s]=[]);saveDay();state.conf=false;renderDay();return}
});

document.addEventListener('click',e=>{
  if(state.view!=='crs')return;
  const b=e.target.closest('#courses button');if(!b)return;const d=b.dataset;
  if(d.inf){state.cinf=state.cinf||{};state.cinf[d.inf]=!state.cinf[d.inf];renderCourses();return}
  if(d.crec){state.crec=!state.crec;renderCourses();return}
  if(d.mode){state.cmode=d.mode;state.ctx='';renderCourses();return}
  if(d.pq){const [i,dl]=d.pq.split(':');PORT[+i]=Math.max(1,Math.min(9,(PORT[+i]||1)+(+dl)));saveX();renderCourses();return}
  if(d.xrm){XTRA.splice(+d.xrm,1);saveX();renderCourses();return}
  if(d.act==='xadd'){const n=$('xn').value.trim();if(n){XTRA.push({n,d:false});saveX()}renderCourses();return}
  if(d.act==='uncheck'){DONE.clear();XTRA.forEach(x=>x.d=false);saveSel();saveX();state.ctx='';renderCourses();return}
  if(d.act==='crsclear'){state.cconf=true;renderCourses();return}
  if(d.act==='crsno'){state.cconf=false;renderCourses();return}
  if(d.act==='crs2'){SEL.clear();DONE.clear();PORT={};XTRA=[];saveSel();saveX();state.cconf=false;state.ctx='';renderViews();render();return}
  if(d.act==='copy'){
    const t=courseText();
    const fb=()=>{state.ctx=t;renderCourses()};
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}
    return
  }
});
document.addEventListener('keydown',e=>{if(e.target.id==='xn'&&e.key==='Enter'){e.preventDefault();const n=e.target.value.trim();if(n){XTRA.push({n,d:false});saveX()}renderCourses()}});
document.addEventListener('change',e=>{const c=e.target.closest('[data-xck]');if(c){XTRA[+c.dataset.xck].d=c.checked;saveX();renderCourses()}});

const SPICES=[["Sel",/\bsel\b/i],["Poivre",/poivre/i],["Paprika",/paprika/i],["Cumin",/cumin/i],["Curry",/curry/i],["Curcuma",/curcuma/i],["Gingembre",/gingembre/i],["Piment",/piment/i],["Muscade",/muscade/i],["Cannelle",/cannelle/i],["Vanille",/vanille/i],["Thym",/thym/i],["Laurier",/laurier/i],["Origan",/origan/i],["Basilic",/basilic/i],["Persil",/persil/i],["Ciboulette",/ciboulette/i],["Menthe",/menthe/i],["Aneth",/aneth/i],["Oignon en poudre",/oignon en poudre/i]];
let BUY=new Set();try{BUY=new Set(JSON.parse(localStorage.getItem('cp-buy')||'[]'))}catch(e){}
function saveBuy(){try{localStorage.setItem('cp-buy',JSON.stringify([...BUY]))}catch(e){}}
function modeBar(){const m=state.cmode;return '<div class="views2 seg3"><button type="button" data-mode="ray" aria-pressed="'+(m==='ray')+'">Total par rayon</button><button type="button" data-mode="rec" aria-pressed="'+(m==='rec')+'">Par recette</button><button type="button" data-mode="all" aria-pressed="'+(m==='all')+'">Catalogue</button></div>'}
function allFoods(){
  const txt=R.map(r=>r.ing.join(' | ')).join(' | ');
  const used=new Set();R.forEach(r=>r.par.forEach(x=>used.add(x[0])));
  const g={};
  GROUPS.forEach(n=>g[n]=[]);
  ITEMS.forEach(it=>{if(it[0]==='epices'||!used.has(it[0]))return;g[it[2]].push(['i:'+it[0],it[1]])});
  SPICES.forEach(sp=>{if(sp[1].test(txt))g['Épices et herbes'].push(['s:'+sp[0],sp[0]])});
  GROUPS.forEach(n=>g[n].sort((a,b)=>a[1].localeCompare(b[1],'fr')));
  return g;
}
function renderAllList(){
  const g=allFoods();let n=0;
  let h='<h2>Liste de courses</h2>'+modeBar()+'<p class="note">Tous les aliments utilisés dans les recettes. Coche ce que tu dois acheter, sans quantités : tu achètes selon tes besoins.</p><input id="bq" type="search" class="bq" placeholder="Chercher un aliment" aria-label="Chercher un aliment">';
  h+='<div class="sum"><div class="mh"><span id="bcount"></span></div></div>';
  GROUPS.forEach(name=>{
    if(!g[name].length)return;
    h+='<div class="grp" data-g><h3>'+name+'</h3><ul class="lst">'+g[name].map(([k,l])=>{n++;return '<li data-n="'+esc(norm(l))+'" class="'+(BUY.has(k)?'done2':'')+'"><label><input type="checkbox" data-by="'+esc(k)+'"'+(BUY.has(k)?' checked':'')+'><span class="nm"><b>'+esc(l)+'</b></span></label></li>'}).join('')+'</ul></div>';
  });
  h+='<div class="act"><button type="button" data-act="bcopy">Copier ce que je dois acheter</button><button type="button" data-act="bclear">Tout décocher</button></div>';
  if(state.ctx)h+='<textarea id="ctx" readonly rows="9" class="ctx">'+esc(state.ctx)+'</textarea>';
  $('courses').innerHTML=h;
  updBuyCount();
  if(state.ctx&&$('ctx')){$('ctx').focus();$('ctx').select()}
}
function updBuyCount(){const e=$('bcount');if(e)e.textContent=BUY.size+' à acheter'}
function buyText(){const g=allFoods();const o=['Liste de courses'];GROUPS.forEach(n=>{const l=g[n].filter(x=>BUY.has(x[0]));if(!l.length)return;o.push('','== '+n+' ==');l.forEach(x=>o.push('- '+x[1]))});return o.join('\n')}
document.addEventListener('change',e=>{const c=e.target.closest('[data-by]');if(!c)return;const k=c.dataset.by;if(c.checked)BUY.add(k);else BUY.delete(k);saveBuy();updBuyCount();c.closest('li').classList.toggle('done2',c.checked)});
document.addEventListener('input',e=>{if(e.target.id!=='bq')return;const q=norm(e.target.value.trim());document.querySelectorAll('#courses li[data-n]').forEach(li=>{li.hidden=!!q&&!li.dataset.n.includes(q)});document.querySelectorAll('#courses [data-g]').forEach(gr=>{gr.hidden=![...gr.querySelectorAll('li')].some(li=>!li.hidden)})});
document.addEventListener('click',e=>{
  if(state.view!=='crs'||state.cmode!=='all')return;
  const b=e.target.closest('#courses button[data-act]');if(!b)return;
  if(b.dataset.act==='bclear'){BUY.clear();saveBuy();state.ctx='';renderCourses();return}
  if(b.dataset.act==='bcopy'){const t=buyText();const fb=()=>{state.ctx=t;renderCourses()};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}}
});

/* ===== Favoris, portions, macros perso, recettes perso ===== */
const pnum=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:0};
function purge(i){SEL.delete(i);FAV.delete(i);delete POR2[i];delete MAC[i];delete PORT[i];SLOTS.forEach(([k])=>{DAY[k]=DAY[k].filter(e=>e.r!==i)});Object.keys(WEEKS).forEach(k=>{WEEKS[k]=WEEKS[k].map(d=>d.filter(e=>e.r!==i))});loadWeek();delete PH[i];dbPut(i,null);saveSel();saveX();saveDay();lsw('cp-fav',[...FAV]);lsw('cp-por2',POR2);lsw('cp-mac',MAC);saveWeek()}
$('grid').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.fav){const i=+d.fav;if(FAV.has(i))FAV.delete(i);else FAV.add(i);lsw('cp-fav',[...FAV]);if(state.cat==='fav')render();else{b.textContent=FAV.has(i)?'★':'☆';b.setAttribute('aria-pressed',FAV.has(i))}renderChips();return}
  if(d.por){const [i,x]=d.por.split(':');POR2[+i]=+x;lsw('cp-por2',POR2);render();return}
  if(d.cook){openCook(+d.cook);return}
  if(d.medit){state.medit=state.medit===+d.medit?null:+d.medit;render();return}
  if(d.mcalc){const i=+d.mcalc;state.mcalc=state.mcalc===i?null:i;if(state.mcalc===null)state.mcrows=null;try{render()}catch(err){state.mcalc=null;state.mcrows=null;try{render()}catch(e2){}if(window.toast)toast('Mes marques ne s\'ouvre pas : '+(err&&err.message),true)}return}
  if(d.mcok){const i=+d.mcok,r=R.find(x=>x.i===i),T=mcTot(state.mcrows.rows),m={k:Math.round(T[0]),p:Math.round(T[1]*10)/10,g:Math.round(T[2]*10)/10,l:Math.round(T[3]*10)/10,f:Math.round(T[4]*10)/10};MAC[i]=m;Object.assign(r,m);lsw('cp-mac',MAC);state.mcalc=null;state.mcrows=null;render();return}
  if(d.msave){const i=+d.msave,r=R.find(x=>x.i===i);const m={k:pnum($('mk').value),p:pnum($('mp').value),g:pnum($('mg').value),l:pnum($('ml').value),f:pnum($('mf').value)};MAC[i]=m;Object.assign(r,m);lsw('cp-mac',MAC);state.medit=null;render();return}
  if(d.mreset){const i=+d.mreset,r=R.find(x=>x.i===i);delete MAC[i];if(typeof MCS!=='undefined'&&MCS[i]){delete MCS[i];lsw('cp-mcsel',MCS)}Object.assign(r,r.o);lsw('cp-mac',MAC);state.medit=null;state.mcalc=null;state.mcrows=null;render();if(window.toast)toast('✓ Recette de base rétablie');return}
  if(d.cdel){const i=+d.cdel;const j=R.findIndex(x=>x.i===i);if(j>=0)R.splice(j,1);CR=CR.filter(c=>1000+c.id!==i);lsw('cp-cr',CR);purge(i);renderChips();render();renderViews();return}
});
/* Filtres combinés */
(function(){
  const used=new Set();R.forEach(r=>r.par.forEach(x=>used.add(x[0])));
  const o=ITEMS.filter(it=>it[0]!=='epices'&&used.has(it[0])).sort((a,b)=>a[1].localeCompare(b[1],'fr'));
  const lab={};o.forEach(it=>lab[it[0]]=it[1]);state.fa=[];
  const fill=()=>{$('fa').innerHTML='<option value="">+ Ajouter un aliment…</option>'+o.filter(it=>!state.fa.includes(it[0])).map(it=>'<option value="'+it[0]+'">'+it[1]+'</option>').join('')};
  const chips=()=>{$('fachips').innerHTML=state.fa.map(c=>'<button type="button" class="fachip" data-farm="'+c+'" aria-label="Retirer '+esc(lab[c])+'">'+esc(lab[c])+' ✕</button>').join('');fill()};
  fill();
  const FXI=['fpx','fkn','fln','flx','fgn','fgx','ffn','ffx'];
  const set=()=>{state.ft=+$('ft').value;state.fp=+$('fp').value;state.fk=+$('fk').value;state.fx={};FXI.forEach(id=>{state.fx[id]=+$(id).value||0});render()};
  ['ft','fp','fk'].concat(FXI).forEach(id=>$(id).addEventListener('change',set));
  $('fa').addEventListener('change',()=>{const v=$('fa').value;if(v&&!state.fa.includes(v))state.fa.push(v);chips();render()});
  $('fachips').addEventListener('click',e=>{const b=e.target.closest('[data-farm]');if(!b)return;state.fa=state.fa.filter(c=>c!==b.dataset.farm);chips();render()});
  $('fclr').addEventListener('click',()=>{['ft','fp','fk'].concat(FXI).forEach(id=>$(id).value='0');state.fa=[];chips();set()});
})();

/* ===== Semaine ===== */
const DN=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
state.wpick=null;state.wq='';state.wconf=false;
/* v255 : un jour passé modifié dans la Semaine met aussi à jour l'Historique (sinon les deux se contredisent) */
function syncPast(){
  try{const td=today(),ch=[];
    Object.keys(WEEKS).forEach(k=>{const p=k.split('-').map(Number);
      (WEEKS[k]||[]).forEach((arr,i)=>{if(!arr||!arr.length)return;const dt=new Date(p[0],p[1]-1,p[2]+i),ds=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
        if(ds>=td)return;
        const D={pdj:[],dej:[],col:[],din:[]},t={k:0,p:0,g:0,l:0,f:0};
        arr.forEach(e=>{const c=JSON.parse(JSON.stringify(e)),sl=wsl(c);delete c.sl;D[sl].push(c);const x=ent(c);['k','p','g','l','f'].forEach(m=>t[m]+=x[m])});
        const r1=v=>Math.round(v*10)/10,l=LOG[ds];
        if(l&&Math.abs((l.k||0)-t.k)<1&&Math.abs((l.p||0)-t.p)<0.5&&Math.abs((l.g||0)-t.g)<0.5)return;
        ch.push([ds,l?l.k:0,Math.round(t.k)]);
        LOG[ds]={k:Math.round(t.k),p:r1(t.p),g:r1(t.g),l:r1(t.l),f:r1(t.f)};LOGD[ds]=D})});
    if(ch.length){saveLog();lsw('cp-logd',LOGD)}
    return ch}catch(e){return []}}
function saveWeek(){WEEKS[wMonISO(WOFF)]=WEEK;const o={};Object.keys(WEEKS).forEach(k=>{if(WEEKS[k].some(d=>d.length))o[k]=WEEKS[k]});lsw('cp-weeks',o);if(WOFF===0)weekToDay();syncPast()}
const DS=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const wToday=()=>(new Date().getDay()+6)%7;
const wDate=i=>{const d=new Date();d.setDate(d.getDate()+i-wToday()+7*WOFF);return d};
const wFmt=d=>String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
state.wd=wToday();state.wsl='dej';
const wsl=e=>SLOTS.some(x=>x[0]===e.sl)?e.sl:'dej';
function wTot(day){return day.reduce((a,e)=>{const x=ent(e);for(const m of ['k','p','g','l','f'])a[m]+=x[m];return a},{k:0,p:0,g:0,l:0,f:0,s:0,a:0,e:0,d:0})}
const SVG_C='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',SVG_J='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>';
function renderWeek(){
  loadWeek();
  const T=targets(isoD(wDate(state.wd))),di=state.wd,day=WEEK[di],t=wTot(day);
  const wl=WOFF===0?'Cette semaine':WOFF===1?'Semaine prochaine':WOFF===-1?'Semaine dernière':WOFF>0?'Dans '+WOFF+' semaines':'Il y a '+(-WOFF)+' semaines',
    w0=wDate(0),w6=wDate(6),rng='Du '+w0.getDate()+(w0.getMonth()!==w6.getMonth()?' '+MOIS[w0.getMonth()]:'')+' au '+w6.getDate()+' '+MOIS[w6.getMonth()]+(w0.getFullYear()!==new Date().getFullYear()?' '+w6.getFullYear():'');
  const pk=wMonISO(WOFF-1),pw=WEEKS[pk],canCopy=!WEEK.some(d=>d.length)&&pw&&pw.some(d=>d.length);
  let h='<h2>Semaine</h2><div class="wnav"><button type="button" data-wnav="-1" aria-label="Semaine précédente">‹</button><div><b>'+wl+'</b><span>'+rng+'</span></div><button type="button" data-wnav="1" aria-label="Semaine suivante">›</button></div>'+(WOFF!==0?'<div class="dact" style="margin:0 0 8px"><button type="button" data-wnav="0">↩ Revenir à cette semaine</button></div>':'')+(canCopy?'<div class="dact" style="margin:0 0 8px"><button type="button" data-wprev>📋 Reprendre le planning de la semaine d\'avant</button></div>':'')+'<p class="note" style="display:none"><b></b></p><p class="note">Prépare chaque jour à l\'avance ('+T.k+' kcal par jour, réglable dans Moi). Touche un jour, ajoute tes repas, puis envoie-le dans « Journée » ou toute la semaine dans les courses.</p>';
  h+='<div class="wtabs" role="tablist">'+WEEK.map((dd,i)=>{const k=wTot(dd).k,TT=targets(isoD(wDate(i))),ok=k>0&&Math.abs(k-TT.k)<=TT.k*0.08;return '<button type="button" role="tab" class="'+(i===di?'on':'')+(WOFF===0&&i===wToday()?' td':'')+'" data-wd="'+i+'"><b>'+DS[i]+'</b><em class="wdt">'+wDate(i).getDate()+'</em><small>'+(k?Math.round(k):'–')+'</small><i class="'+(k?(ok?'g':'o'):'')+'"></i></button>'}).join('')+'</div>';
  h+=secT('Planning du jour',DN[di])+''; {const kp=Math.round(t.k/T.k*100),rk=T.k-t.k;const bt=(c,lab,v,tg,lim)=>{const pc=Math.min(100,Math.round(v/tg*100)),d=tg-v,sub=lab+' · '+(d>=0?'reste '+num(d,1)+' g':(lim?'+':'')+num(-d,1)+' g au-dessus');return '<div class="bt '+c+'"><b>'+num(v,1)+' / '+fmtN(tg)+' g</b><span>'+sub+'</span><i><u style="width:'+pc+'%"></u></i></div>'};h+='<div class="sum"><div class="mh"><span>'+DN[di]+' '+wDate(di).getDate()+' '+MOIS[wDate(di).getMonth()]+(WOFF===0&&di===wToday()?' · aujourd\'hui':'')+'</span></div><div class="hero2" style="border:0;box-shadow:none;background:none;padding:0;margin:0"><div class="rw">'+ring(kp)+'<div class="rc"><b>'+fmtN(Math.abs(rk))+'</b><span>'+(rk>=0?'kcal restantes':'kcal en trop')+'</span></div></div><div class="hm"><h3>'+fmtN(t.k)+' <small style="font-size:13px;font-weight:600;color:var(--muted)">/ '+fmtN(T.k)+' kcal</small></h3><div class="pbar"><i style="width:'+Math.min(100,kp)+'%"></i></div><small>'+(t.p>=T.p?'Objectif protéines atteint.':'Encore '+num(Math.max(0,T.p-t.p),1)+' g de protéines.')+'</small></div></div><div class="bento">'+bt('t-p','Protéines',t.p,T.p,false)+bt('t-g','Glucides',t.g,T.g,false)+bt('t-l','Lipides',t.l,T.l,true)+bt('t-f','Fibres',t.f,T.f,false)+'</div></div>';}
  SLOTS.forEach(([sk,sl])=>{
    const es=day.map((e,j)=>[e,j]).filter(x=>wsl(x[0])===sk);
    h+='<div class="slot"><div class="sh"><i class="sic s-'+sk+'">'+SLI[sk]+'</i><div class="sht"><h3>'+sl+'</h3><small>'+SLS[sk]+'</small></div><span>'+num(es.reduce((a,x)=>a+ent(x[0]).k,0),0)+' kcal</span></div>';
    es.forEach(([e,j])=>{const x=ent(e);const fs=/FatSecret/i.test(x.n);const nm=esc(String(x.n).replace(/^FatSecret\s*·\s*/i,'').replace(/^Journal FatSecret/i,'Total du jour'));
      let stp=(fs?'':qpUI('w',di,j,e,true)+adjUI('w',di,j,e));stp+=advMv('w:'+di+':'+j,mvUI('w',di,j)+medUI('w',di,j,e));
      h+='<div class="ent ent2"><div class="eh"><b>'+nm+'</b>'+(fs?'<em class="tg">FatSecret</em>':(e.o?'<em class="tg">Ajusté</em>':''))+entBtn('w:'+di+':'+j)+'<button type="button" class="ex" data-wx="'+di+':'+j+'" aria-label="Retirer">✕</button></div><div class="em"><i class="mk">'+num(x.k,0)+' kcal</i><i><u>P</u>'+num(x.p)+'</i><i><u>G</u>'+num(x.g)+'</i><i><u>L</u>'+num(x.l)+'</i><i><u>F</u>'+num(x.f)+'</i></div>'+(entOpen('w:'+di+':'+j)?stp:'')+'</div>'});
    h+='<div class="sa"><button type="button" data-wpick="'+sk+'">+ Recette</button><button type="button" data-wfree="'+sk+'">+ Aliment</button><button type="button" data-wmeal="'+sk+'">★ Repas type</button></div>';
    if(state.wpick===sk)h+='<div class="pk"><input id="wqs" type="search" placeholder="Chercher une recette ou un ingrédient" value="'+esc(state.wq)+'" aria-label="Chercher une recette"><div id="wl"></div></div>';
    if(state.wfree===sk){const I=(id,l)=>'<label>'+l+'<input id="'+id+'" inputmode="decimal" placeholder="0"></label>';h+='<div class="pf"><div class="nf"><h4>Ajouter un aliment</h4><button type="button" class="nfph" data-nphoto="w"><span>📷</span><b>Photographier l\'étiquette</b><small>Remplit les valeurs automatiquement</small></button><input type="file" id="nphf" accept="image/*" capture="environment" hidden><div id="nphs" class="note nphs" hidden></div><button type="button" class="nfscan" data-scan="wk">📷 Scanner un code-barres</button><input id="wfs" type="search" placeholder="🔍  Chercher dans mes aliments ou la base" autocomplete="off"><div id="wfsr" class="fsr"></div><input id="wfn" type="text" placeholder="Nom de l\'aliment" aria-label="Nom"><div class="g2"><label>Valeurs données<select id="wfm"><option value="100">pour 100 g/ml</option><option value="1">pour la portion</option></select></label>'+I('wfq','Quantité (g ou ml)')+'</div><div class="pfg nfm">'+I('wfk','kcal')+I('wfp','Prot')+I('wfg','Gluc')+I('wfl','Lip')+I('wff','Fibres')+'</div><div class="dact"><button type="button" class="pri" data-wfadd="'+sk+'">Ajouter</button></div></div></div>'}
    if(state.wmeal===sk)h+='<div class="pf">'+(MEALS.length?MEALS.map((m,i)=>state.delc==='M'+i?'<div class="mealrow"><span style="flex:1;font-size:13.5px">Supprimer « '+esc(m.n)+' » ?</span><button type="button" data-wmdelok="'+i+'">Oui</button><button type="button" data-wmdelno="1">Non</button></div>':'<div class="mealrow"><button type="button" class="mb2" data-wmuse="'+sk+':'+i+'"><b>'+esc(m.n)+'</b> <small>'+Math.round(m.e.reduce((a,e)=>a+ent(e).k,0))+' kcal · '+m.e.length+' élément'+(m.e.length>1?'s':'')+'</small></button><button type="button" data-wmdel="'+i+'" aria-label="Supprimer">✕</button></div>').join(''):'<p class="note" style="margin:0">Aucun repas type pour l\'instant.</p>')+(es.length?'<div class="mealrow"><input id="wmname" type="text" placeholder="Nom du repas type" style="flex:1;font:inherit;min-height:44px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-width:0"><button type="button" data-wmsave="'+sk+'">Enregistrer ce repas</button></div>':'<p class="note" style="margin:6px 0 0">Compose d\'abord un repas pour pouvoir l\'enregistrer.</p>')+'</div>';
    h+='</div>';
  });
  const sg=suggestions2(t,T,80);
  if(sg.length){h+='<div class="sug"><h3>Ajouter une recette</h3><div class="fdm"><div class="k"><b>'+num(T.k-t.k,0)+'</b><span>kcal restantes</span></div><div><b>'+num(Math.max(0,T.p-t.p),0)+'</b><span>Prot</span></div><div><b>'+num(Math.max(0,T.g-t.g),0)+'</b><span>Gluc</span></div><div><b>'+num(Math.max(0,T.l-t.l),0)+'</b><span>Lip</span></div><div><b>'+num(Math.max(0,T.f-t.f),0)+'</b><span>Fibres</span></div></div><div class="addto2"><span>Ajouter à</span><div class="seg4">'+SLOTS.map(([k,l])=>'<button type="button" data-sugsl="w:'+k+'" aria-pressed="'+(state.wsl===k)+'">'+SLS[k]+'</button>').join('')+'</div></div><select class="sugsel" id="wsugsel" hidden>'+SLOTS.map(([k,l])=>'<option value="'+k+'"'+(state.wsl===k?' selected':'')+'>'+l+'</option>').join('')+'</select>';
    h+=sugList(sg,'w','data-wsug','');h+='</div>'}
  h+='<div class="sum fin"><div class="sech"><h3>Actions</h3></div><div class="fing">'+(day.length?'<button type="button" data-wact="use"><span class="ic">'+SVG_J+'</span><b>Journée</b><small>Mettre ce jour dans « Journée »</small></button>':'')+'<button type="button" data-wact="cart"><span class="ic">'+SVG_C+'</span><b>Courses</b><small>Toute la semaine dans ma liste</small></button></div>'+((SVD.length||day.length)?'<div class="finsel">'+(SVD.length?'<select class="sugsel" data-wload="'+di+'" aria-label="Charger une journée enregistrée"><option value="">Charger une journée…</option>'+SVD.map((d,j)=>'<option value="'+j+'">'+esc(d.n)+'</option>').join('')+'</select>':'')+(day.length?'<select class="sugsel" id="wcp" aria-label="Copier ce jour vers"><option value="">Copier ce jour vers…</option>'+DN.map((n,i)=>i===di?'':'<option value="'+i+'">'+n+'</option>').join('')+'</select>':'')+'</div>':'')+'<div class="finc">'+(state.wconf?'<button type="button" data-wact="clr2">Oui, tout vider</button><button type="button" data-wact="no">Annuler</button>':'<button type="button" class="lnk" data-wact="clr">Vider la semaine</button>')+'</div></div>';
  if(state.wmsg)h+='<p class="msg">'+esc(state.wmsg)+'</p>';
  if(state.wctx)h+='<textarea id="wctx" readonly rows="9" class="ctx">'+esc(state.wctx)+'</textarea>';
  $('week').innerHTML=h;
  if(state.wpick)fillWeekPick();
  if(state.wctx&&$('wctx')){$('wctx').focus();$('wctx').select()}
}
function fillWeekPick(){
  const q=norm(state.wq||'');
  const l=R.filter(r=>!q||r.s.includes(q)).sort((a,b)=>(FAV.has(b.i)?1:0)-(FAV.has(a.i)?1:0)).slice(0,60);
  $('wl').innerHTML=l.length?l.map(r=>'<button type="button" class="pi" data-waddr="'+r.i+'"><span>'+(FAV.has(r.i)?'★ ':'')+esc(r.n)+'</span><small>'+r.k+' kcal · P '+r.p+'</small></button>').join(''):'<p class="note">Aucune recette trouvée.</p>';
}
function weekText(){
  const o=['Planning de la semaine'];
  WEEK.forEach((day,di)=>{if(!day.length)return;let k=0;day.forEach(e=>k+=ent(e).k);o.push('','== '+DN[di]+' ('+num(k,0)+' kcal) ==');day.forEach(e=>{const x=ent(e);o.push('- '+x.n+((e.q||1)!==1?' ×'+num(e.q):''))})});
  return o.join('\n');
}
let WF={};
document.addEventListener('input',e=>{if(e.target.id==='wqs'){state.wq=e.target.value;fillWeekPick()}
  if(e.target.id==='wfs'){const q=nrm(e.target.value.trim()),box=$('wfsr');if(!q){box.innerHTML='';return}const mine=FOODS.map((f,i)=>[f,i]).filter(x=>nrm(x[0].n).includes(q)).map(x=>'<button type="button" data-wfpm="'+x[1]+'"><b>★ '+esc(x[0].n)+'</b><span>'+(x[0].per===100?'100 '+(x[0].un||'g'):'portion')+' : '+Math.round(x[0].k)+' kcal · P '+num(x[0].p,0)+'</span></button>');const r=F100.map((f,i)=>[f,i]).filter(x=>nrm(x[0][0]).includes(q)).slice(0,6).map(x=>'<button type="button" data-wfpb="'+x[1]+'"><b>'+esc(x[0][0])+'</b><span>pour 100 '+(x[0][6]||'g')+' : '+x[0][1]+' kcal · P '+x[0][2]+'</span></button>');box.innerHTML=mine.length+r.length?mine.join('')+r.join(''):'<small>Aucun résultat : saisis les valeurs toi-même.</small>'}});
document.addEventListener('change',e=>{
  if(e.target.id==='wsugsel'){state.wsl=e.target.value;return}
  if(e.target.id==='wcp'&&e.target.value!==''){const to=+e.target.value;WEEK[to]=WEEK[to].concat(JSON.parse(JSON.stringify(WEEK[state.wd])));saveWeek();state.wd=to;state.wmsg='Jour copié vers '+DN[to]+'.';renderWeek();return}
  const sel=e.target.closest('[data-wload]');if(!sel||sel.value==='')return;
  const x=SVD[+sel.value];if(!x)return;const di=+sel.dataset.wload;
  SLOTS.forEach(([k])=>(x.d[k]||[]).forEach(en=>{if(en.x!==undefined||R.some(r=>r.i===en.r)){const c=JSON.parse(JSON.stringify(en));c.sl=k;WEEK[di].push(c)}}));
  saveWeek();renderWeek();
});
document.addEventListener('click',e=>{
  if(state.view!=='sem')return;
  const b=e.target.closest('#week button');if(!b)return;const d=b.dataset;
  if(d.wfree!==undefined){state.wfree=state.wfree===d.wfree?null:d.wfree;state.wpick=null;state.wmeal=null;renderWeek();return}
  if(d.wfpm!==undefined){const f=FOODS[+d.wfpm];if(f){$('wfn').value=f.n;$('wfm').value=f.per===100?'100':'1';$('wfq').value=f.qty||'';[['wfk','k'],['wfp','p'],['wfg','g'],['wfl','l'],['wff','f']].forEach(([i,k])=>$(i).value=f[k]||'');WF={s:f.s,a:f.a,e:f.e};$('wfsr').innerHTML='';$('wfs').value=''}return}
  if(d.wfpb!==undefined){const f=F100[+d.wfpb];if(f){$('wfn').value=f[0];$('wfm').value='100';$('wfq').value=(UN[f[0]]&&UN[f[0]][1])||'';[['wfk',1],['wfp',2],['wfg',3],['wfl',4],['wff',5]].forEach(([i,k])=>$(i).value=f[k]||'');WF={};$('wfsr').innerHTML='';$('wfs').value=''}return}
  if(d.wfadd){const v=id=>parseFloat(String($(id).value).replace(',','.'))||0,per=$('wfm').value==='100',q=v('wfq');if(per&&!q){state.wmsg='Indique la quantité en g ou ml.';renderWeek();if(window.toast)toast('Indique la quantité (g ou ml) avant d\'ajouter.',true);return}const m=per?q/100:1,n=($('wfn').value||'').trim()||'Aliment';if(!(v('wfk')||v('wfp'))){state.wmsg='Indique au moins les kcal ou les protéines.';renderWeek();return}
    const it={x:n+(per?' ('+q+' g)':''),k:v('wfk')*m,p:v('wfp')*m,g:v('wfg')*m,l:v('wfl')*m,f:v('wff')*m,q:1,sl:d.wfadd};if(WF.s!==undefined||WF.a!==undefined||WF.e!==undefined){it.s=(WF.s||0)*m;it.a=(WF.a||0)*m;it.e=(WF.e||0)*m}
    WEEK[state.wd].push(it);saveWeek();WF={};state.wfree=null;state.wmsg='';renderWeek();return}
  if(d.wnav!==undefined){WOFF=+d.wnav===0?0:WOFF+ +d.wnav;if(WOFF===0)state.wd=wToday();state.wpick=null;state.wmeal=null;state.wmsg='';renderWeek();return}
  if(e.target.closest('[data-wprev]')){const pw=WEEKS[wMonISO(WOFF-1)];if(pw){WEEKS[wMonISO(WOFF)]=JSON.parse(JSON.stringify(pw));loadWeek();saveWeek();state.wmsg='Planning repris de la semaine d\'avant.';renderWeek()}return}
  if(d.wd!==undefined){state.wd=+d.wd;state.wpick=null;state.wmeal=null;state.wmsg='';renderWeek();return}
  if(d.wpick!==undefined){state.wpick=state.wpick===d.wpick?null:d.wpick;state.wmeal=null;state.wq='';renderWeek();return}
  if(d.wmsave){const items=WEEK[state.wd].filter(e=>wsl(e)===d.wmsave).map(e=>{const c=JSON.parse(JSON.stringify(e));delete c.sl;return c});if(!items.length)return;const n=(($('wmname')||{}).value||'').trim()||('Repas '+(MEALS.length+1));MEALS.unshift({n,e:items});MEALS=MEALS.slice(0,300);lsw('cp-meals',MEALS);if(window.toast)toast('✓ Repas type enregistré');renderWeek();return}
  if(d.wmdel!==undefined){state.delc='M'+d.wmdel;renderWeek();return}
  if(d.wmdelno){state.delc=null;renderWeek();return}
  if(d.wmdelok!==undefined){MEALS.splice(+d.wmdelok,1);lsw('cp-meals',MEALS);state.delc=null;renderWeek();return}
  if(d.wmeal!==undefined){state.wmeal=state.wmeal===d.wmeal?null:d.wmeal;state.wpick=null;renderWeek();return}
  if(d.wmuse){const [sl,i]=d.wmuse.split(':');(MEALS[+i]?MEALS[+i].e:[]).forEach(e=>{const c=JSON.parse(JSON.stringify(e));c.sl=sl;WEEK[state.wd].push(c)});saveWeek();state.wmeal=null;renderWeek();return}
  if(d.wsug){const sl=($('wsugsel')||{}).value||'dej';state.wsl=sl;WEEK[state.wd].push({r:+d.wsug,q:+d.q||1,sl});saveWeek();renderWeek();return}
  if(d.waddr){WEEK[state.wd].push({r:+d.waddr,q:1,sl:state.wpick});saveWeek();state.wpick=null;renderWeek();return}
  if(d.wq){const [di,j,dl]=d.wq.split(':');const en=WEEK[+di][+j];en.q=Math.max(0.25,Math.round(((en.q||1)+0.25*(+dl))*4)/4);saveWeek();renderWeek();return}
  if(d.wact==='use'){const n=WEEK[state.wd].length;const sync=(WOFF===0&&state.wd===wToday());if(!sync)WEEK[state.wd].forEach(e=>{const c=JSON.parse(JSON.stringify(e));const sl=wsl(c);delete c.sl;DAY[sl].push(c)});if(!sync)saveDay();state.view='jr';renderViews();render();window.scrollTo(0,0);return}
  if(d.wx){const [di,j]=d.wx.split(':');WEEK[+di].splice(+j,1);saveWeek();renderWeek();return}
  if(d.wact==='cart'){const c={};WEEK.forEach(day=>day.forEach(en=>{if(en.r!==undefined)c[en.r]=(c[en.r]||0)+effQ(en)}));Object.keys(c).forEach(k=>{SEL.add(+k);PORT[+k]=Math.max(1,Math.min(9,Math.ceil(c[k]-0.001)))});saveSel();saveX();state.view='crs';state.cmode='rec';renderViews();render();window.scrollTo(0,0);return}
  if(d.wact==='copy'){const t=weekText();const fb=()=>{state.wctx=t;renderWeek()};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}return}
  if(d.wact==='clr'){state.wconf=true;renderWeek();return}
  if(d.wact==='no'){state.wconf=false;renderWeek();return}
  if(d.wact==='clr2'){WEEK=[[],[],[],[],[],[],[]];saveWeek();state.wconf=false;state.wctx='';renderWeek();return}
});

/* ===== Suivi du poids ===== */
state.wm='w';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fdate=d=>d.slice(8,10)+'/'+d.slice(5,7);
const WM={w:['Poids','kg','w'],b:['% de masse grasse','%','b'],mg:['Masse grasse','kg','mg'],m:['Muscle squelettique','kg','m'],t:['Tour de taille','cm','t'],vf:['Graisse viscérale','','vf'],bmr:['Métabolisme','kcal','bmr'],wa:['Eau','%','wa']};
const SI=p=>'<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="'+p+'"/></svg>';
const SIC={bars:'M5 20V10M12 20V4M19 20v-7',flame:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 1-2 0-5 0-7z',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z',plus:'M12 5v14M5 12h14',chart:'M3 17l5-6 4 4 8-9',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3',dl:'M12 4v11M7 11l5 5 5-5M5 20h14',steps:'M8 4c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5zM16 10c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',star:'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',copy:'M9 9h10v11H9zM5 5h10v3'};
let OPEN={};try{localStorage.removeItem('cp-open')}catch(e){}
const blk=(key,ico,title,sub,body,def)=>'<details class="blk" data-k="'+key+'"'+(OPEN[key]?' open':'')+'><summary><span class="bi">'+SI(SIC[ico])+'</span><span>'+title+(sub?' <small>'+sub+'</small>':'')+'</span></summary><div class="bb">'+body+'</div></details>';
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('blk')&&t.dataset.k){OPEN[t.dataset.k]=t.open;lsw('cp-open',OPEN)}},true);
function chartSvg(pts,opt){
  opt=opt||{};
  if(pts.length<2)return '<p class="note">Ajoute au moins 2 mesures pour voir la courbe.</p>';
  const W=360,H=200,pl=40,pr=12,pt=12,pb=26;
  const xs=pts.map(p=>p.t),vs=pts.map(p=>p.v);
  const avg=opt.avg?pts.map(p=>{const w=pts.filter(q=>q.t<=p.t&&p.t-q.t<=6*864e5);return{t:p.t,v:w.reduce((s,q)=>s+q.v,0)/w.length}}):null;
  const x0=Math.min(...xs),x1=Math.max(...xs);
  let vmin=Math.min(...vs),vmax=Math.max(...vs);
  if(opt.zone){vmin=Math.min(vmin,opt.zone[0]);vmax=Math.max(vmax,opt.zone[1])}
  const pad=(vmax-vmin)*0.15||0.5,lo=vmin-pad,hi=vmax+pad;
  const X=t=>pl+(x1===x0?0:(t-x0)/(x1-x0))*(W-pl-pr),Y=v=>pt+(1-(v-lo)/(hi-lo))*(H-pt-pb);
  let g='';
  if(opt.zone){const ya=Y(opt.zone[1]),yb=Y(opt.zone[0]);g+='<rect x="'+pl+'" y="'+ya.toFixed(1)+'" width="'+(W-pl-pr)+'" height="'+Math.max(2,yb-ya).toFixed(1)+'" style="fill:var(--m-f)" opacity=".16"/><text x="'+(W-pr-4)+'" y="'+(ya+12).toFixed(1)+'" text-anchor="end" font-size="10.5" style="fill:var(--muted)">zone cible</text>'}
  for(let k=0;k<4;k++){const v=lo+(hi-lo)*k/3,y=Y(v);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y.toFixed(1)+'" y2="'+y.toFixed(1)+'" style="stroke:var(--line)" stroke-width="1"/><text x="'+(pl-6)+'" y="'+(y+4).toFixed(1)+'" text-anchor="end" font-size="11" style="fill:var(--muted)">'+num(v,1)+'</text>'}
  const line=a=>a.map(p=>X(p.t).toFixed(1)+','+Y(p.v).toFixed(1)).join(' ');
  g+='<polyline points="'+line(pts)+'" fill="none" style="stroke:var(--m-p)" stroke-width="'+(avg?1.5:2.5)+'" stroke-opacity="'+(avg?.45:1)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  pts.forEach(p=>{g+='<circle cx="'+X(p.t).toFixed(1)+'" cy="'+Y(p.v).toFixed(1)+'" r="'+(avg?2.6:3.5)+'" style="fill:var(--m-p)" opacity="'+(avg?.6:1)+'"/>'});
  if(avg)g+='<polyline points="'+line(avg)+'" fill="none" style="stroke:var(--m-g)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  g+='<text x="'+pl+'" y="'+(H-6)+'" font-size="11" style="fill:var(--muted)">'+fdate(pts[0].d)+'</text><text x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end" font-size="11" style="fill:var(--muted)">'+fdate(pts[pts.length-1].d)+'</text>';
  const leg=avg?'<p class="note" style="margin:6px 0 0"><span style="color:var(--m-p)">●</span> pesées du matin · <span style="color:var(--m-g)">●</span> moyenne glissante 7 jours · <span style="color:var(--m-f)">▮</span> zone cible</p>':'';
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Courbe">'+g+'</svg>'+leg;
}
let BODY=Object.assign({h:169,zmin:67,zmax:69,act:1.55,kc:0},ls('cp-body',{}));
/* v256 : niveau d'activité réglé une fois à 1,55 (actif, 3 à 5 séances) au lieu de 1,725 ; modifiable ensuite dans Corps */
try{if(!ls('cp-act256',0)){if(BODY.act===1.725){BODY.act=1.55;lsw('cp-body',BODY)}lsw('cp-act256',1)}}catch(e){}
const wkey=x=>x.d+(x.s?'s':'');
const DAYMS=864e5,dms=d=>Date.parse(d+'T00:00:00');
const mean=(arr,f)=>{const v=arr.map(f).filter(x=>x>0);return v.length?v.reduce((s,x)=>s+x,0)/v.length:0};
const mgOf=x=>(x.w&&x.b)?x.w*x.b/100:0;
function ptVal(x,key){return key==='mg'?mgOf(x):(x[key]||0)}
function bodyStats(){
  const am=WT.filter(x=>!x.s&&x.w).sort((a,b)=>a.d<b.d?-1:1);
  if(!am.length)return null;
  const last=am[am.length-1],lt=dms(last.d);
  const inR=(a,b)=>am.filter(x=>{const dd=(lt-dms(x.d))/DAYMS;return dd>=a&&dd<=b});
  const c7=inR(0,6),p7=inR(7,13),a7=mean(c7,x=>x.w),pa=mean(p7,x=>x.w);
  const wd=WT.filter(x=>x.t).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  return{am,last,first:am[0],span:(lt-dms(am[0].d))/DAYMS,a7,n7:c7.length,pa,np:p7.length,rate:(p7.length>=2&&c7.length>=2)?a7-pa:null,
    bmr:mean(c7,x=>x.bmr)||last.bmr||0,t:wd.length?wd[wd.length-1].t:0};
}
function bodyAnalysis(){
  const S=bodyStats();if(!S)return null;
  const L=S.last,H=BODY.h/100,T=targets();
  const o={S,L,imc:L.w/(H*H),mg:mgOf(L),kc:BODY.kc||T.k};
  o.maigre=o.mg?L.w-o.mg:0;o.ffmi=o.maigre?o.maigre/(H*H):0;
  o.whtr=S.t?S.t/BODY.h:0;o.pkg=T.p/S.a7;o.T=T;
  o.tdee=S.bmr?S.bmr*BODY.act:0;
  {const rt=realTDEE();o.real=rt.ok?rt.C:null}
  o.bal=o.tdee?o.kc-(o.real||o.tdee):null;
  o.balKg=o.bal===null?null:o.bal*7/7700;
  const f0=S.am.find(x=>x.b),m0=S.am.find(x=>x.m);
  o.dFat=(f0&&o.mg)?o.mg-mgOf(f0):null;o.fatFrom=f0?f0.d:'';
  o.dMus=(m0&&L.m)?L.m-m0.m:null;
  return o;
}
function imcCat(v){return v<18.5?'insuffisant':v<25?'normal (sain)':v<30?'surpoids':'obésité'}
function alerts(o){
  const A=[],S=o.S;
  if(S.a7>BODY.zmax)A.push(['warn','Moyenne 7 jours ('+num(S.a7,1)+' kg) au-dessus de ton plafond de '+num(BODY.zmax,1)+' kg : repasse en déficit ou gèle le palier calorique.']);
  else if(S.a7>=BODY.zmin)A.push(['ok','Moyenne 7 jours ('+num(S.a7,1)+' kg) dans ta zone cible ('+num(BODY.zmin,1)+' à '+num(BODY.zmax,1)+' kg).']);
  else A.push(['info','Moyenne 7 jours ('+num(S.a7,1)+' kg) sous ta zone cible : tu peux monter les calories sans risque.']);
  if(S.rate!==null&&S.span<13)A.push(['info','Tendance provisoire : moins de 2 semaines de pesées, elle bouge encore beaucoup d\'un jour à l\'autre.']);
  if(S.rate===null)A.push(['info','Pas encore assez de pesées du matin sur deux semaines pour calculer la tendance hebdomadaire (il en faut au moins 2 par semaine).']);
  else if(S.rate>0.5)A.push(['warn','Tendance : '+num(S.rate,2)+' kg par semaine. Prise rapide, une partie sera du gras : ne monte pas au palier suivant tout de suite.']);
  else if(S.rate>0.25)A.push(['info','Tendance : +'+num(S.rate,2)+' kg par semaine. Prise lente, correct pour la recomposition.']);
  else if(S.rate>=-0.25)A.push(['ok','Tendance : '+(S.rate>0?'+':'')+num(S.rate,2)+' kg par semaine. Poids stable.']);
  else if(S.rate>=-0.6)A.push(['info','Tendance : '+num(S.rate,2)+' kg par semaine. Légère baisse.']);
  else A.push(['warn','Tendance : '+num(S.rate,2)+' kg par semaine. Perte rapide : monte les calories pour garder ton muscle.']);
  if(o.dFat!==null&&o.fatFrom!==S.last.d)A.push([o.dFat>0.3?'warn':'ok','Masse grasse : '+(o.dFat>0?'+':'')+num(o.dFat,2)+' kg depuis le '+fdate(o.fatFrom)+'.']);
  if(o.dMus!==null&&o.dMus!==0)A.push(['info','Muscle squelettique : '+(o.dMus>0?'+':'')+num(o.dMus,1)+' kg depuis le début (la balance varie de ±1 kg d\'une pesée à l\'autre, regarde la tendance).']);
  if(S.last.vf>=10)A.push(['warn','Graisse viscérale à '+num(S.last.vf,1)+' : au-dessus de 9, le repère courant du « normal ».']);
  else if(S.last.vf)A.push(['ok','Graisse viscérale à '+num(S.last.vf,1)+' : dans le repère courant (9 ou moins).']);
  if(o.whtr)A.push([o.whtr>=0.5?'warn':'ok','Tour de taille / taille : '+num(o.whtr,2)+' ('+(o.whtr>=0.5?'au-dessus':'sous')+' le repère de 0,50).']);
  if(SEX==='f')A.push(['info','Le poids peut varier de 1 à 2 kg selon le cycle (rétention d\'eau) : compare des pesées prises au même moment du cycle et fie-toi à la moyenne.']);
  A.push([o.pkg>=1.6&&o.pkg<=2.4?'ok':'info','Protéines : '+num(o.pkg,2)+' g par kg avec tes '+o.T.p+' g. Pour muscler, 1,6 à 2,2 g/kg suffit ; au-delà, pas de gain supplémentaire attendu.']);
  return A;
}
function bodyRecap(o){
  const S=o.S,L=o.L,r=['Récap corps du '+fdate(L.d)+'/'+L.d.slice(0,4),
   'Poids du matin : '+num(L.w,1)+' kg | moyenne 7 j : '+num(S.a7,1)+' kg'+(S.rate!==null?' | tendance '+(S.rate>0?'+':'')+num(S.rate,2)+' kg/sem':''),
   'IMC '+num(o.imc,1)+(L.b?' | Gras '+num(L.b,1)+' % ('+num(o.mg,2)+' kg)':'')+(L.m?' | Muscle sq. '+num(L.m,1)+' kg':'')+(L.vf?' | Viscérale '+num(L.vf,1):'')+(S.bmr?' | Métabo '+Math.round(S.bmr)+' kcal':'')];
  if(S.t)r.push('Tour de taille : '+num(S.t,1)+' cm (ratio '+num(o.whtr,2)+')');
  if(o.tdee)r.push('Dépense estimée : '+Math.round(o.tdee)+' kcal/j | palier '+o.kc+' kcal');
  if(o.real)r.push('Dépense réelle estimée par la tendance : '+Math.round(o.real)+' kcal/j');
  r.push('Zone cible : '+num(BODY.zmin,1)+' à '+num(BODY.zmax,1)+' kg');
  return r.join('\n');
}
const FILL=[
 ['2026-11-10',0,68.1,0,19.3,29,52.1,8.5,1514,56.4,20.2,2.8],['2026-11-11',0,67.2,83,19.2,29,51.3,9,1490,56.2,20.3,2.9],
 ['2026-11-12',0,68.0,0,19.4,29,52,9,1510,56.3,20.2,2.8],['2026-11-14',0,67.1,0,19.2,29,51.3,9,1487,56.2,20.1,3],
 ['2026-11-15',0,66.7,0,18.9,29,51.1,8.5,1483,56.4,20.3,2.9],['2026-11-16',0,67.3,0,19.5,29,51.3,9,1490,56.3,20,2.8],
 ['2026-11-17',0,67.0,0,19.4,29,51.2,9,1486,56.3,20.1,2.8],['2026-11-18',0,66.8,0,19.2,29,51.2,8.5,1486,56.5,20.1,2.8],
 ['2026-11-11',1,68.7,0,0,0,0,0,0,0,0,0],['2026-11-12',1,68.3,0,19.1,30,52.5,8.5,1526,56.6,20.3,2.7],
 ['2026-11-15',1,68.3,0,19.0,30,52.7,8.5,1530,56.7,20.5,2.6],['2026-11-16',1,67.3,0,18.8,30,52,8,1511,56.9,20.4,2.6],
 ['2026-11-17',1,67.9,0,19.4,30,52.1,8.5,1514,56.6,20.2,2.6]];
function renderWeight(){
  const m=WM[state.wm],key=m[2],o=bodyAnalysis();
  const srt=WT.slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.s||0)-(b.s||0));
  const pts=srt.filter(x=>!x.s&&ptVal(x,key)).map(x=>({d:x.d,t:dms(x.d),v:ptVal(x,key)}));
  const I=(id,lab,ph)=>'<label>'+lab+'<input id="'+id+'" inputmode="decimal"'+(ph?' placeholder="'+ph+'"':'')+'></label>';
  const dg=key==='bmr'?0:key==='mg'?2:1;
  let h='<h2>Corps et poids</h2><p class="note">Les calculs utilisent seulement les pesées du matin. Il suffit du poids ou du tour de taille, le reste vient de ton impédancemètre.</p>';
  if(o){
    h+=blk('w-res','bars','Résumé','moyenne, IMC, composition',
     '<div class="kv"><div><b>'+num(o.L.w,1)+' kg</b><span>Dernière pesée ('+fdate(o.L.d)+')</span></div><div><b>'+num(o.S.a7,1)+' kg</b><span>Moyenne 7 jours ('+o.S.n7+' pesée'+(o.S.n7>1?'s':'')+')</span></div>'
     +'<div><b>'+(o.S.rate===null?'—':(o.S.rate>0?'+':'')+num(o.S.rate,2)+' kg')+'</b><span>Tendance par semaine'+(o.S.span<13?' (provisoire)':'')+'</span></div>'
     +'<div><b>'+num(o.imc,1)+'</b><span>IMC · '+imcCat(o.imc)+'</span></div>'
     +(o.S.t?(()=>{const tw=WT.filter(x=>x.t).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),f=tw[0],dt=f&&f.d!==tw[tw.length-1].d?o.S.t-f.t:null;return '<div><b>'+num(o.S.t,1)+' cm</b><span>Tour de taille'+(dt===null?'':' · '+(dt>0?'+':dt<0?'−':'')+num(Math.abs(dt),1)+' cm depuis le '+fdate(f.d))+'</span></div>'})():'')
     +(o.mg?'<div><b>'+num(o.mg,1)+' kg</b><span>Masse grasse ('+num(o.L.b,1)+' %)</span></div><div><b>'+num(o.maigre,1)+' kg</b><span>Masse maigre · FFMI '+num(o.ffmi,1)+'</span></div>':'')
     +(o.whtr?'<div><b>'+num(o.whtr,2)+'</b><span>Taille / hauteur (repère 0,50)</span></div>':'')
     +'<div><b>'+num(o.pkg,2)+' g/kg</b><span>Protéines ('+o.T.p+' g)</span></div></div>',true);
    if(o.tdee)h+=blk('w-cal','flame','Calories et métabolisme','dépense estimée',
     '<div class="kv"><div><b>'+Math.round(o.S.bmr)+'</b><span>Métabolisme de base (balance)</span></div><div><b>'+Math.round(o.tdee)+'</b><span>Formule ×'+num(BODY.act,3)+(o.real?' (moins fiable)':'')+'</span></div><div><b>'+o.kc+'</b><span>Calories mangées (palier)</span></div><div><b>'+(o.bal>0?'+':'')+Math.round(o.bal)+'</b><span>Écart par jour (palier − dépense réelle)</span></div>'
     +(o.real?'<div><b>'+Math.round(o.real)+'</b><span>Dépense réelle (méthodes combinées)</span></div>':'')+'</div><p class="note" style="margin:0">La balance surestime souvent le métabolisme : si ta dépense réelle est plus basse que l\'estimée, fie-toi à la réelle.</p>',false);
    h+=blk('w-al','bulb','Alertes et conseils',alerts(o).length+' points',
     '<div class="crs">'+alerts(o).map(a=>'<div class="al al-'+a[0]+'">'+esc(a[1])+'</div>').join('')+'</div>',true);
  }
  const WMP=['w','b','m','t'],wall=state.wmore||WMP.indexOf(state.wm)<0;let cb='<div class="views2">'+Object.keys(WM).filter(k=>wall||WMP.indexOf(k)>=0).map(k=>'<button type="button" data-wm="'+k+'" aria-pressed="'+(state.wm===k)+'">'+WM[k][0]+'</button>').join('')+(wall?'':'<button type="button" data-wmore="1">Plus de courbes</button>')+'</div>';
  if(pts.length){const last=pts[pts.length-1].v,first=pts[0].v,prev=pts.length>1?pts[Math.max(0,pts.length-8)].v:last;const dl=x=>(x>0?'+':'')+num(x,dg)+' '+m[1];
    cb+='<div class="kv"><div><b>'+num(last,dg)+' '+m[1]+'</b><span>Dernière mesure</span></div><div><b>'+dl(last-first)+'</b><span>Depuis le début</span></div><div><b>'+dl(last-prev)+'</b><span>Sur les 7 dernières mesures</span></div></div>';}
  cb+='<div class="sum">'+chartSvg(pts,key==='w'?{avg:true,zone:[BODY.zmin,BODY.zmax]}:{avg:false})+'</div>';
  h+=blk('w-chart','chart','Courbes',m[0],cb,true);
  if(srt.length)h+=blk('w-list','list','Mesures enregistrées',srt.length+' au total','<div class="crs">'+srt.slice(-12).reverse().map(x=>'<div class="rl"><span>'+fdate(x.d)+(x.s?' soir':' matin')+' · '+[x.w?num(x.w,1)+' kg':'',x.t?'taille '+num(x.t,1)+' cm':'',x.b?num(x.b,1)+' % gras':'',x.m?'muscle '+num(x.m,1):''].filter(Boolean).join(' · ')+'</span><button type="button" data-wdel="'+wkey(x)+'" aria-label="Supprimer">✕</button></div>').join('')+'</div>',false);
  h+=blk('w-add','plus','Saisir à la main','poids, taille, mesures',
    '<form class="fm" id="wf"><div class="g2"><label>Date<input type="date" id="wd" value="'+today()+'"></label><label>Pesée<select id="ws"><option value="0">Matin (à jeun)</option><option value="1">Soir / autre</option></select></label></div><div class="g2">'+I('ww','Poids (kg)','ex. 66,8')+I('wt','Tour de taille (cm)')+'</div>'
    +'<details class="flt"><summary>Mesures de l\'impédancemètre</summary><div class="g2" style="padding:8px 0 4px">'+I('wb','Graisse corporelle (%)')+I('wm2','Muscle squelettique (kg)')+I('wmt','Masse musculaire (kg)')+I('wvf','Graisse viscérale')+I('wbmr','Taux métabolique (kcal)')+I('wwa','Eau (%)')+I('wpr','Protéines (%)')+I('wbn','Densité minérale (kg)')+'</div></details>'
    +'<button type="submit">Enregistrer la mesure</button></form>',!o);
  $('weight').innerHTML=h;
  if($('bh')){$('bh').value=BODY.h;$('bkc').value=BODY.kc||'';$('bz1').value=BODY.zmin;$('bz2').value=BODY.zmax;$('bact').value=String(BODY.act)}
  if(state.brctx&&$('brctx')){$('brctx').focus();$('brctx').select()}
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='wf')return;e.preventDefault();
  const w=pnum($('ww').value)||0,g=id=>pnum($(id).value)||0;if(!w&&!g('wt')&&!g('wb')&&!g('wm2')){$('ww').focus();if(window.toast)toast('Entre au moins le poids ou le tour de taille.');return}
  const d=$('wd').value||today(),sv=$('ws').value==='1'?1:0;
  const en={d,s:sv,w,t:g('wt'),b:g('wb'),m:g('wm2'),mt:g('wmt'),vf:g('wvf'),bmr:g('wbmr'),wa:g('wwa'),pr:g('wpr'),bn:g('wbn')};
  const old=WT.find(x=>wkey(x)===wkey(en));if(old)for(const k in en){if(!en[k]&&old[k])en[k]=old[k]}
  WT=WT.filter(x=>wkey(x)!==wkey(en));WT.push(en);lsw('cp-w',WT);renderWeight();if(window.toast)toast('✓ Enregistré'+(w?'':' : tour de taille'));
});
document.addEventListener('click',e=>{
  if(state.view!=='poids')return;
  const b=e.target.closest('#weight button');if(!b)return;const d=b.dataset;
  if(d.wclip){(async()=>{try{const t=await navigator.clipboard.readText();if(!t)throw 0;$('wimp').value=t;const q=document.querySelector('[data-wimp]');if(q)q.click()}catch(x){state.wimsg='Lecture du presse-papiers refusée : colle le texte dans la zone, puis touche Importer.';renderWeight()}})();return}
  if(d.bset){BODY={h:pnum($('bh').value)||169,kc:pnum($('bkc').value)||0,zmin:pnum($('bz1').value)||67,zmax:pnum($('bz2').value)||69,act:pnum($('bact').value)||1.55};lsw('cp-body',BODY);if(state.view==='moi')renderMoi();else renderWeight();if(window.toast)toast('✓ Enregistré');return}
  if(d.brecap){const o=bodyAnalysis();if(!o)return;const t=bodyRecap(o);const fb=()=>{state.brctx=t;renderWeight()};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}return}
  if(d.wfill){FILL.forEach(r=>{const en={d:r[0],s:r[1],w:r[2],t:r[3],b:r[4],m:r[5],mt:r[6],vf:r[7],bmr:r[8],wa:r[9],pr:r[10],bn:r[11]};WT=WT.filter(x=>wkey(x)!==wkey(en));WT.push(en)});lsw('cp-w',WT);state.wimsg=FILL.length+' mesures chargées (matin et soir)';renderWeight();return}
  if(d.wimp){
    let ok=0,ko=0;const yr=new Date().getFullYear();
    $('wimp').value.split('\n').forEach(line=>{
      line=line.trim();if(!line)return;
      let d2=null,rest=line,m;
      if((m=line.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))){d2=m[1]+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[3]).padStart(2,'0');rest=line.replace(m[0],' ')}
      else if((m=line.match(/(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?/))){let y=m[3]?(m[3].length===2?2000+(+m[3]):+m[3]):yr;if(!m[3]&&new Date(y,+m[2]-1,+m[1])>new Date(Date.now()+864e5))y-=1;d2=y+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[1]).padStart(2,'0');rest=line.replace(m[0],' ')}
      const sv=/soir/i.test(rest)?1:0,nm=(rest.match(/\d+(?:[.,]\d+)?/g)||[]).map(pnum),w=nm[0]||0;
      if(d2&&w>=30&&w<=300&&!isNaN(dms(d2))){const old=WT.find(x=>x.d===d2&&!!x.s===!!sv)||{};WT=WT.filter(x=>!(x.d===d2&&!!x.s===!!sv));const en=Object.assign({},old,{d:d2,s:sv,w});['b','m','mt','vf','bmr','wa','pr','bn'].forEach((k,i)=>{if(nm[i+1]!==undefined)en[k]=nm[i+1]});if(en.b>0&&en.b<1)en.b=Math.round(en.b*1000)/10;WT.push(en);ok++}else ko++;
    });
    lsw('cp-w',WT);state.wimsg=ok+' mesure'+(ok>1?'s':'')+' importée'+(ok>1?'s':'')+(ko?' · '+ko+' ligne'+(ko>1?'s':'')+' ignorée'+(ko>1?'s':''):'');renderWeight();return}
  if(d.wmore){state.wmore=true;renderWeight();return}
  if(d.wm){state.wm=d.wm;renderWeight();return}
  if(d.wdel){WT=WT.filter(x=>wkey(x)!==d.wdel);lsw('cp-w',WT);renderWeight();return}
});


/* ===== Activité : pas, séances, calories brûlées ===== */
let ACT=ls('cp-act',{}),GOAL=ls('cp-goal',10000);
const SPORTS=[['Marche rapide',4.3],['Course à pied',9.8],['Foot',8],['Musculation',5],['Vélo',7.5],['Natation',7],['HIIT / circuit',8],['Autre sport',6]];
state.amsg2='';state.lmsg='';state.adate=today();
const LIVE={on:false,cnt:0,last:0,lp:9.8,prev:0,ev:0,wl:null};
function actDay(d){return ACT[d]||(ACT[d]={st:0,ses:[]})}
function saveAct(){lsw('cp-act',ACT)}
function wNow(){const S=bodyStats();return S?S.a7:70}
/* pas faits pendant une séance (déjà dans le compteur de la montre) : estimés si non saisis, pour ne pas les compter deux fois */
const SPM={'Marche rapide':110,'Course à pied':160,'Foot':110,'Musculation':15,'Vélo':0,'Natation':0,'HIIT / circuit':70,'Autre sport':40};
function sesSteps(x){return Math.round((x.min||0)*(SPM[x.n]||0))}
function actCalc(d){
  const a=ACT[d]||{st:0,ses:[]},kg=wNow(),S=bodyStats(),stepM=BODY.h*0.415/100;
  const spx=Math.min(a.st,a.ses.reduce((t,x)=>t+(x.sp<0?0:(x.sp>0?x.sp:sesSteps(x))),0)),walk=Math.max(0,a.st-spx);
  const kPas=0.55*kg*(walk*stepM/1000),kSes=a.ses.reduce((t,x)=>t+Math.max(0,x.m-1)*kg*x.min/60,0);
  const bmr=(S&&S.bmr)||22*kg,base=bmr+kPas+kSes;
  return{kg,km:a.st*stepM/1000,kPas,kSes,bmr,tot:base*1.08,min:a.ses.reduce((t,x)=>t+x.min,0)};
}
const _ac0=actCalc;
actCalc=function(d){const c=_ac0(d),j=neatAdj();c.neat=j;if(j>0)c.tot+=j;return c};
function wkStat(all,td){
  const dd=all.filter(d=>d<td),dn=dd.filter(d=>LOG[d]&&LOG[d].k>0),av=k=>dn.length?dn.reduce((q,d)=>q+(LOG[d][k]||0),0)/dn.length:null;
  const sd=dd.map(d=>(ACT[d]||{}).st||0).filter(x=>x>0),ws=WT.filter(x=>!x.s&&x.w>0&&all.indexOf(x.d)>=0&&x.d<=td),wt=dd.map(d=>(typeof WAT!=='undefined'&&WAT[d])||0).filter(x=>x>0);
  return{n:dn.length,k:av('k'),p:av('p'),g:av('g'),l:av('l'),f:av('f'),st:sd.length?sd.reduce((a,b)=>a+b,0)/sd.length:null,
    w:ws.length?ws.reduce((q,x)=>q+x.w,0)/ws.length:null,nw:ws.length,b:((a)=>a.length?a.reduce((q,x)=>q+x.b,0)/a.length:null)(ws.filter(x=>x.b>0)),m:((a)=>a.length?a.reduce((q,x)=>q+x.m,0)/a.length:null)(ws.filter(x=>x.m>0)),ses:dd.reduce((t,d)=>t+(((ACT[d]||{}).ses)||[]).length,0),wat:wt.length?wt.reduce((a,b)=>a+b,0)/wt.length:null,nwat:wt.length}
}
function wkTable(W,T0,C){
  const JL=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'],dn=d=>d<W.td&&LOG[d]&&LOG[d].k>0;
  if(!W.full.some(dn))return '';
  const wm=d=>{const x=WT.filter(y=>y.d===d&&!y.s&&y.w>0)[0];return x?num(x.w,1):'–'};
  const rows=W.full.map((d,i)=>{const l=dn(d)?LOG[d]:null,t=targets(d),st=(ACT[d]||{}).st||0;
    if(!l)return '<tr class="nil"><th>'+JL[i]+'</th><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>'+(st?fmtN(st):'–')+'</td><td>'+wm(d)+'</td></tr>';
    return '<tr><th>'+JL[i]+'</th><td'+(Math.abs(l.k-t.k)>100?' class="wkx"':'')+'>'+fmtN(Math.round(l.k))+'</td><td'+(l.p<t.p*0.95?' class="wkx"':'')+'>'+Math.round(l.p)+'</td><td>'+Math.round(l.g)+'</td><td'+(l.l>t.l+0.5?' class="wkx"':'')+'>'+Math.round(l.l)+'</td><td>'+num(l.f||0,0)+'</td><td>'+(st?fmtN(st):'–')+'</td><td>'+wm(d)+'</td></tr>'}).join('');
  const av=C&&C.k!==null?'<tr class="wka"><th>Moy.</th><td>'+fmtN(Math.round(C.k))+'</td><td>'+Math.round(C.p)+'</td><td>'+Math.round(C.g||0)+'</td><td>'+Math.round(C.l)+'</td><td>'+num(C.f,0)+'</td><td>'+(C.st!==null?fmtN(Math.round(C.st)):'–')+'</td><td>'+(C.w!==null?num(C.w,1):'–')+'</td></tr>':'';
  return '<div class="wkr wkt-w"><div class="wkh"><span class="wkl">Récap jour par jour</span></div><table class="wkt"><thead><tr><th></th><th>kcal</th><th>P</th><th>G</th><th>L</th><th>F</th><th>Pas</th><th>Kg</th></tr></thead><tbody>'+rows+av+'</tbody></table><p class="note" style="margin:6px 0 0;font-size:11.5px">Orange : kcal à plus de 100 du palier, protéines sous l\'objectif, lipides au-dessus. Kg = pesée du matin.</p></div>'}
function wkVisual(W){
  const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
    pv=W.full.map(d=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-7);return iso(x)}),
    C=wkStat(W.full,W.td),P=wkStat(pv,W.td),T0=targets(W.full[0]),JL=['L','M','M','J','V','S','D'];
  const dl=(v,pr,dec,unit)=>{if(v===null||pr===null||pr===undefined)return '';const f=Math.pow(10,dec),q=Math.round((v-pr)*f)/f;return '<span class="wkd">'+(q===0?'= identique à la semaine d\'avant':(q>0?'↑ +':'↓ −')+(dec?num(Math.abs(q),dec):fmtN(Math.abs(q)))+unit+' vs semaine d\'avant')+'</span>'};
  const dots=(fn,bc)=>'<span class="wkdots" style="--bc:'+bc+'">'+W.full.map((d,i)=>{if(d>=W.td)return '<u class="nil">'+JL[i]+'</u>';const l=LOG[d];if(!l||!(l.k>0))return '<u class="nil">'+JL[i]+'</u>';return '<u'+(fn(d,l)?' class="on"':'')+'>'+JL[i]+'</u>'}).join('')+'</span>';
  const pc=(v,t)=>Math.max(0,Math.min(100,Math.round(v/t*100)));
  const row=(lab,val,unit,bar,bc,foot,ex)=>'<div class="wkr" style="--bc:'+bc+'"><div class="wkh"><span class="wkl">'+lab+'</span><span class="wkv">'+val+' <small>'+unit+'</small></span></div>'+(bar===null?'':'<div class="wkb"><i style="width:'+bar+'%"></i></div>')+'<div class="wkf">'+foot+'</div>'+(ex||'')+'</div>';
  if(!C.n&&C.w===null)return '<p class="note" style="margin:0">Rien d\'enregistré cette semaine-là.</p>';
  let h='';
  if(C.k!==null){
    const nOk=W.full.filter(d=>d<W.td&&LOG[d]&&LOG[d].k>0&&Math.abs(LOG[d].k-targets(d).k)<=100).length,gap=Math.round(C.k-T0.k);
    h+=row('Calories',fmtN(Math.round(C.k)),'kcal / jour',pc(C.k,T0.k),'var(--accent)','<span>palier '+fmtN(T0.k)+' · '+(gap>0?'+':gap<0?'−':'')+fmtN(Math.abs(gap))+' · '+nOk+'/'+C.n+' jours à ±100</span>'+dl(C.k,P.k,0,' kcal'),'<div class="wkf" style="margin-top:8px"><span>Jours dans le palier</span>'+dots((d,l)=>Math.abs(l.k-targets(d).k)<=100,'var(--accent)')+'</div>');
    const okP=W.full.filter(d=>d<W.td&&LOG[d]&&LOG[d].k>0&&LOG[d].p>=T0.p*0.95).length;
    h+=row('Protéines',fmtN(Math.round(C.p)),'g / jour',pc(C.p,T0.p),'var(--m-p)','<span>objectif '+fmtN(T0.p)+' g · '+okP+'/'+C.n+' jours atteints</span>'+dl(C.p,P.p,0,' g'),'<div class="wkf" style="margin-top:8px"><span>Jours à l\'objectif</span>'+dots((d,l)=>l.p>=T0.p*0.95,'var(--m-p)')+'</div>');
    h+=row('Fibres',num(C.f,1),'g / jour',pc(C.f,T0.f),'var(--m-f)','<span>objectif '+fmtN(T0.f)+' g</span>'+dl(C.f,P.f,1,' g'));
    h+=row('Lipides',fmtN(Math.round(C.l)),'g / jour',pc(C.l,T0.l),'var(--m-l)','<span>à ne pas dépasser : '+fmtN(T0.l)+' g</span>'+dl(C.l,P.l,0,' g'));
  }
  if(C.w!==null)h+=row('Poids moyen',num(C.w,1),'kg',null,'var(--m-g)','<span>'+C.nw+' pesée'+(C.nw>1?'s':'')+' du matin</span>'+dl(C.w,P.w,1,' kg'));
  if(C.b!==null)h+=row('Gras',num(C.b,1),'%',null,'var(--m-l)','<span>moyenne des pesées</span>'+dl(C.b,P.b,1,' pt'));
  if(C.m!==null)h+=row('Muscle',num(C.m,1),'kg',null,'#E08A2E','<span>moyenne des pesées</span>'+dl(C.m,P.m,1,' kg'));
  if(C.st!==null)h+=row('Pas',fmtN(Math.round(C.st)),'/ jour',(typeof GOAL!=='undefined'&&GOAL>0)?pc(C.st,GOAL):null,'#E08A2E','<span>'+(typeof GOAL!=='undefined'&&GOAL>0?'objectif '+fmtN(GOAL):'')+'</span>'+dl(C.st,P.st,0,' pas'));
  if(C.ses>0||P.ses>0)h+=row('Séances',String(C.ses),C.ses>1?'cette semaine':'cette semaine',null,'#E08A2E','<span>semaine d\'avant : '+P.ses+'</span>');
  if(C.wat!==null)h+=row('Eau',num(C.wat/1000,1),'L / jour',(typeof WGOAL!=='undefined'&&WGOAL>0)?pc(C.wat,WGOAL):null,'var(--m-f)','<span>moyenne sur '+C.nwat+' jour'+(C.nwat>1?'s':'')+' où tu l\'as notée</span>');
  h+=wkTable(W,T0,C);
  return h;
}
function wkWin(){const pd=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pd(d.getMonth()+1)+'-'+pd(d.getDate()),n=new Date(),td=iso(n),dw=(n.getDay()+6)%7,last=dw===0,m0=new Date(n.getFullYear(),n.getMonth(),n.getDate()-dw-(last?7:0)),all=[];
  for(let i=0;i<7;i++)all.push(iso(new Date(m0.getFullYear(),m0.getMonth(),m0.getDate()+i)));
  const t0=targets(all[0]);return{td,last,full:all,all:all.filter(d=>d<=td),days:all.filter(d=>d<td),lbl:last?'semaine dernière':'cette semaine',tk:t0.k,tp:t0.p,tf:t0.f}}
function lastDays(n){const o=[];for(let i=n-1;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);o.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))}return o}
const JRS=['dim','lun','mar','mer','jeu','ven','sam'];
function palHome(){const pal=$('palier'),bar=document.querySelector('.bar');if(pal&&bar&&pal.parentNode!==bar.parentNode)bar.parentNode.insertBefore(pal,bar)}
function puRes(c){return '<b>Résultat</b> : calories de maintien environ '+fmtN(c.tdee)+' kcal. Paliers : '+c.pal.map(x=>x.k).join(' · ')+' kcal. Protéines '+c.p+' g, lipides '+c.l+' g, fibres '+c.f+' g, glucides '+c.pal[c.pi].g+' g (palier '+c.pal[c.pi].k+').'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-puc]');if(!b)return;
  if(b.dataset.puc==='calc'){const u={sex:$('pu-sex').value==='f'?'f':'h',age:pnum($('pu-age').value),h:pnum($('pu-h').value),w:pnum($('pu-w').value),act:$('pu-act').value,goal:$('pu-goal').value};
    if(!(u.age>=14&&u.age<=100&&u.h>=120&&u.h<=230&&u.w>=35&&u.w<=250)){$('pures').textContent='Vérifie les chiffres : âge (14 à 100), taille (120 à 230 cm), poids (35 à 250 kg).';return}
    if(!(PU&&PU.on))u.prev=SEX;else u.prev=PU.prev;u.on=true;const c=puApplyData(u);lsw('cp-sexe',u.sex);u.pi=c.pi;PU=u;lsw('cp-pu',u);
    PALAUTO=false;lsw('cp-palauto',false);state.pal=c.pi;BODY.h=u.h;lsw('cp-body',BODY);
    renderSex();renderMoi();if(window.toast)toast('✓ Objectifs calculés')}
  else if(b.dataset.puc==='reset'){const pv=PU&&PU.prev||'h';Object.keys(PROF0).forEach(k=>{PROF[k]=JSON.parse(JSON.stringify(PROF0[k]))});SEX=pv;lsw('cp-sexe',pv);PALIERS.splice(0,PALIERS.length,...PROF[pv].pal.map(x=>Object.assign({},x)));PU=Object.assign({},PU,{on:false});lsw('cp-pu',PU);PALAUTO=true;lsw('cp-palauto',true);state.pal=autoPal();renderSex();renderMoi();if(window.toast)toast('✓ Réglages de départ remis')}
});
function renderMoi(){
  palHome();
  const I=(id,lab)=>'<label>'+lab+'<input id="'+id+'" inputmode="decimal"></label>';
  let h='<h2>Moi</h2><p class="note">Mes infos et mes objectifs, au même endroit. Tout est enregistré sur cet appareil.</p>';
  h+=secT('Mon palier calorique','profil, palier, mode auto')+'<div id="mepal"></div>';
  h+=secT('Calculer mes objectifs','calories, protéines, lipides, fibres')+'<div class="sum"><p class="note" style="margin:0 0 8px">Remplis une fois : l\'appli calcule tes paliers de calories et tes objectifs. C\'est un repère, pas un avis médical.'+(PU&&PU.on?' <b>Calcul actif.</b>':'')+'</p><div class="fm"><div class="g2"><label>Sexe<select id="pu-sex"><option value="h">Homme</option><option value="f">Femme</option></select></label>'+I('pu-age','Âge')+I('pu-h','Taille (cm)')+I('pu-w','Poids (kg)')+'</div><label>Activité<select id="pu-act">'+Object.keys(PU_ACTL).map(k=>'<option value="'+k+'">'+PU_ACTL[k]+'</option>').join('')+'</select></label><label>Objectif<select id="pu-goal">'+Object.keys(PU_GL).map(k=>'<option value="'+k+'">'+PU_GL[k]+'</option>').join('')+'</select></label><button type="button" class="pri" data-puc="calc">Calculer et appliquer</button>'+(PU&&PU.on?'<button type="button" data-puc="reset">Revenir aux réglages de départ</button>':'')+'</div><div id="pures" class="note" style="margin-top:8px"></div></div>';
  h+=secT('Mon corps','taille, poids cible, activité')+'<div class="sum"><div class="fm"><div class="g2">'+I('bh','Taille (cm)')+I('bkc','Calories moyennes mangées / jour')+I('bz1','Zone cible : min (kg)')+I('bz2','Plafond à ne pas dépasser (kg)')+'</div><label>Activité<select id="bact"><option value="1.2">Sédentaire (×1,2)</option><option value="1.375">Légère, 1 à 3 séances (×1,375)</option><option value="1.55">Modérée, 3 à 5 séances (×1,55)</option><option value="1.725">Intense, 6 à 7 séances (×1,725)</option></select></label><p class="note">Laisse les calories vides pour utiliser ton palier du jour ('+targets().k+' kcal). La taille sert à l\'IMC et aux ratios.</p><button type="button" class="pri" data-bset="1">Enregistrer mes infos</button></div></div>';
  h+=secT('Mes pas','objectif par jour')+'<div class="sum"><div class="fm"><label>Objectif de pas par jour<input id="agoal" inputmode="numeric"></label><button type="button" class="pri" data-aact="gsave">Enregistrer l\'objectif</button></div></div>';
  $('me').innerHTML=h;
  if(PU){$('pu-sex').value=PU.sex;$('pu-age').value=PU.age;$('pu-h').value=PU.h;$('pu-w').value=PU.w;$('pu-act').value=PU.act;$('pu-goal').value=PU.goal;if(PU.on){const c=puCalc(PU);$('pures').innerHTML=puRes(c)}}else{$('pu-h').value=BODY.h}
  $('bh').value=BODY.h;$('bkc').value=BODY.kc||'';$('bz1').value=BODY.zmin;$('bz2').value=BODY.zmax;$('bact').value=String(BODY.act);$('agoal').value=GOAL;
  const pal=$('palier');$('mepal').appendChild(pal);pal.open=true;
}
document.addEventListener('click',e=>{
  if(state.view!=='moi')return;
  const b=e.target.closest('#me button');if(!b)return;const d=b.dataset;
  if(d.bset){BODY={h:pnum($('bh').value)||169,kc:pnum($('bkc').value)||0,zmin:pnum($('bz1').value)||67,zmax:pnum($('bz2').value)||69,act:pnum($('bact').value)||1.55};lsw('cp-body',BODY);renderMoi();if(window.toast)toast('✓ Enregistré');return}
  if(d.aact==='gsave'){const v=Math.round(pnum($('agoal').value));if(v>=1000&&v<100000){GOAL=v;lsw('cp-goal',GOAL);renderMoi();if(window.toast)toast('✓ Objectif enregistré')}else if(window.toast)toast('Objectif invalide (1 000 à 99 999)',true);return}
});
function renderAct(){
  const d=state.adate=today(),a=ACT[d]||{st:0,ses:[]},c=actCalc(d),T=targets(),eaten=dayTot().k,hasEat=eaten>0,kin=hasEat?eaten:(BODY.kc||T.k);
  const bal=kin-c.tot,pct=Math.min(100,Math.round(a.st/GOAL*100));
  let h='<h2>Activité et pas</h2><p class="note">Les calories brûlées sont une estimation : pas × poids × longueur de foulée, séances en MET, métabolisme de ta balance. Précision réaliste : ±15 %.</p>';
  h+=blk('a-day','steps','Pas du jour',pct+' % de l\'objectif','<div><span class="note">Pas aujourd\'hui</span><div class="big" id="livecnt">'+Math.round(a.st).toLocaleString('fr-FR')+'</div></div><div class="pbar" aria-label="Objectif de pas"><i style="width:'+pct+'%"></i></div><p class="note" style="margin:0">Objectif '+GOAL.toLocaleString('fr-FR')+' pas · '+num(c.km,1)+' km</p>',true);
  h+=blk('a-add','plus','Ajouter des pas','à la main',
   '<div class="g2 fm"><label>Pas à ajouter<input id="aadd" inputmode="numeric" placeholder="ex. 3200"></label><button type="button" data-aact="addn" style="align-self:end">Ajouter</button></div>'
   +'<div class="g2 fm"><label>Total de pas du jour<input id="ast" inputmode="numeric" placeholder="ex. 12400" value="'+(a.st?Math.round(a.st):'')+'"></label><button type="button" data-aact="psave" style="align-self:end">Enregistrer le total</button></div>',true);
  {const yd=new Date();yd.setDate(yd.getDate()-1);const ydS=yd.getFullYear()+'-'+String(yd.getMonth()+1).padStart(2,'0')+'-'+String(yd.getDate()).padStart(2,'0'),fd=state.afd||ydS,fv=(ACT[fd]||{}).st;
  h+=blk('a-fix','cal','Corriger un autre jour','pas d\'hier ou avant','<div class="g2 fm"><label>Jour<input type="date" id="afd" max="'+today()+'" value="'+fd+'"></label><label>Total de pas<input id="afs" inputmode="numeric" placeholder="ex. 12400" value="'+(fv?Math.round(fv):'')+'"></label></div><button type="button" data-aact="pfix" style="margin-top:8px">Enregistrer ce jour</button>',true)}
  h+=blk('a-ses','flame','Séances',a.ses.length?a.ses.length+' aujourd\'hui':'sport du jour',
   '<form class="fm" id="sf"><div class="g2"><label>Séance<select id="sn">'+SPORTS.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><label>Durée (min)<input id="smin" inputmode="numeric" placeholder="ex. 60"></label></div><div class="g2"><label>Dont pas (facultatif)<input id="ssp" inputmode="numeric" placeholder="vide = estimé, 0 = aucun pas compté"></label><button type="submit" style="align-self:end">Ajouter la séance</button></div></form>'
   +(a.ses.length?'<div class="crs">'+a.ses.map((x,i)=>'<div class="rl"><span>'+esc(x.n)+' · '+x.min+' min · '+Math.round(Math.max(0,x.m-1)*c.kg*x.min/60)+' kcal'+(x.sp>0?' · '+x.sp+' pas inclus':(x.sp<0?' · aucun pas inclus':''))+'</span><button type="button" data-asdel="'+i+'" aria-label="Supprimer">✕</button></div>').join('')+'</div>':''),true);
  h+=blk('a-bil','bars','Bilan du jour',Math.round(c.tot)+' kcal brûlées',
   '<div class="kv"><div><b>'+Math.round(c.kPas)+'</b><span>kcal brûlées en marchant</span></div><div><b>'+Math.round(c.kSes)+'</b><span>kcal brûlées en séances ('+c.min+' min)</span></div><div><b>'+Math.round(c.bmr)+'</b><span>Métabolisme de base</span></div><div><b>'+Math.round(c.tot)+'</b><span>Dépense totale estimée</span></div><div><b>'+Math.round(kin)+'</b><span>Calories '+(hasEat?'mangées (Journée)':'visées (palier)')+'</span></div><div><b>'+(bal>0?'+':'')+Math.round(bal)+'</b><span>Bilan ('+(bal>150?'surplus':bal<-150?'déficit':'équilibre')+') · ≈ '+(bal>0?'+':'')+num(bal*7/7700,2)+' kg/sem</span></div></div><p class="note" style="margin:0">Total = (métabolisme + pas + séances) + 8 % pour la digestion'+((c.neat||0)>0?' + <b>'+c.neat+' kcal d\'activité du quotidien</b> (debout, déplacements, matériel), calée sur ta dépense réelle mesurée avec tes pesées':'')+'. Si ta séance est déjà dans tes pas (foot, course), indique « dont pas » pour ne pas la compter deux fois.</p>',true);
  const _W=wkWin(),days=_W.full,vals=days.map(x=>(ACT[x]||{}).st||0),mx=Math.max(GOAL,...vals),ds=days.filter(x=>(ACT[x]||{}).st);
  h+=blk('a-7','cal',_W.last?'Semaine dernière':'Cette semaine','lundi au dimanche · pas','<div class="abars">'+days.map((x,i)=>{const v=vals[i];return '<div class="b'+(v>=GOAL?' ok':'')+'"><b>'+(v?(v>=1000?num(v/1000,1)+'k':v):'')+'</b><i style="height:'+Math.round(v/mx*80)+'px"></i>'+JRS[new Date(x+'T00:00:00').getDay()]+'</div>'}).join('')+'</div><p class="note" style="margin:0">Moyenne : '+(ds.length?Math.round(ds.reduce((t,x)=>t+ACT[x].st,0)/ds.length).toLocaleString('fr-FR')+' pas · '+Math.round(ds.reduce((t,x)=>t+actCalc(x).tot,0)/ds.length)+' kcal brûlées par jour':'pas encore de données')+' · '+days.filter((x,i)=>vals[i]>=GOAL).length+' jour(s) à l\'objectif</p>',true);
  $('activity').innerHTML=h;
  if(state.arctx&&$('arctx')){$('arctx').focus();$('arctx').select()}
}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='afd'){state.afd=e.target.value;const v=(ACT[e.target.value]||{}).st,i=document.getElementById('afs');if(i)i.value=v?Math.round(v):''}});
function onMotion(e){
  const g=e.accelerationIncludingGravity;if(!g||!LIVE.on)return;LIVE.ev++;
  const m=Math.sqrt((g.x||0)**2+(g.y||0)**2+(g.z||0)**2);
  LIVE.lp=LIVE.lp*0.92+m*0.08;const dd=m-LIVE.lp,now=Date.now();
  if(dd>1.4&&LIVE.prev<=1.4&&now-LIVE.last>300){
    LIVE.last=now;LIVE.cnt++;const a=actDay(today());a.st=(a.st||0)+1;
    const el=document.getElementById('livecnt');if(el)el.textContent=Math.round(a.st).toLocaleString('fr-FR');
    if(LIVE.cnt%15===0)saveAct();
  }
  LIVE.prev=dd;
}
function liveStop(msg){
  window.removeEventListener('devicemotion',onMotion);LIVE.on=false;saveAct();
  try{if(LIVE.wl){LIVE.wl.release();LIVE.wl=null}}catch(e){}
  if(msg!==false)state.lmsg=LIVE.cnt+' pas comptés pendant cette session.';
  if(state.view==='act')renderAct();
}
function liveStart(){
  const go=()=>{LIVE.on=true;LIVE.cnt=0;LIVE.ev=0;LIVE.last=0;LIVE.prev=0;window.addEventListener('devicemotion',onMotion);
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{LIVE.wl=w}).catch(()=>{})}catch(e){}
    state.lmsg='Compteur actif : garde l\'appli ouverte et l\'écran allumé, téléphone sur toi.';renderAct();
    setTimeout(()=>{if(LIVE.on&&!LIVE.ev){state.lmsg='Aucun capteur de mouvement détecté ici (Artifact ou autorisation refusée). Utilise la saisie des pas.';liveStop(false);renderAct()}},3000)};
  try{
    if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'){
      DeviceMotionEvent.requestPermission().then(r=>{if(r==='granted')go();else{state.lmsg='Autorisation du capteur refusée.';renderAct()}}).catch(()=>{state.lmsg='Capteur indisponible ici. Utilise la saisie des pas.';renderAct()});
    }else go();
  }catch(e){state.lmsg='Capteur indisponible ici. Utilise la saisie des pas.';renderAct()}
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='sf')return;e.preventDefault();
  const min=pnum($('smin').value);if(!min||min>600){$('smin').focus();return}
  const sp=SPORTS[+$('sn').value],a=actDay(today());a.ses.push({n:sp[0],m:sp[1],min:Math.round(min),sp:(String($('ssp').value).trim()!==''&&Math.round(pnum($('ssp').value))===0)?-1:(Math.round(pnum($('ssp').value))||0)});saveAct();renderAct();
});
document.addEventListener('click',e=>{
  if(state.view!=='act')return;
  const b=e.target.closest('#activity button');if(!b)return;const d=b.dataset;
  if(d.padd!==undefined){const a0=actDay(today());a0.st=Math.max(0,(a0.st||0)+(+d.padd));saveAct();renderAct();return}
  if(d.asdel!==undefined){actDay(today()).ses.splice(+d.asdel,1);saveAct();renderAct();return}
  if(!d.aact)return;const a=actDay(today());
  if(d.aact==='pzero'){state.pconf=true;renderAct();return}
  if(d.aact==='pno'){state.pconf=false;renderAct();return}
  if(d.aact==='pzero2'){state.pconf=false;if(LIVE.on)LIVE.cnt=0;a.st=0;saveAct();state.lmsg='Pas remis à zéro pour aujourd\'hui.';renderAct();return}
  if(d.aact==='lstart'){liveStart();return}
  if(d.aact==='lstop'){liveStop();return}
  if(d.aact==='addn'){const v=Math.round(pnum($('aadd').value));if(v>0&&v<100000){a.st=(a.st||0)+v;saveAct();renderAct()}return}
  if(d.aact==='pfix'){const dd=($('afd')||{}).value,v=Math.round(pnum($('afs').value));if(/^\d{4}-\d{2}-\d{2}$/.test(dd)&&dd<=today()&&v>=0&&v<200000){actDay(dd).st=v;saveAct();state.afd=dd;renderAct();if(window.toast)toast('✓ Pas du '+dd.slice(8)+'/'+dd.slice(5,7)+' enregistrés : '+v.toLocaleString('fr-FR'))}return}
  if(d.aact==='psave'){const v=Math.round(pnum($('ast').value));if(v>=0&&v<200000){a.st=v;saveAct();state.lmsg='';renderAct()}return}
  if(d.aact==='gsave'){const v=Math.round(pnum($('agoal').value));if(v>=1000&&v<100000){GOAL=v;lsw('cp-goal',GOAL);if(state.view==='moi')renderMoi();else renderAct();if(window.toast)toast('✓ Objectif enregistré')}return}
  if(d.aact==='imp'){
    let ok=0,ko=0;const yr=new Date().getFullYear();
    $('aimp').value.split('\n').forEach(line=>{
      line=line.trim();if(!line)return;let d2=null,rest=line,m;
      if((m=line.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))){d2=m[1]+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[3]).padStart(2,'0');rest=line.replace(m[0],' ')}
      else if((m=line.match(/(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?/))){const y=m[3]?(m[3].length===2?2000+(+m[3]):+m[3]):yr;d2=y+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[1]).padStart(2,'0');rest=line.replace(m[0],' ')}
      const n=Math.round(pnum((rest.replace(/[\s ]/g,'').match(/\d+/)||[''])[0]));
      if(d2&&!isNaN(dms(d2))&&n>0&&n<200000){actDay(d2).st=n;ok++}else ko++;
    });
    saveAct();state.amsg2=ok+' jour'+(ok>1?'s':'')+' importé'+(ok>1?'s':'')+(ko?' · '+ko+' ligne'+(ko>1?'s':'')+' ignorée'+(ko>1?'s':''):'');renderAct();return}
  if(d.aact==='recap'){
    const dd=today(),c=actCalc(dd),a=actDay(dd),t=['Récap activité du '+fdate(dd)+'/'+dd.slice(0,4),'Pas : '+Math.round(a.st)+' ('+num(c.km,1)+' km)','Brûlées en marchant : '+Math.round(c.kPas)+' kcal | séances : '+Math.round(c.kSes)+' kcal ('+c.min+' min)'].concat(a.ses.map(x=>' - '+x.n+' '+x.min+' min'),['Dépense totale estimée : '+Math.round(c.tot)+' kcal (métabolisme '+Math.round(c.bmr)+')','Calories mangées : '+Math.round(dayTot().k||BODY.kc||targets().k)]).join('\n');
    const fb=()=>{state.arctx=t;renderAct()};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}return}
});


const CONS={poele:'3 jours au frigo',mijote:'4 jours au frigo ou 3 mois au congélateur',four:'3 jours au frigo ou 3 mois au congélateur',froid:'2 jours au frigo, assaisonne au dernier moment',fun:'2 jours au frigo',dessert:'3 jours au frigo',collation:'2 jours au frigo',sauce:'3 jours au frigo dans un pot fermé'};
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-bn]');if(!b)return;
  const seg=b.closest('[data-bi]'),i=+seg.dataset.bi,r=R.find(x=>x.i===i);if(!r)return;
  const n=+b.dataset.bn,f=(POR2[i]||1)*n,out=seg.parentNode.querySelector('.bout');
  seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const fragile=r.ing.some(l=>/thon|saumon|cabillaud|colin|sardine|crevette|œuf/i.test(l));
  const cons=fragile&&r.c!=='dessert'?'2 jours au frigo (poisson, œufs) ou 3 mois au congélateur pour les plats cuits, sauf œufs':CONS[r.c]||'3 jours au frigo';
  out.hidden=false;
  out.innerHTML='<h4>Pour '+n+' portions</h4><p class="note" style="margin:0 0 4px">Total : '+Math.round(r.k*f/(POR2[i]||1))+' kcal · '+Math.round(r.p*n)+' g de protéines</p><ul>'+r.ing.map(x=>'<li>'+esc(scaleLine(mcShowLine(r,x),f))+'</li>').join('')+'</ul><p class="note">Conservation : '+cons+'. Répartis en boîtes une fois refroidi, réchauffe à cœur, ne recongèle pas.</p>';
});


/* ===== Mes aliments ===== */
state.medit=null;state.mq='';
function mac(f){return '<em>'+Math.round(f.k)+' kcal</em> · P '+num(f.p,1)+' · G '+num(f.g,1)+' · L '+num(f.l,1)+' · F '+num(f.f,1)}
function myList(){const q=nrm(state.mq||'');const L=FOODS.map((f,i)=>[f,i]).filter(x=>!q||nrm(x[0].n).includes(q));
  return L.length?'<div class="fav2">'+L.map(([f,i])=>(state.delc==='m'+i?'<div class="fv cf"><div>Supprimer « '+esc(f.n)+' » ?</div><button type="button" data-mact="delno">Non</button><button type="button" class="yes" data-mact="delok:'+i+'">Oui</button></div>':'<div class="fd"><div class="fdh"><div class="fdn"><b>'+esc(f.n)+'</b><small>'+(f.per===100?'pour 100 '+(f.un||'g'):'pour la portion')+'</small></div><div class="fda"><button type="button" data-mact="edit:'+i+'" aria-label="Modifier">✎</button><button type="button" data-mact="del:'+i+'" aria-label="Supprimer">✕</button></div></div><div class="fdm"><div class="k"><b>'+Math.round(f.k)+'</b><span>kcal</span></div><div><b>'+num(f.p,1)+'</b><span>Prot</span></div><div><b>'+num(f.g,1)+'</b><span>Gluc</span></div><div><b>'+num(f.l,1)+'</b><span>Lip</span></div><div><b>'+num(f.f,1)+'</b><span>Fibres'+(f.nf?' ?':'')+'</span></div></div>'+(f.nf?'<small class="nfx">Fibres non renseignées : à compléter avec l\'emballage (✎).</small>':'')+'</div>')).join('')+'</div>':'<p class="note">'+(FOODS.length?'Aucun résultat.':'Aucun aliment enregistré pour le moment. Ajoutes-en un ci-dessus, ou coche « Enregistrer dans ma liste » dans la saisie libre de la Journée.')+'</p>'}
function renderMy(){
  const e=state.medit!==null?FOODS[state.medit]:null,I=(id,lab,v)=>'<label>'+lab+'<input id="'+id+'" inputmode="decimal" value="'+(v?v:'')+'"></label>';
  let h='<h2>Ajouter</h2>'+addSeg('mes')+'<p class="note">Les aliments que tu as saisis toi-même, avec les valeurs de ta marque. Ils servent dans la Journée, via « + Aliment ».</p>';
  h+=blk('m-add','plus',e?'Modifier « '+esc(e.n)+' »':'Ajouter un aliment',e?'mise à jour':'nouveau',
   '<div class="fm" style="border:0;padding:0"><button type="button" class="nfscan" data-scan="my">📷 Scanner un code-barres</button><label>Nom (avec la marque)<input id="mn" type="text" placeholder="ex. Skyr Danone" value="'+(e?esc(e.n):'')+'"></label><div class="g2"><label>Unité<select id="mu"><option value="g"'+(e&&e.un==='ml'?'':' selected')+'>grammes (g)</option><option value="ml"'+(e&&e.un==='ml'?' selected':'')+'>millilitres (ml)</option></select></label><label>Les valeurs sont<select id="mm"><option value="100"'+(e&&e.per!==100?'':' selected')+'>pour 100 g/ml</option><option value="1"'+(e&&e.per!==100?' selected':'')+'>pour la portion</option></select></label></div><div class="pfg">'+I('mk2','kcal',e&&e.k)+I('mp2','Prot',e&&e.p)+I('mg2','Gluc',e&&e.g)+I('ml2','Lip',e&&e.l)+I('mf2','Fibres',e&&e.f)+'</div><details class="lab"'+(e&&(e.s!==undefined||e.a!==undefined||e.e!==undefined)?' open':'')+'><summary>Détails de l\'étiquette (facultatif)</summary><div class="pfg">'+I('ms2','dont sucres',e&&e.s)+I('ma2','dont saturés',e&&e.a)+I('me2','Sel (g)',e&&e.e)+'</div></details>'+I('mq2','Quantité habituelle (g ou ml, facultatif)',e&&e.qty)+'<div class="dact"><button type="button" class="pri" data-mact="save">'+(e?'Mettre à jour':'Enregistrer')+'</button>'+(e?'<button type="button" data-mact="cancel">Annuler</button>':'')+'</div>'+(state.mmsg?'<p class="msg">'+esc(state.mmsg)+'</p>':'')+'</div>',true);
  h+=blk('m-fs','dl','Depuis FatSecret','journal du 20/11','<div class="fm" style="border:0;padding:0"><p class="note" style="margin:0">Charge les 3 aliments de ton journal FatSecret : Chabrior flocons d\'avoine, Lactel lait riche en protéines, Chabrior granola. Valeurs ramenées à 100 g / 100 ml.</p><div class="dact"><button type="button" class="pri" data-mact="fsfill">Ajouter ces 3 aliments</button></div></div>',false);
  h+=blk('m-bulk','dl','Ajouter plusieurs aliments','en une fois, depuis une liste','<div class="fm" style="border:0;padding:0"><p class="note" style="margin:0 0 6px">Une ligne par produit, valeurs <b>pour 100 g</b> (crues si tu les pèses crues), séparées par des points-virgules :<br><b>Nom avec la marque ; kcal ; prot ; gluc ; lip ; fibres</b><br>Exemple : <i>Lidl Émincés de poulet ; 157 ; 19 ; 4,4 ; 7 ; 0</i><br>Fibres laissées vides = signalées « à compléter ». Ajoute <b>; ml</b> en fin de ligne pour un liquide.</p><textarea id="mbulk" rows="6" placeholder="Skyr Carrefour ; 56 ; 10 ; 4 ; 0 ; 0&#10;Pain de mie complet Carrefour ; 255 ; 11 ; 41 ; 3 ; 6"></textarea><div class="dact"><button type="button" class="pri" data-mact="bulk">Ajouter à ma liste</button></div>'+(state.mbm?'<p class="note" style="margin:8px 0 0;font-weight:600;color:var(--ink)">'+esc(state.mbm)+'</p>':'')+'</div>',false);
  h+=blk('m-list','list','Ma liste',FOODS.length+' aliment'+(FOODS.length>1?'s':''),'<input id="msr" type="search" placeholder="Chercher dans ma liste" value="'+esc(state.mq||'')+'" style="font:inherit;min-height:44px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);width:100%"><div class="crs" id="mlist">'+myList()+'</div>',true);
  $('myfoods').innerHTML=h;
}
document.addEventListener('change',e=>{const t=e.target;if(!t||t.dataset===undefined||t.dataset.mgset===undefined)return;const i=+t.dataset.mgset,f=FOODS[i];if(!f)return;if(t.value)f.gp=t.value;else delete f.gp;saveFoods();if(t.value)MGOPEN[t.value]=1;MOPEN[i]=1;$('mlist').innerHTML=myList();if(window.toast)toast('Rangé dans « '+(t.options[t.selectedIndex].text)+' ».')});
document.addEventListener('input',e=>{if(e.target.id==='msr'){state.mq=e.target.value;$('mlist').innerHTML=myList()}});
document.addEventListener('click',e=>{
  const b=e.target.closest('#myfoods [data-mact]');if(!b)return;const a=b.dataset.mact;
  if(a==='save'){const v=id=>parseFloat(String($(id).value).replace(',','.'))||0,n=$('mn').value.trim();
    if(!n||!(v('mk2')||v('mp2')||v('mg2')||v('ml2'))){state.mmsg='Indique un nom et au moins les kcal ou les macros.';renderMy();return}
    const o={n,k:v('mk2'),p:v('mp2'),g:v('mg2'),l:v('ml2'),f:v('mf2'),nf:String($('mf2').value).trim()===''?1:undefined,per:$('mm').value==='100'?100:0,qty:v('mq2')||undefined,un:$('mu').value==='ml'?'ml':undefined};
    if($('ms2').value||$('ma2').value||$('me2').value){o.s=v('ms2');o.a=v('ma2');o.e=v('me2')}
    if(state.medit!==null){const old=FOODS[state.medit];if(old&&old.u)o.u=old.u;if(old&&old.gp)o.gp=old.gp;FOODS[state.medit]=o}
    else{const j=FOODS.findIndex(f=>f.n.toLowerCase()===n.toLowerCase());if(j>=0)FOODS[j]=o;else FOODS.unshift(o)}
    FOODS=FOODS.slice(0,1000);saveFoods();state.mmsg='« '+n+' » enregistré.';state.medit=null;state.mq='';renderMy();return}
  if(a==='fsfill'){[{n:'Chabrior Flocons d\'avoine',k:370,p:12,g:60,l:6.8,f:10,per:100},{n:'Lactel Lait riche en protéines',k:48,p:5,g:4.8,l:1,f:0,per:100,un:'ml'},{n:'Chabrior Granola',k:480,p:10,g:53,l:23,f:11,per:100}].forEach(o=>{const j=FOODS.findIndex(f=>f.n.toLowerCase()===o.n.toLowerCase());if(j>=0)FOODS[j]=Object.assign({},FOODS[j],o);else FOODS.unshift(o)});saveFoods();state.mmsg='3 aliments ajoutés à ta liste.';renderMy();return}
  if(a==='bulk'){
    const num2=x=>{const t=String(x==null?'':x).trim().replace(',','.');return t===''?null:(isNaN(parseFloat(t))?NaN:parseFloat(t))};
    let ok=0,upd=0;const bad=[];
    String($('mbulk').value).split(/\r?\n/).forEach(l=>{
      l=l.trim();if(!l)return;
      const c=l.split(/[;\t]/).map(x=>x.trim());
      const n=c[0],k=num2(c[1]),p=num2(c[2]),g=num2(c[3]),li=num2(c[4]),f=num2(c[5]);
      if(!n||[k,p,g,li].some(x=>x===null||Number.isNaN(x))||Number.isNaN(f)){bad.push(l.slice(0,40));return}
      const o={n,k:k,p:p,g:g,l:li,f:f===null?0:f,nf:f===null?1:undefined,per:100};
      if(/^ml$/i.test(c[6]||''))o.un='ml';
      const j=FOODS.findIndex(x=>x.n.toLowerCase()===n.toLowerCase());
      if(j>=0){FOODS[j]=Object.assign({},FOODS[j],o);upd++}else{FOODS.unshift(o);ok++}
    });
    FOODS=FOODS.slice(0,1000);saveFoods();
    state.mbm=(ok?ok+' ajouté'+(ok>1?'s':''):'')+(ok&&upd?' · ':'')+(upd?upd+' mis à jour':'')+(!ok&&!upd?'Rien ajouté.':'.')+(bad.length?' Lignes ignorées (format) : '+bad.join(' | '):'');
    renderMy();return}
  if(a==='cancel'){state.medit=null;state.mmsg='';renderMy();return}
  if(a.startsWith('edit:')){state.medit=+a.slice(5);state.mmsg='';OPEN['m-add']=true;lsw('cp-open',OPEN);renderMy();window.scrollTo(0,0);return}
  if(a.startsWith('del:')){state.delc='m'+a.slice(4);renderMy();return}
  if(a==='delno'){state.delc=null;renderMy();return}
  if(a.startsWith('delok:')){const i=+a.slice(6);state.delc=null;if(FOODS[i]){state.mmsg='« '+FOODS[i].n+' » supprimé.';FOODS.splice(i,1);saveFoods();state.medit=null;renderMy()}}
});
/* ===== Accueil, historique, frigo ===== */
let LOG=ls('cp-log',{}),FR=new Set(ls('cp-frg',[]));
/* ===== Clôture automatique de la journée à minuit : la journée est archivée à sa date dans l'historique ===== */
let LOGD=ls('cp-logd',{}),DAYD='';try{DAYD=localStorage.getItem('cp-daydate')||''}catch(e){}
function closeDay(){
  const td=today();let st=DAYD,closed=null;
  if(!st){if(dayTot().k>0){const y=new Date();y.setDate(y.getDate()-1);const yd=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0'),L=LOG[yd],t0=dayTot();
    /* si la veille est déjà dans l'historique avec un total différent, ces repas sont ceux d'aujourd'hui : on n'y touche pas */
    st=(L&&L.k>0&&Math.abs(L.k-t0.k)>Math.max(25,t0.k*0.02))?td:yd}else st=td}
  if(st<td){
    const t=dayTot();
    if(t.k>0){
      LOG[st]={k:Math.round(t.k),p:Math.round(t.p*10)/10,g:Math.round(t.g*10)/10,l:Math.round(t.l*10)/10,f:Math.round(t.f*10)/10};
      LOGD[st]=JSON.parse(JSON.stringify(DAY));saveLog();lsw('cp-logd',LOGD);closed=st;
    }
    /* ne pas passer par saveDay() : il copierait la journée vide sur le planning du nouveau jour et l'effacerait */
    DAY={pdj:[],dej:[],col:[],din:[]};rawSaveDay();
    if(WOFF===0){try{loadWeek()}catch(e){}}
  }
  DAYD=td;try{localStorage.setItem('cp-daydate',td)}catch(e){}
  return closed||(st<td?'vide':null);
}
/* totaux d'un jour archivé retrouvés à partir de ses repas si l'historique les a perdus */
function repairLog(){
  let ch=false;
  Object.keys(LOGD).forEach(d=>{
    if(LOG[d]&&LOG[d].k>0)return;
    const t={k:0,p:0,g:0,l:0,f:0};
    SLOTS.forEach(([k])=>((LOGD[d]||{})[k]||[]).forEach(e=>{try{const x=ent(e);t.k+=x.k;t.p+=x.p;t.g+=x.g;t.l+=x.l;t.f+=x.f}catch(er){}}));
    if(t.k>0){LOG[d]={k:Math.round(t.k),p:Math.round(t.p*10)/10,g:Math.round(t.g*10)/10,l:Math.round(t.l*10)/10,f:Math.round(t.f*10)/10};ch=true}
  });
  if(ch)saveLog();return ch;
}
/* relit le stockage : une page restée ouverte en arrière-plan ne doit pas écraser des données plus récentes */
function syncStore(){
  let ch=false;const J=x=>JSON.stringify(x);
  const nl=ls('cp-log',{}),nd=ls('cp-logd',{}),na=ls('cp-act',{}),nw=ls('cp-w',[]);
  if(J(nl)!==J(LOG)){LOG=nl;ch=true}if(J(nd)!==J(LOGD)){LOGD=nd;ch=true}if(J(na)!==J(ACT)){ACT=na;ch=true}if(J(nw)!==J(WT)){WT=nw;ch=true}
  try{
    const d=JSON.parse(localStorage.getItem('cp-day')||'null'),nx={pdj:[],dej:[],col:[],din:[]};
    if(d)SLOTS.forEach(([k])=>{nx[k]=(d[k]||[]).filter(e=>e.x!==undefined||R.some(r=>r.i===e.r))});
    if(J(nx)!==J(DAY)){DAY=nx;dayToWeek();ch=true}
    DAYD=localStorage.getItem('cp-daydate')||DAYD;
  }catch(e){}
  return ch;
}
closeDay();repairLog();
function midnightTick(){const ch=syncStore(),c=closeDay(),rp=repairLog();reconcileDay();if(ch||c||rp){try{refreshAll()}catch(e){}}if(c&&c!=='vide'&&window.toast)toast('✓ Journée du '+fdate(c)+' enregistrée dans l\'historique')}
setInterval(midnightTick,30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)midnightTick()});
window.addEventListener('pageshow',midnightTick);window.addEventListener('focus',midnightTick);

state.hmsg='';
function saveLog(){lsw('cp-log',LOG)}
const dAgo=ts=>Math.floor((Date.now()-ts)/864e5);
const fmtN=n=>Math.round(n).toLocaleString('fr-FR');
function hcard(go,lab,big,sub,pct){return '<button type="button" class="hc" data-hgo="'+go+'"><span>'+lab+'</span><b>'+big+'</b>'+(pct!==null?'<div class="pbar"><i style="width:'+pct+'%"></i></div>':'')+'<small>'+sub+'</small></button>'}
function ring(pct,big,sub){const r=52,c=2*Math.PI*r,o=c*(1-Math.min(100,pct)/100);return '<svg viewBox="0 0 130 130" class="ring" aria-hidden="true"><circle cx="65" cy="65" r="'+r+'" fill="none" stroke="var(--bg2)" stroke-width="12"/><circle cx="65" cy="65" r="'+r+'" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'" transform="rotate(-90 65 65)"/></svg>'}
function mrow(lab,v,max,unit){const pc=Math.min(100,Math.round(v/max*100));return '<div class="mr"><div><span>'+lab+'</span><b>'+fmtN(v)+' <small>/ '+fmtN(max)+' '+unit+'</small></b></div><div class="pbar"><i style="width:'+pc+'%"></i></div></div>'}
const LOGOURI=(function(){try{return document.querySelector('#spl img').src}catch(e){return ''}})();
function renderHome(){
  const T=targets(),t=dayTot(),td=today(),a=ACT[td]||{st:0,ses:[]},c=actCalc(td),S=bodyStats();
  const lab=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),rk=T.k-t.k;
  const kp=Math.round(t.k/T.k*100);
  let h='<div class="hhead"><img class="hlogo" alt="" src="'+LOGOURI+'"><h2 style="text-transform:capitalize;margin:0">'+lab+'</h2><button type="button" class="chip2" data-hgo="moi">Palier '+T.k+' kcal'+(PALAUTO?' · auto':'')+' ›</button></div>';
  const lb=ls('cp-lastbak',0),age=lb?dAgo(lb):null;
  const nb=(ls('cp-w',[]).length||Object.keys(ls('cp-log',{})).length||ls('cp-foods',[]).length);
  const heroH='<button type="button" class="hero2" data-hgo="jr" style="border:0;box-shadow:none;background:none;padding:0;margin:0"><div class="rw">'+ring(kp)+'<div class="rc"><b>'+fmtN(Math.abs(rk))+'</b><span>'+(rk>=0?'kcal restantes':'kcal en trop')+'</span></div></div><div class="hm"><h3>Aujourd\'hui</h3>'+mrow('Calories',t.k,T.k,'kcal')+mrow('Protéines',t.p,T.p,'g')+'<small>'+(t.p>=T.p?'Objectif protéines atteint.':'Encore '+fmtN(Math.max(0,T.p-t.p))+' g de protéines.')+'</small></div></button>';
  {
    const lw=(S&&S.last)||null,cb=WT.filter(x=>x.b>0).sort((x,y)=>x.d<y.d?-1:1).pop()||null,tl=(k,v,sub)=>'<div class="t-'+k+'"><b>'+v+'</b><span>'+sub+'</span></div>';
    const bal=(t.k||BODY.kc||T.k)-c.tot,fa=ls('cp-fs-at','');
    const sec=(title,right,body,go)=>'<div class="sum sec"><div class="sech"'+(go?' data-hgo="'+go+'" style="cursor:pointer"':'')+'><h3>'+title+'</h3>'+(right?'<small>'+right+'</small>':'')+'</div>'+body+'</div>';
    let t1=tl('g',fmtN(t.g)+' / '+T.g+' g','Glucides')+tl('l',fmtN(t.l)+' / '+T.l+' g','Lipides')+tl('f',num(t.f,1)+' / '+T.f+' g','Fibres');
    const s1=sec('Alimentation',fa?'FatSecret · '+esc(fa):'',heroH+'<div class="kv">'+t1+'</div>','jr');
    const rt=(v,u,lab,min)=>{const f=x=>lab==='Fibres'?num(x,1):fmtN(x),un=u==='g'?' g':' kcal',ov=v<0;
      const big=ov&&!min&&(-v)>(u==='g'?3:30);
      return '<div class="rj1'+(big?' ov':'')+'"><small>'+lab+'</small><b>'+(ov?(min?'✓':'+'+f(-v)+un):f(v)+un)+'</b></div>'};
    const s1b=sec('Reste du jour','','<div class="rj">'+rt(T.k-t.k,'kcal','Calories')+rt(T.p-t.p,'g','Protéines',1)+rt(T.g-t.g,'g','Glucides')+rt(T.l-t.l,'g','Lipides')+rt(T.f-t.f,'g','Fibres',1)+'</div>','jr');
    let tiles='';
    tiles+=tl('st',fmtN(a.st)+' pas','Objectif '+fmtN(GOAL));
    {const dg=c.tot-(c.bmr+c.kPas+c.kSes);tiles+='<div style="grid-column:1/-1"><b>'+fmtN(c.tot)+' kcal brûlées</b><span>Estimation sur 24 h</span></div>'}
    if(t.k>0||a.st>0)tiles+=tl('bal',(bal>0?'+':'')+fmtN(bal)+' kcal','Bilan : '+fmtN(t.k)+' mangées − '+fmtN(c.tot)+' brûlées');
    const s2=sec('Activité','aujourd\'hui','<div class="kv">'+tiles+'</div>','act');
    let tb='';
    if(lw)tb+=tl('w',num(lw.w,1)+' kg','Dernière pesée ('+fdate(lw.d)+')'+(S&&S.n7>1?' · moy. 7 j '+num(S.a7,1):''));
    else tb+=tl('w','—','Pas encore de pesée du matin');
    if(cb){tb+=tl('b',num(cb.b,1)+' %','Graisse corporelle'+(cb.w?' ('+num(cb.w*cb.b/100,1)+' kg)':''));
    }
    let spk='';
    try{if(S&&S.am&&S.am.length>1){const am=S.am,lt=dms(S.last.d),pts=am.filter(x=>(lt-dms(x.d))/DAYMS<=6);
      if(pts.length>1){const mv=pts.map(x=>{const t0=dms(x.d),ws=am.filter(y=>{const dd=(t0-dms(y.d))/DAYMS;return dd>=0&&dd<=6});return ws.reduce((q,y)=>q+y.w,0)/ws.length});
        const all=pts.map(x=>x.w).concat(mv),mn=Math.min(...all),mx=Math.max(...all),rg=Math.max(mx-mn,.4),n=pts.length;
        const X=k=>12+k*(276/(n-1)),Y=v=>20+(1-(v-mn)/rg)*36,pa=arr=>arr.map((v,k)=>(k?'L':'M')+X(k).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
        spk='<div class="spk"><svg viewBox="0 0 300 70" role="img" aria-label="Poids des 7 derniers jours"><path d="'+pa(pts.map(x=>x.w))+'" fill="none" stroke="#5B8DEF" stroke-opacity=".55" stroke-width="1.6"/>'+pts.map((x,k)=>'<circle cx="'+X(k).toFixed(1)+'" cy="'+Y(x.w).toFixed(1)+'" r="3" fill="#5B8DEF"/>').join('')+'<path d="'+pa(mv)+'" fill="none" stroke="#A66BF0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="'+X(0).toFixed(1)+'" y="'+(Y(pts[0].w)-8).toFixed(1)+'" text-anchor="start" style="font-size:11px;font-weight:700;fill:var(--muted)">'+num(pts[0].w,1)+'</text><text x="'+X(n-1).toFixed(1)+'" y="'+(Y(pts[n-1].w)+17).toFixed(1)+'" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--ink,currentColor)">'+num(pts[n-1].w,1)+'</text></svg><small>7 derniers jours · points = pesées, trait épais = moyenne 7 j</small></div>'}}}catch(e){}
    const s3=sec('Corps',cb&&cb.d!==td?'impédancemètre du '+fdate(cb.d):'','<div class="kv">'+tb+'</div>'+spk,'poids');
    h+='<div id="dsum">'+s1+s1b+s3+s2+'</div>';
  }
  h+='<div class="sum imp"><div class="sech"><h3>Importer mes données</h3></div><div class="impg"><button type="button" data-auto><span class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg></span><b>Captures d\'écran</b><small>Huawei, FatSecret</small></button><button type="button" data-autoclip><span class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V4h6v1M9 11h6M9 15h4"/></svg></span><b>Coller</b><small>Image copiée</small></button></div><input type="file" id="autofile" accept="image/*" multiple hidden></div>';
  $('home').innerHTML=h;
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-hgo]');
  if(g){state.view=g.dataset.hgo;$('more').hidden=true;renderViews();window.scrollTo(0,0);return}
  if(e.target.closest('[data-clipimp]')){clipImport();return}
  const bk=e.target.closest('[data-hbak]');
  if(bk){OPEN['s-new']=true;state.view='sav';$('more').hidden=true;renderViews();window.scrollTo(0,0);return}
  const hm=e.target.closest('[data-hmeal]');
  if(hm){const [i,sl]=hm.dataset.hmeal.split(':');const m=MEALS[+i];if(m){m.e.forEach(x=>DAY[sl].push(JSON.parse(JSON.stringify(x))));saveDay();if(window.toast)toast('✓ Repas ajouté à la journée');renderHome()}return}
  const q=e.target.closest('[data-hq]');
  if(q){const r=R.find(x=>x.i===+q.dataset.hq);if(r){state.q=r.n;$('q').value=r.n;state.cat='tous';state.view='rec';renderChips();render();renderViews();window.scrollTo(0,0)}}
});

/* ===== Calendrier et détail d'un jour ===== */
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function calHTML(){
  const td=today(),ym=state.cm||td.slice(0,7),[Y,M]=ym.split('-').map(Number),nd=new Date(Y,M,0).getDate(),off=(new Date(Y,M-1,1).getDay()+6)%7,T=targets();
  let g='';for(let i=0;i<off;i++)g+='<span></span>';
  for(let d=1;d<=nd;d++){
    const ds=Y+'-'+String(M).padStart(2,'0')+'-'+String(d).padStart(2,'0'),l=ds===td?{k:Math.round(dayTot().k)}:LOG[ds],k=l&&l.k,
      cls=!k?'':(k>targets(ds).k*1.05?'hi':k>=targets(ds).k*0.9?'ok':'lo');
    g+='<button type="button" data-cd="'+ds+'" class="'+cls+(ds===td?' td':'')+(ds===state.cd?' on':'')+'" aria-label="'+d+' '+MOIS[M-1]+'"><b>'+d+'</b>'+(k?'<small>'+k+'</small>':'')+'</button>';
  }
  return '<div class="calh"><button type="button" data-cmn="-1" aria-label="Mois précédent">‹</button><b style="text-transform:capitalize">'+MOIS[M-1]+' '+Y+'</b><button type="button" data-cmn="1" aria-label="Mois suivant">›</button></div>'
   +'<div class="calw"><span>lun</span><span>mar</span><span>mer</span><span>jeu</span><span>ven</span><span>sam</span><span>dim</span></div><div class="cal">'+g+'</div>'
   +'<p class="note" style="margin:6px 0 0">Nombre sous le jour = kcal mangées. Bleu foncé : proche du palier · bleu clair : en dessous · orange : au-dessus. La journée se clôture à minuit.</p>'
   +dayDetail(state.cd||td);
}
function dayDetail(d){
  const td=today(),live=d===td,l=live?(()=>{const t=dayTot();return t.k>0?{k:Math.round(t.k),p:t.p,g:t.g,l:t.l,f:t.f}:null})():LOG[d],a=ACT[d],ws=WT.filter(x=>x.d===d),T=targets(d);
  const lab=new Date(d+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const tl=(v,s)=>'<div><b>'+v+'</b><span>'+s+'</span></div>';
  let h='<h4 style="margin:14px 0 6px;text-transform:capitalize">'+lab+(live?' <small style="font-weight:500;color:var(--muted);text-transform:none">· en cours</small>':'')+'</h4>';
  let tiles='';
  if(l){tiles+=tl(fmtN(l.k)+' kcal','Mangées (palier '+T.k+')')+tl(num(l.p,1)+' g','Protéines')+tl(num(l.g,1)+' g','Glucides')+tl(num(l.l,1)+' g','Lipides')+tl(num(l.f,1)+' g','Fibres')}
  if(a&&a.st)tiles+=tl(fmtN(a.st)+' pas','Pas');
  if(a&&(a.st||(a.ses&&a.ses.length))){let c=null;try{c=actCalc(d)}catch(e){}if(c){const dg=c.tot-(c.bmr+c.kPas+c.kSes);tiles+='<div style="grid-column:1/-1"><b>'+fmtN(c.tot)+' kcal brûlées</b><span>Estimation : base '+fmtN(c.bmr)+' + marche '+fmtN(c.kPas)+' + séances '+fmtN(c.kSes)+' + digestion '+fmtN(dg-(c.neat||0))+((c.neat||0)>0?' + activité du quotidien '+fmtN(c.neat):'')+(l?' · bilan '+(l.k-c.tot>0?'+':'')+fmtN(l.k-c.tot)+' kcal':'')+'</span></div>'}}
  if(a&&a.ses&&a.ses.length)tiles+=tl(a.ses.map(x=>esc(x.n)+' '+x.min+' min').join(', '),'Séance'+(a.ses.length>1?'s':''));
  ws.forEach(w=>{tiles+=tl(num(w.w,1)+' kg','Pesée '+(w.s?'du soir':'du matin'));if(w.b)tiles+=tl(num(w.b,1)+' %','Graisse corporelle');if(w.mt)tiles+=tl(num(w.mt,1)+' kg','Masse musculaire');if(w.wa)tiles+=tl(num(w.wa,1)+' %','Eau')});
  h+=tiles?'<div class="kv">'+tiles+'</div>':'<p class="note" style="margin:0">Rien d\'enregistré ce jour-là.</p>';
  const dd=live?DAY:LOGD[d];
  if(dd){const rows=[];SLOTS.forEach(([k,n])=>(dd[k]||[]).forEach(e=>{try{const x=ent(e);rows.push('<div class="rl"><span><b>'+esc(x.n)+'</b><br><small>'+n+' · '+fmtN(x.k)+' kcal · '+num(x.p,1)+' g prot</small></span></div>')}catch(er){}}));
    if(rows.length)h+='<h4 style="margin:12px 0 6px">Repas</h4><div class="crs">'+rows.join('')+'</div>'}
  return h;
}
document.addEventListener('click',e=>{
  const n=e.target.closest('[data-cmn]');
  if(n){const ym=state.cm||today().slice(0,7);let [Y,M]=ym.split('-').map(Number);M+=+n.dataset.cmn;if(M<1){M=12;Y--}if(M>12){M=1;Y++}state.cm=Y+'-'+String(M).padStart(2,'0');renderHist();return}
  const c=e.target.closest('[data-cd]');
  if(c){state.cd=c.dataset.cd;renderHist()}
});
function histRecap(rows,lbl,tk,wk){
  const v=k=>rows.map(r=>r[k]).filter(x=>x>0),m=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0,S=bodyStats();
  const l=['Récap '+(lbl||'des 7 derniers jours')+(lbl?' (lundi au dimanche)':''),'Calories : '+(v('k').length?fmtN(m(v('k')))+' kcal/jour en moyenne ('+v('k').length+' jour'+(v('k').length>1?'s':'')+' enregistré'+(v('k').length>1?'s':'')+')':'—')+' | palier '+(tk||targets().k),
   'Protéines : '+(v('p').length?fmtN(m(v('p')))+' g/jour':'—'),'Glucides : '+(v('g').length?fmtN(m(v('g')))+' g/jour':'—')+' | Lipides : '+(v('l').length?fmtN(m(v('l')))+' g/jour':'—')+' | Fibres : '+(v('f').length?num(m(v('f')),1)+' g/jour':'—'),'Pas : '+(v('st').length?fmtN(m(v('st')))+'/jour':'—'),
   'Poids moyen : '+(wk?num(wk.a,1)+' kg'+(wk.rate!==null?' ('+(wk.rate>0?'+':'')+num(wk.rate,2)+' kg par rapport à la semaine d\'avant)':''):(S?num(S.a7,1)+' kg'+(S.rate!==null?' (tendance '+(S.rate>0?'+':'')+num(S.rate,2)+' kg/sem)':''):'—'))];
  const L=S&&S.last;if(L&&L.b)l.push('Gras '+num(L.b,1)+' % · muscle sq. '+num(L.m||0,1)+' kg');
  return l.join('\n');
}
function renderHist(){
  const T=targets(),days=lastDays(14).reverse();
  const rows=days.map(d=>{const l=LOG[d]||{},a=ACT[d]||{},w=WT.find(x=>x.d===d&&!x.s);return{d,k:l.k||0,p:l.p||0,g:l.g||0,l:l.l||0,f:l.f||0,st:a.st||0,w:w?w.w:0}});
  const _p2=n=>String(n).padStart(2,'0'),_iso=d=>d.getFullYear()+'-'+_p2(d.getMonth()+1)+'-'+_p2(d.getDate()),_n=new Date(),_td=_iso(_n),_dw=(_n.getDay()+6)%7,_wkLast=_dw===0,
   _m0=new Date(_n.getFullYear(),_n.getMonth(),_n.getDate()-_dw-(_wkLast?7:0)),_wkd=[];
  for(let i=0;i<7;i++)_wkd.push(_iso(new Date(_m0.getFullYear(),_m0.getMonth(),_m0.getDate()+i)));
  const last7=rows.filter(r=>_wkd.indexOf(r.d)>=0&&r.d<_td),wrows=rows.filter(r=>_wkd.indexOf(r.d)>=0&&r.d<=_td);
  const v=k=>(k==='w'?wrows:last7).map(r=>r[k]).filter(x=>x>0),m=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0;
  let h='<h2>Historique et récap</h2><p class="note">Chaque journée est enregistrée ici automatiquement à minuit.</p>';
  h+='<div class="sum" id="hcal" style="margin:0 0 12px"><h3 style="margin:0;font-family:var(--f-display)">Calendrier</h3>'+calHTML()+'</div>';
  {const T7=(c,val,lab)=>'<div class="ht '+c+'"><b>'+val+'</b><span>'+lab+'</span></div>',ok7=last7.filter(r=>r.k&&Math.abs(r.k-targets(r.d).k)<=100).length;
   h+=secT(_wkLast?'Semaine dernière':'Cette semaine','lundi au dimanche · moyennes par jour')+'<div class="sum hsum"><div class="htg">'+T7('t-k wide',v('k').length?fmtN(m(v('k'))):'—','kcal / jour · palier '+targets(_wkd[0]).k)+T7('t-p',v('p').length?fmtN(m(v('p')))+' g':'—','protéines')+T7('t-g',v('g').length?fmtN(m(v('g')))+' g':'—','glucides')+T7('t-l',v('l').length?fmtN(m(v('l')))+' g':'—','lipides')+T7('t-f',v('f').length?num(m(v('f')),1)+' g':'—','fibres')+T7('t-s',v('st').length?fmtN(m(v('st'))):'—','pas / jour')+T7('t-w',v('w').length?num(m(v('w')),1)+' kg':'—','poids moyen')+T7('t-d wide',ok7+' / '+last7.length,'jours à ±100 kcal du palier')+'</div></div>';}
  const bars=(key,unit,target0,cap)=>{const ds=_wkd.map(d=>rows.find(r=>r.d===d)||{d,k:0,p:0,g:0,l:0,f:0,st:0,w:0}),vs=ds.map(r=>r[key]),tg=ds.map(r=>{const t=targets(r.d)[key];return t>0?t:target0}),target=target0,mx=Math.max(...tg,...vs,1);return '<div class="abars">'+ds.map((r,i)=>{const vv=vs[i],tt=tg[i];return '<div class="b'+((cap?(vv>0&&vv<=tt):vv>=tt*0.995)?' ok':'')+'" title="objectif du jour : '+tt+'"><b>'+(vv?fmtN(vv):'')+'</b><i style="height:'+Math.round(vv/mx*80)+'px"></i>'+JRS[new Date(r.d+'T00:00:00').getDay()]+'</div>'}).join('')+'</div><p class="note" style="margin:0">'+(cap?'À ne pas dépasser : '+fmtN(target)+' '+unit+' aujourd\'hui (chaque barre est comparée à la limite de son jour ; claire = sous la limite)':'Objectif d\'aujourd\'hui : '+fmtN(target)+' '+unit+' (chaque barre est comparée à l\'objectif de son jour ; pleine = atteint)')+'</p>'};
  h+=secT('Tendances','objectif en barre pleine');
  h+=blk('h-kc','chart','Calories',(_wkLast?'semaine dernière':'cette semaine'),bars('k','kcal',T.k),true);
  h+=blk('h-pr','chart','Protéines',(_wkLast?'semaine dernière':'cette semaine'),bars('p','g',T.p),false);
  h+=blk('h-gl','chart','Glucides',(_wkLast?'semaine dernière':'cette semaine'),bars('g','g',T.g),false);
  h+=blk('h-li','chart','Lipides',(_wkLast?'semaine dernière':'cette semaine'),bars('l','g',T.l,true),false);
  h+=blk('h-fi','chart','Fibres',(_wkLast?'semaine dernière':'cette semaine'),bars('f','g',T.f),false);
  {/* conseil de la semaine */
   const pad=n=>String(n).padStart(2,'0'),isoD=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),
    nowD=new Date(),tdIso=isoD(nowD),mo=new Date(nowD.getFullYear(),nowD.getMonth(),nowD.getDate()-((nowD.getDay()+6)%7)),
    wk=(m0)=>{const o=[];for(let i=0;i<7;i++)o.push(isoD(new Date(m0.getFullYear(),m0.getMonth(),m0.getDate()+i)));return o},
    lastWeek=(nowD.getDay()+6)%7===0,
    m0=lastWeek?new Date(mo.getFullYear(),mo.getMonth(),mo.getDate()-7):mo,
    m1=new Date(m0.getFullYear(),m0.getMonth(),m0.getDate()-7),
    cw=wk(m0).filter(d=>d<tdIso),pw=wk(m1),
    kd=cw.map(d=>({d,k:(LOG[d]||{}).k||0})).filter(r=>r.k>0),av=kd.length?kd.reduce((q,r)=>q+r.k,0)/kd.length:0,
    amW=WT.filter(x=>!x.s&&x.w),wm=(ds)=>{const a=amW.filter(x=>ds.indexOf(x.d)>=0);return{n:a.length,m:a.length?a.reduce((q,x)=>q+x.w,0)/a.length:0}},
    wc=wm(wk(m0).filter(d=>d<=tdIso)),wp=wm(pw),
    S=wc.n>=2&&wp.n>=2?{a7:wc.m,rate:wc.m-wp.m}:null,
    lbl=lastWeek?'Semaine dernière (lundi au dimanche)':'Cette semaine (depuis lundi)',tk=targets(wk(m0)[0]).k,pi=PALIERS.findIndex(q=>q.k===tk),nx=PALIERS[(pi>=0?pi:state.pal)+1];
   let tx='',cl='';
   if(kd.length<4||!S){tx='Pas encore assez de données. Le conseil compte la semaine du lundi au dimanche : il faut au moins 4 jours enregistrés cette semaine, et 2 pesées le matin cette semaine et la semaine d\'avant.';cl='info'}
   else{const rt=S.rate,dv=av-tk;
    const ev=lbl+' : '+fmtN(av)+' kcal en moyenne (palier '+fmtN(tk)+'), poids moyen '+num(S.a7,1)+' kg ('+(rt>0?'+':'')+num(rt,2)+' kg par rapport à la semaine d\'avant). ';
    if(S.a7>BODY.zmax){tx=ev+'Ton poids dépasse ton plafond de '+num(BODY.zmax,1)+' kg : reste sur ton palier actuel et ne monte pas.';cl='warn'}
    else if(Math.abs(dv)>150){tx=ev+'Tu es loin de ton palier : le poids ne dit pas grand-chose tant que tu ne manges pas autour de '+fmtN(tk)+' kcal. Vise ce chiffre avant de changer de palier.';cl='info'}
    else if(PU&&PU.on&&PU.goal==='perte'){tx=ev+(rt<-0.8?'Tu perds vite. '+(nx?'Passe au palier suivant ('+nx.k+' kcal) pour garder du muscle.':'Ajoute environ 100 kcal par jour.'):rt>0.4?'Le poids monte alors que tu veux perdre. '+(state.pal>0?'Redescends d\'un palier.':'Vérifie tes quantités et tes pesées, puis garde ce palier.'):rt>-0.1?'Le poids stagne. Garde ce palier une semaine de plus avant de changer.':'Bon rythme de perte. Garde ton palier.');cl='ok'}
    else if(PU&&PU.on&&PU.goal==='muscle'){tx=ev+(rt<0.1?'Le poids ne monte pas. '+(nx?'Passe au palier suivant ('+nx.k+' kcal).':'Ajoute environ 100 kcal par jour.'):rt>0.5?'Tu prends vite : une partie sera du gras. Garde ou redescends d\'un palier.':'Bon rythme de prise. Garde ton palier.');cl='ok'}
    else if(rt<-0.5){tx=ev+'Le poids baisse vite. '+(nx?'Tu peux passer au palier suivant ('+nx.k+' kcal).':'Ajoute environ 100 kcal par jour.');cl='ok'}
    else if(rt>0.4){tx=ev+'Le poids monte vite. Garde ton palier actuel cette semaine, ne monte pas.';cl='warn'}
    else{tx=ev+'Le poids est stable. '+(nx?'Tu peux passer au palier suivant ('+nx.k+' kcal) si tu veux continuer à remonter.':'Tu es au dernier palier : garde-le.');cl='ok'}}
   h+=blk('h-adv','chart','Conseil de la semaine','selon ton poids et tes calories','<p style="margin:0">'+tx+'</p><p class="note" style="margin:8px 0 0">Simple repère, pas un avis médical. Les variations de moins de 0,3 kg sont normales d\'un jour à l\'autre.</p>',true);
   const ds=rows.slice(0,14).reverse(),wv=ds.map(r=>r.w).filter(x=>x>0);
   if(ds.some(r=>r.k)||wv.length){
    const W=336,Hh=130,pl=34,pb=18,iw=W-pl-6,ih=Hh-pb-6,mk=Math.max(T.k,...ds.map(r=>r.k),1)*1.1,w0=wv.length?Math.min(...wv)-0.3:0,w1=wv.length?Math.max(...wv)+0.3:1,bw=iw/ds.length;
    let sv='<svg viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Poids et calories sur 14 jours" style="width:100%;height:auto;display:block">';
    ds.forEach((r,i)=>{const x=pl+i*bw,bh=r.k/mk*ih;sv+='<rect x="'+(x+1.5)+'" y="'+(6+ih-bh)+'" width="'+(bw-3)+'" height="'+bh+'" rx="2" fill="var(--m-p)" opacity=".35"/>';if(i%2===0||i===ds.length-1)sv+='<text x="'+(x+bw/2)+'" y="'+(Hh-4)+'" font-size="9" text-anchor="middle" fill="var(--muted)">'+JRS[new Date(r.d+'T00:00:00').getDay()]+'</text>'});
    const ty=6+ih-T.k/mk*ih;sv+='<line x1="'+pl+'" x2="'+(W-6)+'" y1="'+ty+'" y2="'+ty+'" stroke="var(--m-p)" stroke-dasharray="3 3" opacity=".7"/>';
    if(wv.length){const pts=ds.map((r,i)=>r.w?[pl+i*bw+bw/2,6+ih-(r.w-w0)/(w1-w0)*ih,r.w]:null).filter(Boolean);
     const DT=x=>new Date(x+'T00:00:00').getTime(),W7=WT.filter(x=>!x.s&&x.w>0),av=ds.map((r,i)=>{const t=DT(r.d),a=W7.filter(x=>{const u=DT(x.d);return u<=t&&t-u<=6*864e5});return a.length?[pl+i*bw+bw/2,6+ih-(a.reduce((q,x)=>q+x.w,0)/a.length-w0)/(w1-w0)*ih]:null}).filter(Boolean);
     sv+='<polyline points="'+pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')+'" fill="none" stroke="var(--m-g)" stroke-width="1.5" stroke-opacity=".45" stroke-linejoin="round"/>';
     pts.forEach(q=>{sv+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="2.8" fill="var(--m-g)" opacity=".6"/>'});
     if(av.length>1)sv+='<polyline points="'+av.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')+'" fill="none" stroke="var(--m-g)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>';
     sv+='<text x="2" y="14" font-size="9" fill="var(--m-g)">'+num(w1,1)+'</text><text x="2" y="'+(6+ih)+'" font-size="9" fill="var(--m-g)">'+num(w0,1)+'</text>'}
    sv+='</svg>';
    h+=blk('h-wc','chart','Poids et calories','14 derniers jours',sv+'<p class="note" style="margin:6px 0 0"><b style="color:var(--m-g)">●</b> pesées du matin · <b style="color:var(--m-g)">━</b> moyenne glissante 7 jours (la vraie tendance) · <b style="color:var(--m-p)">▮</b> calories par jour · ligne pointillée = ton palier ('+fmtN(T.k)+' kcal)</p>',false)}}
  {const d60=lastDays(60).reverse(),cu=d60.slice(0,30),pv=d60.slice(30);
   const per=ds=>{const L=ds.map(d=>LOG[d]).filter(x=>x&&x.k>0),Wt=WT.filter(x=>!x.s&&x.w&&ds.includes(x.d)),av=(a,f)=>a.length?a.reduce((q,x)=>q+f(x),0)/a.length:0;return{n:L.length,k:av(L,x=>x.k),p:av(L,x=>x.p),f:av(L,x=>x.f),w:av(Wt,x=>x.w),nw:Wt.length}};
   const A=per(cu),B=per(pv);
   if(A.n>=7){
    const row=(lab,a,b,u,dg,inv)=>{const has=a>0&&b>0,dv=a-b;return '<div class="rl"><span><b>'+lab+'</b> · '+(a>0?(dg?num(a,dg):fmtN(a))+u:'—')+(has?'<br><small>mois d\'avant : '+(dg?num(b,dg):fmtN(b))+u+' ('+(dv>0?'+':'')+(dg?num(dv,dg):fmtN(dv))+u+')</small>':'<br><small>pas de données le mois d\'avant</small>')+'</span></div>'};
    h+=blk('h-mo','chart','Bilan du mois','30 derniers jours, comparés aux 30 d\'avant','<div class="crs">'+row('Calories par jour',A.k,B.k,' kcal',0)+row('Protéines par jour',A.p,B.p,' g',0)+row('Fibres par jour',A.f,B.f,' g',1)+row('Poids moyen',A.w,B.w,' kg',1)+'</div><p class="note" style="margin:8px 0 0">Jours de repas enregistrés : '+A.n+' sur 30 (mois d\'avant : '+B.n+') · pesées : '+A.nw+' (mois d\'avant : '+B.nw+').</p>',false)}}
  const any=rows.filter(r=>r.k||r.st||r.w);
  h+=blk('h-days','cal','Jour par jour','14 derniers jours','<div class="crs">'+(any.length?any.map(r=>{const dt=new Date(r.d+'T00:00:00');return '<div class="hrow"><b>'+JRS[dt.getDay()]+' '+fdate(r.d)+'</b><span>'+(r.k?fmtN(r.k)+' kcal · P '+num(r.p,1)+' · G '+num(r.g,1)+' · L '+num(r.l,1)+' · F '+num(r.f,1):'<small>repas non enregistrés</small>')+'<small>'+(r.st?fmtN(r.st)+' pas':'')+(r.st&&r.w?' · ':'')+(r.w?num(r.w,1)+' kg':'')+'</small></span>'+(LOG[r.d]?'<button type="button" data-hldel="'+r.d+'" aria-label="Supprimer">✕</button>':'<span></span>')+'</div>'}).join(''):'<p class="note">Aucune donnée pour le moment.</p>')+'</div>',true);
  $('history').innerHTML=h;
  if(state.hrctx&&$('hrctx')){$('hrctx').focus();$('hrctx').select()}
}
document.addEventListener('click',e=>{
  if(state.view!=='hist')return;
  const b=e.target.closest('#history button');if(!b)return;
  if(b.dataset.hldel){delete LOG[b.dataset.hldel];saveLog();renderHist();return}
  if(b.dataset.hact==='recap'){
    const W=wkWin(),days=W.days,rows=days.map(d=>{const l=LOG[d]||{},a=ACT[d]||{};return{k:l.k||0,p:l.p||0,g:l.g||0,l:l.l||0,f:l.f||0,st:a.st||0}});
    const pdy=n=>{const x=new Date(W.full[0]+'T12:00:00');x.setDate(x.getDate()-7+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')},pw=[0,1,2,3,4,5,6].map(pdy),
      wm=ds=>{const a=WT.filter(x=>!x.s&&x.w>0&&ds.indexOf(x.d)>=0);return{n:a.length,m:a.length?a.reduce((q,x)=>q+x.w,0)/a.length:0}},wc=wm(W.all),wpv=wm(pw);
    const wkw=wc.n?{a:wc.m,rate:(wc.n>=2&&wpv.n>=2)?wc.m-wpv.m:null}:null;
    const t=histRecap(rows,W.lbl==='cette semaine'?'cette semaine':'semaine dernière',W.tk,wkw);const fb=()=>{state.hrctx=t;renderHist()};
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>{b.textContent='Copié ✓'}).catch(fb)}else fb()}catch(x){fb()}
  }
});
const BASIC=new Set(['huile','ail','citron','epices','levure','miel','cacao','farine','chapelure']);
function renderFridge(){
  const cats={};ITEMS.forEach(it=>{if(BASIC.has(it[0]))return;(cats[it[2]]=cats[it[2]]||[]).push(it)});
  let h='<h2>Dans mon frigo</h2><p class="note">Coche ce que tu as : l\'appli te propose les recettes faisables, ou presque. L\'huile, l\'ail, le citron et les épices sont considérés comme toujours disponibles.</p>';
  Object.keys(cats).forEach(c=>{h+='<h3 style="font-family:var(--f-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:12px 0 0">'+esc(c)+'</h3><div class="fch">'+cats[c].map(it=>'<button type="button" data-fr="'+it[0]+'" aria-pressed="'+FR.has(it[0])+'">'+esc(it[1])+'</button>').join('')+'</div>'});
  h+='<div class="dact"><button type="button" data-fract="clear">Tout décocher</button></div>';
  const lab=Object.fromEntries(ITEMS.map(it=>[it[0],it[1]]));
  if(FR.size){
    const res=R.map(r=>{const ids=[...new Set(r.par.map(x=>x[0]))].filter(x=>!BASIC.has(x));const miss=ids.filter(x=>!FR.has(x));return{r,ids,miss,have:ids.length-miss.length}}).filter(x=>x.ids.length&&x.have>0&&x.miss.length<=2).sort((a,b)=>a.miss.length-b.miss.length||b.have-a.have).slice(0,25);
    h+='<div class="grp" style="margin-top:14px"><h3>Recettes possibles ('+res.length+')</h3><div class="fres">'+(res.length?res.map(x=>'<div class="hrow"><span><b style="font-family:var(--f-body);font-size:14.5px">'+esc(x.r.n)+'</b><small>'+x.r.k+' kcal · '+x.r.p+' g prot · '+(x.miss.length?'il manque : '+x.miss.map(i=>esc(lab[i])).join(', '):'tout est là')+'</small></span><button type="button" style="color:var(--accent)" data-hq="'+x.r.i+'">Voir</button></div>').join(''):'<p class="note">Rien de faisable avec ces aliments : coche-en d\'autres.</p>')+'</div></div>';
  }
  $('fridge').innerHTML=h;
}
document.addEventListener('click',e=>{
  if(state.view!=='frg')return;
  const b=e.target.closest('#fridge button');if(!b)return;
  if(b.dataset.fr){const id=b.dataset.fr;if(FR.has(id))FR.delete(id);else FR.add(id);lsw('cp-frg',[...FR]);const y=window.scrollY;renderFridge();window.scrollTo(0,y);return}
  if(b.dataset.fract==='clear'){FR.clear();lsw('cp-frg',[]);renderFridge()}
});

/* ===== Ajouter ma recette ===== */
state.amsg='';
function renderAdd(){
  let h='<h2>Ajouter</h2>'+addSeg('new')+'<p class="note">Ajoute tes propres plats. Écris un ingrédient par ligne avec la quantité (ex. « Poulet cru 150 g ») : ils entrent automatiquement dans la liste de courses.</p>';
  if(state.amsg)h+='<p class="msg">'+esc(state.amsg)+'</p>';
  h+='<form class="fm" id="af"><label>Nom<input id="an" type="text" required></label><div class="g2"><label>Catégorie<select id="ac">'+Object.keys(CATS).map(k=>'<option value="'+k+'">'+CATS[k]+'</option>').join('')+'</select></label><label>Temps (min)<input id="at" inputmode="numeric"></label></div><div class="g5"><label>kcal<input id="ak" inputmode="decimal"></label><label>Prot<input id="ap" inputmode="decimal"></label><label>Gluc<input id="ag" inputmode="decimal"></label><label>Lip<input id="al" inputmode="decimal"></label><label>Fibres<input id="af2" inputmode="decimal"></label></div><label>Ingrédients (un par ligne)<textarea id="ai" rows="5" required></textarea></label><label>Étapes (une par ligne)<textarea id="as" rows="4"></textarea></label><button type="submit">Ajouter au carnet</button></form>';
  if(CR.length)h+='<div class="grp"><h3>Mes recettes ('+CR.length+')</h3><div class="crs">'+CR.map(c=>'<div class="rl"><span>'+esc(c.n)+' · '+c.k+' kcal</span><button type="button" data-cdel2="'+c.id+'">Supprimer</button></div>').join('')+'</div></div>';
  $('addr').innerHTML=h;
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='af')return;e.preventDefault();
  const lines=v=>v.split('\n').map(x=>x.trim()).filter(Boolean);
  const n=$('an').value.trim();const ing=lines($('ai').value);if(!n||!ing.length)return;
  const c={id:(CR.reduce((a,x)=>Math.max(a,x.id),0))+1,n,c:$('ac').value,t:Math.round(pnum($('at').value)),k:pnum($('ak').value),p:pnum($('ap').value),g:pnum($('ag').value),l:pnum($('al').value),f:pnum($('af2').value),ing,st:lines($('as').value)};
  CR.push(c);lsw('cp-cr',CR);R.push(mkCustom(c));state.amsg='« '+n+' » ajoutée. Retrouve-la dans Recettes > Mes recettes.';renderChips();render();renderAdd();
});
document.addEventListener('click',e=>{
  if(state.view!=='new')return;
  const b=e.target.closest('#addr button[data-cdel2]');if(!b)return;
  const id=+b.dataset.cdel2,i=1000+id;const j=R.findIndex(x=>x.i===i);if(j>=0)R.splice(j,1);CR=CR.filter(c=>c.id!==id);lsw('cp-cr',CR);purge(i);state.amsg='';renderChips();render();renderAdd();renderViews();
});

/* ===== Sauvegarde ===== */
const BKEYS=['cp-mcsel','cp-slotopen','cp-tplbk','cp-prog','cp-proghist','cp-pr','cp-tpl','cp-water','cp-watergoal','cp-logd','cp-daydate','cp-vid','cp-notes','cp-scans','cp-meals','cp-foods','cp-sel','cp-done','cp-por','cp-xtra','cp-buy','cp-day','cp-fav','cp-days','cp-week','cp-weeks','cp-cr','cp-mac','cp-w','cp-por2','cp-body','cp-act','cp-goal','cp-log','cp-frg','cp-palauto','cp-sexe','cp-theme','cp-open','cp-pu','cp-pref'];
state.bmsg='';state.bprev=null;
const bObj=ph=>{const o={v:2,t:Date.now(),d:{}};BKEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!==null)o.d[k]=JSON.parse(v)}catch(e){}});if(ph)o.ph=PH;return o};
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
async function gz(str){if(typeof CompressionStream==='undefined')return str;const cs=new CompressionStream('gzip'),w=cs.writable.getWriter();w.write(new TextEncoder().encode(str));w.close();return 'CP1:'+b64(new Uint8Array(await new Response(cs.readable).arrayBuffer()))}
async function ungz(t){t=t.trim();if(t.slice(0,4).toUpperCase()!=='CP1:')return t;const u=Uint8Array.from(atob(t.slice(4).replace(/\s+/g,'')),c=>c.charCodeAt(0)),ds=new DecompressionStream('gzip'),w=ds.writable.getWriter();w.write(u);w.close();return await new Response(ds.readable).text()}
function snapAuto(){try{let S=ls('cp-snaps',[]);if(S.length&&Date.now()-S[0].t<20*36e5)return;S.unshift({t:Date.now(),o:bObj(false)});S=S.slice(0,3);lsw('cp-snaps',S)}catch(e){}}
setTimeout(snapAuto,2500);
const bsum=o=>{const d=o.d||{},n=k=>Array.isArray(d[k])?d[k].length:(d[k]&&typeof d[k]==='object'?Object.keys(d[k]).length:0);return n('cp-w')+' pesées · '+n('cp-log')+' jours enregistrés · '+n('cp-foods')+' aliments · '+n('cp-cr')+' recettes perso · '+n('cp-fav')+' favoris'+(o.ph?' · '+Object.keys(o.ph).length+' photos':'')};
const bdt=t=>t?new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'date inconnue';
function applyBak(o){const cur=bObj(false);try{lsw('cp-prerestore',{t:Date.now(),o:cur})}catch(e){}
  BKEYS.forEach(k=>{if(o.d[k]!==undefined)localStorage.setItem(k,JSON.stringify(o.d[k]))});
  /* sauvegarde sans date du journal : on prend le jour où elle a été faite, sinon les repas de ce jour se retrouvent sur aujourd'hui */
  if(o.d['cp-daydate']===undefined&&o.t){const bd=new Date(o.t);try{localStorage.setItem('cp-daydate',bd.getFullYear()+'-'+String(bd.getMonth()+1).padStart(2,'0')+'-'+String(bd.getDate()).padStart(2,'0'))}catch(e){}}
  if(o.ph)Object.keys(o.ph).forEach(k=>dbPut(+k,o.ph[k]));
  state.bmsg='Sauvegarde restaurée. La page se recharge.';state.bprev=null;renderBak();setTimeout(()=>{try{location.reload()}catch(x){}},700)}
try{if(navigator.storage&&navigator.storage.persist){navigator.storage.persisted().then(v=>{if(v){state.pers=1}else navigator.storage.persist().then(r=>{state.pers=r?1:2;if(typeof renderBak==='function'&&state.view==='sav')renderBak()})}).then(()=>{if(state.pers===1&&state.view==='sav')renderBak()}).catch(()=>{})}}catch(x){}
function renderBak(){
  let lb=ls('cp-lastbak',0),S=ls('cp-snaps',[]),pr=ls('cp-prerestore',null);if(!(pr&&typeof pr==='object'&&pr.o&&typeof pr.o==='object'))pr=null;
  let h='<h2>Sauvegarde</h2><p class="note">Tes données sont stockées sur cet appareil et peuvent disparaître si l\'appli nettoie son stockage. Copie une sauvegarde dans tes notes une fois par semaine.</p>';
  h+='<button type="button" class="pri" data-bkq style="margin:0 0 12px;min-height:50px;width:100%">Sauvegarder maintenant</button>';
  const old=!lb||dAgo(lb)>=7;
  if(old)h+='<div class="al al-warn"><p style="margin:0"><b>Pense à sauvegarder :</b> '+(lb?'ta dernière sauvegarde date de '+dAgo(lb)+' jours.':'tu n\'as encore jamais fait de sauvegarde.')+' Une par semaine suffit.</p></div>';
  h+='<div class="sum"><p style="margin:0"><b>Protection du stockage :</b> '+(state.pers===1?'activée ✓ (l\'appareil évite d\'effacer tes données automatiquement)':state.pers===2?'non accordée par ce navigateur : la sauvegarde manuelle est ta sécurité':'vérification…')+'</p></div>';
  h+='<div class="sum"><p style="margin:0"><b>Dernière sauvegarde copiée :</b> '+(lb?calAgo(lb)+' ('+bdt(lb)+')':'jamais')+'</p></div>';
  const cur=bObj(false),emp=!(cur.d['cp-w']||[]).length&&!Object.keys(cur.d['cp-log']||{}).length&&!(cur.d['cp-foods']||[]).length&&!(cur.d['cp-cr']||[]).length&&!(cur.d['cp-fav']||[]).length;
  h+='<div class="'+(emp?'al al-warn':'sum')+'"><p style="margin:0"><b>Données sur cet appareil :</b> '+bsum(cur)+'.'+(emp?' <b>Rien à sauvegarder pour le moment</b> : cette version n\'a pas tes données. Si tu les avais dans l\'ancienne version, fais la sauvegarde là-bas.':'')+'</p></div>';
  if(state.bmsg)h+='<p class="msg">'+esc(state.bmsg)+'</p>';
  h+=blk('s-new','dl','Copier le texte','secours si le partage ne marche pas','<div class="fm" style="border:0;padding:0"><p class="note" style="margin:0">Le bouton « Sauvegarder maintenant » suffit en général. Si le menu de partage ne s\'ouvre pas sur ton téléphone, génère le texte ici, copie-le et colle-le dans Notes. Tes photos sont incluses.</p><div class="bkb"><button type="button" class="pri" data-bk="copy">Générer et copier</button></div><label>Sauvegarde<textarea id="bt" rows="5" placeholder="La sauvegarde apparaît ici"></textarea></label><p class="note" id="bshm" style="margin:0">Le texte est compressé. Il commence par « CP1: ».</p></div>',true);
  h+=blk('s-res','copy','Restaurer','coller une sauvegarde','<div class="fm" style="border:0;padding:0"><p class="note" style="margin:0">Un fichier enregistré en pièce jointe dans Notes n\'est pas visible ici. Enregistre-le plutôt dans l\'appli Fichiers, ou copie son texte.</p><label>Choisir un fichier de sauvegarde<input type="file" id="bfile" accept="*/*"></label><label>Ou colle ta sauvegarde ici<textarea id="br" rows="4" placeholder="Colle le texte de ta sauvegarde"></textarea></label><div class="bkb"><button type="button" data-bk="check">Vérifier le contenu</button></div>'+(state.bprev?'<div class="sum"><p style="margin:0"><b>Sauvegarde du '+bdt(state.bprev.t)+' :</b> '+bsum(state.bprev)+'.</p><p class="note" style="margin:6px 0 0">La restauration remplace les données actuelles. Un point de retour est gardé automatiquement.</p></div><div class="bkb"><button type="button" class="pri" data-bk="confirm">Confirmer la restauration</button><button type="button" data-bk="cancel">Annuler</button></div>':'')+'</div>',!!state.bprev);
  h+=ghBlock();
  h+=blk('s-auto','star','Points de retour automatiques','3 derniers jours','<p class="note" style="margin:0">L\'appli garde seule une copie par jour (sans photos), sur cet appareil. Utile si tu te trompes ; ne remplace pas la copie dans tes notes.</p><div class="crs">'+(S.length?S.map((x,i)=>'<div class="rl"><span>'+bdt(x.t)+'<br><small>'+bsum(x.o)+'</small></span><button type="button" data-bk="snap:'+i+'">Revenir</button></div>').join(''):'<p class="note">Aucune pour le moment.</p>')+(pr?'<div class="rl"><span>Avant la dernière restauration<br><small>'+bdt(pr.t)+' · '+bsum(pr.o)+'</small></span><button type="button" data-bk="pre">Revenir</button></div>':'')+'</div>',false);
  $('bak').innerHTML=h;
}
async function genBackup(){const o=bObj(true);if(PHN){PHN=0;lsw('ph-new',0);phBanner()}return await gz(JSON.stringify(o))}
document.addEventListener('change',e=>{if(e.target.id!=='bfile'||!e.target.files[0])return;const fr=new FileReader();fr.onload=()=>{$('br').value=String(fr.result||'');const c=document.querySelector('[data-bk=check]');if(c)c.click()};fr.readAsText(e.target.files[0])});
document.addEventListener('click',async e=>{
  const pc=e.target.closest('[data-aact=pclip]');
  if(pc){try{const t=await navigator.clipboard.readText();if(!t)throw 0;$('aimp').value=t;const b=document.querySelector('[data-aact=imp]');if(b)b.click()}catch(x){state.amsg2='Lecture du presse-papiers refusée : colle le texte dans la zone, puis touche Importer.';renderAct()}return}
  if(state.view!=='sav')return;
  const b=e.target.closest('#bak button[data-bk]');if(!b)return;const a=b.dataset.bk;
  if(a==='share'){const t=await genBackup();$('bt').value=t;const nm='carnet-sauvegarde-'+today()+'.txt',m=$('bshm');
    try{const f=new File([t],nm,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Sauvegarde du carnet'})}else if(navigator.share){await navigator.share({title:'Sauvegarde du carnet',text:t})}else throw 0;lsw('cp-lastbak',Date.now());m.textContent='Partagé ✓'}
    catch(x){if(x&&x.name==='AbortError'){m.textContent='Partage annulé.'}else{m.textContent='Le partage est bloqué ici. Le texte est affiché : utilise « Générer et copier » puis colle-le dans Notes.'}}return}
  if(a==='gen'){$('bt').value=await genBackup();return}
  if(a==='copy'){const t=await genBackup();$('bt').value=t;const done=()=>{lsw('cp-lastbak',Date.now());b.textContent='Copié ✓'};const fb=()=>{$('bt').focus();$('bt').select();b.textContent='Texte sélectionné : touche Copier';lsw('cp-lastbak',Date.now())};try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(fb)}else fb()}catch(x){fb()}return}
  if(a==='check'){try{const o=JSON.parse(await ungz($('br').value));if(!o||!o.d)throw 0;state.bprev=o;state.bmsg=''}catch(x){state.bprev=null;state.bmsg='Ce texte n\'est pas une sauvegarde valide.'}const keep=$('br').value;renderBak();if($('br'))$('br').value=keep;const pv=document.querySelector('[data-bk=confirm]')||document.querySelector('.msg');if(pv)pv.scrollIntoView({block:'center'});return}
  if(a==='cancel'){state.bprev=null;renderBak();return}
  if(a==='confirm'){if(state.bprev)applyBak(state.bprev);return}
  if(a==='pre'){let pr=ls('cp-prerestore',null);if(!(pr&&typeof pr==='object'&&pr.o&&typeof pr.o==='object'))pr=null;if(pr)applyBak(pr.o);return}
  if(a.startsWith('snap:')){const x=ls('cp-snaps',[])[+a.slice(5)];if(x)applyBak(x.o);return}
});

/* ===== v346 : sauvegarde automatique sur un dépôt GitHub privé ===== */
/* réglage gardé à part (cp-gh), jamais inclus dans les sauvegardes : la clé ne sort pas du téléphone */
const GHF='sauvegarde.txt';
function ghCfg(){const c=ls('cp-gh',null);return c&&typeof c==='object'&&c.t&&c.r?c:null}
function ghSave(c){lsw('cp-gh',c)}
async function ghApi(c,method,body,raw,path){
  const h={'Authorization':'Bearer '+c.t,'Accept':raw?'application/vnd.github.raw':'application/vnd.github+json'};
  if(body)h['Content-Type']='application/json';
  return await fetch('https://api.github.com/repos/'+c.r+'/contents/'+(path||GHF)+(method==='GET'?'?t='+Date.now():''),{method,cache:'no-store',headers:h,body:body?JSON.stringify(body):undefined})}
function ghErr(st){return st===401?'Clé refusée : elle a expiré ou elle est mal copiée.':st===403?'Clé sans droit d\'écriture sur ce dépôt (il faut « Contents : Read and write »).':st===404?'Dépôt introuvable : vérifie son nom, et que la clé y a bien accès.':'Erreur GitHub ('+st+').'}
let GHBUSY=false;
async function ghUpload(c){
  if(GHBUSY)return false;GHBUSY=true;
  try{
    const txt=await gz(JSON.stringify(bObj(true)));
    let sha;const g=await ghApi(c,'GET');
    if(g.ok){sha=(await g.json()).sha}else if(g.status!==404){throw {st:g.status}}
    const put=await ghApi(c,'PUT',{message:'Sauvegarde auto '+today(),content:b64(new TextEncoder().encode(txt)),sha});
    if(!put.ok)throw {st:put.status};
    /* copie mensuelle figée (mensuel/AAAA-MM.txt) : écrite une seule fois par mois, jamais écrasée */
    const mo=today().slice(0,7);
    if(c.mon!==mo){const mp='mensuel/'+mo+'.txt',mg=await ghApi(c,'GET',null,false,mp);
      if(mg.status===404){const mpu=await ghApi(c,'PUT',{message:'Copie mensuelle '+mo,content:b64(new TextEncoder().encode(txt))},false,mp);if(mpu.ok)c.mon=mo}
      else if(mg.ok)c.mon=mo}
    c.at=Date.now();c.err='';c.net=false;ghSave(c);lsw('cp-lastbak',Date.now());return true
  }catch(e){c.err=e&&e.st?ghErr(e.st):'Pas de connexion : nouvel essai à la prochaine ouverture.';c.net=!(e&&e.st);if(ghCfg())ghSave(c);return false}
  finally{GHBUSY=false}}
async function ghFetch(c){
  const r=await ghApi(c,'GET',null,true);
  if(r.status===404)throw {msg:'Aucune sauvegarde sur ce dépôt pour le moment (ou dépôt introuvable).'};
  if(!r.ok)throw {msg:ghErr(r.status)};
  const o=JSON.parse(await ungz(await r.text()));if(!o||!o.d)throw {msg:'Le fichier sur GitHub n\'est pas une sauvegarde valide.'};return o}
function ghBlock(){
  const c=ghCfg();let body,sub;
  if(c){
    sub=c.err?'⚠ à vérifier':(c.at?'✓ dernier envoi '+(dAgo(c.at)?'il y a '+dAgo(c.at)+' j':'aujourd\'hui'):'activée');
    body='<p class="note" style="margin:0">Une copie complète (avec photos) part sur ton dépôt privé <b>'+esc(c.r)+'</b> une fois par jour, quand tu ouvres l\'appli avec du réseau. GitHub garde toutes les versions, plus une copie figée par mois (dossier « mensuel »).</p>'
      +'<div class="sum"><p style="margin:0"><b>Dernier envoi :</b> '+(c.at?bdt(c.at):'pas encore')+'</p></div>'
      +(c.err?'<div class="al al-warn"><p style="margin:0">'+esc(c.err)+'</p></div>':'')
      +(state.ghmsg?'<p class="msg">'+esc(state.ghmsg)+'</p>':'')
      +'<div class="bkb"><button type="button" class="pri" data-gh="up">Envoyer maintenant</button><button type="button" data-gh="get">Récupérer depuis GitHub</button></div>'
      +(state.ghoff?'<div class="al al-warn"><p style="margin:0 0 8px"><b>Désactiver la sauvegarde en ligne ?</b> Les envois s\'arrêtent et la clé est effacée de ce téléphone. Les sauvegardes déjà sur GitHub restent.</p><div class="bkb"><button type="button" class="pri" data-gh="offno">Garder activée</button><button type="button" data-gh="offyes">Oui, désactiver</button></div></div>':'<div class="bkb"><button type="button" data-gh="off">Désactiver</button></div>');
  }else{
    sub='non activée';
    body='<p class="note" style="margin:0">Envoie chaque jour une copie de tes données sur un dépôt GitHub <b>privé</b>, sans rien faire. Sur un nouveau téléphone, tu récupères tout avec la même clé.</p>'
      +'<label>Dépôt privé<input id="ghr" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" value="'+esc(state.ghr||'guillaume-carnet/carnet-sauvegarde')+'"></label>'
      +'<label>Clé GitHub (fine-grained token)<input id="ght" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…"></label>'
      +(state.ghmsg?'<p class="msg">'+esc(state.ghmsg)+'</p>':'')
      +'<div class="bkb"><button type="button" class="pri" data-gh="on">Activer</button><button type="button" data-gh="geton">Récupérer une sauvegarde</button></div>'
      +'<p class="note" style="margin:6px 0 0">La clé reste sur ce téléphone et n\'est jamais incluse dans les sauvegardes. Donne-lui accès à ce seul dépôt.</p>';
  }
  if(state.ghmsg||(c&&c.err))OPEN['s-gh']=true;
  return blk('s-gh','dl','Sauvegarde automatique en ligne',sub,'<div class="fm" style="border:0;padding:0">'+body+'</div>');
}
/* alerte visible (point rouge sur « Plus ») : vrai problème de clé/dépôt, ou plus aucun envoi réussi depuis 3 jours */
function ghAlert(){const c=ghCfg();if(!c)return '';if(GHBUSY)return '';
  if(c.err&&!c.net)return c.err;
  const ref=c.at||c.since||0;if(ref&&Date.now()-ref>3*864e5)return 'aucun envoi réussi depuis '+dAgo(ref)+' jours. Ouvre l\'appli avec du réseau, ou vérifie la clé.';
  return ''}
state.ghmsg='';
function ghShowPrev(o){state.bprev=o;state.ghmsg='';OPEN['s-res']=true;renderBak();const pv=document.querySelector('[data-bk=confirm]');if(pv)pv.scrollIntoView({block:'center'})}
document.addEventListener('click',async e=>{
  const b=e.target.closest&&e.target.closest('#bak button[data-gh]');if(!b)return;const a=b.dataset.gh;
  const busy=t=>{b.disabled=true;b.textContent=t};
  if(a==='on'||a==='geton'){
    const r=($('ghr').value||'').trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/+$/,''),t=($('ght').value||'').trim();state.ghr=r;
    if(!/^[\w.-]+\/[\w.-]+$/.test(r)){state.ghmsg='Nom du dépôt invalide (forme : compte/depot).';renderBak();return}
    if(!t){state.ghmsg='Colle ta clé GitHub.';renderBak();return}
    const c={r,t,at:0,err:''};
    if(a==='on'){busy('Envoi…');const ok=await ghUpload(c);if(ok){ghSave(c);state.ghmsg='Activée ✓ Première sauvegarde envoyée.'}else{state.ghmsg=c.err}renderBak();return}
    busy('Récupération…');try{const o=await ghFetch(c);ghSave(c);ghShowPrev(o)}catch(x){state.ghmsg=x&&x.msg?x.msg:'Pas de connexion.';renderBak()}return}
  const c=ghCfg();if(!c)return;
  if(a==='up'){busy('Envoi…');const ok=await ghUpload(c);state.ghmsg=ok?'Envoyée ✓':'';renderBak();try{updInject()}catch(x){}return}
  if(a==='get'){busy('Récupération…');try{ghShowPrev(await ghFetch(c))}catch(x){state.ghmsg=x&&x.msg?x.msg:'Pas de connexion.';renderBak()}return}
  if(a==='off'){state.ghoff=true;state.ghmsg='';renderBak();return}
  if(a==='offno'){state.ghoff=false;renderBak();return}
  if(a==='offyes'){state.ghoff=false;try{localStorage.removeItem('cp-gh')}catch(x){}state.ghmsg='Sauvegarde en ligne désactivée. La clé a été effacée de ce téléphone.';renderBak();return}
});
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-ghgo]');if(!g)return;e.preventDefault();OPEN['s-gh']=true;lsw('cp-open',OPEN);state.view='sav';const m=$('more');if(m)m.hidden=true;try{renderChips()}catch(x){}render();renderViews();try{renderBak()}catch(x){}window.scrollTo(0,0);setTimeout(()=>{const d=document.querySelector('details[data-k=s-gh]');if(d)d.scrollIntoView({block:'start'})},100)});
/* envoi automatique : une fois par jour, à l'ouverture */
setTimeout(()=>{const c=ghCfg();if(!c||!navigator.onLine||!location.protocol.startsWith('http'))return;if(c.at&&Date.now()-c.at<20*36e5)return;ghUpload(c).then(()=>{try{updInject()}catch(x){}if(state.view==='sav')try{renderBak()}catch(x){}})},6000);

/* ===== Mode cuisine ===== */
let CK=null,CKT=null;
const fmtT=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
function openCook(i){
  const r=R.find(x=>x.i===i);if(!r)return;
  CK={r,s:-1,t:0,run:false,ac:null};document.body.classList.add('lock');$('cook').hidden=false;cookRender();$('cook').scrollTop=0;
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
}
function closeCook(){clearInterval(CKT);CK=null;$('cook').hidden=true;document.body.classList.remove('lock')}
function beep(){
  try{const a=CK&&CK.ac;if(a){[0,0.35,0.7].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.value=0.2;o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+0.2)})}}catch(e){}
  try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,300])}catch(e){}
}
function cookRender(){
  const r=CK.r,f=POR2[r.i]||1,n=r.st.length;
  let h='<div class="ck-top"><button type="button" data-ck="close" aria-label="Fermer">✕</button><b>'+esc(r.n)+'</b></div>';
  if(CK.s<0){
    h+='<h2>Ingrédients'+(f!==1?' (portion ×'+String(f).replace('.',',')+')':'')+'</h2><ul class="lst">'+r.ing.map(l=>'<li><label><input type="checkbox"><span class="nm"><b>'+esc(scaleLine(mcShowLine(r,l),f))+'</b></span></label></li>').join('')+'</ul><button type="button" class="ck-main" data-ck="next">Commencer</button>';
  }else{
    const txt=r.st[CK.s]||'',mm=txt.match(/(\d+)\s*minutes?/);
    h+='<div class="ck-step"><small>Étape '+(CK.s+1)+' sur '+n+'</small><p>'+esc(txt)+'</p></div><div class="ck-timer"><div class="qb">'+(mm?'<button type="button" class="ck-main" data-ck="set:'+mm[1]+'">'+mm[1]+' min</button>':'')+[1,3,5,10,15].filter(x=>!mm||+mm[1]!==x).map(x=>'<button type="button" data-ck="set:'+x+'">'+x+' min</button>').join('')+'</div><div class="ctm'+(CK.t===0&&CK.fin?' end':'')+'" id="ctm">'+(CK.t===0&&CK.fin?'Terminé !':fmtT(CK.t))+'</div><div class="qb"><button type="button" data-ck="run">'+(CK.run?'Pause':'Démarrer')+'</button><button type="button" data-ck="rst">Remettre à zéro</button></div></div><div class="ck-nav"><button type="button" data-ck="prev">Précédent</button><button type="button" class="ck-main" data-ck="next">'+(CK.s===n-1?'Terminé':'Suivant')+'</button></div>';
  }
  $('cook').innerHTML=h;
}
function ckTick(){if(!CK)return;CK.t=Math.max(0,CK.t-1);const e=$('ctm');if(CK.t===0){CK.run=false;CK.fin=true;clearInterval(CKT);beep();cookRender();return}if(e)e.textContent=fmtT(CK.t)}
$('cook').addEventListener('click',e=>{
  const b=e.target.closest('button[data-ck]');if(!b||!CK)return;const a=b.dataset.ck;
  if(a==='close'){closeCook();return}
  if(a==='next'){if(CK.s>=CK.r.st.length-1){closeCook();return}CK.s++;cookRender();$('cook').scrollTop=0;return}
  if(a==='prev'){if(CK.s>=0)CK.s--;cookRender();return}
  if(a.startsWith('set:')){CK.t=(+a.slice(4))*60;CK.fin=false;CK.run=false;clearInterval(CKT);cookRender();return}
  if(a==='run'){
    if(!CK.run&&CK.t===0)return;
    if(!CK.ac){try{CK.ac=new (window.AudioContext||window.webkitAudioContext)()}catch(x){}}
    CK.run=!CK.run;clearInterval(CKT);if(CK.run)CKT=setInterval(ckTick,1000);cookRender();return}
  if(a==='rst'){CK.t=0;CK.fin=false;CK.run=false;clearInterval(CKT);cookRender();return}
});
PALAUTO=ls('cp-palauto',true);if(PALAUTO)state.pal=autoPal();else if(PU&&PU.on)state.pal=Math.min(PU.pi||0,PALIERS.length-1);
reconcileDay();
renderChips();renderSex();renderPalier();render();renderViews();
$('eyebrow').textContent=R.length+' recettes · macros par portion';
dbOpenRetry(6).then(async d=>{DB=d;if(!d){if(window.toast)toast("Photos non chargées : ferme puis rouvre l'appli.",true);return}await dbAll();render()});

/* Thème : Auto / Clair / Sombre */
let THEME=ls('cp-theme','light');
function applyTheme(){const r=document.documentElement;if(THEME==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',THEME);
  const b=document.getElementById('thm');if(b)b.textContent=THEME==='auto'?'Thème : auto':THEME==='light'?'Thème : clair':'Thème : sombre'}
applyTheme();
document.getElementById('thm').addEventListener('click',()=>{THEME=THEME==='auto'?'light':THEME==='light'?'dark':'auto';lsw('cp-theme',THEME);applyTheme()});

/* ===== Confirmations ===== */
(function(){
const T=document.createElement('div');T.className='toast';T.setAttribute('role','status');T.setAttribute('aria-live','polite');document.body.appendChild(T);
let tm=0,EX=0;function toast(m,ko){if(ko)EX=Date.now();T.textContent=m;T.classList.toggle('ko',!!ko);T.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>T.classList.remove('on'),ko?3200:2200)}
window.toast=toast;
const snap=()=>{let a='';try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('cp-')&&k!=='cp-open')a+=k+'='+localStorage.getItem(k)+'\u0001'}}catch(e){}return a};
const KEYS=['addr','waddr','wsug','wfadd','muse','wmuse','msave','fadd','mact','bset'];
function kind(b){const t=(b.textContent||'').trim(),d=b.dataset;
  if(d.dq!==undefined||d.wq!==undefined||d.qp!==undefined||d.pick!==undefined||d.free!==undefined||d.rsave!==undefined)return null;
  if(d.mact&&d.mact!=='save'&&d.mact!=='fsfill')return null;
  if(/^(Enregistrer|Mettre à jour)/i.test(t)||d.mact==='save'||d.act==='dsave'||d.act==='hlog'||['psave','pfix'].includes(d.aact))return['✓ Enregistré',1];
  if(d.bset||d.aact==='gsave')return null;
  if(/^(Ajouter|\+ ?$)/i.test(t)||['addr','waddr','wsug','wfadd','fadd'].some(k=>d[k]!==undefined)||['addn','add'].includes(d.aact)||d.mact==='fsfill')return['✓ Ajouté',1];
  if(/^Importer/i.test(t)||d.wimp||d.aact==='imp')return['✓ Importé',1];
  if(d.msave!==undefined)return['✓ Repas type enregistré',1];
  if(d.muse!==undefined||d.wmuse!==undefined)return['✓ Repas ajouté',0];
  if(d.wact==='use')return['✓ Jour envoyé dans Journée',0];
  return null}
let S0=null,K0=null;
document.addEventListener('click',e=>{const b=e.target.closest('button');K0=b&&!b.closest('#palier,#more,#views')?kind(b):null;S0=K0?snap():null},true);
document.addEventListener('click',()=>{if(!K0)return;const k=K0,s0=S0;K0=null;setTimeout(()=>{if(snap()!==s0)toast(k[0]);else if(k[1]&&Date.now()-EX>600)toast('Rien n\'a été enregistré. Vérifie les champs.',true)},160)});
document.addEventListener('submit',e=>{const s0=snap();setTimeout(()=>{if(snap()!==s0)toast('✓ Enregistré')},160)},true);
})();

/* ===== actualisation : on reste sur l'écran en cours ===== */
async function appRefresh(){
  try{if(state.view!=='ajd'){const M={jr:'renderDay',sem:'renderWeek',crs:'renderCourses',rec:'render',hist:'renderHist',recap:'renderRecap',poids:'renderWeight',act:'renderAct',mes:'renderMy',frg:'renderFridge',sav:'renderBak'};const f=M[state.view];if(f&&typeof window[f]==='function')window[f]();renderViews()}}catch(e){}
  try{sessionStorage.setItem('cp-rv',JSON.stringify({y:window.scrollY||0}));sessionStorage.setItem('cp-lv',state.view)}catch(e){}
  const pt=document.getElementById('ptr');if(pt){pt.textContent='Actualisation…';pt.classList.add('on')}
  if(!navigator.onLine||!location.protocol.startsWith('http')){
    if(location.protocol.startsWith('http')){try{refreshAll()}catch(e){try{renderViews()}catch(x){}}if(window.toast)toast('Hors ligne : affichage actualisé.');if(pt)pt.classList.remove('on');return}
    location.reload();return}
  /* le service worker renvoie sa copie en mémoire même avec no-store : on le retire et on vide son cache, puis la page se recharge depuis le réseau */
  let net=true;try{await fetch('https://github.com/favicon.ico',{mode:'no-cors',cache:'no-store'})}catch(e){net=false}
  if(net){
    try{const rg=await navigator.serviceWorker.getRegistrations();await Promise.all(rg.map(x=>x.unregister().catch(()=>0)))}catch(e){}
    try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}
    /* on regarde la vraie version en ligne : si c'est la même, pas besoin de recharger la page */
    try{
      const r=await fetch(location.origin+location.pathname+'?v='+Date.now(),{cache:'no-store'}),t=r.ok?await r.text():'',m=/app\.js\?v=(\d+)/.exec(t);
      if(m&&+m[1]<=APPV){
        try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
        NEWV=false;try{updInject()}catch(e){}
        if(pt)pt.classList.remove('on');
        if(window.toast)toast('✓ Déjà à jour : version '+APPV+'.');
        return}
    }catch(e){}
  }
  if(window.toast)toast('Mise à jour en cours…');
  location.reload();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-refresh]')){e.preventDefault();appRefresh()}});
(function(){
  try{const rv=JSON.parse(sessionStorage.getItem('cp-rv')||'null');if(rv){sessionStorage.removeItem('cp-rv');setTimeout(()=>window.scrollTo(0,rv.y||0),80);setTimeout(()=>window.scrollTo(0,rv.y||0),400)}}catch(e){}
  const P=document.createElement('div');P.id='ptr';P.setAttribute('role','status');P.textContent='↓ Tire pour actualiser';document.body.appendChild(P);
  let y0=null,dy=0,busy=false,okT=true;const TH=80;
  const bad=t=>t&&t.closest&&t.closest('input,textarea,select,[contenteditable],#ocrov,#cook,#views,#more');
  let sc0=null;const top=()=>{const v=Math.max(document.body.scrollTop||0,document.documentElement.scrollTop||0,window.pageYOffset||0,sc0&&sc0.scrollTop||0);return v<=2};
  const scr=t=>{let n=t&&t.nodeType===1?t:(t&&t.parentElement);while(n&&n!==document.body&&n!==document.documentElement){const o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+1)return n;n=n.parentElement}return null};
  const off=()=>{y0=null;dy=0;P.classList.remove('on');P.style.transform=''};
  window.addEventListener('touchstart',e=>{sc0=scr(e.target);okT=!(busy||bad(e.target)||e.touches.length!==1);y0=(okT&&top())?e.touches[0].clientY:null;dy=0},{passive:true});
  window.addEventListener('touchmove',e=>{if(!okT||busy)return;const cy=e.touches[0].clientY;
    if(!top()){if(y0!==null)off();return}
    if(y0===null){y0=cy;dy=0;return}
    dy=cy-y0;if(dy<12){P.classList.remove('on');return}
    P.classList.add('on');P.style.transform='translate(-50%,'+Math.min(60,dy*0.35)+'px)';P.textContent=dy>TH?'↑ Relâche pour actualiser':'↓ Tire pour actualiser';P.dataset.ready=dy>TH?'1':''},{passive:true});
  window.addEventListener('touchend',()=>{if(y0===null)return;const go=dy>TH&&top();
    if(go){y0=null;busy=true;P.textContent='Actualisation…';P.style.transform='translate(-50%,40px)';appRefresh()}else off()});
  window.addEventListener('touchcancel',()=>{if(y0===null)return;const go=dy>TH;if(go){y0=null;busy=true;P.textContent='Actualisation…';appRefresh()}else off()});
})();

/* « Voir la recette » depuis les suggestions (Journée, Semaine) */
document.addEventListener('click',e=>{const mo=e.target.closest&&e.target.closest('[data-morer]');if(mo){e.preventDefault();state.lim=(state.lim||30)+30;window.__app=1;keepAnchor(render);return}const b=e.target.closest&&e.target.closest('[data-seer]');if(!b)return;e.preventDefault();
  const r=R.find(x=>x.i===+b.dataset.seer);if(!r)return;
  state.q=r.n;$('q').value=r.n;state.cat='tous';state.view='rec';$('more').hidden=true;
  renderChips();render();renderViews();window.scrollTo(0,0)});

/* ===== Progression muscu : historique Hevy + double progression (v341-342) ===== */
(function(){
try{BKEYS.push('cp-hv','cp-hvx')}catch(e){}
/* programme réel de Guillaume, avec les noms exacts d'Hevy (v342) */
try{PSEA.splice(0,PSEA.length,
 {k:'lun',d:1,j:'Lundi',t:'Pectoraux / Triceps',m:'50-60 min',x:[['Développé Couché (Barre)','4 x 6-10','2 min'],['Développé Couché Incliné (Haltère)','4 x 8-15','90 s'],['Écarté (Haltère)','3 x 8-15','60 s'],['Pompes','3 x max','60 s'],['Skullcrusher (Barre)','3 x 8-12','60-90 s'],['Extension Triceps (Haltère)','3 x 8-15','60 s']]},
 {k:'mar',d:2,j:'Mardi',t:'Dos / Biceps',m:'55-60 min',x:[['Rowing Penché (Barre)','4 x 6-10','2 min'],['Rowing Haltère','4 x 8-15','90 s'],['Pull-Over (Haltère)','3 x 8-15','60 s'],['Oiseau Penché (Haltère)','3 x 8-15','45-60 s'],['Curl Biceps (Barre)','4 x 8-12','60-90 s'],['Curl Marteau (Haltère)','4 x 8-15','60 s'],['Curl Incliné Assis (Haltère)','3 x 8-15','60 s']]},
 {k:'ven',d:5,j:'Jambes',t:'Cuisses, fessiers, mollets',m:'50-60 min',x:[['Squat (Barre)','4 x 6-10','2-3 min'],['Soulevé de Terre Jambes Tendues','3 x 8-12','2 min'],['Fentes (Haltère)','3 x 8-15 / jambe','90 s'],['Relevé de Bassin (Barre)','3 x 6-10','90 s'],['Extension Mollets Debout','3 x 10-20','45 s']]},
 {k:'sam',d:6,j:'Samedi',t:'Épaules / Full body',m:'50 min',x:[['Développé Militaire (Barre)','4 x 6-10','90-120 s'],['Élévation Latérale (Haltère)','4 x 8-15','45-60 s'],['Développé Couché (Barre)','3 x 10 (léger)','90 s'],['Rowing Haltère','3 x 12 (léger)','60-90 s'],['Curl Biceps (Barre)','3 x 10','60 s'],['Curl Marteau (Haltère)','3 x 8-15','60 s']]},
 {k:'vac',d:-1,j:'Vacances',t:'Maintien · 3 séances courtes',m:'25-30 min',x:[['Pompes','4 séries','60 s'],['Squats poids du corps','4 x 20','60 s'],['Fentes','3 x 15 / jambe','45-60 s'],['Gainage','3 x 45 s','45 s'],['Abdos','3 séries','45 s']]})}catch(e){}
/* import vers « Mes séances » : nom Hevy exact d'abord, sinon l'ancienne table */
try{const hs0=hSlotRe;hSlotRe=function(name){const n=hnorm(name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const ex=new RegExp('^'+n+'$');const old=hs0(name);return {test:t=>ex.test(t)||(old?old.test(t):false)}}}catch(e){}
let HV=ls('cp-hv',[]),HVX=ls('cp-hvx',{});
const saveHV=()=>lsw('cp-hv',HV),saveHVX=()=>lsw('cp-hvx',HVX);
const n1=v=>String(Math.round(v*100)/100).replace('.',',');
const dfr=d=>d.slice(8)+'/'+d.slice(5,7);
const dIso=ts=>{const x=new Date(ts);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const dDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const MO={jan:0,janv:0,fev:1,feb:1,mar:2,mars:2,avr:3,apr:3,mai:4,may:4,jun:5,juin:5,jul:6,juil:6,aou:7,aug:7,sep:8,sept:8,oct:9,nov:10,dec:11};
/* « 17 déc. 2026, 18:40 » ou « Le jeudi 17 déc. 2026 à 18:40 » */
function pDate(s){
  const n=hnorm(s).replace(/\./g,' ');
  let m=n.match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})(?:[\s,]+(?:a|at)?\s*(\d{1,2})[:h](\d{2}))?/);
  if(m){const k=m[2];const mo=MO[k]!==undefined?MO[k]:MO[k.slice(0,4)]!==undefined?MO[k.slice(0,4)]:MO[k.slice(0,3)];
    if(mo!==undefined)return new Date(+m[3],mo,+m[1],+(m[4]||12),+(m[5]||0)).getTime()}
  m=n.match(/(\d{4})-(\d{2})-(\d{2})(?:[ t](\d{2}):(\d{2}))?/);
  if(m)return new Date(+m[1],+m[2]-1,+m[3],+(m[4]||12),+(m[5]||0)).getTime();
  return null;
}

/* ---- infos par exercice : fourchette, palier, muscle ---- */
function exDef(name){
  const x=hnorm(name);
  const bw=/pompe|push.?up|traction|pull.?up|chin.?up|dips|gainage|plank|crunch|abdo|releve de jambe/.test(x)&&!/(kg|lest)/.test(x);
  const bar=/barre|barbell/.test(x);
  const big=/couche|bench|rowing|row\b|militaire|overhead|squat|souleve|deadlift|releve de bassin|hip thrust/.test(x);
  const iso=/curl|extension|ecarte|fly|elevation|raise|oiseau|mollet|calf|kickback|shrug/.test(x);
  let lo=8,hi=12,inc=2;
  if(bw){lo=8;hi=20;inc=0}
  else if(bar&&big){lo=6;hi=10;inc=/rowing|row\b|squat|souleve|deadlift|bassin|thrust/.test(x)?5:2.5}
  else if(iso){lo=bar?8:10;hi=bar?12:15;inc=2}
  if(!bw&&/haltere|dumbbell/.test(x)){lo=8;hi=15;inc=2}  /* haltères : 8-15, on redescend à 8 après une montée (v343) */
  return {lo:lo,hi:hi,inc:inc,bw:bw};
}
function exCfg(name){const d=exDef(name),o=HVX[name]||{};return {lo:o.lo||d.lo,hi:o.hi||d.hi,inc:o.inc!==undefined?o.inc:d.inc,bw:d.bw}}
const GRP=[['Pectoraux',/couche|bench|ecarte|fly|pompe|push.?up|dips|pec/],['Dos',/rowing|row\b|pull.?over|tirage|traction|pull.?up|chin|lat\b|shrug/],['Épaules',/militaire|overhead|shoulder|elevation|raise|oiseau|face pull|arnold/],['Biceps',/curl/],['Triceps',/skull|triceps|barre au front|kickback|extension/],['Jambes',/squat|fente|lunge|souleve|deadlift|bassin|thrust|presse|leg |cuisse|ischio|mollet|calf/],['Abdos',/abdo|crunch|gainage|plank|releve de jambe/]];
function exGrp(name){const x=hnorm(name);if(/mollet|calf/.test(x))return 'Jambes';const g=GRP.find(g=>g[1].test(x));return g?g[0]:'Autre'}

/* ---- import ---- */
function parseCsv(t){
  const rows=hCsv(t);if(rows.length<2)return null;
  const hd=rows[0].map(x=>hnorm(x)),ix=n=>hd.findIndex(x=>x===n),iz=n=>hd.findIndex(x=>x.includes(n));
  const iT=ix('exercise_title')>=0?ix('exercise_title'):iz('exercise'),iS=iz('start_time'),iN=ix('title'),iE=iz('end_time'),iW=iz('weight'),iR=ix('reps')>=0?ix('reps'):iz('reps'),iY=iz('set_type');
  if(iT<0||iR<0||iS<0)return null;
  const S={};
  rows.slice(1).forEach(r=>{
    const ex=(r[iT]||'').trim();if(!ex)return;
    if(iY>=0&&/warm|echauf/i.test(r[iY]||''))return;
    const reps=parseInt(r[iR]);if(!(reps>0))return;
    const w=iW>=0?(parseFloat(String(r[iW]||'0').replace(',','.'))||0):0;
    const ts=pDate(r[iS]||'');if(!ts)return;
    const s=S[ts]||(S[ts]={k:ts,d:dIso(ts),t:(iN>=0?r[iN]:'')||'Séance',dur:0,e:[]});
    if(iE>=0&&!s.dur){const te=pDate(r[iE]||'');if(te&&te>ts)s.dur=Math.round((te-ts)/6e4)}
    let e=s.e.find(x=>x[0]===ex);if(!e){e=[ex,[]];s.e.push(e)}
    e[1].push([w,reps]);
  });
  return Object.keys(S).map(k=>S[k]);
}
function parseTxt(t){
  const L=t.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  let ts=null,title='',cur=null;const e=[];
  L.forEach(l=>{
    const n=hnorm(l);
    if(/^@|https?:\/\/|hevy\.com/.test(n))return;
    let m=l.match(/(?:s[ée]rie|set)\s*\d*\s*[:.]?\s*(\d+(?:[.,]\d+)?)\s*kg\s*[x×*]\s*(\d+)/i)||l.match(/^(?:\d+\s+)?(\d+(?:[.,]\d+)?)\s*kg\s*[x×*]\s*(\d+)/i);
    if(m){if(cur)cur[1].push([parseFloat(m[1].replace(',','.')),+m[2]]);return}
    m=l.match(/(?:s[ée]rie|set)\s*\d*\s*[:.]?\s*(\d+)\s*(?:reps?|r[ée]p[ée]titions?|rép\.?)\b/i);
    if(m){if(cur)cur[1].push([0,+m[1]]);return}
    if(/^(serie|set)\b/.test(n))return;
    if(ts===null){const d=pDate(l);if(d&&/\d{4}/.test(l)){ts=d;return}}
    if(!e.length&&!cur&&ts===null&&!title){title=l.replace(/^(hier|aujourd'?hui|today|yesterday)\s+/i,'');return}
    if(/^(duree|volume|duration|records?|temps)\b/.test(n))return;
    cur=[l,[]];e.push(cur);
  });
  const ex=e.filter(x=>x[1].length);if(!ex.length)return null;
  let nd=0;if(ts===null){ts=Date.now();nd=1}
  return [{k:ts,d:dIso(ts),t:title||'Séance',dur:0,e:ex,nodate:nd,part:1}];
}
function importHv(t){
  t=String(t||'');if(!t.trim())return {ok:0,msg:'Rien à importer.'};
  const first=(t.split(/\r?\n/)[0]||'').toLowerCase();
  const isCsv=/exercise_title|start_time/.test(first);
  const list=isCsv?parseCsv(t):parseTxt(t);
  if(!list||!list.length)return {ok:0,msg:isCsv?'Fichier CSV non reconnu.':'Aucune série trouvée. Colle le texte partagé depuis Hevy (« Série 1: 44 kg x 10 »).'};
  let add=0,upd=0;
  list.forEach(s=>{
    /* même séance si même jour et même titre (texte copié sans heure exacte) */
    const j=HV.findIndex(x=>x.k===s.k||(x.d===s.d&&hnorm(x.t)===hnorm(s.t)));
    if(j>=0){const o=HV[j];
      if(s.part){/* texte copié : on remplace seulement les exercices présents, on garde les autres */
        s.e.forEach(e=>{const i=o.e.findIndex(x=>hnorm(x[0])===hnorm(e[0]));if(i>=0)o.e[i]=[o.e[i][0],e[1]];else o.e.push(e)});s=o}
      else if(!s.dur&&o.dur)s.dur=o.dur;
      HV[j]=s;upd++}else{delete s.part;HV.push(s);add++}
  });
  HV.sort((a,b)=>a.k-b.k);saveHV();
  /* recopie les dernières charges dans « Mes séances » */
  try{list.slice().sort((a,b)=>a.k-b.k).forEach(se=>se.e.forEach(e=>{
    const sl=[];PSEA.forEach(x=>{if(x.d<0)return;x.x.forEach((y,i)=>{if(hnorm(y[0])===hnorm(e[0]))sl.push({k:x.k+i,own:hnorm(x.j)===hnorm(se.t)})})});
    const own=sl.filter(z=>z.own);(own.length?own:sl).forEach(z=>{PG[z.k]=hSets(e[1].map(v=>({w:v[0],r:v[1]})))})}));
    savePG();if(typeof logPG==='function')logPG()}catch(e){}
  const last=list.reduce((a,b)=>b.k>a.k?b:a);
  state.hvlast=last.k;state.hvopen=0;
  let msg=isCsv?(add+' séance'+(add>1?'s':'')+' ajoutée'+(add>1?'s':'')+(upd?', '+upd+' mise'+(upd>1?'s':'')+' à jour':'')+'. Historique : '+HV.length+' séances.'):('Séance « '+last.t+' » du '+dfr(last.d)+' '+(upd?'mise à jour':'ajoutée')+' ('+last.e.length+' exercices).');
  if(list.some(s=>s.nodate))msg+=' Date non trouvée dans le texte : séance mise à aujourd\'hui.';
  return {ok:1,msg:msg};
}

/* ---- analyse ---- */
function exHist(name){
  const out=[];
  HV.forEach(s=>s.e.forEach(e=>{if(e[0]!==name||!e[1].length)return;
    /* séries d'échauffement en début d'exercice (< 85 % de la charge max) : ignorées */
    let sets=e[1].slice();const W=Math.max(...sets.map(x=>x[0]));
    if(W>0)while(sets.length>1&&sets[0][0]<W*0.85)sets.shift();
    out.push({d:s.d,k:s.k,t:s.t,sets:sets})}));
  return out;
}
function stat(sets,bw){
  const W=Math.max(...sets.map(x=>x[0]));
  const atW=sets.filter(x=>x[0]===W).map(x=>x[1]);
  const e1=bw?0:Math.max(...sets.map(x=>x[0]*(1+x[1]/30)));
  return {W:W,atW:atW,sumW:atW.reduce((a,b)=>a+b,0),tot:sets.reduce((a,x)=>a+x[1],0),vol:sets.reduce((a,x)=>a+x[0]*x[1],0),e1:e1,best:Math.max(...sets.map(x=>x[1]))};
}
/* +1 rep sur 2 séries au plus : les plus faibles d'abord (v366) */
function bump(rs,hi){const o=rs.slice();const ix=rs.map((r,i)=>i).filter(i=>rs[i]<hi).sort((a,b)=>rs[a]-rs[b]||a-b).slice(0,2);ix.forEach(i=>o[i]++);return {r:o,n:ix.length}}
/* v366 : chaque séance est comparée à la même séance (mardi avec mardi, samedi avec samedi).
   title donné = fiche limitée à cette séance ; sans title = tout l'historique */
function analyse(name,title){
  const c=exCfg(name);let H=exHist(name);if(!H.length)return null;
  if(!c.bw&&H.every(h=>h.sets.every(x=>!x[0]))){c.bw=true;c.inc=0;if(!(HVX[name]&&HVX[name].hi))c.hi=Math.max(c.hi,20)}
  H.forEach(h=>h.s=stat(h.sets,c.bw));
  /* progrès : charge plus lourde qu'avant, ou plus de reps à la même charge */
  let maxAll=-1;const T={};let bestE1=0,bestE1d='',rec=null;
  H.forEach((h,i)=>{
    const s=h.s,tk=hnorm(h.t),fst=!T[tk],q=T[tk]||(T[tk]={W:-1,at:{}});let up=false;
    if(c.bw){const pb=q.at[0]||0;if(s.tot>pb){up=!fst;q.at[0]=s.tot}}
    else{
      if(s.W>q.W){up=fst?(i>0&&s.W>maxAll):true;q.W=s.W;q.at[s.W]=s.sumW}
      else if(s.W===q.W&&s.sumW>(q.at[s.W]||0)){up=true;q.at[s.W]=s.sumW}
      maxAll=Math.max(maxAll,s.W);
      if(s.e1>bestE1+0.01){bestE1=s.e1;bestE1d=h.d}
      const top=h.sets.reduce((a,x)=>(!a||x[0]>a[0]||(x[0]===a[0]&&x[1]>a[1]))?x:a,null);
      if(!rec||top[0]>rec.w||(top[0]===rec.w&&top[1]>rec.r))rec={w:top[0],r:top[1],d:h.d};
    }
    /* gain = mieux que la même séance d'avant, même sans battre le record (v367) */
    const pv=q.last;h.pv=pv||null;h.gain=!!pv&&(c.bw?s.tot>pv.s.tot:(s.W>pv.s.W||(s.W===pv.s.W&&s.sumW>pv.s.sumW)));
    q.last=h;h.up=up;
  });
  const nAll=H.length;let same=false;
  if(title){const F=H.filter(h=>hnorm(h.t)===hnorm(title));if(F.length){H=F;same=true}}
  let lastUp=0;H.forEach((h,i)=>{if(h.up||h.gain)lastUp=i});
  const L=H[H.length-1],P=H.length>1?H[H.length-2]:null,s=L.s;
  const stag=H.length-1-lastUp;
  /* objectif de la prochaine séance */
  let v='',tg='',nt='',cls='keep';
  const N=L.sets.length;
  if(c.bw){
    const rs=L.sets.map(x=>x[1]);
    if(Math.min(...rs)>=c.hi){cls='up';v='🔼 Passe à une version plus dure';tg='pieds surélevés, tempo lent ou lesté';}
    else{const b=bump(rs,c.hi);v='➕ +1 rep sur '+b.n+' série'+(b.n>1?'s':'');tg=b.r.join('-')+' reps';}
  }else{
    const all=s.atW.length===N,mn=Math.min(...s.atW);
    if(all&&mn>=c.hi){cls='up';const nw=s.W+(c.inc||2);v='🔼 Monte la charge';tg=n1(nw)+' kg × '+c.lo+' à '+c.hi+' reps';nt='Tu as fait '+c.hi+'+ reps sur toutes les séries à '+n1(s.W)+' kg.'}
    else if(!all){v='➕ Toutes les séries à '+n1(s.W)+' kg';tg=L.sets.map(x=>x[0]===s.W?x[1]:Math.min(mn,Math.max(c.lo,x[1]-1))).map(r=>n1(s.W)+'×'+r).join(' · ');nt='Ta dernière série était plus légère : garde '+n1(s.W)+' kg partout, quitte à perdre 1-2 reps.'}
    else{const b=bump(s.atW,c.hi);v='➕ Même charge, +1 rep sur '+b.n+' série'+(b.n>1?'s':'');tg=n1(s.W)+' kg × '+b.r.join('-');}
    if(!all||cls!=='up'){
      if(s.atW[0]<c.lo){
        if(P&&P.s.W<s.W){nt='Normal après une montée de charge : garde '+n1(s.W)+' kg et remonte les reps.';}
        else{cls='warn';nt='En dessous de '+c.lo+' reps : si ça dure 2 séances, redescends à '+n1(Math.max(0,s.W-(c.inc||2)))+' kg.'}
      }
    }
  }
  if(stag>=3&&cls!=='up'){cls='warn';v='⚠️ '+stag+' séances sans progrès';nt='Essaie : descente lente (3-4 s), 1 série en plus, ou baisse de 10 % et remonte. Vérifie aussi sommeil et calories.'}
  else if(L.gain&&!L.up&&cls!=='up'&&(c.bw||s.atW.length===N)){
    /* mieux que la fois d'avant, record pas encore battu (v367) */
    const pv=L.pv,B=H.reduce((a,h)=>{const x=h.s,y=a.s;return (c.bw?x.tot>y.tot:(x.W>y.W||(x.W===y.W&&x.sumW>y.sumW)))?h:a},H[0]);
    const g=c.bw?s.tot-pv.s.tot:s.sumW-pv.s.sumW;
    const plus=!c.bw&&s.W>pv.s.W?'Charge plus lourde que le ':!c.bw&&pv.s.atW.length!==N?'Plus de séries à '+n1(s.W)+' kg que le ':'+'+g+' rep'+(g>1?'s':'')+' depuis le ';
    cls='keep';v='📈 '+plus+dfr(pv.d);nt='Record à battre : '+setsTxt(B.sets)+' ('+dfr(B.d)+')'}
  /* tendance 1RM estimé sur ~4 semaines */
  let tr=null;
  if(!c.bw&&H.length>=2){const ref=H.filter(h=>dDiff(h.d,L.d)>=21);const r0=ref.length?ref[ref.length-1]:H[0];if(r0!==L)tr={from:r0.s.e1,to:s.e1,d:r0.d}}
  const newRec=!c.bw&&rec&&rec.d===L.d&&nAll>1;
  return {n:name,same:same,c:c,H:H,L:L,P:P,s:s,stag:stag,v:v,tg:tg,nt:nt,cls:cls,rec:rec,bestE1:bestE1,bestE1d:bestE1d,tr:tr,newRec:newRec,g:exGrp(name)};
}
function allEx(){const m={};HV.forEach(s=>s.e.forEach(e=>{m[e[0]]=Math.max(m[e[0]]||0,s.k)}));return Object.keys(m).sort((a,b)=>m[b]-m[a])}

/* ---- rendu ---- */
const spark=(pts,W,H)=>{if(pts.length<2)return '';const mn=Math.min(...pts),mx=Math.max(...pts);const xy=pts.map((n,i)=>(i*(W-6)/(pts.length-1)+3).toFixed(1)+','+(mx===mn?H/2:(H-3-(n-mn)*(H-6)/(mx-mn))).toFixed(1));const lp=xy[xy.length-1].split(',');return '<svg class="hv-spk" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true"><polyline points="'+xy.join(' ')+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+lp[0]+'" cy="'+lp[1]+'" r="3" fill="currentColor"/></svg>'};
const setsTxt=sets=>{const w=sets.map(x=>x[0]);if(w.every(v=>v===w[0]))return (w[0]?n1(w[0])+' kg × ':'')+sets.map(x=>x[1]).join('-')+(w[0]?'':' reps');return sets.map(x=>(x[0]?n1(x[0]):'PC')+'×'+x[1]).join(' · ')};
function cardEx(a,open){
  const c=a.c;
  let h='<div class="hv-ex hv-'+a.cls+'"><button type="button" class="hv-exh" data-hvx="'+esc(a.n)+'"><span class="hv-exn"><b>'+esc(a.n)+'</b><small>'+(c.bw?'poids du corps · ':'')+c.lo+'-'+c.hi+' reps · dernière : '+dfr(a.L.d)+'</small></span>'+(a.newRec?'<span class="hv-tag hv-tr">🏆 record</span>':'')+'<span class="hv-chev">'+(open?'▴':'▾')+'</span></button>';
  h+='<div class="hv-last">'+(a.same?'Dernière séance « '+esc(a.L.t)+' »':'Dernière séance ('+esc(a.L.t)+')')+' : <b>'+setsTxt(a.L.sets)+'</b></div>';
  h+='<div class="hv-goal"><b>'+a.v+'</b>'+(a.tg?'<span>'+a.tg+'</span>':'')+(a.nt?'<small>'+a.nt+'</small>':'')+'</div>';
  if(open){
    const pts=a.H.map(h=>a.c.bw?h.s.tot:h.s.e1);
    h+='<div class="hv-det">';
    h+='<div class="hv-kpis">';
    if(!c.bw){
      h+='<div><small>Force estimée (1RM)</small><b>'+n1(Math.round(a.s.e1*2)/2)+' kg</b>'+(a.tr?'<i class="'+(a.tr.to>=a.tr.from?'p':'m')+'">'+(a.tr.to>=a.tr.from?'+':'')+n1(Math.round((a.tr.to-a.tr.from)*2)/2)+' kg depuis le '+dfr(a.tr.d)+'</i>':'')+'</div>';
      h+='<div><small>Record de charge</small><b>'+n1(a.rec.w)+' kg × '+a.rec.r+'</b><i>'+dfr(a.rec.d)+'</i></div>';
    }else{
      h+='<div><small>Total de reps</small><b>'+a.s.tot+'</b><i>meilleur : '+Math.max(...a.H.map(h=>h.s.tot))+'</i></div>';
    }
    h+='<div><small>Séances</small><b>'+a.H.length+'</b><i>'+(a.stag?a.stag+' sans progrès':'en progrès')+'</i></div></div>';
    if(pts.length>=2)h+='<div class="hv-chart">'+spark(pts,300,70)+'<small>'+(c.bw?'Total de reps':'Force estimée (1RM)')+' · '+dfr(a.H[0].d)+' → '+dfr(a.L.d)+'</small></div>';
    h+='<div class="hv-tab">'+a.H.slice(-10).reverse().map(x=>'<div class="hv-row"><span>'+dfr(x.d)+'</span><span>'+setsTxt(x.sets)+'</span><span>'+(x.up||x.gain?'<b class="p">↑</b>':'')+'</span></div>').join('')+'</div>';
    const o=(v,cur,lab)=>'<option value="'+v+'"'+(v===cur?' selected':'')+'>'+lab+'</option>';
    h+='<div class="hv-cfg"><label>Fourchette<select data-hvr="'+esc(a.n)+'">'+[[5,8],[6,10],[8,12],[8,15],[10,15],[12,20],[8,20]].map(r=>o(r[0]+'-'+r[1],c.lo+'-'+c.hi,r[0]+' à '+r[1]+' reps')).join('')+'</select></label>'+(c.bw?'':'<label>Palier de charge<select data-hvi="'+esc(a.n)+'">'+[1,1.25,2,2.5,4,5,10].map(v=>o(String(v),String(c.inc),'+'+n1(v)+' kg')).join('')+'</select></label>')+'</div>';
    h+='</div>';
  }
  return h+'</div>';
}
function renderPrg(){
  HV=ls('cp-hv',[]);HVX=ls('cp-hvx',{});
  let h=tabs();
  h+='<div class="hv-hero"><h2>Progression</h2><p>Importe tes séances Hevy : l\'appli te dit quoi faire à la prochaine séance, exercice par exercice.</p></div>';
  /* import */
  h+='<div class="hv-imp"><div class="hv-btns"><button type="button" class="hv-b1" data-hvclip>📋 Coller ma séance Hevy</button><label class="hv-b2">📄 Fichier CSV<input type="file" id="hvcsv" accept=".csv,text/csv,text/plain" hidden></label></div>';
  h+='<details class="hv-man"'+(state.hvman?' open':'')+'><summary>Coller à la main / comment faire</summary><p class="note">Dans Hevy, ouvre ta séance → <b>Partager</b> → <b>Copier le texte</b>, puis touche « Coller ma séance Hevy ». Pour tout l\'historique : Hevy → Profil → Réglages → <b>Exporter les données</b> → fichier CSV.</p><textarea id="hvtx" rows="4" placeholder="Mardi&#10;Le jeudi 17 déc. 2026 à 18:40&#10;Rowing Penché (Barre)&#10;Série 1: 44 kg x 10"></textarea><button type="button" class="hv-b1" data-hvtx>Lire ce texte</button></details>';
  if(state.hvmsg)h+='<p class="hv-msg'+(state.hvko?' ko':'')+'">'+esc(state.hvmsg)+'</p>';
  h+='</div>';
  if(!HV.length){h+='<div class="sum"><p style="margin:0">Aucune séance pour l\'instant. Commence par importer le <b>fichier CSV</b> de Hevy : tout ton historique arrive d\'un coup.</p></div>';$('prog').innerHTML=h;return}
  const A={};allEx().forEach(n=>{const a=analyse(n);if(a)A[n]=a});
  /* résumé */
  const td=today(),d30=HV.filter(s=>dDiff(s.d,td)<30),d28=HV.filter(s=>dDiff(s.d,td)<28);
  const recs=Object.values(A).filter(a=>!a.c.bw&&a.rec&&dDiff(a.rec.d,td)<30&&a.H.length>1&&a.H[0].d!==a.rec.d).length;
  const act=Object.values(A).filter(a=>dDiff(a.L.d,td)<21);
  const nUp=act.filter(a=>a.stag===0).length,nSt=act.filter(a=>a.stag>=3).length;
  h+='<div class="hv-sum"><div><b>'+d30.length+'</b><small>séances<br>sur 30 jours</small></div><div><b>'+n1(Math.round(d28.length/4*10)/10)+'</b><small>séances<br>par semaine</small></div><div><b>'+recs+'</b><small>records<br>sur 30 jours</small></div><div><b>'+nUp+'<span>/'+act.length+'</span></b><small>exercices<br>en progrès</small></div></div>';
  if(nSt)h+='<div class="al al-warn"><p style="margin:0"><b>'+nSt+' exercice'+(nSt>1?'s':'')+' bloqué'+(nSt>1?'s':'')+'</b> depuis 3 séances ou plus : '+act.filter(a=>a.stag>=3).map(a=>esc(a.n)).join(', ')+'.</p></div>';
  /* dernière séance importée */
  const LS=HV[HV.length-1];
  /* prochaine séance */
  const PL=PSEA.filter(x=>x.d>=0),titles=PL.map(x=>x.j);HV.slice().reverse().forEach(s=>{if(!titles.some(t=>hnorm(t)===hnorm(s.t)))titles.push(s.t)});
  const wd=new Date().getDay();
  if(!state.hvt||!titles.includes(state.hvt)){
    let best=null,bd=9;PL.forEach(x=>{const dd=(x.d-wd+7)%7;if(dd<bd){bd=dd;best=x.j}});
    state.hvt=best||titles[0];
  }
  h+=secT('Prochaine séance','objectif exercice par exercice');
  h+='<div class="seg2 hv-seg">'+titles.slice(0,6).map(t=>'<button type="button" data-hvt="'+esc(t)+'" class="'+(t===state.hvt?'on':'')+'">'+esc(t)+'</button>').join('')+'</div>';
  const ref=HV.filter(s=>hnorm(s.t)===hnorm(state.hvt)).pop(),pl=PL.find(x=>x.j===state.hvt);
  const names=pl?pl.x.map(e=>e[0]):ref?ref.e.map(e=>e[0]):[];
  h+='<p class="note" style="margin:0 0 8px">'+(pl?esc(pl.t)+' · '+pl.m+'. ':'')+(ref?'Dernière fois : '+dfr(ref.d)+(ref.dur?' ('+ref.dur+' min)':'')+'.':'Pas encore de séance « '+esc(state.hvt)+' » dans Hevy : donne-lui ce nom dans Hevy pour qu\'elle soit reconnue.')+'</p>';
  h+=names.map((n,i)=>{const k=Object.keys(A).find(x=>hnorm(x)===hnorm(n));const pe=pl&&pl.x[i];
    if(k){const a=analyse(k,state.hvt)||A[k];return cardEx(a,state.hvx===k).replace('<div class="hv-last">',pe?'<div class="hv-plan">Prévu : '+pe[1]+' · récup '+pe[2]+'</div><div class="hv-last">':'<div class="hv-last">')}
    return '<div class="hv-ex"><div class="hv-exn"><b>'+esc(n)+'</b>'+(pe?'<small>Prévu : '+pe[1]+' · récup '+pe[2]+'</small>':'')+'</div><div class="hv-goal"><b>🆕 Première séance</b><small>Commence léger, garde 2-3 reps en réserve et note tout dans Hevy : l\'appli calculera la suite.</small></div></div>'}).join('');
  /* volume par muscle */
  const G={};GRP.forEach(g=>G[g[0]]={w:0,m:0});
  HV.forEach(s=>{const dd=dDiff(s.d,td);if(dd>=28)return;s.e.forEach(e=>{const g=exGrp(e[0]);if(!G[g])G[g]={w:0,m:0};G[g].m+=e[1].length/4;if(dd<7)G[g].w+=e[1].length})});
  h+=secT('Séries par muscle','7 derniers jours · repère 10 à 20 par semaine');
  const mx=Math.max(20,...Object.values(G).map(x=>Math.max(x.w,x.m)));
  h+='<div class="hv-vol">'+Object.keys(G).filter(k=>k!=='Autre'||G[k].m).map(k=>{const x=G[k],p=Math.min(100,x.w/mx*100),pm=Math.min(100,x.m/mx*100),st=x.w<6?'lo':x.w>22?'hi':'ok';
    return '<div class="hv-vr"><span class="hv-vn">'+k+'</span><span class="hv-vb"><i class="'+st+'" style="width:'+p+'%"></i><em style="left:'+(10/mx*100)+'%;width:'+(10/mx*100)+'%"></em><u style="left:'+pm+'%"></u></span><b>'+x.w+'</b></div>'}).join('')+'<p class="note" style="margin:6px 0 0">Zone claire = 10 à 20 séries. Trait = ta moyenne sur 4 semaines.</p></div>';
  const tips=[];
  if(G['Jambes'].w<6)tips.push('<b>Jambes :</b> '+G['Jambes'].w+' série'+(G['Jambes'].w>1?'s':'')+' cette semaine. Pendant la trêve du foot, une vraie séance jambes (squat, soulevé jambes tendues, fentes, mollets) ferait la plus grosse différence.');
  const vert=HV.some(s=>dDiff(s.d,td)<28&&s.e.some(e=>/traction|pull.?up|chin|tirage (vertical|poitrine|nuque)|lat pulldown|pulldown/.test(hnorm(e[0]))));
  if(!vert)tips.push('<b>Dos :</b> aucun tirage vertical (tractions, tirage poitrine) sur 4 semaines. Ajoute-en un le mardi pour la largeur du dos.');
  if((G['Biceps'].w||0)>(G['Dos'].w||0)&&G['Biceps'].w>10)tips.push('<b>Biceps :</b> plus de séries de biceps que de dos. Tu peux enlever un curl pour faire de la place.');
  if(tips.length)h+='<div class="sum hv-tips">'+tips.map(t=>'<p>'+t+'</p>').join('')+'</div>';
  /* tous les exercices */
  h+=secT('Tous mes exercices','touche une ligne pour le détail');
  const byG={};Object.values(A).forEach(a=>(byG[a.g]=byG[a.g]||[]).push(a));
  /* liste compacte : une ligne par exercice, on touche pour ouvrir la fiche complète (v344) */
  const ico={up:'🔼',keep:'➕',warn:'⚠️'};
  GRP.map(g=>g[0]).concat(['Autre']).forEach(g=>{if(!byG[g])return;h+='<p class="hv-gt">'+g+'</p><div class="hv-cl">'+byG[g].map(a=>{
    const k='all:'+a.n;if(state.hvx===k)return cardEx(a,true).replace(/data-hvx="/g,'data-hvx="all:');
    return '<button type="button" class="hv-li hv-'+a.cls+'" data-hvx="'+esc(k)+'"><span class="hv-lin"><b>'+esc(a.n)+(a.newRec?' 🏆':'')+'</b><small>'+setsTxt(a.L.sets)+' · '+dfr(a.L.d)+'</small></span><span class="hv-lig">'+ico[a.cls]+' '+(a.cls==='warn'&&a.stag>=3?a.stag+' séances bloqué':((a.tg||'').indexOf(' · ')>=0?n1(a.s.W)+' kg partout':(a.tg||'').replace(/ à \d+ reps$/,'')))+'</span></button>'}).join('')+'</div>'});
  h+='<p class="note" style="margin:14px 0 0">Force estimée = charge × (1 + reps / 30). Un ↑ dans l\'historique = plus lourd, ou plus de reps à la même charge que la même séance d\'avant.</p>';
  $('prog').innerHTML=h;
}
const tabs=()=>'<div class="seg2 hv-tabs"><button type="button" data-pgt="prg" class="'+((state.pgt||'prg')==='prg'?'on':'')+'">📈 Progression</button><button type="button" data-pgt="ses" class="'+(state.pgt==='ses'?'on':'')+'">🏋️ Mes séances</button></div>';
const rp0=renderProg;
renderProg=function(){
  if((state.pgt||'prg')==='prg'){try{renderPrg()}catch(e){console.error(e);state.pgt='ses';rp0.apply(this,arguments)}return}
  const r=rp0.apply(this,arguments);try{$('prog').insertAdjacentHTML('afterbegin',tabs())}catch(e){}return r;
};
const rr=()=>{const y=window.scrollY;renderProg();window.scrollTo(0,y)};
document.addEventListener('click',async e=>{
  const t=e.target.closest&&e.target.closest('[data-pgt],[data-hvt],[data-hvx],[data-hvclip],[data-hvtx]');if(!t)return;
  if(t.dataset.pgt){state.pgt=t.dataset.pgt;renderProg();window.scrollTo(0,0);return}
  if(t.dataset.hvt!==undefined){state.hvt=t.dataset.hvt;state.hvx=null;rr();return}
  if(t.dataset.hvx!==undefined){state.hvx=state.hvx===t.dataset.hvx?null:t.dataset.hvx;rr();return}
  const done=txt=>{const r=importHv(txt);state.hvmsg=r.msg;state.hvko=!r.ok;if(r.ok){state.hvman=false;const s=HV.find(x=>x.k===state.hvlast);if(s)state.hvt=s.t;try{toast(r.ok?'Séance importée ✓':'')}catch(x){}}rr()};
  if(t.dataset.hvclip!==undefined){
    try{const txt=await navigator.clipboard.readText();if(!txt||!txt.trim())throw 0;done(txt)}
    catch(x){state.hvmsg='Le téléphone n\'a pas donné accès au presse-papiers : colle le texte dans la zone ci-dessous puis touche « Lire ce texte ».';state.hvko=true;state.hvman=true;rr()}
    return}
  if(t.dataset.hvtx!==undefined){const ta=$('hvtx');done(ta?ta.value:'');return}
});
document.addEventListener('change',e=>{
  const t=e.target;if(!t)return;
  if(t.id==='hvcsv'&&t.files&&t.files[0]){const fr=new FileReader();fr.onload=()=>{const r=importHv(String(fr.result||''));state.hvmsg=r.msg;state.hvko=!r.ok;rr()};fr.onerror=()=>{state.hvmsg='Lecture du fichier impossible.';state.hvko=true;rr()};fr.readAsText(t.files[0]);return}
  if(t.dataset&&t.dataset.hvr){const [lo,hi]=t.value.split('-').map(Number);HVX[t.dataset.hvr]=Object.assign(HVX[t.dataset.hvr]||{},{lo:lo,hi:hi});saveHVX();rr();return}
  if(t.dataset&&t.dataset.hvi){HVX[t.dataset.hvi]=Object.assign(HVX[t.dataset.hvi]||{},{inc:parseFloat(t.value)});saveHVX();rr();return}
});
document.addEventListener('toggle',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('hv-man'))state.hvman=e.target.open},true);
try{MSUB.prog='Progression, objectifs, séances'}catch(e){}
const st=document.createElement('style');st.textContent=`
.hv-tabs{margin:0 0 14px}
.hv-hero{background:linear-gradient(135deg,#0C7F93,#2F6FED 60%,#7A3FE0);color:#fff;border-radius:22px;padding:16px 18px;margin:0 0 12px;box-shadow:0 6px 18px rgba(47,111,237,.25)}
.hv-hero h2{margin:0 0 4px;color:#fff}.hv-hero p{margin:0;font-size:14px;opacity:.92;line-height:1.35}
.hv-imp{background:var(--surface);border-radius:20px;padding:12px;margin:0 0 12px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.hv-btns{display:flex;gap:8px}
.hv-b1,.hv-b2{flex:1;font:inherit;font-weight:700;font-size:15px;min-height:50px;border:0;border-radius:14px;display:flex;align-items:center;justify-content:center;cursor:pointer;text-align:center;padding:0 8px}
.hv-b1{background:linear-gradient(135deg,#2F6FED,#7A3FE0);color:#fff}
.hv-b2{background:var(--accent-soft);color:var(--accent)}
.hv-man{margin-top:10px}.hv-man summary{font-size:14px;color:var(--muted);cursor:pointer}
.hv-man textarea{width:100%;box-sizing:border-box;margin:8px 0;font:inherit;font-size:14px;border-radius:12px;border:1px solid var(--line);padding:8px;background:transparent;color:var(--ink)}
.hv-man .hv-b1{width:100%;flex:none}
.hv-msg{margin:10px 0 0;font-size:14px;font-weight:600;color:#0C7F93}.hv-msg.ko{color:#C2255C}
.hv-sum{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 12px}
.hv-sum div{background:var(--surface);border-radius:16px;padding:10px 4px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.hv-sum b{display:block;font-size:22px;background:linear-gradient(135deg,#2F6FED,#7A3FE0);-webkit-background-clip:text;background-clip:text;color:transparent}
.hv-sum b span{font-size:14px}.hv-sum small{font-size:11px;color:var(--muted);line-height:1.2;display:block}
.hv-seg{flex-wrap:wrap}.hv-seg button{flex:1 1 28%;min-width:0}
.hv-ex{background:var(--surface);border-radius:18px;padding:10px 12px;margin:0 0 10px;box-shadow:0 1px 3px rgba(0,0,0,.08);border-left:6px solid #2F6FED}
.hv-ex.hv-up{border-left-color:#E8590C}.hv-ex.hv-warn{border-left-color:#C2255C}
.hv-exh{all:unset;display:flex;align-items:center;gap:8px;width:100%;cursor:pointer;box-sizing:border-box}
.hv-exn{flex:1;min-width:0}.hv-exn b{display:block;font-size:15px;color:var(--ink)}.hv-exn small{font-size:12px;color:var(--muted)}
.hv-chev{color:var(--muted);font-size:14px}
.hv-tag{font-size:11px;font-weight:700;padding:3px 8px;border-radius:99px;white-space:nowrap}.hv-tr{background:#FFF0C2;color:#8A5A00}
.hv-plan{font-size:12px;color:var(--accent);font-weight:600;margin:6px 0 0}
.hv-last{font-size:13px;color:var(--muted);margin:6px 0 4px}.hv-last b{color:var(--ink)}
.hv-goal{border-radius:12px;padding:8px 10px;background:#E1E6FD;color:#1E2A78}
.hv-up .hv-goal{background:linear-gradient(135deg,#FFE3D1,#FCDDE9);color:#7A2A08}
.hv-warn .hv-goal{background:#FCDDE9;color:#6B1F3E}
.hv-goal b{display:block;font-size:14px}.hv-goal span{display:block;font-size:16px;font-weight:700;margin-top:2px}.hv-goal small{display:block;font-size:12px;margin-top:4px;opacity:.85;line-height:1.3}
.hv-det{margin-top:10px}
.hv-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.hv-kpis div{background:var(--accent-soft);border-radius:12px;padding:8px}
.hv-kpis small{display:block;font-size:11px;color:var(--muted)}.hv-kpis b{display:block;font-size:15px;color:var(--ink)}.hv-kpis i{display:block;font-style:normal;font-size:11px;color:var(--muted)}
.hv-kpis i.p,.hv-row .p{color:#0C7F93;font-weight:700}.hv-kpis i.m{color:#C2255C;font-weight:700}
.hv-chart{margin:10px 0 4px;color:#7A3FE0}.hv-chart .hv-spk{width:100%;height:70px}.hv-chart small{display:block;font-size:11px;color:var(--muted)}
.hv-tab{margin-top:6px;font-size:13px}
.hv-row{display:grid;grid-template-columns:44px 1fr 16px;gap:6px;padding:5px 0;border-bottom:1px solid var(--line);color:var(--ink)}.hv-row:last-child{border-bottom:0}.hv-row span:first-child{color:var(--muted)}
.hv-cfg{display:flex;gap:8px;margin-top:10px}.hv-cfg label{flex:1;font-size:12px;color:var(--muted)}.hv-cfg select{display:block;width:100%;margin-top:3px;font:inherit;font-size:14px;min-height:40px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
.hv-vol{background:var(--surface);border-radius:18px;padding:10px 12px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.hv-vr{display:grid;grid-template-columns:78px 1fr 26px;gap:8px;align-items:center;padding:4px 0;font-size:13px;color:var(--ink)}.hv-vr b{text-align:right}
.hv-vb{position:relative;height:12px;border-radius:99px;background:var(--line);overflow:hidden}
.hv-vb i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#2F6FED,#7A3FE0);z-index:2}
.hv-vb i.lo{background:linear-gradient(90deg,#F08C00,#C2255C)}.hv-vb i.hi{background:linear-gradient(90deg,#7A3FE0,#D6336C)}
.hv-vb em{position:absolute;top:0;bottom:0;background:rgba(12,127,147,.22);z-index:1}
.hv-vb u{position:absolute;top:-2px;bottom:-2px;width:3px;margin-left:-1px;background:var(--ink);opacity:.55;z-index:3;text-decoration:none}
.hv-tips p{margin:0 0 6px;font-size:14px;line-height:1.35}.hv-tips p:last-child{margin:0}
.hv-cl{background:var(--surface);border-radius:18px;box-shadow:0 1px 3px rgba(0,0,0,.08);overflow:hidden;margin:0 0 6px}
.hv-cl .hv-ex{margin:0;border-radius:0;box-shadow:none}
.hv-li{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:9px 12px;border-bottom:1px solid var(--line);border-left:5px solid #2F6FED;cursor:pointer}
.hv-li:last-child{border-bottom:0}.hv-li.hv-up{border-left-color:#E8590C}.hv-li.hv-warn{border-left-color:#C2255C}
.hv-lin{flex:1;min-width:0}.hv-lin b{display:block;font-size:14px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv-lin small{display:block;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hv-lig{flex:0 0 auto;max-width:42%;text-align:right;font-size:12px;font-weight:700;color:#1E2A78}.hv-up .hv-lig{color:#B8440A}.hv-warn .hv-lig{color:#A61E4D}
.hv-gt{margin:14px 0 6px;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--accent)}
`;document.head.appendChild(st);
})();

/* ===== v352 : Journée simplifiée — bilan en une ligne, « + Ajouter » sur chaque repas, plus de grande liste en bas ===== */
(function(){
  const rd=renderDay;
  renderDay=function(){
    const r=rd.apply(this,arguments);
    try{
      const root=$('day');if(!root)return r;
      /* 1. la grande liste « Ajouter une recette » disparaît : on ajoute depuis chaque repas */
      const sg=root.querySelector('.sug');if(sg)sg.remove();
      /* 3. bouton « + Ajouter » visible sur chaque repas, même replié */
      root.querySelectorAll('.slot > .sh').forEach(sh=>{
        if(sh.querySelector('.sladd'))return;
        const ic=sh.querySelector('i.sic'),m=ic&&/s-(\w+)/.exec(ic.className);if(!m)return;
        const kc=sh.querySelector(':scope > span');
        if(kc){const sm=sh.querySelector('.sht small');if(sm){const pr=sm.textContent.split('·').map(x=>x.trim()).filter(Boolean);pr.splice(1,0,kc.textContent.trim());sm.textContent=pr.join(' · ')}kc.hidden=true}
        const b='<button type="button" class="sladd" data-sladd="'+m[1]+'" aria-label="Ajouter au repas" style="flex:none;min-height:36px;padding:4px 12px;border-radius:999px;border:0;background:var(--accent-soft);color:var(--accent);font:inherit;font-size:13px;font-weight:700">＋ Ajouter</button>';
        if(kc)kc.insertAdjacentHTML('afterend',b);else sh.insertAdjacentHTML('beforeend',b);
        const cv=sh.querySelector('.slc');if(cv)cv.remove();
        if(state.slmenu===m[1]){const it=(w,ic,t,sub)=>'<button type="button" data-slpick="'+w+':'+m[1]+'" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border:0;border-top:1px solid var(--line);background:none;font:inherit;color:var(--ink)"><span style="font-size:20px" aria-hidden="true">'+ic+'</span><span style="flex:1"><b style="display:block">'+t+'</b><small style="color:var(--muted)">'+sub+'</small></span></button>';
          sh.insertAdjacentHTML('afterend','<div class="slmenu" role="menu" style="margin:6px 0 4px;border-radius:16px;overflow:hidden;background:var(--surface);border:1px solid var(--line)">'+it('pick','🍽️','Une recette du carnet','chercher une recette')+it('free','🏷️','Un aliment','scanner, chercher ou saisir')+it('meal','⭐','Un repas type','tes repas enregistrés')+'<button type="button" data-slpick="x:'+m[1]+'" style="width:100%;padding:10px;border:0;border-top:1px solid var(--line);background:none;font:inherit;color:var(--muted)">Annuler</button></div>')}
      });
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('#day [data-sladd]');
    if(a){e.preventDefault();e.stopPropagation();const s=a.dataset.sladd;state.slmenu=state.slmenu===s?null:s;renderDay();return}
    const c=e.target.closest&&e.target.closest('#day [data-slpick]');
    if(c){e.preventDefault();e.stopPropagation();const [what,s]=c.dataset.slpick.split(':');state.slmenu=null;
      if(what==='x'){renderDay();return}
      SLOTOPEN['d:'+s]=1;lsw('cp-slotopen',SLOTOPEN);state.pick=null;state.free=null;state.meal=null;state.pq='';
      if(what==='pick')state.pick=s;else if(what==='free')state.free=s;else if(what==='meal')state.meal=s;
      renderDay();
      setTimeout(()=>{const t=what==='pick'?$('pq'):what==='free'?$('fs'):document.querySelector('#day .slot.slopen .pf');if(t){t.scrollIntoView({block:'center'});if(what==='pick')try{t.focus({preventScroll:true})}catch(x){}}},60);return}
    if(state.slmenu&&!(e.target.closest&&e.target.closest('#day .slmenu'))&&e.target.closest&&e.target.closest('#day')){state.slmenu=null;document.querySelectorAll('#day .slmenu').forEach(x=>x.remove())}
    const b=e.target.closest&&e.target.closest('#day [data-bil]');
    if(b){e.preventDefault();OPEN['j-bil']=!OPEN['j-bil'];lsw('cp-open',OPEN);renderDay();return}
  },true);
})();
/* ===== v352 : notes de recette retirées (les notes déjà écrites restent dans les sauvegardes) ===== */
recNotes=function(){return ''};

/* ===== v354 : Semaine — « + Ajouter » sur chaque repas avec le même menu de choix ===== */
(function(){
  const rw=renderWeek;
  renderWeek=function(){
    const r=rw.apply(this,arguments);
    try{
      const root=$('week');if(!root)return r;
      root.querySelectorAll('.slot > .sh').forEach(sh=>{
        if(sh.querySelector('.sladd'))return;
        const ic=sh.querySelector('i.sic'),m=ic&&/s-(\w+)/.exec(ic.className);if(!m)return;
        const kc=sh.querySelector(':scope > span');
        if(kc){const sm=sh.querySelector('.sht small');if(sm){const pr=sm.textContent.split('·').map(x=>x.trim()).filter(Boolean);pr.splice(1,0,kc.textContent.trim());sm.textContent=pr.join(' · ')}kc.hidden=true}
        sh.insertAdjacentHTML('beforeend','<button type="button" class="sladd" data-wsladd="'+m[1]+'" aria-label="Ajouter au repas" style="flex:none;min-height:36px;padding:4px 12px;border-radius:999px;border:0;background:var(--accent-soft);color:var(--accent);font:inherit;font-size:13px;font-weight:700">＋ Ajouter</button>');
        const cv=sh.querySelector('.slc');if(cv)cv.remove();
        if(state.wslmenu===m[1]){const it=(w,ic,t,sub)=>'<button type="button" data-wslpick="'+w+':'+m[1]+'" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border:0;border-top:1px solid var(--line);background:none;font:inherit;color:var(--ink)"><span style="font-size:20px" aria-hidden="true">'+ic+'</span><span style="flex:1"><b style="display:block">'+t+'</b><small style="color:var(--muted)">'+sub+'</small></span></button>';
          sh.insertAdjacentHTML('afterend','<div class="slmenu" role="menu" style="margin:6px 0 4px;border-radius:16px;overflow:hidden;background:var(--surface);border:1px solid var(--line)">'+it('wpick','🍽️','Une recette du carnet','chercher une recette')+it('wfree','🏷️','Un aliment','chercher ou saisir')+it('wmeal','⭐','Un repas type','tes repas enregistrés')+'<button type="button" data-wslpick="x:'+m[1]+'" style="width:100%;padding:10px;border:0;border-top:1px solid var(--line);background:none;font:inherit;color:var(--muted)">Annuler</button></div>')}
      });
    }catch(e){}
    return r};
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('#week [data-wsladd]');
    if(a){e.preventDefault();e.stopPropagation();const s=a.dataset.wsladd;state.wslmenu=state.wslmenu===s?null:s;renderWeek();return}
    const c=e.target.closest&&e.target.closest('#week [data-wslpick]');
    if(c){e.preventDefault();e.stopPropagation();const [what,s]=c.dataset.wslpick.split(':');state.wslmenu=null;
      if(what==='x'){renderWeek();return}
      state.wpick=null;state.wfree=null;state.wmeal=null;SLOTOPEN['w:'+s]=1;lsw('cp-slotopen',SLOTOPEN);renderWeek();
      const b=document.querySelector('#week [data-'+what+'="'+s+'"]');if(b)b.click();
      setTimeout(()=>{const t=what==='wpick'?$('wqs'):document.querySelector('#week .slot.slopen .pf');if(t)t.scrollIntoView({block:'center'})},60);return}
    if(state.wslmenu&&!(e.target.closest&&e.target.closest('#week .slmenu'))&&e.target.closest&&e.target.closest('#week')){state.wslmenu=null;document.querySelectorAll('#week .slmenu').forEach(x=>x.remove())}
  },true);
})();

/* ===== v355 : carte recette allégée — tout passe dans le volet replié sauf les macros et « Ajouter » ===== */
(function(){
  const c1=card;
  card=function(r){
    const h=c1(r);
    try{
      const t=document.createElement('template');t.innerHTML=h;
      const root=t.content;const adv=root.querySelector('details.advd');if(!adv)return h;
      const sm=adv.querySelector(':scope > summary');if(sm)sm.textContent='Recette, cuisine et options';
      const out=el=>el&&!adv.contains(el);
      const rec=[...root.querySelectorAll('details[data-i]')].find(out);
      const ck=root.querySelector('[data-cook]'),row=ck&&ck.closest('.brow');
      let after=sm;
      [rec,out(row)?row:null].forEach(el=>{if(!el)return;if(after)after.after(el);else adv.prepend(el);after=el});
      /* v357 : volet en liste uniforme (une ligne par action, avec icône) */
      adv.classList.add('advl');
      const IC=[['[data-cook]','👨‍🍳'],['[data-mcalc]','⚖️'],['[data-mreset]','↺'],['[data-cdel]','🗑️'],['.cbtn[data-i]','🛒']];
      IC.forEach(([q,ic])=>adv.querySelectorAll(q).forEach(b=>{if(b.closest('details[data-i] .rec'))return;b.textContent=b.textContent.replace(/^[⚖↺+\s]+/,'');b.insertAdjacentHTML('afterbegin','<span class="aic" aria-hidden="true">'+ic+'</span>')}));
      /* photo : « Ajouter / Changer / Retirer ma photo » passent aussi dans le volet */
      {const pl=root.querySelector('.prow label.plab'),pd=root.querySelector('.prow .pdel');
        if(pl||pd){const w=document.createElement('div');w.className='brow';
          if(pl){const inp=pl.querySelector('input');const txt=pl.childNodes[0]&&pl.childNodes[0].nodeType===3?pl.childNodes[0].textContent:'Ajouter ma photo';pl.textContent='';pl.insertAdjacentHTML('afterbegin','<span class="aic" aria-hidden="true">📷</span>'+txt);if(inp)pl.appendChild(inp);w.appendChild(pl)}
          if(pd){pd.insertAdjacentHTML('afterbegin','<span class="aic" aria-hidden="true">✕</span>');w.appendChild(pd)}
          adv.appendChild(w);const pr=root.querySelector('.prow');if(pr&&!pr.querySelector('.pinfo'))pr.remove()}}
      if(rec){const rs=rec.querySelector(':scope > summary');if(rs)rs.innerHTML='<span class="aic" aria-hidden="true">📖</span>Voir la recette'}
      return t.innerHTML;
    }catch(e){return h}
  };
})();

/* ===== v356 : vérifier les mises à jour aussi au retour sur l'appli (et toutes les 30 min) ===== */
(function(){
  let last=Date.now();
  const chk=()=>{if(NEWV||!navigator.onLine||!location.protocol.startsWith('http'))return;last=Date.now();
    fetch(location.origin+location.pathname+'?u='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const m=/app\.js\?v=(\d+)/.exec(t||'');if(m&&+m[1]>APPV){NEWV=true;try{updInject()}catch(e){}}}).catch(()=>{})};
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-last>60000)chk()});
  window.addEventListener('focus',()=>{if(Date.now()-last>60000)chk()});
  setInterval(()=>{if(document.visibilityState==='visible')chk()},30*60000);
})();

/* ===== v357 : style du volet de la carte recette ===== */
(function(){const st=document.createElement('style');st.textContent=`
details.advd.advl .brow{display:flex;flex-direction:column;gap:0;margin:0}
details.advd.advl .brow>button.cbtn2,details.advd.advl .brow>label.plab,details.advd.advl .brow>button,details.advd.advl>details[data-i]>summary{display:flex!important;align-items:center;gap:12px;width:100%;min-height:50px;padding:12px 4px!important;margin:0!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;background:none!important;background-image:none!important;box-shadow:none!important;color:var(--ink)!important;font:inherit!important;font-size:15px!important;font-weight:600!important;text-align:left;justify-content:flex-start!important;list-style:none}
details.advd.advl>details[data-i]>summary::-webkit-details-marker{display:none}
details.advd.advl .brow>button::after,details.advd.advl .brow>label.plab::after,details.advd.advl>details[data-i]>summary::after{content:'›'!important;margin-left:auto;color:var(--muted);font-size:20px;font-weight:400;transform:none!important;background:none!important;position:static!important;width:auto!important;height:auto!important}
details.advd.advl>details[data-i][open]>summary::after{content:'⌄'!important}
details.advd.advl .aic{font-size:19px;width:26px;text-align:center;flex:none}
details.advd.advl .brow>button.on{color:var(--accent)!important}
details.advd.advl>details[data-i]{margin:0;border:0}
`;document.head.appendChild(st)})();

(function(){const st=document.createElement('style');st.textContent='details.advd.advl .brow>label.plab{cursor:pointer;position:relative}';document.head.appendChild(st)})();

/* ===== v359 : la rangée « + Recette / + Aliment / Repas type » est masquée (le menu « + Ajouter » la remplace) ===== */
(function(){const st=document.createElement('style');st.textContent='#day .slot .sa,#week .slot .sa{display:none!important}';document.head.appendChild(st)})();

/* ===== v360 : bouton « Fermer » sur la liste de recettes / aliment / repas type ouverte depuis « + Ajouter » ===== */
(function(){
  const bar=(k,lab)=>'<div class="pkx" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 8px"><b style="font-size:14px">'+lab+'</b><button type="button" data-pkx="'+k+'" style="min-height:36px;padding:4px 14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:13px;font-weight:600">✕ Fermer</button></div>';
  const lab={pick:'Ajouter une recette',free:'Ajouter un aliment',meal:'Ajouter un repas type',wpick:'Ajouter une recette',wfree:'Ajouter un aliment',wmeal:'Ajouter un repas type'};
  const put=(rootId,keys)=>{const root=$(rootId);if(!root)return;
    keys.forEach(k=>{const s=state[k];if(!s)return;
      root.querySelectorAll('.slot').forEach(sl=>{const ic=sl.querySelector('.sh i.sic'),m=ic&&/s-(\w+)/.exec(ic.className);if(!m||m[1]!==s||sl.querySelector('.pkx'))return;
        const p=sl.querySelector('.slb > .pk, .slb > .pf');if(p)p.insertAdjacentHTML('beforebegin',bar(k,lab[k]))})})};
  const rd=renderDay;renderDay=function(){const r=rd.apply(this,arguments);try{put('day',['pick','free','meal'])}catch(e){}return r};
  const rw=renderWeek;renderWeek=function(){const r=rw.apply(this,arguments);try{put('week',['wpick','wfree','wmeal'])}catch(e){}return r};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pkx]');if(!b)return;e.preventDefault();e.stopPropagation();
    const k=b.dataset.pkx;state[k]=null;if(k[0]==='w')renderWeek();else renderDay()},true);
})();

/* ===== v362 : menu Plus — « Actualiser » passe dans la rubrique Données, sous Sauvegarde ===== */
(function(){
  const mv=()=>{const m=$('more');if(!m)return;const r=m.querySelector(':scope > .mt-ref'),s=m.querySelector(':scope > .mt-sav');if(r&&s&&s.nextElementSibling!==r)s.after(r);const sm=r&&r.querySelector('small');if(sm)sm.textContent='Version '+APPV+' · vérifier les mises à jour'};
  const rv=renderViews;renderViews=function(){const x=rv.apply(this,arguments);try{mv()}catch(e){}return x};
  try{mv()}catch(e){}
})();

/* ===== v363 : écran Sauvegarde — bouton « Sauvegarder maintenant » au style de l'appli ===== */
(function(){const st=document.createElement('style');st.textContent='#bak button[data-bkq]{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:16px;min-height:52px;color:#fff;cursor:pointer;box-shadow:0 10px 22px color-mix(in srgb,var(--accent) 30%,transparent)}';document.head.appendChild(st)})();

/* ===== v364 : « aujourd'hui / hier / il y a N jours » selon le calendrier (et plus les heures écoulées) ===== */
function calDays(ts){const a=new Date(ts),b=new Date();a.setHours(0,0,0,0);b.setHours(0,0,0,0);return Math.round((b-a)/864e5)}
function calAgo(ts){const n=calDays(ts);return n<=0?'aujourd\'hui':n===1?'hier':'il y a '+n+' jours'}
/* ===== v364 : écran Sauvegarde — les 3 infos regroupées dans un volet repliable ===== */
(function(){
  const rb=renderBak;
  renderBak=function(){
    const r=rb.apply(this,arguments);
    try{
      const root=$('bak');if(!root||root.querySelector('[data-k="s-info"]'))return r;
      const want=[/Protection du stockage/,/Dernière sauvegarde copiée/,/Données sur cet appareil/];
      const els=want.map(re=>[...root.children].find(c=>re.test(c.textContent))).filter(Boolean);
      if(!els.length)return r;
      const lb=ls('cp-lastbak',0),warn=els.some(e=>e.classList.contains('al-warn'));
      const sub=(state.pers===1?'stockage protégé ✓':'stockage non protégé')+' · copie : '+(lb?calAgo(lb):'jamais');
      els[0].insertAdjacentHTML('beforebegin',blk('s-info','star','Infos',(warn?'⚠ ':'')+sub,''));
      const bb=root.querySelector('[data-k="s-info"] .bb');els.forEach(e=>bb.appendChild(e));
    }catch(e){}
    return r};
})();

/* ===== v365 : « Cuisiner » n'ouvre plus qu'un seul écran (celui avec les ingrédients à cocher) ===== */
document.addEventListener('click',e=>{const o=e.target.closest&&e.target.closest('[data-cook]');if(!o)return;e.preventDefault();e.stopImmediatePropagation();try{openCook(+o.dataset.cook)}catch(x){}},true);
