-- ============================================================================
-- CondoGest - Schema Completo para Supabase (PostgreSQL)
-- Execute este script no SQL Editor do seu projeto Supabase.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Perfis de Síndicos / Gestores (vinculados ao auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  cpf text not null unique,
  email text not null,
  phone text default '',
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- 2. Condomínios cadastrados pelo Síndico
create table if not exists public.condos (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  city text default '',
  address text default '',
  units integer not null default 0,
  syndic text default '',
  status text not null default 'Ativo',
  conformity numeric not null default 100,
  created_at timestamptz not null default now()
);

-- 3. Condôminos / Moradores cadastrados pelo Síndico
create table if not exists public.residents (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_id text not null references public.condos(id) on delete cascade,
  condo_name text not null,
  full_name text not null,
  cpf text not null unique,
  email text default '',
  unit text not null,
  password_hash text not null,
  status text not null default 'Ativo',
  created_at timestamptz not null default now()
);

-- 4. Boletos
create table if not exists public.boletos (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_name text default '',
  resident_cpf text default '',
  month text not null,
  type text default 'Cobrança Condominial',
  due_date text not null,
  paid_date text,
  amount numeric not null default 0,
  status text not null default 'Em aberto',
  unit text default '',
  barcode text default '',
  receipt_id text,
  breakdown jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 5. Chamados
create table if not exists public.tickets (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  category text default 'Manutenção Predial',
  description text default '',
  date text not null,
  short_date text not null,
  status text not null default 'Aberto',
  priority text not null default 'Média',
  condo_name text default '',
  unit text default '',
  author text default '',
  resident_cpf text default '',
  visible_to_resident boolean not null default true,
  linked_pending_id text,
  photos jsonb not null default '[]'::jsonb,
  history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 6. Vistorias
create table if not exists public.inspections (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_name text not null,
  type text not null,
  date text not null,
  time text not null,
  status text not null default 'Pendente',
  inspector text default '',
  observations text default '',
  photos jsonb not null default '[]'::jsonb,
  checklist jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 7. Pendências
create table if not exists public.pendings (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  subtitle text default '',
  condo_name text default '',
  date text not null,
  priority text not null default 'Média',
  status text not null default 'Em análise',
  origin text default 'Cadastro manual',
  linked_ticket_id text,
  created_at timestamptz not null default now()
);

-- 8. Documentos
create table if not exists public.documents (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_name text default '',
  title text not null,
  category text not null default 'Regulamentos',
  size text default 'PDF',
  updated_at text not null,
  summary text default '',
  created_at timestamptz not null default now()
);

-- 9. Áreas Comuns e Reservas
create table if not exists public.spaces (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_name text default '',
  name text not null,
  subtitle text default '',
  fee text default 'Gratuito',
  rules text default '',
  reservations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 10. Comunicados
create table if not exists public.notices (
  id text primary key,
  syndic_id uuid not null references public.profiles(id) on delete cascade,
  condo_name text default '',
  title text not null,
  date_label text not null,
  category text default 'Comunicado',
  content text default '',
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.condos enable row level security;
alter table public.residents enable row level security;
alter table public.boletos enable row level security;
alter table public.tickets enable row level security;
alter table public.inspections enable row level security;
alter table public.pendings enable row level security;
alter table public.documents enable row level security;
alter table public.spaces enable row level security;
alter table public.notices enable row level security;

-- Políticas para Síndico autenticado (auth.uid() = syndic_id / id)
create policy "Syndic manages own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Syndic manages own condos" on public.condos
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own residents" on public.residents
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own boletos" on public.boletos
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own tickets" on public.tickets
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own inspections" on public.inspections
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own pendings" on public.pendings
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own documents" on public.documents
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own spaces" on public.spaces
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

create policy "Syndic manages own notices" on public.notices
  for all using (auth.uid() = syndic_id) with check (auth.uid() = syndic_id);

-- ============================================================================
-- RPCs Seguras para Cadastro de Condômino (hash de senha) e Acesso do Morador
-- ============================================================================

-- Síndico cadastra condômino com senha criptografada
create or replace function public.create_resident_account(
  p_id text,
  p_condo_id text,
  p_condo_name text,
  p_full_name text,
  p_cpf text,
  p_email text,
  p_unit text,
  p_password text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Usuário não autenticado';
  end if;

  insert into public.residents (
    id, syndic_id, condo_id, condo_name, full_name, cpf, email, unit, password_hash
  ) values (
    p_id, v_uid, p_condo_id, p_condo_name, p_full_name, p_cpf, coalesce(p_email, ''), p_unit,
    crypt(p_password, gen_salt('bf'))
  );

  return jsonb_build_object(
    'id', p_id,
    'condo_id', p_condo_id,
    'condo_name', p_condo_name,
    'full_name', p_full_name,
    'cpf', p_cpf,
    'email', coalesce(p_email, ''),
    'unit', p_unit,
    'status', 'Ativo'
  );
end;
$$;

-- Condômino faz login com CPF + Senha e recebe apenas os dados do seu condomínio/unidade
create or replace function public.resident_login_and_fetch(
  p_cpf text,
  p_password text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_res public.residents%rowtype;
begin
  select * into v_res
  from public.residents
  where regexp_replace(cpf, '\D', '', 'g') = regexp_replace(p_cpf, '\D', '', 'g')
    and status = 'Ativo'
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'CPF não encontrado. Solicite o cadastro ao seu síndico.');
  end if;

  if v_res.password_hash <> crypt(p_password, v_res.password_hash) then
    return jsonb_build_object('ok', false, 'error', 'Senha incorreta.');
  end if;

  return jsonb_build_object(
    'ok', true,
    'resident', jsonb_build_object(
      'id', v_res.id,
      'syndic_id', v_res.syndic_id,
      'condoId', v_res.condo_id,
      'condoName', v_res.condo_name,
      'fullName', v_res.full_name,
      'name', split_part(v_res.full_name, ' ', 1),
      'cpf', v_res.cpf,
      'email', v_res.email,
      'unit', v_res.unit
    ),
    'condos', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', c.id, 'name', c.name, 'city', c.city, 'address', c.address,
        'units', c.units, 'syndic', c.syndic, 'status', c.status, 'conformity', c.conformity
      ))
      from public.condos c
      where c.id = v_res.condo_id
    ), '[]'::jsonb),
    'boletos', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', b.id, 'condoName', b.condo_name, 'residentCpf', b.resident_cpf,
        'month', b.month, 'type', b.type, 'dueDate', b.due_date,
        'paidDate', b.paid_date, 'amount', b.amount, 'status', b.status,
        'unit', b.unit, 'barcode', b.barcode, 'receiptId', b.receipt_id, 'breakdown', b.breakdown
      ) order by b.created_at desc)
      from public.boletos b
      where b.syndic_id = v_res.syndic_id
        and (
          regexp_replace(coalesce(b.resident_cpf, ''), '\D', '', 'g') = regexp_replace(v_res.cpf, '\D', '', 'g')
          or (
            coalesce(b.resident_cpf, '') = ''
            and lower(trim(coalesce(b.unit, ''))) = lower(trim(coalesce(v_res.unit, '')))
            and (coalesce(b.condo_name, '') = '' or b.condo_name = v_res.condo_name)
          )
        )
    ), '[]'::jsonb),
    'tickets', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id, 'title', t.title, 'category', t.category, 'description', t.description,
        'date', t.date, 'shortDate', t.short_date, 'status', t.status, 'priority', t.priority,
        'condoName', t.condo_name, 'unit', t.unit, 'author', t.author, 'residentCpf', t.resident_cpf,
        'visibleToResident', t.visible_to_resident, 'linkedPendingId', t.linked_pending_id,
        'photos', t.photos, 'history', t.history
      ) order by t.created_at desc)
      from public.tickets t
      where t.syndic_id = v_res.syndic_id
        and regexp_replace(coalesce(t.resident_cpf, ''), '\D', '', 'g') = regexp_replace(v_res.cpf, '\D', '', 'g')
    ), '[]'::jsonb),
    'documents', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', d.id, 'title', d.title, 'category', d.category, 'size', d.size,
        'updatedAt', d.updated_at, 'summary', d.summary
      ) order by d.created_at desc)
      from public.documents d
      where d.syndic_id = v_res.syndic_id
    ), '[]'::jsonb),
    'spaces', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', s.id, 'name', s.name, 'subtitle', s.subtitle, 'fee', s.fee,
        'rules', s.rules, 'reservations', s.reservations
      ) order by s.created_at asc)
      from public.spaces s
      where s.syndic_id = v_res.syndic_id
    ), '[]'::jsonb),
    'notices', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', n.id, 'title', n.title, 'dateLabel', n.date_label,
        'category', n.category, 'content', n.content
      ) order by n.created_at desc)
      from public.notices n
      where n.syndic_id = v_res.syndic_id
    ), '[]'::jsonb)
  );
