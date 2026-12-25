/**
 * Hardened Google Apps Script Web App backend for the Portfolio contact form.
 *
 * Setup in Google Apps Script (script.google.com):
 * 1. Paste this file into Code.gs in your Apps Script project.
 * 2. Configure Script Properties (Project Settings -> Script Properties):
 *    - TURNSTILE_SECRET_KEY (Required): Cloudflare Turnstile secret key.
 *    - RECIPIENT_EMAIL (Optional): Target inbox (defaults to shahparv100@gmail.com).
 *    - TURNSTILE_ALLOWED_HOSTNAMES (Recommended): Comma-separated allowed hostnames,
 *      e.g. "parvvcodes.github.io" (verified against Turnstile siteverify response).
 *    - SPREADSHEET_ID (Optional): Google Sheet ID if you also want to log inquiries.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 *
 * Note on IP Rate Limiting:
 * Google Apps Script Web App requests (doPost) do not expose trustworthy client IP
 * addresses. Abuse prevention therefore combines Cloudflare Turnstile verification,
 * LockService serialization, CacheService token-replay blocking, per-email cooldown/
 * hourly quotas, duplicate-payload suppression, global burst caps, and MailApp quota checks.
 */

var MAX_PAYLOAD_BYTES = 12288;
var MIN_NAME_LEN = 2;
var MAX_NAME_LEN = 120;
var MAX_EMAIL_LEN = 254;
var MIN_MESSAGE_LEN = 10;
var MAX_MESSAGE_LEN = 5000;
var MAX_TURNSTILE_TOKEN_LEN = 2048;

var EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
var TURNSTILE_TOKEN_REGEX = /^[A-Za-z0-9._-]+$/;

var ALLOWED_FIELDS = {
  name: true,
  email: true,
  message: true,
  company_website: true,
  turnstileToken: true,
};

var EMAIL_COOLDOWN_SECONDS = 60;
var EMAIL_HOURLY_LIMIT = 5;
var DUPLICATE_WINDOW_SECONDS = 300;
var GLOBAL_BURST_WINDOW_SECONDS = 600;
var GLOBAL_BURST_LIMIT = 15;
var TURNSTILE_REPLAY_TTL_SECONDS = 360;

/**
 * Explicitly reject GET requests so spreadsheet or script data is never exposed.
 */
function doGet() {
  return jsonResponse({ ok: false, error: 'Method not allowed.' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse({ ok: false, error: 'Service is busy. Please try again shortly.' });
  }

  try {
    if (!e || !e.postData || typeof e.postData.contents !== 'string') {
      return jsonResponse({ ok: false, error: 'Invalid request payload.' });
    }

    var rawContents = e.postData.contents;
    if (rawContents.length === 0) {
      return jsonResponse({ ok: false, error: 'Empty request payload.' });
    }

    var payloadBytes = Utilities.newBlob(rawContents, 'text/plain').getBytes().length;
    if (payloadBytes > MAX_PAYLOAD_BYTES) {
      return jsonResponse({ ok: false, error: 'Request payload is too large.' });
    }

    var data;
    try {
      data = JSON.parse(rawContents);
    } catch (parseErr) {
      return jsonResponse({ ok: false, error: 'Malformed JSON payload.' });
    }

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return jsonResponse({ ok: false, error: 'Invalid request format.' });
    }

    var keys = Object.keys(data);
    for (var i = 0; i < keys.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(ALLOWED_FIELDS, keys[i])) {
        return jsonResponse({ ok: false, error: 'Unexpected request fields.' });
      }
    }

    if (
      typeof data.name !== 'string' ||
      typeof data.email !== 'string' ||
      typeof data.message !== 'string' ||
      (data.company_website !== undefined && typeof data.company_website !== 'string') ||
      (data.turnstileToken !== undefined && typeof data.turnstileToken !== 'string')
    ) {
      return jsonResponse({ ok: false, error: 'Invalid field types.' });
    }

    // Silent drop if bot filled the honeypot field
    if (data.company_website && data.company_website.trim() !== '') {
      return jsonResponse({ ok: true });
    }

    var cleanName = sanitizeSingleLine(data.name);
    var cleanEmail = sanitizeSingleLine(data.email).toLowerCase();
    var cleanMessage = sanitizeMessage(data.message);

    if (cleanName.length < MIN_NAME_LEN || cleanName.length > MAX_NAME_LEN) {
      return jsonResponse({ ok: false, error: 'Please provide a valid name (2-120 characters).' });
    }
    if (cleanEmail.length === 0 || cleanEmail.length > MAX_EMAIL_LEN || !EMAIL_REGEX.test(cleanEmail)) {
      return jsonResponse({ ok: false, error: 'Please provide a valid email address.' });
    }
    if (cleanMessage.length < MIN_MESSAGE_LEN || cleanMessage.length > MAX_MESSAGE_LEN) {
      return jsonResponse({ ok: false, error: 'Please provide a message (10-5000 characters).' });
    }

    var props = PropertiesService.getScriptProperties();

    // Fail closed if Turnstile secret key is not configured
    var turnstileSecret = (props.getProperty('TURNSTILE_SECRET_KEY') || '').trim();
    if (!turnstileSecret) {
      return jsonResponse({
        ok: false,
        error: 'Contact verification is not configured. Please try again later.',
      });
    }

    var token = typeof data.turnstileToken === 'string' ? data.turnstileToken.trim() : '';
    if (
      !token ||
      token.length > MAX_TURNSTILE_TOKEN_LEN ||
      !TURNSTILE_TOKEN_REGEX.test(token)
    ) {
      return jsonResponse({ ok: false, error: 'Verification failed. Please try again.' });
    }

    var allowedHostnames = parseAllowedHostnames(props.getProperty('TURNSTILE_ALLOWED_HOSTNAMES'));
    if (!verifyTurnstileToken(turnstileSecret, token, allowedHostnames)) {
      return jsonResponse({ ok: false, error: 'Verification failed. Please try again.' });
    }

    // Server-side rate limiting & duplicate suppression
    var rateLimitResult = checkRateLimits(cleanEmail, cleanMessage);
    if (!rateLimitResult.allowed) {
      return jsonResponse({ ok: false, error: rateLimitResult.error });
    }

    // Check remaining Google MailApp quota before attempting delivery
    if (MailApp.getRemainingDailyQuota() < 1) {
      return jsonResponse({
        ok: false,
        error: 'Message delivery quota reached. Please email shahparv100@gmail.com directly.',
      });
    }

    var rawRecipient = (props.getProperty('RECIPIENT_EMAIL') || 'shahparv100@gmail.com').trim();
    var recipient = EMAIL_REGEX.test(rawRecipient) ? rawRecipient : 'shahparv100@gmail.com';
    var subject = sanitizeSingleLine('Portfolio Contact: ' + cleanName).slice(0, 160);

    // Send strictly plain-text email so untrusted input cannot be interpreted as HTML
    var plainBody =
      'New Portfolio Inquiry\n\n' +
      'Name: ' + cleanName + '\n' +
      'Email: ' + cleanEmail + '\n\n' +
      'Message:\n' + cleanMessage;

    MailApp.sendEmail({
      to: recipient,
      replyTo: cleanEmail,
      subject: subject,
      body: plainBody,
    });

    // Optional Google Sheet logging with formula-injection neutralization
    var sheetId = (props.getProperty('SPREADSHEET_ID') || '').trim();
    if (sheetId) {
      var sheet = SpreadsheetApp.openById(sheetId).getSheets()[0];
      sheet.appendRow([
        new Date().toISOString(),
        sanitizeForSheet(cleanName),
        sanitizeForSheet(cleanEmail),
        sanitizeForSheet(cleanMessage),
      ]);
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    // Never expose stack traces, internal errors, or Script Properties
    return jsonResponse({
      ok: false,
      error: 'Unable to send your message right now. Please try again later.',
    });
  } finally {
    lock.releaseLock();
  }
}

