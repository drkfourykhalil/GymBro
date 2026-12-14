// Les programmes de GymBro, écrits à l'avance (aucune IA payante).
// Chaque programme : n nom, g objectif, pl lieu (salle, halteres = maison avec haltères, pdc = maison sans matériel, ext = dehors),
// k type (muscu, mixte, cardio, hiit, mobilite), lv niveaux (1 débutant, 2 intermédiaire, 3 avancé), d séances par semaine,
// min durée d'une séance, w nombre de semaines, desc description, days les séances.
// Un exercice : [id, séries, répétitions (ou secondes / minutes selon l'exercice), repos en secondes, consigne facultative].
// Objectifs : muscle, gras (perte de gras), force, forme (remise en forme, santé), fessiers, cardio (endurance), dos (dos et mobilité).
(function(){
const x=(id,s,r,rest,note)=>[id,s,String(r),rest,note||''];
const D=(n,f,ex,c)=>({n,f,ex,c:c||''});
const P=[];
const add=(id,o)=>{o.id=id;P.push(o)};

// ======================= SALLE : PRISE DE MUSCLE =======================
const fbA=D('Séance A','Tout le corps',[x('squat',3,'10',90),x('dc',3,'10',90),x('tirage_vertical',3,'10',90),x('sdt_roumain',3,'10',90),x('elev_lat',2,'12',60),x('gainage',3,30,45)]);
const fbB=D('Séance B','Tout le corps',[x('presse',3,'12',90),x('pec_machine',3,'10',90),x('rowing_poulie',3,'10',90),x('hip_thrust',3,'10',90),x('curl_bb',2,'12',60),x('crunch',3,'15',45)]);
const fbC=D('Séance C','Tout le corps',[x('fentes_h',3,'10',90,'10 par jambe'),x('dc_incline_h',3,'10',90),x('rowing_h',3,'10',90,'10 par bras'),x('leg_curl',3,'12',75),x('ext_triceps_poulie',2,'12',60),x('gainage_lat',2,30,45,'30 s par côté')]);
add('s_fb_deb2',{n:'Corps entier débutant · 2 séances',g:'muscle',pl:'salle',k:'muscu',lv:[1],d:2,min:60,w:8,
  desc:'Pour découvrir la salle : les grands mouvements de base sur tout le corps, deux fois par semaine, avec des charges légères pour apprendre les bons gestes.',days:[fbA,fbB]});
add('s_fb_deb3',{n:'Corps entier débutant · 3 séances',g:'muscle',pl:'salle',k:'muscu',lv:[1],d:3,min:60,w:8,
  desc:'Trois séances complètes et différentes par semaine. Le meilleur choix pour progresser vite quand on débute.',days:[fbA,fbB,fbC]});
add('s_fb_int3',{n:'Corps entier intermédiaire · 3 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2],d:3,min:75,w:12,
  desc:'Chaque muscle travaillé trois fois par semaine avec plus de séries et des charges plus lourdes sur les mouvements de base.',
  days:[D('Séance A','Squat et développé couché',[x('squat',4,'6-8',150),x('dc',4,'6-8',150),x('rowing_bb',3,'8-10',120),x('leg_curl',3,'10-12',75),x('elev_lat',3,'12-15',60),x('curl_bb',3,'10',60)]),
    D('Séance B','Soulevé de terre et tractions',[x('sdt',3,'5',180),x('dm_bb',4,'6-8',150),x('traction',4,'6-10',120,'Avec un élastique si besoin'),x('fentes_h',3,'10',90,'10 par jambe'),x('ecarte_poulie',3,'12',60),x('ext_triceps_poulie',3,'12',60)]),
    D('Séance C','Volume',[x('presse',4,'10',120),x('dc_incline_h',4,'8-10',120),x('tirage_vertical',3,'10',90),x('hip_thrust',3,'10',90),x('face_pull',3,'15',60),x('releve_jambes',3,'12',60)])]});
const hb_h1=D('Haut 1','Pectoraux, dos, épaules, bras (lourd)',[x('dc',4,'6-8',150),x('rowing_bb',4,'6-8',150),x('dm_h',3,'8-10',90),x('tirage_vertical',3,'10',90),x('curl_bb',3,'10',60),x('ext_triceps_poulie',3,'10',60)]);
const hb_b1=D('Bas 1','Cuisses et fessiers (lourd)',[x('squat',4,'6-8',180),x('sdt_roumain',3,'8-10',120),x('presse',3,'10-12',90),x('leg_curl',3,'12',75),x('mollets',4,'12',60)]);
const hb_h2=D('Haut 2','Pectoraux, dos, épaules, bras (volume)',[x('dc_incline_h',4,'8-10',120),x('traction',4,'6-10',120),x('ecarte_poulie',3,'12-15',60),x('rowing_poulie',3,'10-12',90),x('elev_lat',4,'15',45),x('curl_marteau',3,'12',60),x('dips',3,'8-12',90)]);
const hb_b2=D('Bas 2','Cuisses, fessiers, abdos (volume)',[x('sdt',3,'5',180),x('fentes_h',3,'10',90,'10 par jambe'),x('hip_thrust',4,'10',90),x('leg_ext',3,'12-15',60),x('mollets',4,'15',45),x('gainage',3,45,45)]);
add('s_hb4',{n:'Haut / Bas · 4 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2,3],d:4,min:70,w:12,
  desc:'Le grand classique pour prendre du muscle : deux séances pour le haut du corps et deux pour le bas, une lourde et une en volume.',days:[hb_h1,hb_b1,hb_h2,hb_b2]});
const push1=D('Poussée','Pectoraux, épaules, triceps',[x('dc',4,'6-8',150),x('dm_h',3,'8-10',120),x('dc_incline_h',3,'10',90),x('elev_lat',3,'15',45),x('ext_triceps_poulie',3,'12',60),x('dips',2,'max',90,'Le plus possible, proprement')]);
const pull1=D('Tirage','Dos, arrière des épaules, biceps',[x('traction',4,'6-10',120),x('rowing_bb',4,'8',120),x('rowing_poulie',3,'10',90),x('face_pull',3,'15',60),x('curl_bb',3,'10',60),x('curl_marteau',2,'12',60)]);
const legs1=D('Jambes','Cuisses, fessiers, mollets, abdos',[x('squat',4,'6-8',180),x('sdt_roumain',3,'8',120),x('presse',3,'12',90),x('leg_curl',3,'12',75),x('mollets',4,'15',45),x('releve_jambes',3,'12',60)]);
const push2=D('Poussée 2','Pectoraux, épaules, triceps (volume)',[x('dc_incline_h',4,'8-10',120),x('pec_machine',3,'10-12',90),x('dm_bb',3,'8',120),x('ecarte_poulie',3,'15',60),x('elev_lat',4,'15',45),x('ext_triceps_h',3,'12',60)]);
const pull2=D('Tirage 2','Dos, biceps (volume)',[x('sdt',3,'5',180),x('tirage_vertical',4,'10',90),x('rowing_h',3,'10',90,'10 par bras'),x('face_pull',3,'15',60),x('curl_h',3,'12',60),x('superman',3,'12',45)]);
const legs2=D('Jambes 2','Fessiers, arrière des cuisses (volume)',[x('presse',4,'10',120),x('hip_thrust',4,'10',90),x('fentes_h',3,'12',90,'12 par jambe'),x('leg_ext',3,'15',60),x('leg_curl',3,'15',60),x('mollets',4,'15',45)]);
add('s_ppl3',{n:'Poussée / Tirage / Jambes · 3 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2],d:3,min:75,w:12,
  desc:'Une séance pour les muscles qui poussent, une pour ceux qui tirent, une pour les jambes. Simple et efficace sur trois jours.',days:[push1,pull1,legs1]});
add('s_ppl6',{n:'Poussée / Tirage / Jambes · 6 séances',g:'muscle',pl:'salle',k:'muscu',lv:[3],d:6,min:75,w:12,
  desc:'Pour les confirmés : chaque muscle deux fois par semaine, une séance lourde et une séance en volume. Demande une bonne récupération (sommeil, alimentation).',days:[push1,pull1,legs1,push2,pull2,legs2]});
add('s_split5',{n:'Un groupe musculaire par jour · 5 séances',g:'muscle',pl:'salle',k:'muscu',lv:[3],d:5,min:70,w:12,
  desc:'Le split « bodybuilding » : beaucoup de séries pour un seul groupe musculaire à chaque séance.',
  days:[D('Pectoraux','Pectoraux',[x('dc',4,'6-8',150),x('dc_incline_h',4,'8-10',120),x('pec_machine',3,'10-12',90),x('ecarte_poulie',3,'15',60),x('dips',3,'max',90)]),
    D('Dos','Dos',[x('sdt',3,'5',180),x('traction',4,'6-10',120),x('rowing_bb',4,'8',120),x('tirage_vertical',3,'12',90),x('rowing_poulie',3,'12',90)]),
    D('Jambes','Cuisses, fessiers, mollets',[x('squat',4,'6-8',180),x('presse',4,'10-12',120),x('sdt_roumain',3,'10',120),x('leg_ext',3,'15',60),x('leg_curl',3,'12',60),x('mollets',5,'15',45)]),
    D('Épaules','Épaules et trapèzes',[x('dm_bb',4,'6-8',150),x('dm_h',3,'10',90),x('elev_lat',5,'15',45),x('face_pull',4,'15',60)]),
    D('Bras et abdos','Biceps, triceps, abdominaux',[x('curl_bb',4,'8-10',75),x('ext_triceps_poulie',4,'10-12',75),x('curl_marteau',3,'12',60),x('ext_triceps_h',3,'12',60),x('releve_jambes',3,'12',60),x('crunch',3,'20',45)])]});
add('s_hbppl5',{n:'Haut / Bas + Poussée / Tirage / Jambes · 5 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2,3],d:5,min:70,w:12,
  desc:'Deux séances lourdes (haut et bas) puis trois séances en volume : un excellent compromis entre force et volume.',days:[hb_h1,hb_b1,push2,pull2,legs2]});
add('s_express3',{n:'Salle express 30 minutes · 3 séances',g:'muscle',pl:'salle',k:'muscu',lv:[1,2],d:3,min:30,w:8,
  desc:'Peu de temps ? Des exercices enchaînés deux par deux (sans pause entre les deux) pour tout faire en 30 minutes.',
  days:[D('Séance A','Tout le corps en duos',[x('presse',3,'10',0,'Enchaîne avec le suivant'),x('pec_machine',3,'10',75),x('tirage_vertical',3,'10',0,'Enchaîne avec le suivant'),x('hip_thrust',3,'10',75),x('gainage',2,30,30)]),
    D('Séance B','Tout le corps en duos',[x('goblet_squat',3,'12',0,'Enchaîne avec le suivant'),x('dc_h',3,'10',75),x('rowing_poulie',3,'10',0,'Enchaîne avec le suivant'),x('elev_lat',3,'12',60),x('crunch',2,'15',30)]),
    D('Séance C','Tout le corps en duos',[x('fentes_h',3,'10',0,'10 par jambe, puis enchaîne'),x('dm_h',3,'10',75),x('leg_curl',3,'12',0,'Enchaîne avec le suivant'),x('curl_h',3,'12',60),x('gainage_lat',2,25,30,'Par côté')])]});

// ======================= SALLE : FORCE =======================
add('s_force3',{n:'Force 5 × 5 · 3 séances',g:'force',pl:'salle',k:'muscu',lv:[1,2],d:3,min:60,w:12,
  desc:'Le programme de force le plus connu : peu d\'exercices, 5 séries de 5, et un peu plus lourd à chaque séance. Alterne A et B.',
  days:[D('Séance A','Squat, développé couché, rowing',[x('squat',5,'5',180,'+2,5 kg à chaque séance réussie'),x('dc',5,'5',180,'+2,5 kg à chaque séance réussie'),x('rowing_bb',5,'5',150),x('gainage',3,30,45)]),
    D('Séance B','Squat, développé militaire, soulevé de terre',[x('squat',5,'5',180,'+2,5 kg à chaque séance réussie'),x('dm_bb',5,'5',180),x('sdt',1,'5',180,'Une seule série lourde, +5 kg à chaque séance'),x('releve_jambes',3,'10',60)])]});
add('s_force4',{n:'Force intermédiaire · 4 séances',g:'force',pl:'salle',k:'muscu',lv:[2],d:4,min:75,w:12,
  desc:'Une séance par grand mouvement (squat, développé couché, soulevé de terre, développé militaire), avec des séries lourdes de 3 à 5 répétitions et des exercices d\'assistance.',
  days:[D('Squat','Squat + assistance',[x('squat',5,'3-5',210,'Garde 1 à 2 répétitions en réserve'),x('presse',3,'8',120),x('leg_curl',3,'10',75),x('gainage',3,45,45)]),
    D('Développé couché','Développé couché + assistance',[x('dc',5,'3-5',210),x('dc_incline_h',3,'8',120),x('rowing_bb',4,'8',120),x('ext_triceps_poulie',3,'10',60)]),
    D('Soulevé de terre','Soulevé de terre + assistance',[x('sdt',5,'3',240),x('fentes_h',3,'8',120,'8 par jambe'),x('traction',4,'6-8',120),x('releve_jambes',3,'10',60)]),
    D('Développé militaire','Épaules + assistance',[x('dm_bb',5,'5',180),x('dips',3,'8',120),x('rowing_poulie',3,'10',90),x('face_pull',3,'15',60),x('curl_bb',3,'8',60)])]});
add('s_powerb4',{n:'Force + volume (powerbuilding) · 4 séances',g:'force',pl:'salle',k:'muscu',lv:[3],d:4,min:80,w:12,
  desc:'Pour les confirmés qui veulent être forts et musclés : deux séances lourdes, deux séances en volume.',
  days:[D('Haut lourd','Développé couché et rowing lourds',[x('dc',5,'3-5',210),x('rowing_bb',4,'5',180),x('dm_bb',3,'6',150),x('traction',3,'6-8',120),x('ext_triceps_poulie',3,'10',60)]),
    D('Bas lourd','Squat et soulevé de terre lourds',[x('squat',5,'3-5',240),x('sdt',3,'3',240),x('presse',3,'8',120),x('gainage',3,45,45)]),
    D('Haut volume','Pectoraux, dos, bras',[x('dc_incline_h',4,'10',90),x('tirage_vertical',4,'10-12',90),x('ecarte_poulie',3,'15',60),x('rowing_h',3,'12',75,'12 par bras'),x('elev_lat',4,'15',45),x('curl_bb',3,'12',60)]),
    D('Bas volume','Fessiers, cuisses',[x('hip_thrust',4,'10',90),x('fentes_h',3,'12',90,'12 par jambe'),x('leg_ext',3,'15',60),x('leg_curl',3,'15',60),x('mollets',4,'15',45),x('releve_jambes',3,'12',60)])]});
add('s_force3av',{n:'Force avancée · squat, banc, soulevé · 3 séances',g:'force',pl:'salle',k:'muscu',lv:[3],d:3,min:90,w:12,
  desc:'Les trois mouvements de la force athlétique à chaque séance, avec une séance lourde, une moyenne et une légère dans la semaine.',
  days:[D('Lourde','Charges lourdes',[x('squat',5,'3',240),x('dc',5,'3',240),x('sdt',3,'2',300),x('traction',3,'6',120)]),
    D('Moyenne','Charges moyennes (environ 80 %)',[x('squat',4,'5',180),x('dc',4,'5',180),x('sdt_roumain',3,'6',150),x('rowing_bb',3,'8',120)]),
    D('Légère','Vitesse et technique (environ 70 %)',[x('squat',5,'3',150,'Monte le plus vite possible'),x('dc',5,'3',150,'Monte le plus vite possible'),x('hip_thrust',3,'8',90),x('face_pull',3,'15',60),x('gainage',3,45,45)])]});

// ======================= SALLE : PERTE DE GRAS =======================
add('s_seche_deb3',{n:'Perte de gras débutant · circuits · 3 séances',g:'gras',pl:'salle',k:'mixte',lv:[1],d:3,min:45,w:8,
  desc:'Des circuits sur machines, sans pause entre les exercices, puis du vélo à allure modérée. On brûle des calories tout en gardant ses muscles.',
  days:[D('Circuit A','3 tours, 90 s de repos entre les tours',[x('goblet_squat',3,'12',0),x('pec_machine',3,'12',0),x('rowing_poulie',3,'12',0),x('fentes',3,'10',0,'10 par jambe'),x('mountain',3,30,90,'Fin du tour : 90 s de repos'),x('velo',1,'10',0,'Allure modérée : tu peux parler')],'Circuit : enchaîne les exercices sans pause, puis recommence (3 tours).'),
    D('Circuit B','3 tours, 90 s de repos entre les tours',[x('presse',3,'12',0),x('tirage_vertical',3,'12',0),x('dm_h',3,'12',0),x('pont_fessier',3,'15',0),x('gainage',3,30,90,'Fin du tour : 90 s de repos'),x('rameur',1,'10',0,'Allure modérée')],'Circuit : enchaîne les exercices sans pause, puis recommence (3 tours).')]});
add('s_seche_hb4',{n:'Perte de gras haut / bas + cardio · 4 séances',g:'gras',pl:'salle',k:'mixte',lv:[2],d:4,min:60,w:12,
  desc:'De la musculation pour garder (voire gagner) du muscle, suivie de 15 minutes de cardio pour accélérer la perte de gras.',
  days:[D('Haut + rameur','Haut du corps puis cardio',[x('dc',4,'8-10',90),x('rowing_bb',4,'8-10',90),x('dm_h',3,'10-12',75),x('tirage_vertical',3,'12',75),x('elev_lat',3,'15',45),x('rameur',1,'15',0,'Allure soutenue mais régulière')]),
    D('Bas + vélo','Bas du corps puis cardio',[x('squat',4,'8-10',120),x('sdt_roumain',3,'10',90),x('fentes_h',3,'12',75,'12 par jambe'),x('leg_curl',3,'12',60),x('velo',1,'15',0,'Allure soutenue mais régulière')]),
    D('Haut 2 + elliptique','Haut du corps puis cardio',[x('dc_incline_h',4,'10-12',75),x('traction',3,'max',90),x('pec_machine',3,'12',60),x('rowing_poulie',3,'12',60),x('curl_h',2,'12',45),x('ext_triceps_poulie',2,'12',45),x('elliptique',1,'15',0)]),
    D('Bas 2 + vélo','Bas du corps puis cardio',[x('presse',4,'12',90),x('hip_thrust',4,'12',75),x('leg_ext',3,'15',60),x('mollets',3,'15',45),x('releve_jambes',3,'12',45),x('velo',1,'15',0)])]});
add('s_seche_av5',{n:'Perte de gras avancée + fractionné · 5 séances',g:'gras',pl:'salle',k:'mixte',lv:[3],d:5,min:70,w:12,
  desc:'Poussée / tirage / jambes à intensité élevée, plus deux séances de fractionné courtes et intenses.',
  days:[push1,pull1,legs1,
    D('Fractionné vélo','Cardio intense',[x('velo',1,'5',0,'Échauffement facile'),x('velo',10,'0.5',60,'30 s à fond, puis 60 s très facile'),x('velo',1,'5',0,'Retour au calme'),x('gainage',3,45,30)]),
    D('Fractionné rameur','Cardio intense + abdos',[x('rameur',1,'5',0,'Échauffement facile'),x('rameur',8,'1',60,'1 min rapide, puis 1 min lente'),x('releve_jambes',3,'12',45),x('gainage_lat',2,30,30,'Par côté')])]});
add('s_recompo3',{n:'Perdre du gras et prendre du muscle · 3 séances',g:'gras',pl:'salle',k:'mixte',lv:[1,2],d:3,min:60,w:12,
  desc:'La « recomposition » : de la musculation sur tout le corps et un peu de cardio. Idéal si tu veux changer ta silhouette sans forcément perdre beaucoup de poids.',
  days:[D('Séance A','Tout le corps + cardio',[x('squat',3,'8-10',120),x('dc',3,'8-10',120),x('rowing_poulie',3,'10-12',90),x('hip_thrust',3,'10',90),x('gainage',3,40,45),x('velo',1,'10',0,'Allure modérée')]),
    D('Séance B','Tout le corps + cardio',[x('sdt_roumain',3,'8-10',120),x('dm_h',3,'10',90),x('tirage_vertical',3,'10-12',90),x('fentes_h',3,'10',90,'10 par jambe'),x('crunch',3,'15',45),x('rameur',1,'10',0,'Allure modérée')]),
    D('Séance C','Tout le corps + cardio',[x('presse',3,'12',90),x('dc_incline_h',3,'10',90),x('rowing_h',3,'10',75,'10 par bras'),x('leg_curl',3,'12',60),x('elev_lat',3,'15',45),x('elliptique',1,'15',0)])]});

// ======================= SALLE : FORME, FESSIERS, CARDIO =======================
add('s_forme2',{n:'Remise en forme sur machines · 2 séances',g:'forme',pl:'salle',k:'mixte',lv:[1],d:2,min:45,w:8,
  desc:'Pour reprendre le sport en douceur : des machines guidées (plus faciles et plus sûres) et un peu de cardio.',
  days:[D('Séance A','Machines + cardio',[x('velo',1,'8',0,'Échauffement facile'),x('presse',2,'12',90),x('pec_machine',2,'12',90),x('tirage_vertical',2,'12',90),x('leg_curl',2,'12',75),x('gainage',2,20,45),x('marche',1,'10',0,'Sur tapis, légère pente')]),
    D('Séance B','Machines + cardio',[x('elliptique',1,'8',0,'Échauffement facile'),x('leg_ext',2,'12',75),x('rowing_poulie',2,'12',90),x('dm_h',2,'10',90),x('pont_fessier',2,'15',60),x('crunch',2,'12',45),x('velo',1,'10',0)])]});
add('s_forme3',{n:'Forme et santé · musculation + cardio modéré · 3 séances',g:'forme',pl:'salle',k:'mixte',lv:[1,2],d:3,min:60,w:12,
  desc:'L\'équilibre parfait pour la santé : renforcer tout le corps et travailler le cœur, sans s\'épuiser.',
  days:[D('Séance A','Renforcement + vélo',[x('goblet_squat',3,'12',75),x('pec_machine',3,'12',75),x('rowing_poulie',3,'12',75),x('pont_fessier',3,'15',60),x('gainage',3,30,45),x('velo',1,'20',0,'Allure modérée')]),
    D('Séance B','Cardio + gainage',[x('elliptique',1,'15',0),x('rameur',1,'10',0),x('dead_bug',3,'10',45,'10 par côté'),x('bird_dog',3,'10',45,'10 par côté'),x('gainage_lat',2,30,30,'Par côté'),x('marche',1,'10',0,'Tapis incliné')]),
    D('Séance C','Renforcement + rameur',[x('presse',3,'12',90),x('dc_h',3,'10',75),x('tirage_vertical',3,'12',75),x('fentes',2,'10',60,'10 par jambe'),x('elev_lat',2,'12',45),x('rameur',1,'15',0)])]});
add('s_douce2',{n:'Reprise en douceur (seniors, longue pause) · 2 séances',g:'forme',pl:'salle',k:'mixte',lv:[1],d:2,min:40,w:8,
  desc:'Peu d\'impacts, des machines guidées, des charges légères : pour reprendre en toute sécurité après une longue pause ou avec l\'âge.',
  days:[D('Séance A','Tout le corps en douceur',[x('velo',1,'10',0,'Très progressif'),x('leg_ext',2,'12',75),x('pec_machine',2,'12',75),x('rowing_poulie',2,'12',75),x('pont_fessier',2,'12',60),x('bird_dog',2,'8',45,'8 par côté')]),
    D('Séance B','Tout le corps en douceur',[x('elliptique',1,'10',0),x('presse',2,'12',90),x('tirage_vertical',2,'12',75),x('dm_h',2,'10',75,'Assis, haltères légers'),x('mollets',2,'12',45),x('dead_bug',2,'8',45,'8 par côté')])]});
add('s_fess3',{n:'Fessiers et jambes · 3 séances',g:'fessiers',pl:'salle',k:'muscu',lv:[1,2],d:3,min:60,w:12,
  desc:'Priorité aux fessiers et aux cuisses, avec un peu de haut du corps pour rester équilibré.',
  days:[D('Fessiers lourds','Fessiers et arrière des cuisses',[x('hip_thrust',4,'8-10',120),x('sdt_roumain',3,'10',120),x('fentes_bulgares',3,'10',90,'10 par jambe'),x('leg_curl',3,'12',60),x('gainage',3,40,45)]),
    D('Cuisses et haut','Cuisses + haut du corps',[x('squat',4,'8-10',150),x('presse',3,'12',90),x('tirage_vertical',3,'12',75),x('dm_h',3,'10',75),x('leg_ext',3,'15',60)]),
    D('Fessiers volume','Fessiers en volume',[x('hip_thrust',3,'15',75),x('step_up',3,'12',75,'12 par jambe'),x('fentes_h',3,'12',75,'12 par jambe'),x('pont_1j',3,'12',45,'12 par jambe'),x('mollets',3,'15',45)])]});
add('s_fess4',{n:'Fessiers et jambes + haut du corps · 4 séances',g:'fessiers',pl:'salle',k:'muscu',lv:[2,3],d:4,min:65,w:12,
  desc:'Deux séances bas du corps orientées fessiers, deux séances haut du corps pour une silhouette harmonieuse.',
  days:[D('Fessiers','Fessiers lourds',[x('hip_thrust',4,'8',120),x('sdt_roumain',4,'8',120),x('fentes_bulgares',3,'10',90,'10 par jambe'),x('leg_curl',3,'12',60)]),
    D('Haut A','Dos, épaules, bras',[x('tirage_vertical',4,'10',90),x('dm_h',3,'10',90),x('rowing_poulie',3,'12',75),x('elev_lat',3,'15',45),x('ext_triceps_poulie',3,'12',45)]),
    D('Cuisses','Cuisses et fessiers',[x('squat',4,'8',150),x('presse',3,'12',90),x('step_up',3,'10',75,'10 par jambe'),x('leg_ext',3,'15',60),x('mollets',3,'15',45)]),
    D('Haut B + abdos','Pectoraux, dos, abdos',[x('dc_h',3,'10',90),x('rowing_h',3,'10',75,'10 par bras'),x('face_pull',3,'15',60),x('curl_h',3,'12',45),x('releve_jambes',3,'12',45),x('gainage',3,45,45)])]});
add('s_cardio3',{n:'Cardio modéré en salle · 3 séances',g:'cardio',pl:'salle',k:'cardio',lv:[1,2],d:3,min:45,w:8,
  desc:'Améliorer l\'endurance et le souffle sur les machines de cardio, à une allure où l\'on peut encore parler.',
  days:[D('Vélo + rameur','Endurance',[x('velo',1,'20',0,'Allure modérée'),x('rameur',1,'15',0,'Allure modérée'),x('gainage',2,30,30)]),
    D('Elliptique + tapis','Endurance douce',[x('elliptique',1,'20',0),x('marche',1,'15',0,'Tapis incliné à 5-8 %'),x('dead_bug',2,'10',30)]),
    D('Mixte','Endurance variée',[x('rameur',1,'10',0),x('velo',1,'15',0),x('elliptique',1,'10',0),x('gainage_lat',2,20,30,'Par côté')])]});
add('s_cardio4',{n:'Cardio et gainage · 4 séances',g:'cardio',pl:'salle',k:'cardio',lv:[1,2],d:4,min:45,w:10,
  desc:'Quatre séances de cardio dont une de fractionné léger, avec du gainage pour un ventre solide et un dos protégé.',
  days:[D('Endurance vélo','Endurance',[x('velo',1,'30',0,'Allure modérée'),x('gainage',3,30,30)]),
    D('Rameur + gainage','Endurance',[x('rameur',1,'20',0),x('dead_bug',3,'10',30),x('gainage_lat',2,30,30,'Par côté')]),
    D('Fractionné doux','Intervalles',[x('elliptique',1,'5',0,'Échauffement'),x('elliptique',6,'1',60,'1 min rapide, 1 min lente'),x('marche',1,'10',0,'Tapis incliné'),x('bird_dog',2,'10',30)]),
    D('Longue','Endurance longue',[x('marche',1,'15',0,'Tapis incliné'),x('velo',1,'20',0),x('gainage',2,45,30)])]});
add('s_hybride5',{n:'Musculation 3 jours + cardio 2 jours · 5 séances',g:'forme',pl:'salle',k:'mixte',lv:[2],d:5,min:60,w:12,
  desc:'Être fort et endurant : trois séances de musculation sur tout le corps et deux séances de cardio.',
  days:[fbA,D('Cardio 1','Endurance',[x('velo',1,'30',0,'Allure modérée'),x('gainage',3,40,30)]),fbB,D('Cardio 2','Intervalles',[x('rameur',1,'5',0),x('rameur',8,'1',60,'1 min rapide, 1 min lente'),x('marche',1,'10',0)]),fbC]});

// ======================= MAISON AVEC HALTÈRES =======================
const hA=D('Séance A','Tout le corps',[x('goblet_squat',3,'12',75),x('dc_h',3,'10',75,'Sur un banc ou au sol'),x('rowing_h',3,'10',75,'10 par bras'),x('sdt_roumain_h',3,'12',75),x('elev_lat',2,'12',45),x('gainage',3,30,45)]);
const hB=D('Séance B','Tout le corps',[x('fentes_h',3,'10',75,'10 par jambe'),x('dm_h',3,'10',75),x('pompes',3,'max',75,'Sur les genoux si besoin'),x('pont_1j',3,'12',45,'12 par jambe'),x('curl_h',2,'12',45),x('crunch',3,'15',45)]);
const hC=D('Séance C','Tout le corps',[x('step_up',3,'10',75,'10 par jambe, haltères en main si possible'),x('dc_incline_h',3,'10',75,'Dossier de canapé ou banc incliné'),x('traction_aust',3,'max',75),x('goblet_squat',3,'15',60),x('ext_triceps_h',2,'12',45),x('gainage_lat',2,30,30,'Par côté')]);
add('h_fb2',{n:'Haltères à la maison · débutant · 2 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[1],d:2,min:45,w:8,
  desc:'Une paire d\'haltères suffit pour travailler tout le corps deux fois par semaine.',days:[hA,hB]});
add('h_fb3',{n:'Haltères à la maison · 3 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[1,2],d:3,min:50,w:10,
  desc:'Trois séances complètes et différentes avec des haltères : l\'équivalent de la salle à la maison.',days:[hA,hB,hC]});
add('h_hb4',{n:'Haltères haut / bas · 4 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[2,3],d:4,min:55,w:12,
  desc:'Plus de volume pour continuer à progresser à la maison : deux séances haut du corps, deux séances bas du corps.',
  days:[D('Haut A','Pectoraux, dos, épaules',[x('dc_h',4,'8-12',90),x('rowing_h',4,'10',75,'10 par bras'),x('dm_h',3,'10',75),x('pompes',3,'max',75),x('curl_h',3,'12',45),x('ext_triceps_h',3,'12',45)]),
    D('Bas A','Cuisses, fessiers',[x('goblet_squat',4,'12',90),x('sdt_roumain_h',4,'10',90),x('fentes_bulgares',3,'10',75,'Haltères en main, 10 par jambe'),x('mollets',4,'15',45),x('gainage',3,45,45)]),
    D('Haut B','Épaules, dos, bras',[x('dc_incline_h',4,'10',90),x('traction_aust',4,'max',75),x('elev_lat',4,'15',45),x('curl_marteau',3,'12',45),x('dips_banc',3,'12',60)]),
    D('Bas B','Fessiers, arrière des cuisses',[x('hip_thrust',4,'12',75,'Haltère posé sur les hanches'),x('step_up',3,'10',75,'10 par jambe'),x('fentes_h',3,'12',75,'12 par jambe'),x('pont_1j',3,'12',45),x('releve_jambes',3,'12',45)])]});
add('h_ppl3',{n:'Haltères poussée / tirage / jambes · 3 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[2],d:3,min:55,w:12,
  desc:'Une séance pour pousser, une pour tirer, une pour les jambes, avec seulement des haltères.',
  days:[D('Poussée','Pectoraux, épaules, triceps',[x('dc_h',4,'8-12',90),x('dm_h',4,'10',75),x('dc_incline_h',3,'10',75),x('elev_lat',3,'15',45),x('ext_triceps_h',3,'12',45),x('pompes',2,'max',60)]),
    D('Tirage','Dos, biceps',[x('rowing_h',4,'10',75,'10 par bras'),x('traction_aust',4,'max',75),x('sdt_roumain_h',3,'10',90),x('superman',3,'12',45),x('curl_h',3,'12',45),x('curl_marteau',2,'12',45)]),
    D('Jambes','Cuisses, fessiers, abdos',[x('goblet_squat',4,'12',90),x('fentes_bulgares',3,'10',75,'10 par jambe'),x('hip_thrust',3,'12',75),x('mollets',4,'15',45),x('releve_jambes',3,'12',45)])]});
add('h_seche3',{n:'Perte de gras haltères · circuits · 3 séances',g:'gras',pl:'halteres',k:'mixte',lv:[1,2],d:3,min:40,w:8,
  desc:'Des circuits rapides avec haltères : on enchaîne, on transpire, on garde ses muscles.',
  days:[D('Circuit A','3 à 4 tours, 90 s entre les tours',[x('goblet_squat',4,'15',0),x('pompes',4,'max',0),x('rowing_h',4,'12',0,'12 par bras'),x('jumping_jacks',4,30,0),x('gainage',4,30,90,'Fin du tour : 90 s de repos')],'Circuit : enchaîne les exercices sans pause, puis recommence.'),
    D('Circuit B','3 à 4 tours, 90 s entre les tours',[x('fentes_h',4,'10',0,'10 par jambe'),x('dm_h',4,'12',0),x('sdt_roumain_h',4,'12',0),x('mountain',4,30,0),x('crunch',4,'15',90,'Fin du tour : 90 s de repos')],'Circuit : enchaîne les exercices sans pause, puis recommence.'),
    D('Circuit C','3 à 4 tours, 90 s entre les tours',[x('step_up',4,'12',0,'12 par jambe'),x('dc_h',4,'12',0),x('pont_fessier',4,'15',0),x('montees_genoux',4,30,0),x('gainage_lat',4,20,90,'Par côté, puis 90 s de repos')],'Circuit : enchaîne les exercices sans pause, puis recommence.')]});
add('h_seche4',{n:'Perte de gras haltères + cardio · 4 séances',g:'gras',pl:'halteres',k:'mixte',lv:[2],d:4,min:50,w:12,
  desc:'Deux séances de musculation avec haltères, deux séances de cardio (dehors ou sur place).',
  days:[D('Haltères A','Tout le corps',[x('goblet_squat',4,'12',75),x('dc_h',4,'10',75),x('rowing_h',4,'10',60,'10 par bras'),x('fentes_h',3,'10',60,'10 par jambe'),x('gainage',3,40,30)]),
    D('Cardio 1','Endurance',[x('marche',1,'10',0,'Échauffement'),x('course',1,'20',0,'Allure facile (ou vélo / marche rapide)'),x('marche',1,'5',0)]),
    D('Haltères B','Tout le corps',[x('sdt_roumain_h',4,'12',75),x('dm_h',3,'10',75),x('traction_aust',3,'max',60),x('hip_thrust',3,'12',60),x('crunch',3,'15',30)]),
    D('Cardio 2','Fractionné',[x('marche',1,'5',0),x('course',8,'0.5',60,'30 s rapide, 60 s en marchant'),x('burpees',3,'8',60),x('marche',1,'5',0)])]});
add('h_force4',{n:'Force et muscle avec haltères · 4 séances',g:'force',pl:'halteres',k:'muscu',lv:[2,3],d:4,min:60,w:12,
  desc:'Des haltères lourds, des répétitions lentes et contrôlées : la force sans salle. (Idéal avec des haltères réglables.)',
  days:[D('Haut lourd','Pectoraux, dos',[x('dc_h',5,'6-8',150,'Descente en 3 secondes'),x('rowing_h',5,'6-8',120,'Par bras'),x('dm_h',4,'6-8',120),x('curl_h',3,'8',60)]),
    D('Bas lourd','Cuisses, fessiers',[x('goblet_squat',5,'8',150,'Descente en 3 secondes'),x('fentes_bulgares',4,'6-8',120,'Haltères lourds, par jambe'),x('sdt_roumain_h',4,'8',120),x('gainage',3,60,45)]),
    D('Haut volume','Épaules, bras',[x('dc_incline_h',4,'10-12',75),x('traction_aust',4,'max',75),x('elev_lat',4,'15',45),x('ext_triceps_h',3,'12',45),x('curl_marteau',3,'12',45)]),
    D('Bas volume','Fessiers, mollets',[x('hip_thrust',4,'15',75),x('step_up',3,'12',75,'Par jambe'),x('pont_1j',3,'15',45),x('mollets',4,'20',45),x('releve_jambes',3,'15',45)])]});
add('h_fess3',{n:'Fessiers et jambes avec haltères · 3 séances',g:'fessiers',pl:'halteres',k:'muscu',lv:[1,2],d:3,min:45,w:10,
  desc:'Des fessiers plus forts et plus fermes à la maison, avec une paire d\'haltères.',
  days:[D('Séance A','Fessiers',[x('hip_thrust',4,'12',75,'Haltère sur les hanches, dos sur le canapé'),x('sdt_roumain_h',3,'12',75),x('fentes_bulgares',3,'10',75,'10 par jambe'),x('pont_1j',3,'12',45),x('gainage',3,30,30)]),
    D('Séance B','Cuisses + haut du corps',[x('goblet_squat',4,'12',75),x('step_up',3,'10',60,'10 par jambe'),x('rowing_h',3,'12',60),x('dm_h',3,'10',60),x('mollets',3,'15',45)]),
    D('Séance C','Fessiers volume',[x('pont_fessier',3,'20',45),x('fentes_h',3,'12',60,'12 par jambe'),x('hip_thrust',3,'15',60),x('chaise',3,40,45),x('releve_jambes',3,'12',45)])]});
add('h_forme3',{n:'Forme avec haltères + marche · 3 séances',g:'forme',pl:'halteres',k:'mixte',lv:[1],d:3,min:45,w:8,
  desc:'Du renforcement simple avec des haltères légers et de la marche rapide pour le cœur.',
  days:[D('Renfo A','Tout le corps',[x('goblet_squat',2,'12',60),x('dc_h',2,'12',60),x('rowing_h',2,'12',60,'Par bras'),x('pont_fessier',2,'15',45),x('gainage',2,20,30),x('marche',1,'15',0)]),
    D('Marche','Cardio doux',[x('marche',1,'35',0,'Marche rapide, d\'un bon pas')]),
    D('Renfo B','Tout le corps',[x('fentes',2,'8',60,'8 par jambe'),x('dm_h',2,'10',60),x('curl_h',2,'12',45),x('bird_dog',2,'8',30),x('marche',1,'15',0)])]});
add('h_express4',{n:'Haltères express 25 minutes · 4 séances',g:'gras',pl:'halteres',k:'mixte',lv:[1,2],d:4,min:25,w:8,
  desc:'Quatre séances courtes et intenses : parfait pour un emploi du temps chargé.',
  days:[D('Jambes express','Circuit 3 tours',[x('goblet_squat',3,'15',0),x('fentes_h',3,'10',0,'Par jambe'),x('pont_fessier',3,'15',0),x('jumping_jacks',3,30,60,'Fin du tour')],'Circuit : enchaîne sans pause, 60 s de repos entre les tours.'),
    D('Haut express','Circuit 3 tours',[x('dc_h',3,'12',0),x('rowing_h',3,'12',0,'Par bras'),x('dm_h',3,'10',0),x('mountain',3,30,60,'Fin du tour')],'Circuit : enchaîne sans pause, 60 s de repos entre les tours.'),
    D('Corps entier','Circuit 3 tours',[x('sdt_roumain_h',3,'12',0),x('pompes',3,'max',0),x('step_up',3,'10',0,'Par jambe'),x('burpees',3,'8',60,'Fin du tour')],'Circuit : enchaîne sans pause, 60 s de repos entre les tours.'),
    D('Abdos et bras','Circuit 3 tours',[x('curl_h',3,'12',0),x('ext_triceps_h',3,'12',0),x('crunch',3,'15',0),x('gainage',3,30,60,'Fin du tour')],'Circuit : enchaîne sans pause, 60 s de repos entre les tours.')]});

// ======================= MAISON SANS MATÉRIEL (POIDS DU CORPS) =======================
add('p_deb2',{n:'Poids du corps débutant · 2 séances',g:'forme',pl:'pdc',k:'muscu',lv:[1],d:2,min:30,w:8,
  desc:'Zéro matériel, zéro excuse : deux séances simples pour reprendre et renforcer tout le corps.',
  days:[D('Séance A','Tout le corps',[x('squat_pdc',3,'12',60),x('pompes_inclinees',3,'10',60),x('pont_fessier',3,'15',45),x('superman',3,'10',45),x('gainage',3,20,45)]),
    D('Séance B','Tout le corps',[x('fentes',3,'8',60,'8 par jambe'),x('pompes_genoux',3,'8',60),x('chaise',3,30,45),x('bird_dog',3,'8',45,'8 par côté'),x('crunch',3,'12',45)])]});
add('p_deb3',{n:'Poids du corps débutant · 3 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[1],d:3,min:35,w:8,
  desc:'Trois séances par semaine pour se muscler à la maison, avec des versions faciles des exercices qui deviennent plus dures au fil des semaines.',
  days:[D('Séance A','Tout le corps',[x('squat_pdc',3,'15',60),x('pompes_genoux',3,'10',60),x('traction_aust',3,'8',60),x('pont_fessier',3,'15',45),x('gainage',3,30,45)]),
    D('Séance B','Tout le corps',[x('fentes',3,'10',60,'10 par jambe'),x('pompes_inclinees',3,'12',60),x('superman',3,'12',45),x('mollets_pdc',3,'15',45),x('dead_bug',3,'8',45,'Par côté')]),
    D('Séance C','Tout le corps',[x('step_up',3,'10',60,'10 par jambe, sur une marche'),x('pompes_genoux',3,'12',60),x('dips_banc',3,'8',60),x('chaise',3,30,45),x('crunch',3,'15',45)])]});
add('p_int3',{n:'Poids du corps intermédiaire · 3 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[2],d:3,min:45,w:10,
  desc:'Des exercices plus exigeants (fentes bulgares, pompes, pont sur une jambe) et des répétitions lentes pour continuer à progresser sans matériel.',
  days:[D('Séance A','Tout le corps',[x('fentes_bulgares',4,'10',75,'10 par jambe, chaise derrière toi'),x('pompes',4,'max',75),x('traction',4,'max',90,'Si tu as une barre, sinon rowing inversé'),x('pont_1j',3,'12',45,'Par jambe'),x('gainage',3,45,45)]),
    D('Séance B','Tout le corps',[x('squat_pdc',4,'20',60,'Descente en 3 secondes'),x('pompes_pike',4,'8',75),x('traction_aust',4,'max',75),x('fentes',3,'12',60,'Par jambe'),x('releve_jambes',3,'12',45)]),
    D('Séance C','Tout le corps',[x('step_up',4,'12',60,'Par jambe'),x('dips_banc',4,'12',60),x('pompes',3,'max',75),x('superman',3,'15',45),x('gainage_lat',3,30,30,'Par côté')])]});
add('p_hb4',{n:'Poids du corps haut / bas · 4 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[2,3],d:4,min:45,w:12,
  desc:'Quatre séances ciblées pour se muscler au poids du corps. Une barre de traction est un plus (sinon on la remplace).',
  days:[D('Haut A','Pectoraux, dos, épaules',[x('pompes',5,'max',75),x('traction',5,'max',90),x('pompes_pike',4,'8-10',75),x('dips_banc',3,'12-15',60),x('gainage',3,45,45)]),
    D('Bas A','Cuisses, fessiers',[x('fentes_bulgares',4,'12',75,'Par jambe'),x('squat_pdc',4,'20',60),x('pont_1j',4,'12',45,'Par jambe'),x('mollets_pdc',4,'20',45)]),
    D('Haut B','Dos, bras, abdos',[x('traction_aust',4,'max',75),x('pompes_inclinees',4,'15',60),x('pompes_pike',3,'max',75),x('releve_jambes',3,'12',45),x('superman',3,'15',45)]),
    D('Bas B','Cardio jambes',[x('squat_saute',4,'12',75),x('fentes',4,'12',60,'Par jambe'),x('chaise',3,45,45),x('pont_fessier',3,'20',45),x('dead_bug',3,'10',30)])]});
add('p_av5',{n:'Street workout avancé · 5 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[3],d:5,min:50,w:12,
  desc:'Pour les confirmés au poids du corps : beaucoup de volume, des variantes difficiles. Une barre de traction est fortement conseillée.',
  days:[D('Tirage','Dos, biceps',[x('traction',6,'max',120),x('traction_aust',4,'max',75),x('superman',3,'15',45),x('releve_jambes',4,'15',45)]),
    D('Poussée','Pectoraux, épaules, triceps',[x('pompes',6,'max',75),x('pompes_pike',4,'max',90),x('dips_banc',4,'15',60),x('gainage',3,60,45)]),
    D('Jambes','Cuisses, fessiers',[x('fentes_bulgares',5,'12',75,'Par jambe'),x('squat_saute',4,'15',75),x('pont_1j',4,'15',45),x('mollets_pdc',4,'25',45)]),
    D('Haut volume','Tout le haut du corps',[x('traction',4,'max',90),x('pompes',4,'max',75),x('traction_aust',3,'max',60),x('pompes_inclinees',3,'max',60),x('gainage_lat',3,40,30,'Par côté')]),
    D('Conditionnement','Cardio et abdos',[x('burpees',5,'12',60),x('mountain',5,40,40),x('squat_saute',4,'15',60),x('releve_jambes',3,'15',45),x('dead_bug',3,'12',30)])]});
add('p_force4',{n:'Force au poids du corps · 4 séances',g:'force',pl:'pdc',k:'muscu',lv:[2,3],d:4,min:45,w:12,
  desc:'Pour devenir fort sans matériel : variantes difficiles, peu de répétitions, mouvements très lents et contrôlés.',
  days:[D('Poussée lourde','Pectoraux, épaules',[x('pompes',5,'5',120,'Descente en 5 secondes'),x('pompes_pike',5,'5',120,'Pieds surélevés si possible'),x('dips_banc',3,'8',90,'Descente en 3 secondes'),x('gainage',3,60,60)]),
    D('Jambes lourdes','Cuisses, fessiers',[x('fentes_bulgares',5,'6',120,'Descente en 4 secondes, par jambe'),x('pont_1j',4,'8',75,'Pause 3 s en haut'),x('chaise',3,60,60),x('mollets_pdc',4,'12',45,'Sur une jambe')]),
    D('Tirage lourd','Dos, biceps',[x('traction',5,'3-5',150,'Descente en 5 secondes'),x('traction_aust',4,'6',90,'Pieds surélevés'),x('superman',3,'10',60,'Pause 3 s en haut'),x('releve_jambes',3,'10',60)]),
    D('Mixte','Tout le corps',[x('squat_pdc',4,'10',75,'Descente en 5 secondes'),x('pompes',4,'8',90,'Pause 2 s en bas'),x('traction_aust',4,'8',75),x('gainage_lat',3,45,45,'Par côté')])]});
add('p_hiit3',{n:'Brûle-graisse au poids du corps (HIIT) · 3 séances',g:'gras',pl:'pdc',k:'hiit',lv:[1,2],d:3,min:30,w:8,
  desc:'Des efforts courts et intenses entrecoupés de repos (40 s d\'effort, 20 s de repos). Très efficace pour brûler des calories en peu de temps.',
  days:[D('HIIT A','4 tours',[x('jumping_jacks',4,40,20),x('squat_pdc',4,40,20),x('mountain',4,40,20),x('pompes_genoux',4,40,20),x('montees_genoux',4,40,60,'Fin du tour : 1 min de repos')],'40 s d\'effort, 20 s de repos, enchaîne les 5 exercices puis recommence.'),
    D('HIIT B','4 tours',[x('burpees',4,40,20),x('fentes',4,40,20),x('gainage',4,40,20),x('squat_saute',4,40,20),x('corde',4,40,60,'Fin du tour : 1 min de repos')],'40 s d\'effort, 20 s de repos, enchaîne les 5 exercices puis recommence.'),
    D('HIIT C','4 tours',[x('montees_genoux',4,40,20),x('pont_fessier',4,40,20),x('mountain',4,40,20),x('chaise',4,40,20),x('jumping_jacks',4,40,60,'Fin du tour : 1 min de repos')],'40 s d\'effort, 20 s de repos, enchaîne les 5 exercices puis recommence.')]});
add('p_seche5',{n:'Perte de gras au poids du corps · 5 séances',g:'gras',pl:'pdc',k:'hiit',lv:[2,3],d:5,min:40,w:10,
  desc:'Alternance de renforcement et de cardio intense, cinq jours par semaine, sans matériel.',
  days:[D('Renfo haut','Haut du corps',[x('pompes',4,'max',60),x('traction_aust',4,'max',60),x('pompes_pike',3,'8',60),x('dips_banc',3,'12',45),x('gainage',3,45,30)]),
    D('HIIT 1','Cardio intense',[x('burpees',5,30,30),x('mountain',5,30,30),x('squat_saute',5,30,30),x('jumping_jacks',5,30,60)],'30 s d\'effort, 30 s de repos, 5 tours.'),
    D('Renfo bas','Bas du corps',[x('fentes_bulgares',4,'12',60,'Par jambe'),x('squat_pdc',4,'20',45),x('pont_1j',3,'15',45),x('chaise',3,45,45)]),
    D('Cardio long','Endurance',[x('marche',1,'10',0,'Échauffement'),x('course',1,'25',0,'Allure facile (ou vélo / marche rapide)'),x('dead_bug',3,'10',30)]),
    D('HIIT 2','Cardio intense + abdos',[x('montees_genoux',5,30,30),x('burpees',5,30,30),x('releve_jambes',3,'15',45),x('gainage_lat',3,30,30,'Par côté')],'30 s d\'effort, 30 s de repos.')]});
add('p_fess3',{n:'Fessiers au poids du corps · 3 séances',g:'fessiers',pl:'pdc',k:'muscu',lv:[1,2],d:3,min:35,w:10,
  desc:'Galber et renforcer les fessiers et les cuisses sans aucun matériel.',
  days:[D('Séance A','Fessiers',[x('pont_fessier',4,'20',45),x('fentes',3,'12',60,'Par jambe'),x('pont_1j',3,'12',45,'Par jambe'),x('chaise',3,40,45),x('gainage',3,30,30)]),
    D('Séance B','Cuisses et fessiers',[x('squat_pdc',4,'20',60),x('fentes_bulgares',3,'10',60,'Par jambe'),x('step_up',3,'12',60,'Par jambe'),x('mollets_pdc',3,'20',45),x('dead_bug',3,'10',30)]),
    D('Séance C','Fessiers + haut du corps',[x('pont_1j',4,'15',45),x('squat_saute',3,'12',60),x('pompes_genoux',3,'10',60),x('superman',3,'12',45),x('releve_jambes',3,'12',45)])]});
add('p_dos3',{n:'Dos en forme · mobilité et gainage · 3 séances',g:'dos',pl:'pdc',k:'mobilite',lv:[1,2],d:3,min:25,w:8,
  desc:'Des exercices doux pour soulager et protéger le dos : mobilité de la colonne, gainage profond, fessiers. Idéal si tu as mal au dos (après avis médical).',
  days:[D('Séance A','Mobilité + gainage',[x('chat_vache',2,'10',30),x('bird_dog',3,'8',45,'Par côté'),x('dead_bug',3,'8',45,'Par côté'),x('pont_fessier',3,'12',45),x('marche',1,'10',0,'Pour finir')]),
    D('Séance B','Gainage + fessiers',[x('chat_vache',2,'10',30),x('gainage',3,20,45,'Sur les genoux si besoin'),x('gainage_lat',2,20,45,'Par côté'),x('superman',3,'8',45),x('pont_fessier',3,'15',45)]),
    D('Séance C','Mobilité + marche',[x('chat_vache',2,'10',30),x('bird_dog',2,'10',30),x('dead_bug',2,'10',30),x('marche',1,'20',0,'Marche rapide')])]});
add('p_express4',{n:'Express 20 minutes · 4 séances',g:'forme',pl:'pdc',k:'hiit',lv:[1,2],d:4,min:20,w:8,
  desc:'Quatre mini-séances de 20 minutes à faire n\'importe où.',
  days:[D('Express jambes','3 tours',[x('squat_pdc',3,'15',0),x('fentes',3,'10',0,'Par jambe'),x('pont_fessier',3,'15',0),x('jumping_jacks',3,30,60,'Fin du tour')],'Enchaîne sans pause, 1 min de repos entre les tours.'),
    D('Express haut','3 tours',[x('pompes_genoux',3,'10',0),x('traction_aust',3,'8',0),x('dips_banc',3,'10',0),x('gainage',3,30,60,'Fin du tour')],'Enchaîne sans pause, 1 min de repos entre les tours.'),
    D('Express cardio','3 tours',[x('montees_genoux',3,30,15),x('mountain',3,30,15),x('jumping_jacks',3,30,15),x('burpees',3,'6',60,'Fin du tour')],'Enchaîne, 1 min de repos entre les tours.'),
    D('Express abdos','3 tours',[x('crunch',3,'15',0),x('dead_bug',3,'10',0),x('gainage_lat',3,20,0,'Par côté'),x('gainage',3,30,60,'Fin du tour')],'Enchaîne sans pause, 1 min de repos entre les tours.')]});
add('p_senior3',{n:'Seniors actifs · équilibre et force · 3 séances',g:'forme',pl:'pdc',k:'mixte',lv:[1],d:3,min:30,w:8,
  desc:'Sans sauts ni chocs : renforcer les jambes, l\'équilibre et le dos pour rester autonome et en forme.',
  days:[D('Séance A','Jambes et équilibre',[x('marche',1,'5',0,'Échauffement'),x('squat_pdc',2,'10',60,'Avec une chaise derrière toi'),x('mollets_pdc',2,'12',45,'En te tenant au mur'),x('pont_fessier',2,'10',45),x('bird_dog',2,'6',45,'Par côté')]),
    D('Séance B','Haut du corps et dos',[x('marche',1,'5',0),x('pompes_inclinees',2,'8',60,'Mains sur une table'),x('chat_vache',2,'8',30),x('superman',2,'8',45),x('dead_bug',2,'6',45)]),
    D('Séance C','Marche active',[x('marche',1,'30',0,'D\'un bon pas'),x('step_up',2,'8',60,'Sur une marche, en te tenant'),x('chaise',2,20,45)])]});

// ======================= CARDIO / DEHORS =======================
// Courir 5 km : la séance change chaque semaine (sets × minutes de course, repos = marche en secondes).
const C5=[[8,1,90],[6,2,120],[5,3,90],[4,5,150],[3,8,180],[2,10,180],[1,20,0],[1,25,0],[1,30,0]];
add('c_5k',{n:'Courir 5 km en 9 semaines (débutant)',g:'cardio',pl:'ext',k:'cardio',lv:[1],d:3,min:35,w:9,
  desc:'Tu n\'as jamais couru ? Alternance course / marche qui augmente chaque semaine, pour courir 30 minutes sans t\'arrêter à la fin.',
  wk:w=>{const [s,m,r]=C5[Math.min(w,9)-1];const run=x('course',s,m,r,s>1?`${s} fois ${m} min de course, ${r>=60?Math.round(r/60*10)/10+' min':r+' s'} de marche entre deux`.replace('.',','):`${m} min de course sans t'arrêter, allure très facile`);
    const d=n=>D(n,'Course / marche',[x('marche',1,'5',0,'Échauffement en marchant'),run,x('marche',1,'5',0,'Retour au calme')]);return [d('Séance 1'),d('Séance 2'),d('Séance 3')]},days:[]});
add('c_10k',{n:'Courir 10 km · 4 séances',g:'cardio',pl:'ext',k:'cardio',lv:[2,3],d:4,min:50,w:10,
  desc:'Tu cours déjà 30 minutes ? Footing, fractionné, sortie longue et renforcement pour finir un 10 km.',
  days:[D('Footing','Endurance facile',[x('course',1,'35',0,'Allure facile : tu peux parler'),x('gainage',3,40,30)]),
    D('Fractionné','Vitesse',[x('course',1,'15',0,'Échauffement facile'),x('course',6,'2',90,'2 min rapides, 1 min 30 en trottinant'),x('course',1,'10',0,'Retour au calme')]),
    D('Renfo coureur','Renforcement',[x('fentes',3,'12',45,'Par jambe'),x('pont_1j',3,'12',45),x('mollets_pdc',3,'20',30),x('gainage_lat',3,30,30,'Par côté'),x('course',1,'20',0,'Footing facile')]),
    D('Sortie longue','Endurance longue',[x('course',1,'50',0,'Très facile, le plus important est la durée')])]});
add('c_marche3',{n:'Marche active pour perdre du poids · 3 séances',g:'gras',pl:'ext',k:'cardio',lv:[1],d:3,min:45,w:8,
  desc:'La marche rapide est un des meilleurs moyens de perdre du gras sans se blesser. Les séances s\'allongent chaque semaine.',
  days:[D('Marche 1','Marche rapide',[x('marche',1,'40',0,'D\'un bon pas, avec des montées si possible')]),
    D('Marche + renfo','Marche + renforcement',[x('marche',1,'30',0),x('squat_pdc',2,'12',45),x('pont_fessier',2,'15',45),x('gainage',2,20,30)]),
    D('Marche longue','Endurance',[x('marche',1,'50',0,'Allure régulière')])]});
add('c_marche5',{n:'Bouger tous les jours · marche · 5 séances',g:'forme',pl:'ext',k:'cardio',lv:[1],d:5,min:30,w:8,
  desc:'Pour les personnes peu actives : 30 minutes de marche cinq jours par semaine, la recommandation santé de base.',
  days:[D('Lundi','Marche',[x('marche',1,'30',0)]),D('Mardi','Marche + équilibre',[x('marche',1,'25',0),x('mollets_pdc',2,'12',30),x('bird_dog',2,'6',30)]),
    D('Jeudi','Marche',[x('marche',1,'30',0,'Avec des côtes si possible')]),D('Vendredi','Marche + renfo',[x('marche',1,'25',0),x('squat_pdc',2,'10',45),x('pont_fessier',2,'12',45)]),D('Week-end','Grande marche',[x('marche',1,'45',0,'Balade d\'un bon pas')])]});
add('c_velo3',{n:'Vélo endurance · 3 séances',g:'cardio',pl:'ext',k:'cardio',lv:[1,2],d:3,min:50,w:10,
  desc:'Vélo dehors ou vélo d\'appartement : sans choc pour les articulations, parfait si tu as mal aux genoux en courant.',
  days:[D('Endurance','Vélo modéré',[x('velo',1,'40',0,'Allure modérée, tu peux parler')]),
    D('Intervalles','Vélo + accélérations',[x('velo',1,'10',0,'Échauffement'),x('velo',6,'2',120,'2 min soutenues, 2 min faciles'),x('velo',1,'10',0)]),
    D('Sortie longue','Vélo long',[x('velo',1,'60',0,'Très facile, le plus important est la durée')])]});
add('c_hiit3',{n:'Fractionné intense · 3 séances',g:'cardio',pl:'ext',k:'hiit',lv:[2,3],d:3,min:30,w:8,
  desc:'Améliorer la vitesse et le souffle avec des intervalles courts et intenses. Court mais exigeant.',
  days:[D('30 / 30','Intervalles courts',[x('course',1,'10',0,'Échauffement facile'),x('course',10,'0.5',30,'30 s vite, 30 s en trottinant'),x('marche',1,'5',0)]),
    D('Côtes','Montées',[x('course',1,'10',0,'Échauffement'),x('course',8,'0.5',90,'30 s en montée, redescends en marchant'),x('marche',1,'5',0)]),
    D('Pyramide','Intervalles variés',[x('course',1,'10',0),x('course',5,'2',90,'1-2-3-2-1 min vite, 1 min 30 facile entre'),x('marche',1,'5',0)])]});
add('c_mix4',{n:'Cardio + renfo au poids du corps · 4 séances',g:'forme',pl:'ext',k:'mixte',lv:[1,2],d:4,min:40,w:10,
  desc:'Deux séances de cardio dehors et deux séances de renforcement à la maison.',
  days:[D('Cardio 1','Course ou marche rapide',[x('course',1,'25',0,'Allure facile (marche rapide si tu débutes)')]),
    D('Renfo 1','Tout le corps',[x('squat_pdc',3,'15',45),x('pompes_genoux',3,'10',45),x('pont_fessier',3,'15',45),x('superman',3,'12',45),x('gainage',3,30,30)]),
    D('Cardio 2','Vélo ou course',[x('velo',1,'35',0,'Ou course facile 25 min')]),
    D('Renfo 2','Tout le corps',[x('fentes',3,'10',45,'Par jambe'),x('traction_aust',3,'8',60),x('dips_banc',3,'10',45),x('dead_bug',3,'10',30),x('mountain',3,30,30)])]});
add('c_hybride4',{n:'Hybride course + salle · 4 séances',g:'cardio',pl:'salle',k:'mixte',lv:[2],d:4,min:55,w:12,
  desc:'Pour être endurant et fort : deux séances de course, deux séances de musculation en salle.',
  days:[D('Course facile','Endurance',[x('course',1,'35',0,'Allure facile')]),
    D('Salle bas du corps','Jambes',[x('squat',4,'6-8',150),x('sdt_roumain',3,'8',120),x('fentes_h',3,'10',90,'Par jambe'),x('mollets',3,'15',45),x('gainage',3,45,30)]),
    D('Fractionné','Vitesse',[x('course',1,'10',0,'Échauffement'),x('course',6,'1',90,'1 min rapide, 1 min 30 facile'),x('course',1,'10',0)]),
    D('Salle haut du corps','Haut du corps',[x('dc',4,'6-8',150),x('traction',4,'6-8',120),x('dm_h',3,'10',90),x('rowing_poulie',3,'10',75),x('releve_jambes',3,'12',45)])]});
add('c_doux5',{n:'Cardio doux et mobilité · 5 séances',g:'dos',pl:'ext',k:'mobilite',lv:[1],d:5,min:30,w:8,
  desc:'Bouger chaque jour en douceur : marche, vélo et mobilité. Idéal en cas de douleurs ou après une longue pause.',
  days:[D('Marche + mobilité','Doux',[x('marche',1,'20',0),x('chat_vache',2,'10',30),x('bird_dog',2,'8',30)]),
    D('Vélo','Doux',[x('velo',1,'25',0,'Allure facile')]),
    D('Gainage doux','Dos',[x('chat_vache',2,'10',30),x('dead_bug',3,'8',30),x('pont_fessier',3,'12',30),x('gainage',2,20,30)]),
    D('Marche','Doux',[x('marche',1,'30',0)]),
    D('Mobilité','Dos et hanches',[x('chat_vache',3,'10',30),x('bird_dog',3,'8',30),x('superman',2,'8',30),x('marche',1,'15',0)])]});


// ======================= CIBLÉS : HAUT DU CORPS, BAS DU CORPS, CORPS ENTIER =======================
add('s_haut3',{n:'Haut du corps en salle · 3 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2,3],d:3,min:60,w:10,cible:'haut',
  desc:'Trois séances pour le haut du corps uniquement : pectoraux, dos, épaules, bras. À choisir si tu veux surtout développer le haut, ou si tes jambes travaillent déjà ailleurs (course, vélo, foot).',
  days:[D('Pectoraux et dos','Pectoraux, dos',[x('dc',4,'6-8',150),x('traction',4,'6-10',120),x('dc_incline_h',3,'10',90),x('rowing_poulie',3,'10',90),x('ecarte_poulie',3,'15',60),x('face_pull',3,'15',60)]),
    D('Épaules et bras','Épaules, biceps, triceps',[x('dm_bb',4,'6-8',150),x('tirage_vertical',3,'10',90),x('elev_lat',4,'15',45),x('curl_bb',3,'10',60),x('ext_triceps_poulie',3,'12',60),x('curl_marteau',2,'12',45),x('dips',2,'max',90)]),
    D('Dos et pectoraux (volume)','Dos, pectoraux, abdos',[x('rowing_bb',4,'8',120),x('pec_machine',3,'12',90),x('rowing_h',3,'10',75,'10 par bras'),x('dc_h',3,'10',90),x('face_pull',3,'15',60),x('releve_jambes',3,'12',45)])]});
add('h_haut3',{n:'Haut du corps avec haltères · 3 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[1,2],d:3,min:45,w:10,cible:'haut',
  desc:'Pectoraux, dos, épaules et bras à la maison avec une paire d\'haltères.',
  days:[D('Séance A','Pectoraux, dos, bras',[x('dc_h',4,'10',90),x('rowing_h',4,'10',75,'10 par bras'),x('dm_h',3,'10',75),x('curl_h',3,'12',45),x('ext_triceps_h',3,'12',45)]),
    D('Séance B','Haut des pectoraux, épaules',[x('dc_incline_h',4,'10',90),x('traction_aust',3,'max',75),x('elev_lat',4,'15',45),x('pompes',3,'max',60),x('curl_marteau',3,'12',45)]),
    D('Séance C','Volume',[x('dc_h',3,'12',75),x('rowing_h',3,'12',60,'12 par bras'),x('dm_h',3,'12',60),x('dips_banc',3,'12',60),x('gainage',3,40,45)])]});
add('p_haut3',{n:'Haut du corps sans matériel · 3 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[1,2],d:3,min:35,w:10,cible:'haut',
  desc:'Pompes, tractions (ou rowing sous une table), dips : tout le haut du corps au poids du corps.',
  days:[D('Séance A','Pectoraux, dos, épaules',[x('pompes',4,'max',75,'Sur les genoux si besoin'),x('traction_aust',4,'max',75),x('pompes_pike',3,'8',75),x('dips_banc',3,'12',60),x('gainage',3,30,45)]),
    D('Séance B','Dos et pectoraux',[x('pompes_inclinees',4,'15',60),x('traction',4,'max',90,'Si tu as une barre, sinon rowing inversé'),x('pompes_genoux',3,'12',60),x('superman',3,'12',45),x('gainage_lat',2,30,30,'Par côté')]),
    D('Séance C','Volume',[x('pompes',3,'max',60),x('traction_aust',3,'max',60),x('pompes_pike',3,'max',75),x('dips_banc',3,'15',60),x('releve_jambes',3,'12',45)])]});
add('s_bas3',{n:'Bas du corps en salle · 3 séances',g:'fessiers',pl:'salle',k:'muscu',lv:[2,3],d:3,min:60,w:10,cible:'bas',
  desc:'Cuisses, fessiers et mollets : une séance avant des cuisses, une arrière des cuisses et fessiers, une en volume.',
  days:[D('Avant des cuisses','Quadriceps, fessiers',[x('squat',4,'6-8',180),x('presse',4,'10',120),x('fentes_h',3,'10',90,'10 par jambe'),x('leg_ext',3,'15',60),x('mollets',4,'15',45)]),
    D('Arrière des cuisses et fessiers','Ischios, fessiers, bas du dos',[x('sdt',4,'5',180),x('hip_thrust',4,'8-10',120),x('sdt_roumain',3,'10',120),x('leg_curl',3,'12',60),x('gainage',3,45,45)]),
    D('Jambes en volume','Tout le bas du corps',[x('presse',3,'15',90),x('fentes_bulgares',3,'10',90,'10 par jambe'),x('step_up',3,'12',75,'12 par jambe'),x('leg_curl',3,'15',60),x('leg_ext',3,'15',60),x('mollets',4,'20',45)])]});
add('h_bas3',{n:'Bas du corps avec haltères · 3 séances',g:'fessiers',pl:'halteres',k:'muscu',lv:[1,2],d:3,min:45,w:10,cible:'bas',
  desc:'Des jambes et des fessiers plus forts à la maison, avec une paire d\'haltères.',
  days:[D('Séance A','Cuisses',[x('goblet_squat',4,'12',90),x('sdt_roumain_h',4,'10',90),x('fentes_h',3,'10',75,'10 par jambe'),x('mollets',4,'15',45)]),
    D('Séance B','Fessiers',[x('hip_thrust',4,'12',75,'Haltère sur les hanches'),x('fentes_bulgares',3,'10',75,'10 par jambe'),x('step_up',3,'10',60,'10 par jambe'),x('pont_1j',3,'12',45),x('gainage',3,30,30)]),
    D('Séance C','Volume',[x('goblet_squat',3,'15',75),x('sdt_roumain_h',3,'12',75),x('fentes_h',3,'12',60,'12 par jambe'),x('chaise',3,40,45),x('mollets',4,'20',45)])]});
add('p_bas3',{n:'Bas du corps sans matériel · 3 séances',g:'fessiers',pl:'pdc',k:'muscu',lv:[1,2],d:3,min:35,w:10,cible:'bas',
  desc:'Squats, fentes, ponts et chaise : cuisses et fessiers sans aucun matériel.',
  days:[D('Séance A','Cuisses et fessiers',[x('squat_pdc',4,'20',60),x('fentes',3,'12',60,'12 par jambe'),x('pont_fessier',4,'20',45),x('mollets_pdc',3,'20',45)]),
    D('Séance B','Une jambe à la fois',[x('fentes_bulgares',4,'10',75,'10 par jambe'),x('pont_1j',3,'12',45,'Par jambe'),x('chaise',3,45,45),x('step_up',3,'12',60,'Par jambe')]),
    D('Séance C','Explosivité',[x('squat_saute',3,'12',75),x('fentes',3,'12',60,'Par jambe'),x('pont_fessier',3,'25',45),x('mollets_pdc',3,'25',30),x('gainage',3,30,30)])]});
add('s_ce4',{n:'Corps entier en salle · 4 séances',g:'muscle',pl:'salle',k:'muscu',lv:[2,3],d:4,min:60,w:12,cible:'entier',
  desc:'Tout le corps à chaque séance, quatre fois par semaine, avec des exercices différents chaque jour.',
  days:[D('Séance A','Squat et développé couché',[x('squat',4,'6-8',150),x('dc',4,'6-8',150),x('rowing_bb',3,'8',120),x('elev_lat',3,'15',45),x('gainage',3,45,45)]),
    D('Séance B','Soulevé de terre et épaules',[x('sdt',3,'5',180),x('dm_bb',3,'8',120),x('traction',3,'max',120),x('fentes_h',3,'10',90,'10 par jambe'),x('curl_bb',2,'12',60)]),
    D('Séance C','Machines et haltères',[x('presse',3,'12',90),x('dc_incline_h',3,'10',90),x('tirage_vertical',3,'12',75),x('hip_thrust',3,'10',90),x('ext_triceps_poulie',2,'12',45)]),
    D('Séance D','Volume léger',[x('goblet_squat',3,'12',75),x('pec_machine',3,'12',75),x('rowing_poulie',3,'12',75),x('leg_curl',3,'12',60),x('face_pull',3,'15',45),x('releve_jambes',3,'12',45)])]});
add('h_ce4',{n:'Corps entier avec haltères · 4 séances',g:'muscle',pl:'halteres',k:'muscu',lv:[2],d:4,min:45,w:12,cible:'entier',
  desc:'Quatre séances complètes à la maison, toutes différentes, avec des haltères.',
  days:[D('Séance A','Tout le corps',[x('goblet_squat',4,'10',90),x('dc_h',4,'10',90),x('rowing_h',3,'10',75,'10 par bras'),x('elev_lat',3,'15',45)]),
    D('Séance B','Tout le corps',[x('sdt_roumain_h',4,'10',90),x('dm_h',3,'10',75),x('traction_aust',3,'max',75),x('fentes_h',3,'10',75,'10 par jambe')]),
    D('Séance C','Tout le corps',[x('fentes_bulgares',3,'10',75,'10 par jambe'),x('dc_incline_h',3,'10',75),x('rowing_h',3,'12',60,'12 par bras'),x('curl_h',3,'12',45),x('gainage',3,40,30)]),
    D('Séance D','Tout le corps',[x('hip_thrust',4,'12',75),x('pompes',3,'max',60),x('step_up',3,'10',60,'10 par jambe'),x('ext_triceps_h',3,'12',45),x('crunch',3,'15',30)])]});
add('p_ce4',{n:'Corps entier sans matériel · 4 séances',g:'muscle',pl:'pdc',k:'muscu',lv:[1,2],d:4,min:30,w:10,cible:'entier',
  desc:'Quatre séances courtes et complètes au poids du corps, chacune différente.',
  days:[D('Séance A','Tout le corps',[x('squat_pdc',3,'15',60),x('pompes_genoux',3,'10',60),x('traction_aust',3,'8',60),x('pont_fessier',3,'15',45),x('gainage',3,30,30)]),
    D('Séance B','Tout le corps',[x('fentes',3,'10',60,'10 par jambe'),x('pompes_inclinees',3,'12',60),x('superman',3,'12',45),x('mollets_pdc',3,'20',30),x('dead_bug',3,'10',30)]),
    D('Séance C','Tout le corps',[x('step_up',3,'10',60,'10 par jambe'),x('pompes',3,'max',60),x('dips_banc',3,'10',60),x('chaise',3,30,45),x('crunch',3,'15',30)]),
    D('Séance D','Tout le corps',[x('fentes_bulgares',3,'8',60,'8 par jambe'),x('pompes_pike',3,'6',60),x('traction_aust',3,'max',60),x('pont_1j',3,'10',45),x('gainage_lat',2,25,30,'Par côté')])]});

// ======================= CATÉGORIES =======================
// Les programmes sont rangés par catégorie, puis numérotés dans cet ordre (1, 2, 3…).
const CATS=[
  {id:'entier',n:'Corps entier',d:'Tout le corps à chaque séance. Le meilleur choix pour débuter et pour progresser partout.',
    ids:['s_fb_deb2','s_fb_deb3','s_fb_int3','s_ce4','h_fb2','h_fb3','h_ce4','p_deb2','p_deb3','p_int3','p_ce4']},
  {id:'haut',n:'Haut du corps',d:'Pectoraux, dos, épaules et bras uniquement.',ids:['s_haut3','h_haut3','p_haut3']},
  {id:'bas',n:'Bas du corps et fessiers',d:'Cuisses, fessiers et mollets.',ids:['s_bas3','h_bas3','p_bas3','s_fess3','s_fess4','h_fess3','p_fess3']},
  {id:'hb',n:'Haut / bas en alternance',d:'Une séance pour le haut, une pour le bas, en alternant.',ids:['s_hb4','s_hbppl5','h_hb4','p_hb4']},
  {id:'split',n:'Par groupe musculaire',d:'Pour les confirmés : chaque séance cible un groupe de muscles (poussée, tirage, jambes, ou un muscle par jour).',ids:['s_ppl3','s_ppl6','s_split5','h_ppl3','p_av5']},
  {id:'force',n:'Force',d:'Devenir plus fort : charges lourdes, peu de répétitions.',ids:['s_force3','s_force4','s_powerb4','s_force3av','h_force4','p_force4']},
  {id:'gras',n:'Perte de gras',d:'Circuits, musculation et cardio pour brûler du gras en gardant ses muscles.',ids:['s_seche_deb3','s_seche_hb4','s_seche_av5','s_recompo3','h_seche3','h_seche4','p_hiit3','p_seche5']},
  {id:'express',n:'Express (30 minutes ou moins)',d:'Des séances courtes pour les emplois du temps chargés.',ids:['s_express3','h_express4','p_express4']},
  {id:'sante',n:'Forme, santé et reprise',d:'Reprendre en douceur, rester en forme, bien vieillir.',ids:['s_forme2','s_forme3','s_douce2','s_hybride5','h_forme3','p_senior3']},
  {id:'cardio',n:'Cardio et course',d:'Endurance, course, marche, vélo et fractionné.',ids:['s_cardio3','s_cardio4','c_5k','c_10k','c_marche3','c_marche5','c_velo3','c_hiit3','c_mix4','c_hybride4']},
  {id:'dos',n:'Dos et mobilité',d:'Soulager et protéger le dos, bouger en douceur.',ids:['p_dos3','c_doux5']}
];
const byId=Object.fromEntries(P.map(p=>[p.id,p])),ORD=[];
for(const c of CATS)for(const id of c.ids){const p=byId[id];if(p&&!p.cat){p.cat=c.id;ORD.push(p)}}
for(const p of P)if(!p.cat){p.cat='entier';ORD.push(p)} // sécurité : un programme oublié va dans « Corps entier »
ORD.forEach((p,i)=>{p.no=i+1});
window.GB_PROGS=ORD;
window.GB_CATS=CATS.map(({id,n,d})=>({id,n,d}));
})();
