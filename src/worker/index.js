// Cloudflare Worker entry. Static pages are served from dist/ by the ASSETS binding;
// this code only runs for /api/* (see run_worker_first in wrangler.jsonc) and for the cron trigger.
import { EmailMessage } from 'cloudflare:email';
import { validateContact, buildMime, verifyTurnstile } from './contact.js';
import { checkOnce, appendSample, summarize, KV_KEY } from './status.js';

const json = (status, obj, extra = {}) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

async function handleContact(request, env) {
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed.' });

  const ip = request.headers.get('cf-connecting-ip') ?? '';
  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip || 'unknown' });
    if (!success) return json(429, { error: 'Too many messages. Please try again in a minute.' });
  }

  let form;
  try {
    form = Object.fromEntries(await request.formData());
  } catch {
    return json(400, { error: 'Could not read the form.' });
  }

  const result = validateContact(form);
  if (result.silent) return json(200, { ok: true });
  if (!result.ok) return json(result.status, { error: result.error });

  if (!env.TURNSTILE_SECRET_KEY) return json(503, { error: 'The form is not set up yet. Please email me instead.' });
  const human = await verifyTurnstile({ token: form['cf-turnstile-response'], secret: env.TURNSTILE_SECRET_KEY, ip });
  if (!human) return json(400, { error: 'Please complete the check and try again.' });

  if (!env.CONTACT_EMAIL || !env.CONTACT_FROM || !env.CONTACT_TO)
    return json(503, { error: 'The form is not set up yet. Please email me instead.' });

  const raw = buildMime({ from: env.CONTACT_FROM, to: env.CONTACT_TO, data: result.data });
  try {
    await env.CONTACT_EMAIL.send(new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, raw));
  } catch (err) {
    console.error('contact send failed', err?.message);
    return json(502, { error: 'The message could not be sent. Please email me instead.' });
  }
  return json(200, { ok: true });
}

// Live status panel: what the cron checks recorded, plus where this request was served from.
async function handleStatus(request, env) {
  if (request.method !== 'GET') return json(405, { error: 'Method not allowed.' });
  const started = Date.now();
  const samples = env.STATUS_KV ? ((await env.STATUS_KV.get(KV_KEY, 'json')) ?? []) : [];
  const summary = summarize(samples);
  return json(
    200,
    { ...summary, edge: request.cf?.colo ?? null, workerMs: Date.now() - started, configured: Boolean(env.STATUS_KV) },
    { 'cache-control': 'public, max-age=30' },
  );
}

export async function recordCheck(env, deps = {}) {
  if (!env.STATUS_KV || !env.STATUS_TARGET) return null;
  const sample = await checkOnce({ url: env.STATUS_TARGET, ...deps });
  const samples = (await env.STATUS_KV.get(KV_KEY, 'json')) ?? [];
  await env.STATUS_KV.put(KV_KEY, JSON.stringify(appendSample(samples, sample)));
  return sample;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') return handleContact(request, env);
    if (url.pathname === '/api/status') return handleStatus(request, env);
    if (url.pathname.startsWith('/api/')) return json(404, { error: 'Not found.' });
    return env.ASSETS.fetch(request);
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(recordCheck(env));
  },
};
