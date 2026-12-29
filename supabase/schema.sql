-- Escape the AI: Datenbank für die Durchgänge
-- In Supabase unter "SQL Editor" einfügen und auf "Run" klicken.
-- VORHER: den Team-Schlüssel unten (Zeile mit HIER-EUREN-SCHLUESSEL) durch ein eigenes Passwort ersetzen.

create table if not exists public.sessions (
  id         text primary key check (char_length(id) between 4 and 40),
  created_at timestamptz not null default now(),
  data       jsonb not null check (pg_column_size(data) < 60000)
);

alter table public.sessions enable row level security;
grant insert on public.sessions to anon;

-- Testpersonen dürfen nur neue Durchgänge speichern, nichts lesen, ändern oder löschen.
drop policy if exists "Testpersonen speichern" on public.sessions;
create policy "Testpersonen speichern" on public.sessions
  for insert to anon with check (true);

-- Team-Schlüssel für die Auswertung (für niemanden direkt lesbar)
create table if not exists public.team_settings (
  key   text primary key,
  value text not null
);
alter table public.team_settings enable row level security;
revoke all on public.team_settings from anon, authenticated;

insert into public.team_settings (key, value)
values ('team_key', 'HKA_WS26/27'')
on conflict (key) do update set value = excluded.value;

-- Die Auswertung im Spiel ruft diese Funktion mit dem Team-Schlüssel auf.
create or replace function public.get_sessions(team_key text)
returns setof jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.team_settings s where s.key = 'team_key' and s.value = get_sessions.team_key) then
    raise exception 'Falscher Team-Schlüssel';
  end if;
  return query select data from public.sessions order by created_at;
end;
$$;

revoke all on function public.get_sessions(text) from public;
grant execute on function public.get_sessions(text) to anon;
