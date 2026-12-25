import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import {
  CONTACT_LIMITS,
  validateContactForm,
  sanitizeServerError,
} from '../src/utils/validation.js';
import { sanitizeHref, isValidAppsScriptUrl } from '../src/utils/url.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function createAppsScriptHarness({
  props = {
    TURNSTILE_SECRET_KEY: 'test-secret',
    TURNSTILE_ALLOWED_HOSTNAMES: 'parvvcodes.github.io',
    RECIPIENT_EMAIL: 'shahparv100@gmail.com',
    SPREADSHEET_ID: 'sheet-123',
  },
  siteverifyResponse = { success: true, hostname: 'parvvcodes.github.io' },
  siteverifyStatus = 200,
  remainingQuota = 100,
} = {}) {
  const cacheStore = new Map();
  const sentEmails = [];
  const sheetRows = [];
  const fetchCalls = [];
  let lockBusy = false;

  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    String,
    Number,
    Boolean,
    Array,
    Object,
    RegExp,
    Error,
    LockService: {
      getScriptLock: () => ({
        tryLock: () => !lockBusy,
        releaseLock: () => {},
      }),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (k) => (Object.prototype.hasOwnProperty.call(props, k) ? props[k] : null),
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (k) => (cacheStore.has(k) ? cacheStore.get(k) : null),
        put: (k, v) => cacheStore.set(k, String(v)),
      }),
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'SHA_256' },
      Charset: { UTF_8: 'UTF_8' },
      newBlob: (str) => ({
        getBytes: () => Buffer.from(str, 'utf8'),
      }),
      computeDigest: (_alg, input) => {
        const buf = crypto.createHash('sha256').update(String(input), 'utf8').digest();
        return Array.from(buf, (b) => (b > 127 ? b - 256 : b));
      },
    },
    UrlFetchApp: {
      fetch: (url, opts) => {
        fetchCalls.push({ url, opts });
        return {
          getResponseCode: () => siteverifyStatus,
          getContentText: () => JSON.stringify(siteverifyResponse),
        };
      },
    },
    MailApp: {
      getRemainingDailyQuota: () => remainingQuota,
      sendEmail: (msg) => sentEmails.push(msg),
    },
    SpreadsheetApp: {
      openById: () => ({
        getSheets: () => [
          {
            appendRow: (row) => sheetRows.push(row),
          },
        ],
      }),
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (text) => ({
        setMimeType: () => ({
          getContent: () => text,
        }),
      }),
    },
  };

  const code = fs.readFileSync(path.join(ROOT, 'apps-script/Code.gs'), 'utf8');
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);

  const post = (rawBody) => {
    const out = sandbox.doPost({
      postData: rawBody === undefined ? undefined : { contents: rawBody },
    });
    return JSON.parse(out.getContent());
  };

  const get = () => JSON.parse(sandbox.doGet().getContent());

  return { post, get, sentEmails, sheetRows, fetchCalls, setLockBusy: (v) => (lockBusy = v) };
}

test('Frontend validation: accepts valid contact form input', () => {
  const { errors, sanitized } = validateContactForm({
    name: '  Parv   Shah ',
    email: ' Parv.Shah@Example.com ',
    message: 'Hello, I would like to discuss a data engineering internship.',
  });
  assert.deepEqual(errors, {});
  assert.equal(sanitized.name, 'Parv Shah');
  assert.equal(sanitized.email, 'parv.shah@example.com');
});

test('Frontend validation: rejects empty, oversized, and header-injected inputs', () => {
  const empty = validateContactForm({ name: '', email: '', message: '' });
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactForm({
    name: 'Alice',
    email: 'alice,bcc@evil.com',
    message: 'Valid length message body.',
  });
  assert.ok(badEmail.errors.email);

  const oversized = validateContactForm({
    name: 'A'.repeat(CONTACT_LIMITS.MAX_NAME + 1),
    email: `${'a'.repeat(245)}@example.com`,
    message: 'M'.repeat(CONTACT_LIMITS.MAX_MESSAGE + 1),
  });
  assert.ok(oversized.errors.name);
  assert.ok(oversized.errors.email);
  assert.ok(oversized.errors.message);
});

