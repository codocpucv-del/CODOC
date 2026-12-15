-- ============================================================================
-- CODOC · ILCL · PUCV — Esquema de Base de Datos Supabase (PostgreSQL)
-- Titularidad: codoc.pucv@gmail.com
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Configuración general del sitio (Portada, Quiénes somos, Redes sociales)
create table if not exists public.site_settings (
  id text primary key default 'main',
  hero_title text not null,
  about_paragraph text not null,
  hero_image_url text,
  group_photo_url text,
  instagram_url text,
  youtube_url text,
  updated_at timestamptz not null default now()
);

-- 2. Líneas de investigación oficiales del grupo + ejemplos / antiejemplos
create table if not exists public.research_lines (
  id uuid primary key default gen_random_uuid(),
  tag text not null,
  title text not null,
  description text not null,
  examples jsonb not null default '[]'::jsonb,
  antiexamples jsonb not null default '[]'::jsonb,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Equipo CODOC (biografías en 3.ª persona + líneas personales)
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  full_name text not null,
  role_title text not null,
  role_group text,
  academic_degree text,
  bio_third_person text not null,
  personal_lines text[] not null default '{}',
  photo_url text,
  photo_position text not null default 'center 20%',
  institutional_email text,
  show_email boolean not null default false,
  orcid_url text,
  scholar_url text,
  researchgate_url text,
  academia_url text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Proyectos vinculados exclusivamente a CODOC
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  title text not null,
  funding_agency text not null default 'ANID / Fondecyt',
  period text not null,
  status text not null check (status in ('Vigente', 'Finalizado', 'Antecedente')),
  principal_investigator text not null,
  host_researcher text,
  summary text not null,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Publicaciones y Tesis asociadas (DOI/Drive + PDF opcional)
create table if not exists public.publications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authors text not null,
  member_slugs text[] not null default '{}',
  year int not null,
  year_label text,
  pub_type text not null check (
    pub_type in ('Artículo', 'Capítulo', 'Ponencia', 'Póster', 'Tesis asociada', 'Seminario', 'Reseña')
  ),
  venue text not null,
  doi_or_url text,
  pdf_url text,
  award_note text,
  apa_citation text not null,
  bibtex text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Fichas de Corpus (YouTube, Instagram, etc.)
create table if not exists public.corpora (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  platform text not null,
  description text not null,
  ethical_note text not null,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 7. Entradas KWIC (estrictamente anonimizadas: sin usuarios, canales ni títulos)
create table if not exists public.kwic_entries (
  id uuid primary key default gen_random_uuid(),
  corpus_code text references public.corpora(code) on delete set null,
  source_platform text not null,
  interaction_type text not null check (interaction_type in ('Comentario', 'Respuesta')),
  left_context text not null,
  interest_unit text not null,
  right_context text not null,
  functional_category text not null,
  syntactic_position text not null,
  pragmatic_function text not null,
  fixation_note text,
  is_antiexample boolean not null default false,
  created_at timestamptz not null default now()
);

-- 8. Noticias y actividades (fotos PNG/JPG + galería + PDF + respaldo logo CODOC + YouTube embed)
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  published_date date not null default current_date,
  summary text not null,
  body text not null,
  image_url text,
  image_position text not null default 'center 22%',
  gallery_urls text[] not null default '{}',
  pdf_url text,
  pdf_label text,
  external_url text,
  youtube_url text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Bandeja de Contacto (sin exponer correo público)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  institution text,
  subject_category text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Índices de consulta y FK
create index if not exists idx_kwic_entries_corpus_code on public.kwic_entries (corpus_code);
create index if not exists idx_publications_year on public.publications (year desc);
create index if not exists idx_news_published_date on public.news (published_date desc);
create index if not exists idx_contact_messages_created_at on public.contact_messages (created_at desc);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.research_lines enable row level security;
alter table public.team_members enable row level security;
alter table public.projects enable row level security;
alter table public.publications enable row level security;
alter table public.corpora enable row level security;
alter table public.kwic_entries enable row level security;
alter table public.news enable row level security;
alter table public.contact_messages enable row level security;

-- Lectura pública de contenidos (solo anon; authenticated tiene acceso completo)
create policy "Public read site_settings" on public.site_settings for select to anon using (true);
create policy "Public read research_lines" on public.research_lines for select to anon using (true);
create policy "Public read team_members" on public.team_members for select to anon using (is_active = true);
create policy "Public read projects" on public.projects for select to anon using (true);
create policy "Public read publications" on public.publications for select to anon using (true);
create policy "Public read corpora" on public.corpora for select to anon using (true);
create policy "Public read kwic_entries" on public.kwic_entries for select to anon using (true);
create policy "Public read news" on public.news for select to anon using (is_published = true);

-- Envío público de contacto (validando campos obligatorios)
create policy "Public insert contact_messages" on public.contact_messages
  for insert to anon
  with check (
    length(trim(sender_name)) > 0
    and length(trim(sender_email)) > 0
    and length(trim(message)) > 0
  );

-- Administración completa solo para sesión autenticada (/gestion-codoc-ilcl)
create policy "Admin full site_settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Admin full research_lines" on public.research_lines for all to authenticated using (true) with check (true);
create policy "Admin full team_members" on public.team_members for all to authenticated using (true) with check (true);
create policy "Admin full projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admin full publications" on public.publications for all to authenticated using (true) with check (true);
create policy "Admin full corpora" on public.corpora for all to authenticated using (true) with check (true);
create policy "Admin full kwic_entries" on public.kwic_entries for all to authenticated using (true) with check (true);
create policy "Admin full news" on public.news for all to authenticated using (true) with check (true);
create policy "Admin full contact_messages" on public.contact_messages for all to authenticated using (true) with check (true);

-- Privilegios explícitos para PostgREST (anon, authenticated, service_role)
grant usage on schema public to anon, authenticated, service_role;
grant select on
  public.site_settings,
  public.research_lines,
  public.team_members,
  public.projects,
  public.publications,
  public.corpora,
  public.kwic_entries,
  public.news
to anon;
grant insert on public.contact_messages to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;

-- ============================================================================
-- Storage Buckets (media para PNG/JPG/WebP y documents para PDFs opcionales)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true), ('documents', 'documents', true)
on conflict (id) do nothing;

create policy "Public read media" on storage.objects for select to anon, authenticated using (bucket_id in ('media', 'documents'));
create policy "Admin write media" on storage.objects for insert to authenticated with check (bucket_id in ('media', 'documents'));
create policy "Admin update media" on storage.objects for update to authenticated using (bucket_id in ('media', 'documents')) with check (bucket_id in ('media', 'documents'));
create policy "Admin delete media" on storage.objects for delete to authenticated using (bucket_id in ('media', 'documents'));


-- ============================================================================
-- Hardening Integral: admin_users, AAL2 (2FA obligatorio en RLS),
-- Rate Limiting privado, Audit Log inmutable y límites en Storage
-- ============================================================================
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete cascade,
  email text unique not null check (email = lower(trim(email))),
  role text not null default 'admin' check (role in ('owner', 'admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from public, anon, authenticated;
grant select on public.admin_users to authenticated;
grant all on public.admin_users to service_role;

insert into public.admin_users (email, role)
values ('codoc.pucv@gmail.com', 'owner')
on conflict (email) do nothing;

create table if not exists private.contact_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_rate_limits_ip_created
  on private.contact_rate_limits (ip_hash, created_at desc);

create table if not exists public.admin_audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid,
  actor_email text,
  table_name text not null,
  action text not null check (action in ('INSERT', 'UPDATE', 'DELETE')),
  record_id text,
  summary text,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_audit_logs_created_at
  on public.admin_audit_logs (created_at desc);

alter table public.admin_audit_logs enable row level security;
revoke all on public.admin_audit_logs from public, anon, authenticated;
grant select on public.admin_audit_logs to authenticated;
grant all on public.admin_audit_logs to service_role;

-- Nota: Las funciones public.is_codoc_admin(), public.is_codoc_admin_aal2(),
-- public.check_contact_rate_limit(), private.log_admin_change(), los triggers
-- de auditoría, las políticas RLS AAL2 y los límites MIME/tamaño de Storage
-- están aplicados mediante las migraciones codoc_security_* en Supabase.
