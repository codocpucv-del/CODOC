import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  CodocDatabase,
  ContactMessage,
  CorpusCard,
  KwicEntry,
  NewsItem,
  ProjectItem,
  PublicationItem,
  PublicationType,
  ResearchLine,
  SiteSettings,
  TeamMember,
} from '../types/codoc';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(id: string): boolean {
  return UUID_REGEX.test(id);
}

function assertNoSupabaseError(
  error: { code?: string; message?: string } | null,
  actionLabel: string
): void {
  if (!error) return;
  if (error.code === '42501') {
    throw new Error(
      `Permiso denegado al ${actionLabel}. Verifica que tu sesión 2FA (AAL2) siga activa.`
    );
  }
  throw new Error(`Error al ${actionLabel} en la nube: ${error.message || 'error desconocido'}`);
}

function makeMonogram(name: string): string {
  const parts = name
    .replace(/^Dr\.?\s*/i, '')
    .trim()
    .split(/\s+/);
  return ((parts[0]?.[0] ?? 'C') + (parts[1]?.[0] ?? '')).toUpperCase();
}

export async function fetchAllFromSupabase(
  includeMessages: boolean
): Promise<Partial<CodocDatabase> | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const [
    settingsRes,
    linesRes,
    teamRes,
    projectsRes,
    pubsRes,
    corporaRes,
    kwicRes,
    newsRes,
    msgRes,
  ] = await Promise.all([
    supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
    supabase.from('research_lines').select('*').order('display_order', { ascending: true }),
    supabase.from('team_members').select('*').order('display_order', { ascending: true }),
    supabase.from('projects').select('*').order('display_order', { ascending: true }),
    supabase.from('publications').select('*').order('year', { ascending: false }),
    supabase.from('corpora').select('*').order('display_order', { ascending: true }),
    supabase.from('kwic_entries').select('*').order('created_at', { ascending: false }),
    supabase.from('news').select('*').order('published_date', { ascending: false }),
    includeMessages
      ? supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
      : Promise.resolve({ data: null, error: null }),
  ]);

  const result: Partial<CodocDatabase> = {};

  if (settingsRes.data) {
    const s = settingsRes.data;
    result.siteSettings = {
      heroTitle: s.hero_title,
      aboutParagraph: s.about_paragraph,
      heroImageUrl: s.hero_image_url || './assets/hero_sausalito.jpg',
      groupPhotoUrl: s.group_photo_url || './assets/hero_sausalito.jpg',
      instagramUrl: s.instagram_url || '',
      youtubeUrl: s.youtube_url || '',
    };
  }

  if (linesRes.data && linesRes.data.length > 0) {
    result.researchLines = linesRes.data.map((r) => ({
      id: r.id,
      tag: r.tag,
      title: r.title,
      description: r.description,
      examples: Array.isArray(r.examples) ? r.examples : [],
      antiexamples: Array.isArray(r.antiexamples) ? r.antiexamples : [],
      displayOrder: r.display_order ?? 0,
    }));
  }

  if (teamRes.data && teamRes.data.length > 0) {
    result.teamMembers = teamRes.data.map((m) => ({
      id: m.id,
      slug: m.slug,
      fullName: m.full_name,
      roleTitle: m.role_title,
      roleGroup: m.role_group || undefined,
      academicDegree: m.academic_degree || '',
      bioThirdPerson: m.bio_third_person,
      personalLines: Array.isArray(m.personal_lines) ? m.personal_lines : [],
      photoUrl: m.photo_url || null,
      photoPosition: m.photo_position || 'center 20%',
      monogram: makeMonogram(m.full_name),
      institutionalEmail: m.institutional_email || undefined,
      showEmail: Boolean(m.show_email),
      orcidUrl: m.orcid_url || undefined,
      scholarUrl: m.scholar_url || undefined,
      researchgateUrl: m.researchgate_url || undefined,
      academiaUrl: m.academia_url || undefined,
      linkedinUrl: m.linkedin_url || undefined,
      websiteUrl: m.website_url || undefined,
      displayOrder: m.display_order ?? 0,
      isActive: m.is_active ?? true,
    }));
  }

  if (projectsRes.data && projectsRes.data.length > 0) {
    result.projects = projectsRes.data.map((p) => ({
      id: p.id,
      code: p.code,
      title: p.title,
      fundingAgency: p.funding_agency,
      period: p.period,
      status: p.status,
      principalInvestigator: p.principal_investigator,
      hostResearcher: p.host_researcher || undefined,
      summary: p.summary,
      displayOrder: p.display_order ?? 0,
    }));
  }

  if (pubsRes.data && pubsRes.data.length > 0) {
    result.publications = pubsRes.data.map((p) => ({
      id: p.id,
      title: p.title,
      authors: p.authors,
      memberSlugs: Array.isArray(p.member_slugs) ? p.member_slugs : [],
      year: p.year,
      yearLabel: p.year_label || undefined,
      pubType: p.pub_type as PublicationType,
      venue: p.venue,
      doiOrUrl: p.doi_or_url || undefined,
      pdfUrl: p.pdf_url || undefined,
      awardNote: p.award_note || undefined,
      apaCitation: p.apa_citation,
      bibtex: p.bibtex || '',
    }));
  }

  if (corporaRes.data && corporaRes.data.length > 0) {
    result.corpora = corporaRes.data.map((c) => ({
      id: c.id,
      code: c.code,
      name: c.name,
      platform: c.platform,
      description: c.description,
      ethicalNote: c.ethical_note,
      displayOrder: c.display_order ?? 0,
    }));
  }

  if (kwicRes.data && kwicRes.data.length > 0) {
    result.kwicEntries = kwicRes.data.map((k) => ({
      id: k.id,
      corpusCode: k.corpus_code || 'CODOC-YT',
      sourcePlatform: k.source_platform,
      interactionType: k.interaction_type,
      leftContext: k.left_context,
      interestUnit: k.interest_unit,
      rightContext: k.right_context,
      functionalCategory: k.functional_category,
      syntacticPosition: k.syntactic_position,
      pragmaticFunction: k.pragmatic_function,
      fixationNote: k.fixation_note || '',
      isAntiexample: Boolean(k.is_antiexample),
    }));
  }

  if (newsRes.data && newsRes.data.length > 0) {
    result.news = newsRes.data.map((n) => ({
      id: n.id,
      slug: n.slug,
      title: n.title,
      category: n.category,
      publishedDate: n.published_date,
      summary: n.summary,
      body: n.body,
      imageUrl: n.image_url || undefined,
      imagePosition: n.image_position || 'center 22%',
      galleryUrls: Array.isArray(n.gallery_urls) ? n.gallery_urls : [],
      pdfUrl: n.pdf_url || undefined,
      pdfLabel: n.pdf_label || undefined,
      externalUrl: n.external_url || undefined,
      youtubeUrl: n.youtube_url || undefined,
      isFeatured: Boolean(n.is_featured),
      isPublished: n.is_published ?? true,
    }));
  }

  if (msgRes.data) {
    result.contactMessages = msgRes.data.map((m) => ({
      id: m.id,
      senderName: m.sender_name,
      senderEmail: m.sender_email,
      institution: m.institution || '',
      subjectCategory: m.subject_category,
      message: m.message,
      isRead: Boolean(m.is_read),
      createdAt: m.created_at,
    }));
  }

  return result;
}

