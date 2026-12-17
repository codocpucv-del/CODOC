// Supabase Edge Function: notify-contact (Endurecida)
// Desplegar con: supabase functions deploy notify-contact --no-verify-jwt
// Secrets opcionales en Supabase Dashboard:
//   RESEND_API_KEY       -> API key gratuita de Resend (plan Free: 3.000 correos/mes)
//   CONTACT_NOTIFY_EMAIL -> codoc.pucv@gmail.com
//   CONTACT_FROM_EMAIL   -> CODOC · ILCL · PUCV <contacto@grupocodoc.com> (dominio verificado en Resend)
//   ALLOWED_ORIGINS      -> Lista adicional separada por comas (ej. https://preview.codoc.pucv.cl)
//   RATE_LIMIT_SALT      -> Sal privada para hashear IPs en el control de tasa

import { createClient } from 'jsr:@supabase/supabase-js@2';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://grupocodoc.com',
  'https://www.grupocodoc.com',
  'https://codoc.pucv.cl',
  'https://www.codoc.pucv.cl',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

const ALLOWED_SUBJECT_CATEGORIES = new Set([
  'Solicitud de corpus completo',
  'Talleres y vinculación escolar / universitaria',
  'Colaboración académica o investigación',
  'Consulta sobre publicaciones o tesis',
  'Otro',
  'Consulta general',
]);

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;
const MAX_BODY_BYTES = 16_384;

interface ContactPayload {
  senderName?: unknown;
  senderEmail?: unknown;
  institution?: unknown;
  subjectCategory?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot anti-spam
  elapsedMs?: unknown; // Tiempo de llenado anti-bot
}