test('Frontend error sanitization: blocks HTML and oversized error strings', () => {
  assert.equal(sanitizeServerError('<script>alert(1)</script>', 'Fallback'), 'Fallback');
  assert.equal(sanitizeServerError('x'.repeat(200), 'Fallback'), 'Fallback');
  assert.equal(sanitizeServerError('Please wait a minute.', 'Fallback'), 'Please wait a minute.');
});

test('URL sanitization: blocks dangerous schemes and validates Apps Script endpoint', () => {
  assert.equal(sanitizeHref('javascript:alert(1)'), null);
  assert.equal(sanitizeHref('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeHref('vbscript:msgbox(1)'), null);
  assert.equal(sanitizeHref('//evil.com/phish'), null);
  assert.equal(sanitizeHref('http://insecure.example.com'), null);

  assert.equal(
    sanitizeHref('https://github.com/parvvcodes', { allowRelative: false }),
    'https://github.com/parvvcodes'
  );
  assert.equal(
    sanitizeHref('./videos/repolens.mp4', { allowRelative: true }),
    './videos/repolens.mp4'
  );
  assert.equal(
    sanitizeHref('mailto:shahparv100@gmail.com', { allowRelative: false, allowMailto: true }),
    'mailto:shahparv100@gmail.com'
  );

  assert.equal(
    isValidAppsScriptUrl('https://script.google.com/macros/s/AKfycb123/exec'),
    true
  );
  assert.equal(isValidAppsScriptUrl('http://script.google.com/macros/s/AKfycb123/exec'), false);
  assert.equal(isValidAppsScriptUrl('https://evil.com/macros/s/AKfycb123/exec'), false);
});

test('Apps Script: doGet explicitly denied and never exposes data', () => {
  const { get } = createAppsScriptHarness();
  assert.deepEqual(get(), { ok: false, error: 'Method not allowed.' });
});

test('Apps Script: normal submission sends plain-text email and logs sanitized sheet row', () => {
  const { post, sentEmails, sheetRows, fetchCalls } = createAppsScriptHarness();
  const res = post(
    JSON.stringify({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      message: '<b>Hello</b>\nInterested in collaborating.',
      company_website: '',
      turnstileToken: 'valid-token-123',
    })
  );

  assert.deepEqual(res, { ok: true });
  assert.equal(fetchCalls.length, 1);
  assert.equal(sentEmails.length, 1);
  assert.equal(sentEmails[0].htmlBody, undefined);
  assert.equal(sentEmails[0].replyTo, 'rahul@example.com');
  assert.equal(sheetRows.length, 1);
  assert.equal(sheetRows[0][1], 'Rahul Sharma');
});

test('Apps Script: rejects invalid email, empty form, oversized message, malformed JSON, and unexpected payloads', () => {
  const { post, sentEmails } = createAppsScriptHarness();

  assert.equal(post('').ok, false);
  assert.equal(post('{bad json').ok, false);
  assert.equal(post('[]').ok, false);
  assert.equal(post('"hello"').ok, false);
  assert.equal(
    post(
      JSON.stringify({
        name: 12345,
        email: 'user@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'tok1',
      })
    ).ok,
    false
  );
  assert.equal(
    post(
      JSON.stringify({
        name: 'User',
        email: 'user@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'tok2',
        unexpectedField: 'attack',
      })
    ).ok,
    false
  );
  assert.equal(
    post(
      JSON.stringify({
        name: 'User',
        email: 'user,bcc@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'tok3',
      })
    ).ok,
    false
  );
  assert.equal(
    post(
      JSON.stringify({
        name: 'User',
        email: 'user@example.com',
        message: 'M'.repeat(5001),
        turnstileToken: 'tok4',
      })
    ).ok,
    false
  );
  assert.equal(post('x'.repeat(12289)).ok, false);
  assert.equal(sentEmails.length, 0);
});

test('Apps Script: honeypot-filled submission silently drops without sending email or calling Turnstile', () => {
  const { post, sentEmails, fetchCalls } = createAppsScriptHarness();
  const res = post(
    JSON.stringify({
      name: 'Bot',
      email: 'bot@example.com',
      message: 'Buy cheap things now please!',
      company_website: 'https://spam.example',
    })
  );
  assert.deepEqual(res, { ok: true });
  assert.equal(sentEmails.length, 0);
  assert.equal(fetchCalls.length, 0);
});

test('Apps Script: Turnstile missing secret, missing token, invalid token, hostname mismatch, and token reuse', () => {
  // Missing secret key fails closed
  const noSecret = createAppsScriptHarness({ props: {} });
  assert.equal(
    noSecret.post(
      JSON.stringify({
        name: 'User',
        email: 'u@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'tok-abc',
      })
    ).ok,
    false
  );

  // Missing token
  const missingTok = createAppsScriptHarness();
  assert.equal(
    missingTok.post(
      JSON.stringify({
        name: 'User',
        email: 'u@example.com',
        message: 'Valid length message body.',
      })
    ).ok,
    false
  );

  // Invalid token response from Cloudflare
  const badTok = createAppsScriptHarness({
    siteverifyResponse: { success: false, 'error-codes': ['invalid-input-response'] },
  });
  assert.equal(
    badTok.post(
      JSON.stringify({
        name: 'User',
        email: 'u@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'bad-tok',
      })
    ).ok,
    false
  );

  // Hostname mismatch
  const wrongHost = createAppsScriptHarness({
    siteverifyResponse: { success: true, hostname: 'attacker.example' },
  });
  assert.equal(
    wrongHost.post(
      JSON.stringify({
        name: 'User',
        email: 'u@example.com',
        message: 'Valid length message body.',
        turnstileToken: 'host-tok',
      })
    ).ok,
    false
  );

  // Reused token blocked locally without hitting Siteverify twice
  const replay = createAppsScriptHarness();
  const payload = JSON.stringify({
    name: 'User',
    email: 'u@example.com',
    message: 'Valid length message body.',
    turnstileToken: 'one-time-tok',
  });
  assert.equal(replay.post(payload).ok, true);
  assert.equal(replay.post(payload).ok, false);
  assert.equal(replay.fetchCalls.length, 1);
});

test('Apps Script: repeated submissions rate-limited and Sheet formula injection neutralized', () => {
  const { post, sentEmails, sheetRows } = createAppsScriptHarness();

  const first = post(
    JSON.stringify({
      name: '=HYPERLINK("http://evil","Click")',
      email: 'alice@example.com',
      message: '  =CMD|"/C calc"!A0 is a formula attempt.',
      turnstileToken: 'tok-1',
    })
  );
  assert.equal(first.ok, true);
  assert.equal(sheetRows[0][1].startsWith("'="), true);
  assert.equal(sheetRows[0][3].startsWith("'="), true);

  // Immediate repeat by same email hits duplicate/cooldown limit
  const second = post(
    JSON.stringify({
      name: 'Alice',
      email: 'alice@example.com',
      message: 'Another message right away.',
      turnstileToken: 'tok-2',
    })
  );
  assert.equal(second.ok, false);
  assert.equal(sentEmails.length, 1);
});

test('Apps Script: MailApp quota exhaustion handled safely without stack traces', () => {
  const { post } = createAppsScriptHarness({ remainingQuota: 0 });
  const res = post(
    JSON.stringify({
      name: 'Alice',
      email: 'alice@example.com',
      message: 'Hello there, testing quota handling.',
      turnstileToken: 'tok-quota',
    })
  );
  assert.equal(res.ok, false);
  assert.match(res.error, /quota/i);
});

test('All external target="_blank" links across components include rel="noopener noreferrer"', () => {
  const componentsDir = path.join(ROOT, 'src/components');
  const files = fs.readdirSync(componentsDir).filter((f) => f.endsWith('.jsx'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(componentsDir, file), 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, idx) => {
      if (line.includes('target="_blank"') || line.includes("target={external ? '_blank'")) {
        const windowText = lines.slice(idx, idx + 4).join(' ');
        assert.ok(
          windowText.includes('noopener noreferrer'),
          `Missing rel="noopener noreferrer" near ${file}:${idx + 1}`
        );
      }
    });
  }
});
