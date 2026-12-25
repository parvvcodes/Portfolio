export const CONTACT_LIMITS = {
  MIN_NAME: 2,
  MAX_NAME: 120,
  MAX_EMAIL: 254,
  MIN_MESSAGE: 10,
  MAX_MESSAGE: 5000,
};

// Practical RFC-compatible email format that blocks commas, semicolons, quotes, brackets, and spaces
export const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Strips C0 controls, DEL, C1 controls, zero-width & bidi override chars
const SINGLE_LINE_UNSAFE_CHARS =
  /[\u0000-\u001F\u007F-\u009F\u200B-\u200D\u202A-\u202E\u2066-\u2069\uFEFF]/g;

// Preserves \n (0x0A) and \t (0x09) for multi-line messages while stripping all other control/bidi chars
const MULTILINE_UNSAFE_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200D\u202A-\u202E\u2066-\u2069\uFEFF]/g;

export function sanitizeSingleLine(value) {
  return String(value ?? '')
    .replace(SINGLE_LINE_UNSAFE_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function sanitizeMessage(value) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(MULTILINE_UNSAFE_CHARS, '')
    .trim();
}

export function validateContactForm({ name, email, message }) {
  const errors = {};
  const cleanName = sanitizeSingleLine(name);
  const cleanEmail = sanitizeSingleLine(email).toLowerCase();
  const cleanMessage = sanitizeMessage(message);

  if (cleanName.length < CONTACT_LIMITS.MIN_NAME || cleanName.length > CONTACT_LIMITS.MAX_NAME) {
    errors.name = 'Please enter your name (2–120 characters).';
  }

  if (
    cleanEmail.length === 0 ||
    cleanEmail.length > CONTACT_LIMITS.MAX_EMAIL ||
    !EMAIL_PATTERN.test(cleanEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (
    cleanMessage.length < CONTACT_LIMITS.MIN_MESSAGE ||
    cleanMessage.length > CONTACT_LIMITS.MAX_MESSAGE
  ) {
    errors.message = 'Please enter a short message (10–5000 characters).';
  }

  return {
    errors,
    sanitized: {
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    },
  };
}

/**
 * Ensures only short, plain-text, non-HTML error messages reach the UI.
 */
export function sanitizeServerError(rawError, fallbackMessage) {
  if (typeof rawError !== 'string') return fallbackMessage;
  const cleaned = sanitizeSingleLine(rawError);
  if (!cleaned || cleaned.length > 160 || /[<>]/.test(cleaned)) {
    return fallbackMessage;
  }
  return cleaned;
}