export async function uploadFileToStorage(
  file: File,
  bucket: 'media' | 'documents',
  folder: string
): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${folder}/${Date.now()}_${safeName}`;
    const { error } = await supabase.storage.from(bucket).upload(storagePath, file, {
      cacheControl: '3600',
      upsert: true,
    });
    if (error) throw new Error(error.message);
    const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
    return data.publicUrl;
  }

  // Fallback local preview (Data URL)
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo localmente'));
    reader.readAsDataURL(file);
  });
}

export async function syncSiteSettings(s: SiteSettings): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('site_settings').upsert({
    id: 'main',
    hero_title: s.heroTitle,
    about_paragraph: s.aboutParagraph,
    hero_image_url: s.heroImageUrl,
    group_photo_url: s.groupPhotoUrl,
    instagram_url: s.instagramUrl,
    youtube_url: s.youtubeUrl,
    updated_at: new Date().toISOString(),
  });
  assertNoSupabaseError(error, 'guardar la configuración general');
}

export async function syncResearchLine(line: ResearchLine): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return line.id;
  const payload = {
    ...(isUuid(line.id) ? { id: line.id } : {}),
    tag: line.tag,
    title: line.title,
    description: line.description,
    examples: line.examples,
    antiexamples: line.antiexamples,
    display_order: line.displayOrder,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from('research_lines')
    .upsert(payload)
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar la línea de investigación');
  return data?.id ?? line.id;
}

export async function removeRow(table: string, id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase || !isUuid(id)) return;
  const { error } = await supabase.from(table).delete().eq('id', id);
  assertNoSupabaseError(error, `eliminar el registro en ${table}`);
}

export async function syncTeamMember(m: TeamMember): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return m.id;
  const payload = {
    ...(isUuid(m.id) ? { id: m.id } : {}),
    slug: m.slug,
    full_name: m.fullName,
    role_title: m.roleTitle,
    role_group: m.roleGroup ?? null,
    academic_degree: m.academicDegree,
    bio_third_person: m.bioThirdPerson,
    personal_lines: m.personalLines,
    photo_url: m.photoUrl,
    photo_position: m.photoPosition,
    institutional_email: m.institutionalEmail ?? null,
    show_email: Boolean(m.showEmail),
    orcid_url: m.orcidUrl ?? null,
    scholar_url: m.scholarUrl ?? null,
    researchgate_url: m.researchgateUrl ?? null,
    academia_url: m.academiaUrl ?? null,
    linkedin_url: m.linkedinUrl ?? null,
    website_url: m.websiteUrl ?? null,
    display_order: m.displayOrder,
    is_active: m.isActive ?? true,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from('team_members')
    .upsert(payload, { onConflict: 'slug' })
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar el integrante del equipo');
  return data?.id ?? m.id;
}

export async function syncProject(p: ProjectItem): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return p.id;
  const payload = {
    ...(isUuid(p.id) ? { id: p.id } : {}),
    code: p.code,
    title: p.title,
    funding_agency: p.fundingAgency,
    period: p.period,
    status: p.status,
    principal_investigator: p.principalInvestigator,
    host_researcher: p.hostResearcher ?? null,
    summary: p.summary,
    display_order: p.displayOrder,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from('projects').upsert(payload).select('id').single();
  assertNoSupabaseError(error, 'guardar el proyecto');
  return data?.id ?? p.id;
}

export async function syncPublication(p: PublicationItem): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return p.id;
  const payload = {
    ...(isUuid(p.id) ? { id: p.id } : {}),
    title: p.title,
    authors: p.authors,
    member_slugs: p.memberSlugs,
    year: p.year,
    year_label: p.yearLabel ?? null,
    pub_type: p.pubType,
    venue: p.venue,
    doi_or_url: p.doiOrUrl ?? null,
    pdf_url: p.pdfUrl ?? null,
    award_note: p.awardNote ?? null,
    apa_citation: p.apaCitation,
    bibtex: p.bibtex,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from('publications')
    .upsert(payload)
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar la publicación');
  return data?.id ?? p.id;
}

export async function syncCorpusCard(c: CorpusCard): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return c.id;
  const payload = {
    ...(isUuid(c.id) ? { id: c.id } : {}),
    code: c.code,
    name: c.name,
    platform: c.platform,
    description: c.description,
    ethical_note: c.ethicalNote,
    display_order: c.displayOrder ?? 0,
  };
  const { data, error } = await supabase
    .from('corpora')
    .upsert(payload, { onConflict: 'code' })
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar la ficha de corpus');
  return data?.id ?? c.id;
}

export async function syncKwicEntry(k: KwicEntry): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return k.id;
  const payload = {
    ...(isUuid(k.id) ? { id: k.id } : {}),
    corpus_code: k.corpusCode || null,
    source_platform: k.sourcePlatform,
    interaction_type: k.interactionType,
    left_context: k.leftContext,
    interest_unit: k.interestUnit,
    right_context: k.rightContext,
    functional_category: k.functionalCategory,
    syntactic_position: k.syntacticPosition,
    pragmatic_function: k.pragmaticFunction,
    fixation_note: k.fixationNote,
    is_antiexample: k.isAntiexample,
  };
  const { data, error } = await supabase
    .from('kwic_entries')
    .upsert(payload)
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar la concordancia KWIC');
  return data?.id ?? k.id;
}

export async function replaceAllKwicEntriesInCloud(entries: KwicEntry[]): Promise<KwicEntry[]> {
  if (!isSupabaseConfigured || !supabase) return entries;
  const { error: delError } = await supabase
    .from('kwic_entries')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000');
  assertNoSupabaseError(delError, 'limpiar la tabla KWIC previa');

  const saved: KwicEntry[] = [];
  for (const entry of entries) {
    const savedId = await syncKwicEntry(entry);
    saved.push({ ...entry, id: savedId });
  }
  return saved;
}

export async function syncNewsItem(n: NewsItem): Promise<string> {
  if (!isSupabaseConfigured || !supabase) return n.id;
  const payload = {
    ...(isUuid(n.id) ? { id: n.id } : {}),
    slug: n.slug,
    title: n.title,
    category: n.category,
    published_date: n.publishedDate,
    summary: n.summary,
    body: n.body,
    image_url: n.imageUrl ?? null,
    image_position: n.imagePosition ?? 'center 22%',
    gallery_urls: n.galleryUrls ?? [],
    pdf_url: n.pdfUrl ?? null,
    pdf_label: n.pdfLabel ?? null,
    external_url: n.externalUrl ?? null,
    youtube_url: n.youtubeUrl ?? null,
    is_featured: Boolean(n.isFeatured),
    is_published: n.isPublished ?? true,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from('news')
    .upsert(payload, { onConflict: 'slug' })
    .select('id')
    .single();
  assertNoSupabaseError(error, 'guardar la noticia');
  return data?.id ?? n.id;
}

export async function syncFullBackupToCloud(backup: CodocDatabase): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  await syncSiteSettings(backup.siteSettings);
  for (const line of backup.researchLines) {
    await syncResearchLine(line);
  }
  for (const member of backup.teamMembers) {
    await syncTeamMember(member);
  }
  for (const project of backup.projects) {
    await syncProject(project);
  }
  for (const pub of backup.publications) {
    await syncPublication(pub);
  }
  // Corpora debe sincronizarse antes que kwic_entries por clave foránea corpus_code
  for (const corp of backup.corpora) {
    await syncCorpusCard(corp);
  }
  await replaceAllKwicEntriesInCloud(backup.kwicEntries);
  for (const item of backup.news) {
    await syncNewsItem(item);
  }
}

export interface AdminAuditLogEntry {
  id: number;
  actorEmail: string;
  tableName: string;
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  recordId: string;
  summary: string;
  createdAt: string;
}

export async function checkIsCodocAdmin(): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const { data, error } = await supabase
    .from('admin_users')
    .select('id')
    .limit(1)
    .maybeSingle();
  if (error) return false;
  return Boolean(data?.id);
}

export async function fetchAdminAuditLogs(limit = 40): Promise<AdminAuditLogEntry[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('admin_audit_logs')
    .select('id, actor_email, table_name, action, record_id, summary, created_at')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    actorEmail: row.actor_email || 'desconocido',
    tableName: row.table_name,
    action: row.action as AdminAuditLogEntry['action'],
    recordId: row.record_id || '',
    summary: row.summary || '',
    createdAt: row.created_at,
  }));
}

export async function sendContactAndNotify(
  payload: Omit<ContactMessage, 'id' | 'isRead' | 'createdAt'>,
  honeypot = '',
  elapsedMs = 3000
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  if (honeypot.trim().length > 0) return;

  // Todo envío público pasa únicamente por la Edge Function endurecida
  // (CORS allowlist + rate limit en PostgreSQL + validación estricta + insert con service_role)
  const { data, error } = await supabase.functions.invoke('notify-contact', {
    body: {
      ...payload,
      website: honeypot,
      elapsedMs,
    },
  });

  if (error) {
    let serverMsg =
      'No pudimos registrar tu consulta en este momento. Verifica tu conexión e inténtalo nuevamente.';
    const ctx = (error as { context?: Response }).context;
    if (ctx && typeof ctx.json === 'function') {
      try {
        const body = (await ctx.json()) as { error?: string };
        if (body?.error) serverMsg = body.error;
      } catch {
        // Mantiene mensaje genérico seguro
      }
    }
    throw new Error(serverMsg);
  }

  if (data && typeof data === 'object' && 'error' in data && typeof data.error === 'string') {
    throw new Error(data.error);
  }
}

export async function syncMessageRead(id: string, isRead: boolean): Promise<void> {
  if (!isSupabaseConfigured || !supabase || !isUuid(id)) return;
  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: isRead })
    .eq('id', id);
  assertNoSupabaseError(error, 'actualizar el estado del mensaje');
}
