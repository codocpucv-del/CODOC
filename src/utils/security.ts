// Utilidades centrales de seguridad frontend — CODOC · ILCL · PUCV

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const FORMULA_PREFIX = /^[\t\r]*[=+\-@]/;

/**
 * Sanitiza enlaces externos o relativos para prevenir XSS vía `javascript:`, `vbscript:` o `data:`.
 */
export function sanitizeHref(
  url?: string | null,
  options?: { allowMailto?: boolean }
): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Permite rutas relativas del sitio (bloqueando //protocol-relative)
  if ((trimmed.startsWith('./') || trimmed.startsWith('/')) && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === 'https:' || protocol === 'http:') {
      return parsed.toString();
    }
    if (options?.allowMailto && protocol === 'mailto:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Sanitiza URLs de medios (imágenes/PDFs), bloqueando `data:text/html` o `data:image/svg+xml`.
 */
export function sanitizeMediaSrc(url?: string | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if ((trimmed.startsWith('./') || trimmed.startsWith('/')) && !trimmed.startsWith('//')) {
    return trimmed;
  }

  if (trimmed.startsWith('data:')) {
    if (/^data:image\/(png|jpeg|jpg|webp);base64,/i.test(trimmed)) {
      return trimmed;
    }
    if (/^data:application\/pdf;base64,/i.test(trimmed)) {
      return trimmed;
    }
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === 'https:' || protocol === 'http:' || protocol === 'blob:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Convierte URLs de YouTube en embeds privacy-enhanced (`youtube-nocookie.com`).
 */
export function toSafeYoutubeEmbed(url?: string | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0` : null;
}

/**
 * Neutraliza CSV Formula Injection (Excel/Calc) y escapa comillas RFC 4180.
 */
export function escapeCsvCell(value: string): string {
  const safe = FORMULA_PREFIX.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Verifica los magic bytes reales del archivo antes de subirlo a Supabase Storage.
 */
export async function validateFileMagicBytes(
  file: File,
  expected: 'image' | 'pdf'
): Promise<boolean> {
  try {
    const buf = await file.slice(0, 12).arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (bytes.length < 4) return false;

    if (expected === 'pdf') {
      // %PDF-
      return (
        bytes.length >= 5 &&
        bytes[0] === 0x25 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x44 &&
        bytes[3] === 0x46 &&
        bytes[4] === 0x2d
      );
    }

    // PNG: 89 50 4E 47 0D 0A 1A 0A
    const isPng =
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a;

    // JPEG: FF D8 FF
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

    // WebP: RIFF....WEBP
    const isWebp =
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50;

    return isPng || isJpeg || isWebp;
  } catch {
    return false;
  }
}

/**
 * Parsea JSON eliminando claves peligrosas (prevención de Prototype Pollution).
 */
export function safeJsonParse<T>(raw: string): T {
  return JSON.parse(raw, (key, value) => {
    if (DANGEROUS_KEYS.has(key)) return undefined;
    return value;
  }) as T;
}

/**
 * Política mínima de fortaleza de contraseña para cuentas editoriales CODOC.
 */
export function validatePasswordStrength(password: string): {
  valid: boolean;
  reason?: string;
} {
  if (password.length < 12) {
    return { valid: false, reason: 'La contraseña debe tener al menos 12 caracteres.' };
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
    return { valid: false, reason: 'Incluye al menos una letra mayúscula y una minúscula.' };
  }
  if (!/\d/.test(password)) {
    return { valid: false, reason: 'Incluye al menos un número.' };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, reason: 'Incluye al menos un símbolo (por ejemplo ! @ # $ %).' };
  }
  return { valid: true };
}