function getAllowedOrigins(): Set<string> {
  const extra = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

function buildCorsHeaders(origin: string | null, allowed: Set<string>): Record<string, string> {
  const base: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
  if (origin && allowed.has(origin)) {
    base['Access-Control-Allow-Origin'] = origin;
  }
  return base;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json; charset=utf-8',
      ...(extraHeaders ?? {}),
    },
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hasHeaderInjection(s: string): boolean {
  return /[\r\n]/.test(s);
}

async function hashClientIp(req: Request): Promise<string> {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip =
    req.headers.get('cf-connecting-ip')?.trim() ||
    forwarded ||
    req.headers.get('x-real-ip')?.trim() ||
    'unknown';
  const salt = Deno.env.get('RATE_LIMIT_SALT') ?? 'codoc-pucv-rl-v1';
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req: Request) => {
  const allowedOrigins = getAllowedOrigins();
  const origin = req.headers.get('origin');
  const corsHeaders = buildCorsHeaders(origin, allowedOrigins);

  // Bloqueo estricto de orígenes externos no autorizados
  if (origin && !allowedOrigins.has(origin)) {
    return jsonResponse({ error: 'Origen no autorizado' }, 403, corsHeaders);
  }

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Método no permitido' }, 405, corsHeaders);
  }

  try {
    const rawText = await req.text();
    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Solicitud demasiado grande' }, 413, corsHeaders);
    }

    let body: ContactPayload;
    try {
      body = JSON.parse(rawText) as ContactPayload;
    } catch {
      return jsonResponse({ error: 'Formato JSON inválido' }, 400, corsHeaders);
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonResponse({ error: 'Solicitud inválida' }, 400, corsHeaders);
    }

    // Bloqueo silencioso de bots si llenan el campo honeypot
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    // Bloqueo silencioso si el formulario se envió en menos de 1.5 segundos
    if (typeof body.elapsedMs === 'number' && Number.isFinite(body.elapsedMs) && body.elapsedMs < 1500) {
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    const senderName = typeof body.senderName === 'string' ? body.senderName.trim() : '';
    const senderEmail = typeof body.senderEmail === 'string' ? body.senderEmail.trim().toLowerCase() : '';
    const institution = typeof body.institution === 'string' ? body.institution.trim() : '';
    const rawCategory =
      typeof body.subjectCategory === 'string' ? body.subjectCategory.trim() : 'Consulta general';
    const subjectCategory = ALLOWED_SUBJECT_CATEGORIES.has(rawCategory)
      ? rawCategory
      : 'Consulta general';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (
      senderName.length < 2 ||
      senderName.length > 120 ||
      hasHeaderInjection(senderName)
    ) {
      return jsonResponse(
        { error: 'Ingresa un nombre válido (entre 2 y 120 caracteres).' },
        400,
        corsHeaders
      );
    }

    if (
      senderEmail.length < 5 ||
      senderEmail.length > 180 ||
      hasHeaderInjection(senderEmail) ||
      !EMAIL_REGEX.test(senderEmail)
    ) {
      return jsonResponse({ error: 'Ingresa un correo electrónico válido.' }, 400, corsHeaders);
    }

    if (institution.length > 160 || hasHeaderInjection(institution)) {
      return jsonResponse(
        { error: 'El nombre de la institución no puede superar 160 caracteres.' },
        400,
        corsHeaders
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return jsonResponse(
        { error: 'El mensaje debe tener entre 10 y 4.000 caracteres.' },
        400,
        corsHeaders
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
      return jsonResponse(
        { error: 'Servicio temporalmente no disponible. Intenta más tarde.' },
        503,
        corsHeaders
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Rate limiting compartido en PostgreSQL (IP hasheada con SHA-256)
    const ipHash = await hashClientIp(req);
    const { data: rlData, error: rlError } = await supabaseAdmin.rpc('check_contact_rate_limit', {
      p_ip_hash: ipHash,
      p_max_per_ip: 5,
      p_window_minutes: 15,
      p_max_global_hour: 40,
    });

    if (rlError) {
      console.error('Rate limit RPC error:', rlError.message);
    } else if (rlData && rlData.allowed === false) {
      const retryAfter = String(rlData.retry_after_seconds ?? 900);
      return jsonResponse(
        {
          error:
            'Has enviado demasiadas consultas en poco tiempo. Espera unos minutos e inténtalo nuevamente.',
        },
        429,
        corsHeaders,
        { 'Retry-After': retryAfter }
      );
    }

    // Persistencia segura en contact_messages (único canal autorizado)
    const { error: insertError } = await supabaseAdmin.from('contact_messages').insert({
      sender_name: senderName,
      sender_email: senderEmail,
      institution: institution || null,
      subject_category: subjectCategory,
      message,
    });

    if (insertError) {
      console.error('Contact insert failed:', insertError.message);
      return jsonResponse(
        { error: 'No pudimos registrar tu consulta en este momento. Inténtalo nuevamente.' },
        500,
        corsHeaders
      );
    }

    // Notificación opcional vía Resend
    const resendKey = Deno.env.get('RESEND_API_KEY');
    const notifyEmail = Deno.env.get('CONTACT_NOTIFY_EMAIL') ?? 'codoc.pucv@gmail.com';
    const fromEmail =
      Deno.env.get('CONTACT_FROM_EMAIL') ?? 'CODOC · ILCL · PUCV <contacto@grupocodoc.com>';

    if (!resendKey) {
      return jsonResponse({ ok: true, emailSent: false }, 200, corsHeaders);
    }

    const html = `
      <div style="font-family:Roboto,Arial,sans-serif;max-width:600px;color:#17202E;line-height:1.6;">
        <div style="background:#0A2647;color:#fff;padding:16px 20px;border-bottom:3px solid #A81916;">
          <strong>Nuevo mensaje desde el sitio web CODOC · PUCV</strong>
        </div>
        <div style="padding:20px;border:1px solid #E0E3E8;border-top:0;">
          <p><strong>Motivo:</strong> ${escapeHtml(subjectCategory)}</p>
          <p><strong>Nombre:</strong> ${escapeHtml(senderName)}</p>
          <p><strong>Correo de respuesta:</strong> ${escapeHtml(senderEmail)}</p>
          <p><strong>Institución:</strong> ${escapeHtml(institution || 'No indicada')}</p>
          <hr style="border:0;border-top:1px solid #E0E3E8;margin:16px 0;" />
          <p style="white-space:pre-line;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyEmail],
        reply_to: senderEmail,
        subject: `[CODOC Web] ${subjectCategory} — ${senderName}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      console.error('Resend API status:', resendRes.status);
      return jsonResponse({ ok: true, emailSent: false }, 200, corsHeaders);
    }

    return jsonResponse({ ok: true, emailSent: true }, 200, corsHeaders);
  } catch (err) {
    console.error('Unhandled notify-contact error:', err);
    return jsonResponse(
      { error: 'Ocurrió un error al procesar tu solicitud. Inténtalo más tarde.' },
      500,
      corsHeaders
    );
  }
});