function sanitizeSingleLine(value) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\u202A-\u202E\u2066-\u2069\uFEFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeMessage(value) {
  return String(value || '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200D\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
    .trim();
}

function sanitizeForSheet(value) {
  var str = String(value || '');
  return /^[\s\u00A0]*[=+\-@\t\r\n]/.test(str) ? "'" + str : str;
}

function parseAllowedHostnames(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return [];
  return rawValue
    .split(',')
    .map(function (host) {
      return host.trim().toLowerCase();
    })
    .filter(function (host) {
      return host.length > 0;
    });
}

function sha256Hex(input) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input, Utilities.Charset.UTF_8);
  return bytes
    .map(function (b) {
      var hex = (b < 0 ? b + 256 : b).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('');
}

function checkRateLimits(email, message) {
  var cache = CacheService.getScriptCache();
  var emailHash = sha256Hex(email).slice(0, 24);
  var payloadHash = sha256Hex(email + '\n' + message).slice(0, 24);

  var globalKey = 'gl_burst';
  var globalCount = Number(cache.get(globalKey) || '0');
  if (globalCount >= GLOBAL_BURST_LIMIT) {
    return { allowed: false, error: 'Service is temporarily busy. Please try again later.' };
  }

  var dupKey = 'dup_' + payloadHash;
  if (cache.get(dupKey)) {
    return { allowed: false, error: 'Duplicate message detected. Please wait before resending.' };
  }

  var cooldownKey = 'cd_' + emailHash;
  if (cache.get(cooldownKey)) {
    return { allowed: false, error: 'Please wait a minute before sending another message.' };
  }

  var hourlyKey = 'hr_' + emailHash;
  var hourlyCount = Number(cache.get(hourlyKey) || '0');
  if (hourlyCount >= EMAIL_HOURLY_LIMIT) {
    return { allowed: false, error: 'Too many messages sent recently. Please try again later.' };
  }

  cache.put(globalKey, String(globalCount + 1), GLOBAL_BURST_WINDOW_SECONDS);
  cache.put(dupKey, '1', DUPLICATE_WINDOW_SECONDS);
  cache.put(cooldownKey, '1', EMAIL_COOLDOWN_SECONDS);
  cache.put(hourlyKey, String(hourlyCount + 1), 3600);

  return { allowed: true };
}

function verifyTurnstileToken(secret, token, allowedHostnames) {
  try {
    var cache = CacheService.getScriptCache();
    var tokenKey = 'ts_' + sha256Hex(token).slice(0, 32);
    if (cache.get(tokenKey)) {
      return false;
    }

    var response = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'post',
      payload: {
        secret: secret,
        response: token,
      },
      muteHttpExceptions: true,
    });

    // Mark token as seen locally regardless of outcome to prevent replay attempts
    cache.put(tokenKey, '1', TURNSTILE_REPLAY_TTL_SECONDS);

    if (response.getResponseCode() !== 200) return false;
    var parsed = JSON.parse(response.getContentText());
    if (!parsed || parsed.success !== true) return false;

    if (allowedHostnames && allowedHostnames.length > 0) {
      var host = typeof parsed.hostname === 'string' ? parsed.hostname.trim().toLowerCase() : '';
      if (!host || allowedHostnames.indexOf(host) === -1) {
        return false;
      }
    }

    return true;
  } catch (err) {
    return false;
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
