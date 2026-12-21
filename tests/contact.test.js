import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact, buildMime, headerSafe, encodeHeader, verifyTurnstile } from '../src/worker/contact.js';

const good = { name: 'Ada Lovelace', email: 'ada@example.com', org: 'Analytical Engines', message: 'Hello there, I have a role for you.' };

test('accepts a well-formed submission', () => {
  const r = validateContact(good);
  assert.equal(r.ok, true);
  assert.equal(r.data.name, 'Ada Lovelace');
});

test('rejects bad email, empty name and short message', () => {
  assert.equal(validateContact({ ...good, email: 'nope' }).ok, false);
  assert.equal(validateContact({ ...good, email: 'a@b.c\r\nBcc: x@y.z' }).ok, false);
  assert.equal(validateContact({ ...good, name: '' }).ok, false);
  assert.equal(validateContact({ ...good, message: 'hi' }).ok, false);
  assert.equal(validateContact({ ...good, message: 'x'.repeat(5001) }).ok, false);
});

test('honeypot is silently dropped', () => {
  const r = validateContact({ ...good, website: 'http://spam' });
  assert.equal(r.ok, false);
  assert.equal(r.silent, true);
});

test('header values cannot inject new headers', () => {
  assert.equal(headerSafe('Bob\r\nBcc: evil@x.com'), 'Bob Bcc: evil@x.com');
  const r = validateContact({ ...good, name: 'Bob\r\nBcc: evil@x.com' });
  const mime = buildMime({ from: 'contact@jeremycook.dev', to: 'me@example.com', data: r.data, id: 'id1', now: new Date(0) });
  const headerBlock = mime.split('\r\n\r\n')[0];
  assert.ok(!/^Bcc:/m.test(headerBlock));
  assert.match(headerBlock, /^Reply-To: <ada@example.com>$/m);
  assert.match(headerBlock, /^Message-ID: <id1@jeremycook.dev>$/m);
});

test('non-ASCII subjects are RFC 2047 encoded', () => {
  assert.equal(encodeHeader('plain'), 'plain');
  assert.match(encodeHeader('José'), /^=\?UTF-8\?B\?.+\?=$/);
});

test('turnstile verification passes the token and reads success', async () => {
  let seen;
  const fake = async (url, init) => { seen = init.body.get('response'); return new Response(JSON.stringify({ success: true })); };
  assert.equal(await verifyTurnstile({ token: 'tok', secret: 's', fetchImpl: fake }), true);
  assert.equal(seen, 'tok');
  assert.equal(await verifyTurnstile({ token: '', secret: 's', fetchImpl: fake }), false);
  const nope = async () => new Response(JSON.stringify({ success: false }));
  assert.equal(await verifyTurnstile({ token: 't', secret: 's', fetchImpl: nope }), false);
});