end;
$$;

-- Condômino abre chamado (e cria pendência vinculada) no Supabase
create or replace function public.resident_create_ticket(
  p_cpf text,
  p_password text,
  p_ticket_id text,
  p_pending_id text,
  p_title text,
  p_category text,
  p_description text,
  p_priority text,
  p_condo_name text,
  p_unit text,
  p_author text,
  p_date text,
  p_short_date text,
  p_photos jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_res public.residents%rowtype;
begin
  select * into v_res
  from public.residents
  where regexp_replace(cpf, '\D', '', 'g') = regexp_replace(p_cpf, '\D', '', 'g')
    and password_hash = crypt(p_password, password_hash)
    and status = 'Ativo'
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Sessão do morador inválida.');
  end if;

  insert into public.tickets (
    id, syndic_id, title, category, description, date, short_date, status, priority,
    condo_name, unit, author, resident_cpf, visible_to_resident, linked_pending_id, photos, history
  ) values (
    p_ticket_id, v_res.syndic_id, p_title, p_category, p_description, p_date, p_short_date,
    'Aberto', p_priority, p_condo_name, p_unit, p_author, v_res.cpf, true, p_pending_id,
    coalesce(p_photos, '[]'::jsonb),
    jsonb_build_array(jsonb_build_object('date', p_date, 'text', 'Chamado aberto pelo condômino e convertido em Pendência para a gestão.'))
  );

  insert into public.pendings (
    id, syndic_id, title, subtitle, condo_name, date, priority, status, origin, linked_ticket_id
  ) values (
    p_pending_id, v_res.syndic_id, p_title, left(p_description, 70), p_condo_name, p_short_date,
    case when p_priority = 'Alta' then 'Urgente' else 'Média' end,
    'Em análise', 'Chamado ' || p_ticket_id, p_ticket_id
  );

  return jsonb_build_object('ok', true);
end;
$$;

-- Condômino paga boleto no Supabase
create or replace function public.resident_pay_boleto(
  p_cpf text,
  p_password text,
  p_boleto_id text,
  p_paid_date text,
  p_receipt_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_res public.residents%rowtype;
begin
  select * into v_res
  from public.residents
  where regexp_replace(cpf, '\D', '', 'g') = regexp_replace(p_cpf, '\D', '', 'g')
    and password_hash = crypt(p_password, password_hash)
    and status = 'Ativo'
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Sessão do morador inválida.');
  end if;

  update public.boletos
  set status = 'Pago', paid_date = p_paid_date, receipt_id = p_receipt_id
  where id = p_boleto_id and syndic_id = v_res.syndic_id;

  return jsonb_build_object('ok', true);
end;
$$;

-- Condômino reserva área comum no Supabase
create or replace function public.resident_reserve_space(
  p_cpf text,
  p_password text,
  p_space_id text,
  p_reservation jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_res public.residents%rowtype;
begin
  select * into v_res
  from public.residents
  where regexp_replace(cpf, '\D', '', 'g') = regexp_replace(p_cpf, '\D', '', 'g')
    and password_hash = crypt(p_password, password_hash)
    and status = 'Ativo'
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Sessão do morador inválida.');
  end if;

  update public.spaces
  set reservations = reservations || jsonb_build_array(p_reservation)
  where id = p_space_id and syndic_id = v_res.syndic_id;

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.get_syndic_email_by_cpf(p_cpf text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clean_cpf text;
  v_email text;
begin
  v_clean_cpf := regexp_replace(coalesce(p_cpf, ''), '\D', '', 'g');
  if length(v_clean_cpf) <> 11 then
    return null;
  end if;

  select email into v_email
  from public.profiles
  where regexp_replace(coalesce(cpf, ''), '\D', '', 'g') = v_clean_cpf
  limit 1;

  return v_email;
end;
$$;

-- Permite chamadas das RPCs para usuários anônimos e autenticados
grant execute on function public.get_syndic_email_by_cpf(text) to anon, authenticated;
grant execute on function public.create_resident_account(text, text, text, text, text, text, text, text) to authenticated;
grant execute on function public.resident_login_and_fetch(text, text) to anon, authenticated;
grant execute on function public.resident_create_ticket(text, text, text, text, text, text, text, text, text, text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.resident_pay_boleto(text, text, text, text, text) to anon, authenticated;
grant execute on function public.resident_reserve_space(text, text, text, jsonb) to anon, authenticated;

-- Bucket público para fotos de chamados, vistorias e pendências (link direto no WhatsApp)
insert into storage.buckets (id, name, public)
values ('condo-photos', 'condo-photos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read condo-photos" on storage.objects;
create policy "Public read condo-photos" on storage.objects
  for select using (bucket_id = 'condo-photos');

drop policy if exists "Anyone can upload condo-photos" on storage.objects;
create policy "Anyone can upload condo-photos" on storage.objects
  for insert with check (bucket_id = 'condo-photos');
