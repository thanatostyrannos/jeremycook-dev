// Pure contact-form logic, kept free of Cloudflare-only imports so it runs under `node --test`.

const EMAIL_RE = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,253}\.[A-Za-z]{2,24}$/;
export const LIMITS = { name: 100, email: 200, org: 120, messageMin: 10, messageMax: 5000 };

/** Remove anything that could break out of a header line. */
export function headerSafe(value) {
  return String(value ?? '').replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').trim();
}

/**
 * Validate a submitted form. Returns { ok: true, data } or { ok: false, error, status }.
 * `fields` is a plain object of strings.
 */
export function validateContact(fields) {
  const name = String(fields.name ?? '').trim();
  const email = String(fields.email ?? '').trim();
  const org = String(fields.org ?? '').trim();
  const message = String(fields.message ?? '').trim();
  const honeypot = String(fields.website ?? '').trim();

  // Bots fill the hidden field. Pretend success so they learn nothing.
  if (honeypot) return { ok: false, silent: true, status: 200, error: '' };
  if (!name || name.length > LIMITS.name) return { ok: false, status: 400, error: 'Please enter your name (up to 100 characters).' };
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) return { ok: false, status: 400, error: 'Please enter a valid email address.' };
  if (org.length > LIMITS.org) return { ok: false, status: 400, error: 'Company or team is too long.' };
  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax)
    return { ok: false, status: 400, error: 'Please write a message between 10 and 5,000 characters.' };

  return { ok: true, data: { name: headerSafe(name), email: headerSafe(email), org: headerSafe(org), message } };
}

/** Build a plain-text RFC 5322 message for Cloudflare's send_email binding. */
export function buildMime({ from, to, data, now = new Date(), id = crypto.randomUUID() }) {
  const subject = headerSafe(`Site contact from ${data.name}${data.org ? ` (${data.org})` : ''}`).slice(0, 180);
  const domain = from.split('@')[1];
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.org ? `Company or team: ${data.org}` : null,
    '',
    data.message.replace(/\r\n?/g, '\n'),
    '',
    '-- Sent from the contact form on jeremycook.dev',
  ]
    .filter((l) => l !== null)
    .join('\r\n');
  const headers = [
    `From: "jeremycook.dev" <${headerSafe(from)}>`,
    `To: <${headerSafe(to)}>`,
    `Reply-To: <${data.email}>`,
    `Subject: ${encodeHeader(subject)}`,
    `Date: ${now.toUTCString()}`,
    `Message-ID: <${id}@${domain}>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: 8bit',
  ];
  return headers.join('\r\n') + '\r\n\r\n' + body + '\r\n';
}

/** RFC 2047 encode a header value when it holds non-ASCII text. */
export function encodeHeader(value) {
  if (/^[\x20-\x7e]*$/.test(value)) return value;
  const b64 = btoa(String.fromCharCode(...new TextEncoder().encode(value)));
  return `=?UTF-8?B?${b64}?=`;
}

/** Verify a Turnstile token with Cloudflare. `fetchImpl` is injectable for tests. */
export async function verifyTurnstile({ token, secret, ip, fetchImpl = fetch }) {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!res.ok) return false;
  const out = await res.json();
  return out.success === true;
}
