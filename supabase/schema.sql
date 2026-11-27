-- OficinaCheck Vistoria • Aluno 18
-- Cole no Supabase: SQL Editor > New query > Run

create table if not exists vistorias_veiculo (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  placa text not null,
  observacoes text not null,
  foto_base64 text,
  criado_em timestamptz default now()
);

-- Segurança: cada técnico só enxerga e altera as próprias vistorias
alter table vistorias_veiculo enable row level security;

create policy "ver proprias vistorias"
  on vistorias_veiculo for select
  using (auth.uid() = user_id);

create policy "criar proprias vistorias"
  on vistorias_veiculo for insert
  with check (auth.uid() = user_id);

create policy "editar proprias vistorias"
  on vistorias_veiculo for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "apagar proprias vistorias"
  on vistorias_veiculo for delete
  using (auth.uid() = user_id);
