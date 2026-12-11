// Réglages de connexion à Supabase (le service qui gère les comptes et sauvegarde les séances).
// Ces deux valeurs sont publiques : elles peuvent être dans le dépôt sans risque.
// Ne mets JAMAIS ici la clé « secret » ou « service_role ».
// Tant qu'elles sont vides, l'application marche comme avant : séances gardées sur le téléphone, sans compte.
window.GYMBRO_CONFIG = {
  supabaseUrl: 'https://yffuuirtbaqtdrjwdgqi.supabase.co', // ex. https://abcdefghijkl.supabase.co
  supabaseKey: 'sb_publishable_bU88hzBt6EI-NhJnnk9Yag_q1Nnvrzm'  // ex. sb_publishable_... (ou l'ancienne clé « anon »)
};
