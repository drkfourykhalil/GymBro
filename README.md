# GymBro

Carnet de musculation pour iPhone : séance du jour, séries (poids, répétitions), minuteur de repos et historique.

## Comptes

Chaque personne se connecte avec son mail et un mot de passe et retrouve ses séances sur tous ses appareils.
Les comptes et les séances sont gérés par [Supabase](https://supabase.com) (offre gratuite) :

- `supabase/setup.sql` crée la table `sessions`, protégée pour que chacun ne voie que ses séances.
- `config.js` contient l'adresse du projet Supabase et sa clé publique (publishable / anon). Jamais la clé secrète.
- Tant que `config.js` est vide, l'application marche sans compte, avec les séances gardées sur le téléphone.
- Les séances déjà enregistrées sur un téléphone avant les comptes rejoignent le premier compte qui s'y connecte.

Tirer l'écran vers le bas recharge l'application.

`vendor/supabase-2.120.0.js` est la bibliothèque officielle supabase-js (licence MIT, voir `vendor/supabase-LICENSE.txt`).
