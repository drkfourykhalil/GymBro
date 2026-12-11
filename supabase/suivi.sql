-- GymBro, étape 2 (onglet Suivi) : à coller une seule fois dans Supabase > SQL Editor, puis « Run ».
-- Crée la table des mesures (poids, masse grasse, tours…). Chaque personne ne voit que ses propres mesures.

create table if not exists public.measures (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id      text not null,                -- date de la mesure (ex. 2026-12-11), ou « profil » pour les objectifs
  data    jsonb not null,               -- les valeurs mesurées
  upd     bigint not null default 0,    -- heure de la dernière modification
  primary key (user_id, id)
);

alter table public.measures enable row level security;

drop policy if exists "Lire mes mesures" on public.measures;
drop policy if exists "Ajouter mes mesures" on public.measures;
drop policy if exists "Modifier mes mesures" on public.measures;
drop policy if exists "Supprimer mes mesures" on public.measures;

create policy "Lire mes mesures" on public.measures
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Ajouter mes mesures" on public.measures
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Modifier mes mesures" on public.measures
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Supprimer mes mesures" on public.measures
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.measures to authenticated;
revoke all on public.measures from anon;
