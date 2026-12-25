const SAFE_EXTERNAL_PROTOCOLS = new Set(['https:']);
const SAFE_RELATIVE_PREFIX = /^(\/[^/\\]|\.\/|\.\.\/|#)/;

/**
 * Validates and sanitizes a URL before rendering it in an href or passing to window.open.
 * Blocks javascript:, data:, vbscript:, file:, and protocol-relative (//) URLs.
 */
export function sanitizeHref(
  rawUrl,
  { allowRelative = true, allowMailto = false, allowTel = false, allowHash = false } = {}
) {
  if (typeof rawUrl !== 'string') return null;

  // Strip ASCII control characters and surrounding whitespace
  const cleaned = rawUrl.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return null;

  if (allowHash && cleaned.startsWith('#')) {
    return /^#[A-Za-z0-9_-]+$/.test(cleaned) ? cleaned : null;
  }

  if (allowRelative && SAFE_RELATIVE_PREFIX.test(cleaned)) {
    return cleaned;
  }

  let parsed;
  try {
    parsed = new URL(cleaned);
  } catch {
    return null;
  }

  if (SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
    return parsed.href;
  }

  if (allowMailto && parsed.protocol === 'mailto:') {
    const address = parsed.pathname.trim();
    return /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(address) ? cleaned : null;
  }

  if (allowTel && parsed.protocol === 'tel:') {
    const digits = parsed.pathname.trim();
    return /^\+?[0-9\s().-]{6,20}$/.test(digits) ? cleaned : null;
  }

  return null;
}

/**
 * Validates that a contact endpoint points to an HTTPS Google Apps Script Web App deployment.
 */
export function isValidAppsScriptUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'script.google.com' &&
      parsed.pathname.startsWith('/macros/s/')
    );
  } catch {
    return false;
  }
}

/**
 * Safely opens a validated external or relative URL in a new tab with reverse-tabnabbing protection.
 */
export function safeOpenExternal(rawUrl, options = { allowRelative: true }) {
  const safeUrl = sanitizeHref(rawUrl, options);
  if (!safeUrl || typeof window === 'undefined') return false;
  window.open(safeUrl, '_blank', 'noopener,noreferrer');
  return true;
}
