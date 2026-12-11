// Les recettes de GymBro, écrites à l'avance (aucune IA payante).
// GB_ING : les ingrédients, valeurs nutritionnelles pour 100 g (ou 100 ml), produit cru ou sec sauf mention.
//   [nom, rayon, kcal, protéines, glucides, lipides, régimes, poids d'une unité (g), nom de l'unité]
//   rayons : pro (viandes, poissons, œufs, légumineuses), fec (féculents), leg (légumes), fru (fruits),
//            lai (produits laitiers), aut (autres), pla (placard : toujours supposé à la maison)
//   régimes : m viande, k porc, f poisson ou fruits de mer, l lactose, g gluten, n fruits à coque ou arachide, o œuf
// GB_REC : les recettes. [id, type, nom, minutes, ingrédients [[ingrédient, grammes]], étapes]
//   types : pdj (petit-déjeuner), rep (repas), col (collation), cheat (cheat meal)
//   Les grammes sont pour une portion « moyenne » ; l'application les adapte aux calories de chacun.
(function(){
const I={
  // ---- Protéines ----
  poulet:['Blanc de poulet','pro',110,23,0,1.5,'m'],
  dinde:['Escalope de dinde','pro',105,23,0,1.5,'m'],
  blanc_dinde:['Blanc de dinde en tranches','pro',105,21,1,2,'m'],
  boeuf5:['Steak haché 5 %','pro',125,21,0,5,'m'],
  boeuf:['Bœuf à griller (rumsteck)','pro',130,22,0,4.5,'m'],
  lardons_dinde:['Lardons de dinde','pro',160,20,1,9,'m'],
  jambon:['Jambon blanc','pro',110,20,1,3,'mk'],
  saumon:['Saumon','pro',200,20,0,13,'f'],
  cabillaud:['Cabillaud','pro',80,18,0,0.7,'f'],
  thon:['Thon au naturel (boîte)','pro',115,26,0,1,'f'],
  sardines:['Sardines (boîte)','pro',200,24,0,11,'f'],
  crevettes:['Crevettes décortiquées','pro',95,21,0,1.2,'f'],
  oeuf:['Œufs','pro',140,12.5,0.5,10,'o',55,'œuf'],
  tofu:['Tofu nature','pro',125,13,2,7.5,''],
  lentilles:['Lentilles (sèches)','pro',330,24,50,1.5,''],
  pois_chiches:['Pois chiches (boîte, égouttés)','pro',120,7,15,2.5,''],
  haricots_rouges:['Haricots rouges (boîte, égouttés)','pro',105,7.5,14,0.5,''],
  // ---- Féculents (poids sec) ----
  riz:['Riz (sec)','fec',355,7.5,78,0.8,''],
  pates:['Pâtes (sèches)','fec',355,12.5,71,1.5,'g'],
  quinoa:['Quinoa (sec)','fec',370,14,64,6,''],
  semoule:['Semoule (sèche)','fec',360,12.5,73,1.5,'g'],
  boulgour:['Boulgour (sec)','fec',350,12,70,1.5,'g'],
  nouilles:['Nouilles de riz (sèches)','fec',360,6,82,0.6,''],
  avoine:["Flocons d'avoine",'fec',370,13,60,7,'g'],
  pain:['Pain complet','fec',245,9,44,3,'g'],
  tortilla:['Galettes de blé (tortillas)','fec',300,8.5,50,7,'g',60,'galette'],
  galette_riz:['Galettes de riz soufflé','fec',385,8,80,3,'',9,'galette'],
  pdt:['Pommes de terre','fec',80,2,17,0.1,''],
  patate_douce:['Patate douce','fec',86,1.6,20,0.1,''],
  farine:['Farine','fec',350,10,73,1.2,'g'],
  pain_burger:['Pains à burger','fec',280,9,50,4.5,'g',75,'pain'],
  pate_pizza:['Pâte à pizza','fec',270,8,50,4,'g'],
  chapelure:['Chapelure','fec',380,12,75,4,'g'],
  // ---- Légumes ----
  brocoli:['Brocoli','leg',35,2.8,4,0.4,''],
  courgette:['Courgettes','leg',17,1.2,2.5,0.3,''],
  tomate:['Tomates','leg',18,0.9,3,0.2,''],
  tomates_conc:['Tomates concassées (boîte)','leg',25,1.2,4,0.2,''],
  poivron:['Poivrons','leg',26,1,4.5,0.3,''],
  epinards:['Épinards','leg',23,2.9,1.4,0.4,''],
  haricots_verts:['Haricots verts','leg',30,1.8,4.5,0.2,''],
  carotte:['Carottes','leg',40,0.8,8,0.2,''],
  champignons:['Champignons','leg',22,3,1,0.3,''],
  salade:['Salade (laitue, roquette…)','leg',15,1.4,2,0.2,''],
  concombre:['Concombre','leg',13,0.6,2.2,0.1,''],
  avocat:['Avocat','leg',160,2,2,15,''],
  mais:['Maïs (boîte)','leg',85,2.8,15,1.2,''],
  petits_pois:['Petits pois','leg',75,5,10,0.4,''],
  chou_fleur:['Chou-fleur','leg',25,2,3,0.3,''],
  aubergine:['Aubergine','leg',25,1,3.5,0.2,''],
  poireau:['Poireaux','leg',30,1.5,5,0.3,''],
  legumes_wok:['Légumes pour wok (surgelés)','leg',35,2,5,0.3,''],
  // ---- Fruits ----
  banane:['Bananes','fru',90,1.1,20,0.3,''],
  pomme:['Pommes','fru',52,0.3,12,0.2,''],
  fruits_rouges:['Fruits rouges (surgelés)','fru',45,1,8,0.3,''],
  orange:['Oranges','fru',47,1,10,0.2,''],
  dattes:['Dattes','fru',280,2.5,65,0.4,''],
  mangue:['Mangue','fru',60,0.8,14,0.4,''],
  // ---- Produits laitiers ----
  lait:['Lait demi-écrémé','lai',46,3.3,4.8,1.6,'l'],
  fromage_blanc:['Fromage blanc 0 %','lai',45,7.5,4,0.1,'l'],
  skyr:['Skyr nature','lai',60,10.5,4,0.2,'l'],
  yaourt:['Yaourt nature','lai',60,4.5,5.5,1.5,'l'],
  yaourt_grec:['Yaourt à la grecque','lai',120,6,4,10,'l'],
  cottage:['Cottage cheese','lai',100,11,3,4.5,'l'],
  feta:['Feta','lai',265,14,1,22,'l'],
  mozzarella:['Mozzarella','lai',230,18,1,17,'l'],
  emmental:['Emmental râpé','lai',380,28,0,29,'l'],
  parmesan:['Parmesan','lai',390,33,0,28,'l'],
  creme:['Crème fraîche légère','lai',160,3,4,15,'l'],
  // ---- Autres ----
  beurre_cacahuete:['Beurre de cacahuète','aut',600,25,15,50,'n',15,'c. à soupe'],
  amandes:['Amandes','aut',600,21,8,52,'n'],
  noix:['Noix','aut',680,15,7,65,'n'],
  miel:['Miel','aut',320,0.4,80,0,'',7,'c. à café'],
  chocolat:['Chocolat noir 70 %','aut',580,8,33,42,''],
  lait_coco:['Lait de coco','aut',180,1.8,3,18,''],
  houmous:['Houmous','aut',280,7.5,13,22,''],
  pesto:['Pesto','aut',450,5,5,45,'l'],
  pate_tartiner:['Pâte à tartiner','aut',540,6,57,31,'ln'],
  sirop:["Sirop d'érable",'aut',260,0,67,0,''],
  ketchup:['Ketchup','aut',110,1,25,0,''],
  // ---- Placard (toujours supposé à la maison) ----
  huile:["Huile d'olive",'pla',900,0,0,100,'',10,'c. à soupe'],
  soja:['Sauce soja','pla',60,8,5,0.5,'g'],
  oignon:['Oignon','pla',40,1.1,8,0.1,''],
  citron:['Citron','pla',30,1,3,0.3,'']
};

const R=[];
const r=(type,id,n,min,ing,st)=>R.push([id,type,n,min,ing,st]);

// ======================= PETITS-DÉJEUNERS =======================
r('pdj','porridge_banane','Porridge banane et beurre de cacahuète',8,[['avoine',60],['lait',200],['banane',100],['beurre_cacahuete',15]],
  ["Fais chauffer les flocons d'avoine avec le lait 3 à 4 min en remuant, jusqu'à ce que ce soit crémeux.","Verse dans un bol, ajoute la banane en rondelles.","Termine avec le beurre de cacahuète."]);
r('pdj','omelette_epinards','Omelette aux épinards et tartine',10,[['oeuf',165],['epinards',80],['emmental',15],['pain',60],['huile',5]],
  ["Fais revenir les épinards 2 min dans la poêle avec l'huile.","Bats les œufs avec sel et poivre, verse sur les épinards, ajoute l'emmental.","Cuis 3 à 4 min à feu moyen, plie l'omelette. Sers avec le pain grillé."]);
r('pdj','skyr_bowl','Bol de skyr, fruits rouges et amandes',3,[['skyr',200],['fruits_rouges',100],['avoine',30],['amandes',15],['miel',7]],
  ["Verse le skyr dans un bol.","Ajoute les fruits rouges (décongelés au micro-ondes 1 min si besoin) et les flocons d'avoine.","Parsème d'amandes et ajoute le miel."]);
r('pdj','pancakes_prot','Pancakes protéinés à la banane',15,[['avoine',50],['oeuf',110],['banane',100],['fromage_blanc',100],['fruits_rouges',60]],
  ["Mixe les flocons d'avoine, les œufs, la banane et le fromage blanc.","Dans une poêle antiadhésive chaude, verse de petites louches de pâte.","Cuis 2 min de chaque côté. Sers avec les fruits rouges."]);
r('pdj','tartine_avocat','Tartines avocat et œufs',10,[['pain',70],['avocat',70],['oeuf',110],['tomate',60]],
  ["Fais cuire les œufs 7 min dans l'eau bouillante (ou au plat), puis écale-les.","Écrase l'avocat avec sel, poivre et un filet de citron, tartine le pain grillé.","Ajoute les œufs en tranches et quelques tranches de tomate."]);
r('pdj','fromage_blanc_pomme','Fromage blanc, pomme et noix',4,[['fromage_blanc',250],['pomme',150],['noix',15],['avoine',25],['miel',7]],
  ["Coupe la pomme en dés.","Mélange le fromage blanc avec les flocons d'avoine.","Ajoute la pomme, les noix concassées et le miel. Un peu de cannelle si tu aimes."]);
r('pdj','overnight_oats','Overnight oats aux fruits rouges',5,[['avoine',60],['lait',150],['skyr',100],['fruits_rouges',80],['miel',7]],
  ["La veille : mélange flocons d'avoine, lait et skyr dans un pot.","Ajoute les fruits rouges et le miel, ferme et garde au frigo pour la nuit.","Le matin, c'est prêt : mange froid ou tiédi 1 min."]);
r('pdj','tartine_cottage','Tartines cottage cheese et dinde',5,[['pain',70],['cottage',100],['blanc_dinde',60],['tomate',80]],
  ["Fais griller le pain.","Étale le cottage cheese, poivre.","Ajoute les tranches de dinde et la tomate en rondelles."]);
r('pdj','oeufs_brouilles','Œufs brouillés et pain grillé',8,[['oeuf',165],['lait',30],['pain',60],['tomate',100],['huile',5]],
  ["Bats les œufs avec le lait, sel et poivre.","Cuis à feu doux dans la poêle huilée en remuant sans arrêt, jusqu'à ce que ce soit crémeux.","Sers avec le pain grillé et la tomate."]);
r('pdj','smoothie_bowl','Smoothie bowl banane et fruits rouges',5,[['banane',100],['fruits_rouges',100],['skyr',150],['avoine',30],['amandes',10]],
  ["Mixe la banane, les fruits rouges surgelés et le skyr : ça doit être épais.","Verse dans un bol.","Parsème de flocons d'avoine et d'amandes."]);
r('pdj','pain_perdu','Pain perdu protéiné',12,[['pain',80],['oeuf',110],['lait',100],['fruits_rouges',80],['miel',7]],
  ["Bats les œufs avec le lait (et un peu de cannelle).","Trempe les tranches de pain des deux côtés.","Dore 2 à 3 min par face dans une poêle antiadhésive. Sers avec fruits rouges et miel."]);
r('pdj','tofu_brouille','Tofu brouillé sur toast',10,[['tofu',150],['epinards',60],['pain',60],['tomate',80],['huile',5]],
  ["Émiette le tofu à la fourchette.","Fais-le revenir 5 min dans l'huile avec les épinards, du curcuma, sel et poivre.","Sers sur le pain grillé avec la tomate."]);
r('pdj','yaourt_grec_orange','Yaourt grec, orange et noix',4,[['yaourt_grec',150],['orange',150],['noix',15],['avoine',30]],
  ["Pèle l'orange et coupe-la en morceaux.","Verse le yaourt dans un bol avec les flocons d'avoine.","Ajoute l'orange et les noix."]);
r('pdj','wrap_matin','Wrap œufs, poivron et fromage',10,[['tortilla',60],['oeuf',110],['poivron',50],['emmental',15],['huile',5]],
  ["Fais revenir le poivron en petits dés 3 min dans l'huile.","Ajoute les œufs battus, remue jusqu'à ce qu'ils soient pris, puis l'emmental.","Garnis la galette chaude et roule-la."]);

r('pdj','quinoa_mangue','Porridge de quinoa coco et mangue',15,[['quinoa',60],['lait_coco',50],['mangue',120],['banane',60]],
  ["Cuis le quinoa 12 min dans 20 cl d'eau, à couvert.","Ajoute le lait de coco et la banane écrasée, mélange 1 min sur le feu.","Sers avec la mangue en dés (et un peu de cannelle)."]);
r('pdj','galettes_riz_houmous','Galettes de riz, houmous et banane',3,[['galette_riz',36],['houmous',40],['banane',100],['orange',150]],
  ["Tartine les galettes de riz de houmous.","Sers avec la banane et l'orange."]);

// ======================= COLLATIONS =======================
r('col','skyr_banane','Skyr et banane',2,[['skyr',150],['banane',100]],["Sers le skyr avec la banane en rondelles."]);
r('col','pomme_amandes','Pomme et amandes',1,[['pomme',150],['amandes',20]],["Une pomme et une petite poignée d'amandes."]);
r('col','fromage_blanc_fruits','Fromage blanc et fruits rouges',2,[['fromage_blanc',200],['fruits_rouges',100]],["Mélange le fromage blanc et les fruits rouges."]);
r('col','oeufs_durs','Œufs durs et tomates',12,[['oeuf',110],['tomate',120]],["Cuis les œufs 9 min dans l'eau bouillante, refroidis-les et écale-les.","Sers avec les tomates, sel et poivre."]);
r('col','houmous_carottes','Houmous et bâtonnets de carotte',5,[['houmous',50],['carotte',150]],["Coupe les carottes en bâtonnets et trempe-les dans le houmous."]);
r('col','tartine_cacahuete','Tartine beurre de cacahuète et banane',3,[['pain',40],['beurre_cacahuete',15],['banane',60]],["Tartine le beurre de cacahuète sur le pain, ajoute la banane en rondelles."]);
r('col','cottage_concombre','Cottage cheese et concombre',3,[['cottage',150],['concombre',150]],["Coupe le concombre en rondelles et mange-le avec le cottage cheese poivré."]);
r('col','dattes_noix','Dattes et noix',1,[['dattes',40],['noix',15]],["Quelques dattes et noix : parfait avant une séance."]);
r('col','smoothie_lait','Smoothie banane et avoine',3,[['lait',250],['banane',100],['avoine',20]],["Mixe le lait, la banane et les flocons d'avoine."]);
r('col','galettes_thon','Galettes de riz au thon',4,[['galette_riz',27],['thon',80],['concombre',80]],["Mélange le thon avec un filet de citron et du poivre.","Étale-le sur les galettes, ajoute le concombre en rondelles."]);
r('col','yaourt_grec_miel','Yaourt grec, miel et amandes',2,[['yaourt_grec',150],['miel',7],['amandes',10]],["Sers le yaourt avec le miel et les amandes."]);
r('col','chocolat_orange','Orange et carré de chocolat noir',1,[['orange',150],['chocolat',20]],["Une orange et deux carrés de chocolat noir."]);

// ======================= REPAS =======================
r('rep','poulet_riz_brocoli','Poulet, riz et brocoli',20,[['poulet',150],['riz',70],['brocoli',200],['huile',10]],
  ["Cuis le riz selon le paquet (environ 11 min).","Cuis le brocoli 6 min à la vapeur ou dans l'eau bouillante.","Coupe le poulet en morceaux et dore-le 6 à 8 min dans l'huile avec sel, poivre, paprika. Sers ensemble."]);
r('rep','bowl_saumon','Bowl saumon, quinoa et avocat',20,[['saumon',130],['quinoa',60],['avocat',60],['concombre',100],['soja',10]],
  ["Rince le quinoa et cuis-le 12 min dans l'eau bouillante, égoutte.","Cuis le saumon 4 min par face à la poêle (ou 12 min au four à 200 °C).","Dispose quinoa, saumon émietté, avocat et concombre en tranches. Arrose de sauce soja et d'un filet de citron."]);
r('rep','bolognaise','Pâtes à la bolognaise',25,[['pates',80],['boeuf5',130],['tomates_conc',200],['oignon',50],['carotte',60],['huile',5],['parmesan',10]],
  ["Fais revenir l'oignon et la carotte hachés dans l'huile 3 min.","Ajoute la viande, émiette-la et dore-la 4 min, puis les tomates, sel, poivre, herbes. Laisse mijoter 10 min.","Pendant ce temps, cuis les pâtes. Sers avec la sauce et le parmesan."]);
r('rep','chili','Chili con carne',30,[['boeuf5',120],['haricots_rouges',120],['tomates_conc',200],['poivron',80],['oignon',50],['riz',50],['huile',5]],
  ["Fais revenir l'oignon et le poivron dans l'huile 4 min.","Ajoute la viande, dore-la, puis les tomates, les haricots, cumin, paprika, sel. Mijote 15 min.","Cuis le riz à côté et sers avec le chili."]);
r('rep','curry_poulet','Curry de poulet au lait de coco',25,[['poulet',140],['lait_coco',60],['riz',70],['epinards',100],['oignon',50]],
  ["Cuis le riz.","Dore l'oignon puis le poulet en morceaux 5 min dans une poêle, ajoute 1 c. à café de curry.","Verse le lait de coco, ajoute les épinards, laisse cuire 5 min. Sers avec le riz."]);
r('rep','wok_boeuf','Wok de bœuf aux légumes et nouilles',20,[['boeuf',130],['nouilles',70],['legumes_wok',200],['soja',15],['huile',10]],
  ["Plonge les nouilles 4 min dans l'eau bouillante, égoutte.","Saisis le bœuf en lamelles 2 min dans l'huile très chaude, réserve.","Fais sauter les légumes 5 min, remets le bœuf et les nouilles, ajoute la sauce soja, mélange 1 min."]);
r('rep','cabillaud_patate','Cabillaud, patate douce et haricots verts',30,[['cabillaud',180],['patate_douce',250],['haricots_verts',200],['huile',10],['citron',20]],
  ["Coupe la patate douce en cubes, mélange avec la moitié de l'huile et rôtis 25 min au four à 200 °C.","Cuis les haricots verts 8 min à l'eau bouillante.","Dépose le cabillaud sur une plaque, arrose d'huile et de citron, 12 min au four. Sers ensemble."]);
r('rep','dahl','Dahl de lentilles corail',25,[['lentilles',80],['lait_coco',50],['tomates_conc',150],['epinards',100],['oignon',50],['riz',40]],
  ["Fais revenir l'oignon, ajoute 1 c. à café de curry et de cumin.","Ajoute les lentilles rincées, les tomates et 25 cl d'eau. Cuis 15 min.","Ajoute le lait de coco et les épinards 3 min. Sers avec le riz."]);
r('rep','tortilla_espagnole','Omelette de pommes de terre et salade',30,[['oeuf',165],['pdt',200],['oignon',50],['salade',60],['huile',10]],
  ["Coupe les pommes de terre en fines tranches, cuis-les 15 min à feu doux dans l'huile avec l'oignon.","Verse les œufs battus salés, cuis 5 min à couvert.","Retourne avec une assiette, cuis encore 3 min. Sers avec la salade."]);
r('rep','nicoise','Salade niçoise au thon',20,[['thon',120],['pdt',150],['haricots_verts',100],['oeuf',55],['tomate',150],['salade',50],['huile',10]],
  ["Cuis les pommes de terre 15 min et l'œuf 9 min, les haricots verts 8 min.","Coupe tout en morceaux avec les tomates.","Mélange avec la salade et le thon, assaisonne avec l'huile, du vinaigre, sel et poivre."]);
r('rep','wrap_poulet','Wraps de poulet croquants',15,[['tortilla',120],['poulet',120],['salade',40],['tomate',80],['concombre',60],['fromage_blanc',40]],
  ["Dore le poulet en lamelles 6 min avec paprika, sel et poivre.","Mélange le fromage blanc avec du citron et des herbes pour la sauce.","Garnis les galettes de sauce, poulet et crudités, puis roule."]);
r('rep','steak_pdt','Steak haché, pommes de terre au four et salade',35,[['boeuf5',150],['pdt',250],['salade',60],['huile',10]],
  ["Coupe les pommes de terre en quartiers, mélange avec l'huile, sel, paprika, et cuis 30 min au four à 210 °C.","Cuis le steak 2 à 3 min par face.","Sers avec la salade."]);
r('rep','pates_saumon','Pâtes au saumon et épinards',20,[['pates',75],['saumon',120],['epinards',100],['creme',30],['citron',10]],
  ["Cuis les pâtes.","Dans une poêle, cuis le saumon en dés 4 min, ajoute les épinards 2 min.","Ajoute la crème et un peu de citron, mélange avec les pâtes égouttées."]);
r('rep','couscous_poulet','Couscous de poulet aux légumes',30,[['poulet',130],['semoule',70],['courgette',150],['carotte',100],['pois_chiches',60],['tomates_conc',100],['huile',5]],
  ["Dore le poulet dans l'huile, ajoute carottes, courgettes, tomates, pois chiches, épices à couscous et 20 cl d'eau.","Laisse mijoter 20 min.","Verse autant d'eau bouillante que de semoule, couvre 5 min, égraine. Sers avec le bouillon."]);
r('rep','buddha_bowl','Buddha bowl pois chiches et patate douce',30,[['pois_chiches',150],['quinoa',50],['patate_douce',150],['epinards',50],['avocat',50],['huile',10]],
  ["Rôtis la patate douce en cubes et les pois chiches avec l'huile et du cumin, 25 min à 200 °C.","Cuis le quinoa 12 min.","Dispose tout dans un bol avec les épinards crus et l'avocat."]);
r('rep','riz_cantonais','Riz cantonais aux crevettes',20,[['riz',70],['crevettes',120],['oeuf',55],['petits_pois',80],['oignon',30],['soja',10],['huile',10]],
  ["Cuis le riz (l'idéal : riz de la veille).","Dans l'huile, fais revenir l'oignon et les petits pois 3 min, puis les crevettes 2 min.","Ajoute l'œuf battu, remue, puis le riz et la sauce soja. Saute 2 min."]);
r('rep','dinde_moutarde','Dinde à la moutarde, riz et haricots verts',20,[['dinde',150],['riz',70],['haricots_verts',200],['creme',30]],
  ["Cuis le riz et les haricots verts.","Dore l'escalope 3 min par face.","Ajoute la crème et 1 c. à café de moutarde dans la poêle, laisse épaissir 1 min. Sers ensemble."]);
r('rep','parmentier','Hachis parmentier léger',40,[['boeuf5',130],['pdt',250],['lait',60],['emmental',15],['oignon',40]],
  ["Cuis les pommes de terre 20 min à l'eau, écrase-les avec le lait, sel et poivre.","Dore l'oignon et la viande 5 min.","Dans un plat : viande, purée, emmental. 15 min au four à 200 °C."]);
r('rep','pizza_tortilla','Pizza express sur galette',15,[['tortilla',120],['tomates_conc',60],['mozzarella',60],['blanc_dinde',50],['champignons',60],['salade',30]],
  ["Étale les tomates sur les galettes, avec de l'origan.","Ajoute champignons émincés, dinde et mozzarella.","10 min au four à 220 °C. Ajoute la roquette en sortant du four."]);
r('rep','tofu_saute','Tofu sauté aux légumes et riz',20,[['tofu',180],['riz',70],['legumes_wok',200],['soja',15],['huile',10]],
  ["Cuis le riz.","Coupe le tofu en cubes, dore-le 6 min dans l'huile.","Ajoute les légumes, saute 5 min, puis la sauce soja. Sers avec le riz."]);
r('rep','shakshuka','Shakshuka (œufs à la tomate)',25,[['oeuf',165],['tomates_conc',250],['poivron',100],['oignon',50],['pain',60],['feta',20],['huile',5]],
  ["Fais revenir oignon et poivron dans l'huile 5 min, ajoute les tomates, cumin, paprika. Mijote 8 min.","Creuse 3 puits, casse les œufs dedans, couvre et cuis 6 min.","Émiette la feta dessus et sers avec le pain."]);
r('rep','poke_thon','Poke bowl au thon',20,[['thon',110],['riz',70],['avocat',50],['concombre',80],['mais',50],['carotte',60],['soja',10]],
  ["Cuis le riz et laisse-le tiédir.","Coupe le concombre et l'avocat, râpe la carotte.","Dispose tout sur le riz avec le thon, arrose de sauce soja."]);
r('rep','pates_thon','Pâtes au thon et à la tomate',20,[['pates',85],['thon',110],['tomates_conc',200],['oignon',40],['huile',5]],
  ["Cuis les pâtes.","Fais revenir l'oignon dans l'huile, ajoute les tomates et des herbes, laisse cuire 8 min.","Ajoute le thon émietté, réchauffe 1 min et mélange avec les pâtes."]);
r('rep','salade_quinoa_feta','Salade de quinoa, pois chiches et feta',20,[['quinoa',60],['pois_chiches',100],['feta',40],['concombre',100],['tomate',100],['huile',10]],
  ["Cuis le quinoa 12 min, rince-le à l'eau froide.","Coupe concombre, tomates et feta en dés.","Mélange tout avec les pois chiches, l'huile, du citron, sel et poivre."]);
r('rep','burrito_bowl','Burrito bowl au poulet',25,[['poulet',130],['riz',60],['haricots_rouges',80],['mais',50],['tomate',80],['salade',40],['avocat',40]],
  ["Cuis le riz.","Dore le poulet en dés avec cumin et paprika.","Dispose riz, poulet, haricots, maïs, tomate, salade et avocat. Un filet de citron vert si tu en as."]);
r('rep','papillote_saumon','Saumon en papillote, courgettes et riz',30,[['saumon',130],['courgette',200],['riz',60],['citron',20]],
  ["Cuis le riz.","Sur une feuille de papier cuisson : courgettes en fines rondelles, saumon, citron, sel, poivre, aneth. Ferme bien.","20 min au four à 200 °C."]);
r('rep','risotto_poulet','Risotto poulet et champignons',30,[['riz',75],['poulet',120],['champignons',150],['parmesan',15],['oignon',40],['huile',5]],
  ["Dore l'oignon dans l'huile, ajoute le riz et remue 1 min.","Ajoute du bouillon chaud louche par louche pendant 18 min, en remuant.","À côté, dore le poulet et les champignons. Mélange le tout avec le parmesan."]);
r('rep','boulettes_semoule','Boulettes de bœuf à la tomate et semoule',30,[['boeuf5',140],['semoule',70],['tomates_conc',200],['courgette',100],['oignon',30]],
  ["Forme des boulettes avec la viande, sel, poivre, cumin.","Dore-les 5 min, ajoute oignon, courgette en dés et tomates. Mijote 12 min.","Prépare la semoule (même volume d'eau bouillante, 5 min à couvert) et sers."]);
r('rep','soupe_lentilles','Soupe de lentilles corail et carottes',30,[['lentilles',70],['carotte',150],['oignon',50],['lait_coco',30],['pain',50]],
  ["Fais revenir l'oignon, ajoute les carottes en rondelles, les lentilles rincées, du cumin et 60 cl d'eau.","Cuis 20 min.","Mixe avec le lait de coco, sale, poivre. Sers avec le pain."]);
r('rep','croque_dinde','Croque-monsieur à la dinde et salade',15,[['pain',80],['blanc_dinde',60],['emmental',25],['salade',60]],
  ["Garnis les tranches de pain de dinde et d'emmental.","Cuis 10 min au four à 200 °C (ou à l'appareil à croque).","Sers avec la salade."]);
r('rep','pates_pesto','Pâtes au poulet et pesto',20,[['pates',80],['poulet',120],['pesto',20],['tomate',100],['salade',30]],
  ["Cuis les pâtes.","Dore le poulet en morceaux 6 min.","Mélange pâtes, poulet et pesto, ajoute les tomates et la roquette."]);
r('rep','fajitas','Fajitas de bœuf aux poivrons',20,[['tortilla',120],['boeuf',120],['poivron',150],['oignon',50],['fromage_blanc',40],['huile',5]],
  ["Fais revenir poivrons et oignon en lamelles 5 min dans l'huile avec cumin et paprika.","Ajoute le bœuf en lamelles 2 min.","Garnis les galettes chaudes, avec le fromage blanc citronné comme sauce."]);
r('rep','curry_pois_chiches','Curry de pois chiches aux épinards',25,[['pois_chiches',180],['epinards',120],['tomates_conc',150],['lait_coco',40],['riz',60],['oignon',40]],
  ["Cuis le riz.","Fais revenir l'oignon avec 1 c. à café de curry, ajoute les tomates et les pois chiches, mijote 10 min.","Ajoute le lait de coco et les épinards 3 min."]);
r('rep','crevettes_pates','Pâtes aux crevettes, ail et courgettes',20,[['crevettes',130],['pates',80],['courgette',150],['huile',10],['parmesan',10],['citron',10]],
  ["Cuis les pâtes.","Fais revenir l'ail et la courgette en dés dans l'huile 5 min, ajoute les crevettes 2 min.","Mélange avec les pâtes, citron et parmesan."]);
r('rep','quiche_poireaux','Quiche sans pâte aux poireaux',40,[['oeuf',165],['poireau',200],['lait',100],['emmental',25],['salade',50],['pain',40]],
  ["Fais fondre les poireaux émincés 10 min à la poêle avec un fond d'eau.","Bats œufs, lait, emmental, sel, poivre, muscade, ajoute les poireaux.","Verse dans un plat, 25 min au four à 180 °C. Sers avec salade et pain."]);
r('rep','poulet_tikka','Poulet tikka, riz et concombre',25,[['poulet',150],['yaourt',60],['riz',70],['concombre',80]],
  ["Mélange le poulet en morceaux avec le yaourt, du curry, paprika, sel (le mieux : 1 h avant).","Cuis le riz.","Dore le poulet 8 min à la poêle. Sers avec le riz et le concombre."]);
r('rep','saumon_teriyaki','Saumon teriyaki, nouilles et brocoli',20,[['saumon',130],['nouilles',60],['brocoli',150],['soja',15],['miel',7]],
  ["Cuis les nouilles 4 min et le brocoli 6 min.","Dore le saumon 3 min par face.","Ajoute sauce soja et miel dans la poêle, laisse caraméliser 1 min en nappant le saumon."]);
r('rep','dinde_puree','Dinde, purée de patate douce et épinards',30,[['dinde',150],['patate_douce',250],['epinards',150],['lait',30],['huile',5]],
  ["Cuis la patate douce en cubes 15 min à l'eau, écrase-la avec le lait.","Fais tomber les épinards 2 min à la poêle.","Dore la dinde dans l'huile 3 min par face. Sers ensemble."]);
r('rep','salade_sardines','Salade de pommes de terre aux sardines',20,[['sardines',100],['pdt',200],['tomate',100],['salade',50],['oignon',20],['huile',5]],
  ["Cuis les pommes de terre 15 min, coupe-les en rondelles.","Ajoute tomates, salade, oignon émincé.","Dépose les sardines, arrose d'huile et de citron."]);
r('rep','ratatouille_oeufs','Ratatouille et œufs au plat',35,[['courgette',150],['aubergine',150],['poivron',100],['tomates_conc',100],['oeuf',110],['pain',60],['huile',10]],
  ["Coupe les légumes en dés, fais-les revenir dans l'huile 5 min.","Ajoute les tomates et des herbes de Provence, mijote 20 min.","Cuis les œufs au plat. Sers avec la ratatouille et le pain."]);
r('rep','steak_quinoa','Steak de bœuf, quinoa et haricots verts',20,[['boeuf',150],['quinoa',60],['haricots_verts',150],['huile',5]],
  ["Cuis le quinoa 12 min et les haricots verts 8 min.","Saisis le steak 2 à 3 min par face dans l'huile.","Laisse reposer 2 min avant de servir."]);
r('rep','chili_sin_carne','Chili sin carne',30,[['haricots_rouges',200],['lentilles',40],['tomates_conc',200],['poivron',100],['mais',50],['riz',50],['oignon',40]],
  ["Fais revenir oignon et poivron 4 min.","Ajoute tomates, lentilles rincées, haricots, maïs, cumin, paprika et 15 cl d'eau. Mijote 20 min.","Sers avec le riz."]);
r('rep','gratin_chou_fleur','Gratin de chou-fleur au jambon',35,[['chou_fleur',300],['jambon',100],['lait',100],['emmental',25],['pdt',150]],
  ["Cuis le chou-fleur et les pommes de terre 12 min à l'eau.","Dispose-les dans un plat avec le jambon en lanières.","Verse le lait mélangé à l'emmental, sel, muscade. 15 min au four à 200 °C."]);
r('rep','boulgour_poulet','Boulgour au poulet et légumes grillés',25,[['poulet',130],['boulgour',70],['courgette',120],['poivron',100],['huile',10]],
  ["Cuis le boulgour 10 min.","Fais griller courgette et poivron en morceaux dans l'huile 8 min.","Dore le poulet avec du cumin, mélange le tout avec du citron."]);

// ======================= CHEAT MEALS =======================
r('cheat','burger','Burger maison et frites au four',35,[['pain_burger',75],['boeuf5',150],['emmental',25],['tomate',40],['salade',20],['pdt',250],['huile',10],['ketchup',20]],
  ["Coupe les pommes de terre en frites, mélange avec l'huile et le sel, 30 min au four à 220 °C.","Cuis le steak 3 min par face, ajoute le fromage à la fin pour qu'il fonde.","Monte le burger : pain grillé, ketchup, salade, steak, tomate."]);
r('cheat','pizza','Pizza maison',30,[['pate_pizza',200],['tomates_conc',80],['mozzarella',100],['champignons',60],['blanc_dinde',50],['huile',5]],
  ["Étale la pâte, couvre de tomates et d'origan.","Ajoute champignons, dinde et mozzarella, un filet d'huile.","15 min au four à 240 °C."]);
r('cheat','tacos','Tacos poulet et fromage fondu',25,[['tortilla',180],['poulet',150],['emmental',40],['creme',30],['poivron',80],['pdt',150],['huile',10]],
  ["Dore les pommes de terre en petits cubes dans l'huile 15 min.","Cuis le poulet et le poivron avec des épices.","Garnis les galettes avec tout, la crème et le fromage, plie et dore 2 min par face."]);
r('cheat','crepes','Crêpes chocolat-banane',25,[['farine',100],['oeuf',110],['lait',200],['pate_tartiner',40],['banane',100],['huile',5]],
  ["Mélange farine, œufs puis le lait petit à petit, sans grumeaux.","Cuis les crêpes dans une poêle huilée, 1 min par face.","Garnis de pâte à tartiner et de banane."]);
r('cheat','lasagnes','Lasagnes à la bolognaise',60,[['pates',90],['boeuf5',130],['tomates_conc',150],['lait',150],['farine',15],['emmental',30],['huile',10]],
  ["Prépare une bolognaise (viande + tomates, 10 min).","Béchamel : huile et farine 1 min, puis le lait en fouettant jusqu'à épaississement.","Alterne plaques, bolognaise, béchamel ; finis par l'emmental. 35 min au four à 180 °C."]);
r('cheat','fish_chips','Fish and chips maison',40,[['cabillaud',180],['farine',30],['oeuf',55],['chapelure',30],['pdt',300],['huile',20]],
  ["Frites au four : pommes de terre en bâtonnets, la moitié de l'huile, 30 min à 220 °C.","Passe le poisson dans la farine, l'œuf battu puis la chapelure.","Dore-le 3 min par face dans le reste de l'huile. Sers avec du citron."]);
r('cheat','poulet_pane','Poulet pané croustillant et frites',40,[['poulet',160],['chapelure',40],['oeuf',55],['pdt',250],['huile',20],['ketchup',20]],
  ["Frites au four : 30 min à 220 °C avec la moitié de l'huile.","Coupe le poulet en aiguillettes, passe-les dans l'œuf puis la chapelure.","Dore-les 6 min dans le reste de l'huile."]);
r('cheat','pancakes_erable',"Pancakes au sirop d'érable",25,[['farine',120],['oeuf',55],['lait',180],['sirop',30],['fruits_rouges',80],['huile',5]],
  ["Mélange farine, œuf, lait et une pincée de levure.","Cuis de petites louches 2 min de chaque côté.","Sers avec les fruits rouges et le sirop d'érable."]);
r('cheat','carbonara','Pâtes carbonara (lardons de dinde)',20,[['pates',110],['lardons_dinde',80],['oeuf',55],['parmesan',25],['creme',30]],
  ["Cuis les pâtes.","Dore les lardons à sec.","Hors du feu, mélange pâtes, lardons, œuf battu avec le parmesan et la crème : la chaleur des pâtes fait la sauce."]);

window.GB_ING=I;window.GB_REC=R;
})();
