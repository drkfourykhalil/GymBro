-- GymBro : à coller une seule fois dans Supabase > SQL Editor, puis « Run ».
-- Crée la table des séances. Chaque personne ne peut lire et modifier que ses propres séances.

create table if not exists public.sessions (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id      text not null,                -- date de la séance, ex. 2026-12-11
  data    jsonb not null,               -- la séance complète (nom, exercices, séries)
  upd     bigint not null default 0,    -- heure de la dernière modification
  primary key (user_id, id)
);

alter table public.sessions enable row level security;

drop policy if exists "Lire mes séances" on public.sessions;
drop policy if exists "Ajouter mes séances" on public.sessions;
drop policy if exists "Modifier mes séances" on public.sessions;
drop policy if exists "Supprimer mes séances" on public.sessions;

create policy "Lire mes séances" on public.sessions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Ajouter mes séances" on public.sessions
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Modifier mes séances" on public.sessions
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Supprimer mes séances" on public.sessions
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.sessions to authenticated;
revoke all on public.sessions from anon;
