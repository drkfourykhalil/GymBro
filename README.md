# GymBro

Carnet de musculation pour iPhone : séance du jour, séries (poids, répétitions), minuteur de repos, historique et suivi du corps avec courbes.

## Comptes

Chaque personne se connecte avec son mail et un mot de passe et retrouve ses séances sur tous ses appareils.
Les comptes et les séances sont gérés par [Supabase](https://supabase.com) (offre gratuite) :

- `supabase/setup.sql` crée la table `sessions`, protégée pour que chacun ne voie que ses séances.
- `supabase/suivi.sql` crée la table `measures` de l'onglet Suivi, protégée de la même façon.
- `config.js` contient l'adresse du projet Supabase et sa clé publique (publishable / anon). Jamais la clé secrète.
- Tant que `config.js` est vide, l'application marche sans compte, avec les séances gardées sur le téléphone.
- Les séances déjà enregistrées sur un téléphone avant les comptes rejoignent le premier compte qui s'y connecte.

Tirer l'écran vers le bas recharge l'application.

`vendor/supabase-2.120.0.js` est la bibliothèque officielle supabase-js (licence MIT, voir `vendor/supabase-LICENSE.txt`).

## Suivi

L'onglet Suivi enregistre une mesure par jour : poids, taille, masse grasse, masse musculaire, eau, graisse viscérale,
mensurations (tours de taille, hanches, poitrine, bras, cuisse, mollet), pouls au repos, sommeil et une note.
Il calcule l'IMC, le rapport tour de taille / taille, la masse grasse et la masse maigre en kilos,
et trace la courbe de chaque mesure sur 1 mois, 3 mois, 6 mois, 1 an ou tout, avec un objectif facultatif.
Tant que la table `measures` n'existe pas, les mesures restent sur le téléphone et partent sur le compte dès qu'elle est créée.

## Programme

L'onglet Programme pose quelques questions (sexe, âge, taille, poids, objectif, préférences, lieu et matériel, niveau,
séances par semaine, durée, douleurs, activité au quotidien, muscle prioritaire, santé) puis propose les programmes
les plus adaptés parmi 65 programmes écrits à l'avance (`js/programmes.js`), sans IA payante.
Ils sont rangés en 11 catégories (corps entier, haut du corps, bas du corps et fessiers, haut / bas, par groupe musculaire,
force, perte de gras, express, forme et santé, cardio et course, dos et mobilité) et numérotés dans cet ordre.

- Chaque séance est détaillée : échauffement, exercices avec séries, répétitions (ou durée), temps de repos, consignes, retour au calme.
- La séance est adaptée à la personne : exercices remplacés en cas de douleur ou de matériel manquant, séance raccourcie si le temps manque,
  exercice ajouté pour le muscle prioritaire, et progression semaine par semaine (avec une semaine légère toutes les 4 semaines).
- « Faire cette séance aujourd'hui » la place dans l'onglet Séance, avec l'objectif, le minuteur de repos réglé et les derniers poids utilisés.
- Chaque exercice a une illustration animée dessinée en SVG (`js/dessins.js`, `js/exercices.js`) : aucune image externe, aucun droit d'auteur.
- Repères indicatifs : IMC, calories par jour (formule de Mifflin-St Jeor), protéines et eau.

Le profil et le programme choisi sont rangés dans la table `measures` (ligne `programme`) : aucun nouveau SQL à lancer.

## Nutrition

L'onglet Nutrition prépare les repas pour 1 semaine (par défaut), 15 jours ou 1 mois, avec 1 à 5 plats par jour,
à partir d'une bibliothèque de recettes écrites à l'avance (`js/recettes.js`), sans IA payante.

- Deux façons de faire : GymBro propose des plats variés, ou la personne coche ses ingrédients et GymBro choisit les plats faisables avec (ou ceux où il manque le moins de choses, en le signalant).
- Régimes et allergies : végétarien, sans porc, sans poisson, sans lactose, sans gluten, sans fruits à coque, sans œuf.
- Les quantités de chaque plat sont adaptées aux calories du profil de l'onglet Programme (ou à un nombre choisi à la main) ; calories, protéines, glucides et lipides sont calculés à partir des ingrédients.
- Cheat meal facultatif (1 ou 2 par semaine, le samedi soir et le mercredi soir).
- « Changer » remplace un plat, « Nouveau plan » refait tout, et la liste de courses additionne les ingrédients, à cocher en magasin.

Les choix et le plan sont rangés dans la table `measures` (ligne `nutrition`) : aucun nouveau SQL à lancer.

## Apple Watch et Apple Santé (gratuit)

Une page web ne peut ni s'installer sur l'Apple Watch, ni faire vibrer l'iPhone, ni lire Apple Santé.
GymBro passe donc par ce qui est gratuit et déjà sur l'iPhone (onglet Compte, carte « Apple Watch et Apple Santé ») :

- Minuteur de repos : 3 bips avant la fin puis un bip de départ, et écran gardé allumé sur l'onglet Séance (Wake Lock, iOS 18.4+).
  Réglages propres au téléphone dans `localStorage` `gymbro.watch`.
- Guides pas à pas pour créer des raccourcis iOS :
  - « Repos 1:30 » (et autres durées) sur la montre : démarre le minuteur de la montre, qui vibre au poignet ;
  - « GymBro vers Santé » : reçoit `{"poids":78.4,"graisse":18}` et l'écrit dans Santé (bouton dans l'onglet Suivi) ;
  - « Santé vers GymBro » : copie `poids=… graisse=… pouls=…` ; GymBro le colle dans le formulaire de mesure.
- Conseil : l'app Exercice de la montre (« Renforcement musculaire traditionnel ») pour le pouls et les calories.

Les raccourcis sont lancés avec `shortcuts://run-shortcut?name=…&input=text&text=…`.
