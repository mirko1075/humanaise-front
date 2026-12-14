// Run: node scripts/check-lead-serigrafie-api.ts  (Node >= 22.18 strips types natively)
// Synthetic data only: no request leaves this process (fetch is stubbed).
import assert from 'node:assert/strict';
import { validate, buildPayload, POST, OPTIONS, PRIVACY_VERSION as API_PRIVACY_VERSION } from '../api/lead-serigrafie.ts';
import {
  LAVORAZIONI,
  FASCE_DIPENDENTI,
  CANALI_ORDINI,
  INTERESSE,
  PRIVACY_VERSION,
} from '../src/constants/verticals/serigrafie.ts';

const ok = {
  submission_id: '3f1c2b9e-8a7d-4c6b-9e5f-1a2b3c4d5e6f',
  elapsed_ms: 12000,
  azienda: 'Serigrafia Test Srl',
  email: 'Test.Lead@example.com',
  referente: '',
  sito: 'www.example.com',
  lavorazioni: ['serigrafia', 'ricamo'],
  fascia_dipendenti: '3-10',
  canali_ordini: ['email', 'whatsapp'],
  strumenti: 'Excel',
  criticita: 'Gli ordini WhatsApp vanno ricopiati a mano',
  interesse: 'pilota',
  privacy_ack: true,
  marketing_opt_in: false,
  page_url: 'https://humanaise.com/it/soluzioni/serigrafie',
};

// Frontend and API option lists must not drift.
assert.deepEqual([...OPTIONS.lavorazioni], LAVORAZIONI.map((o) => o.value));
assert.deepEqual([...OPTIONS.fascia_dipendenti], FASCE_DIPENDENTI.map((o) => o.value));
assert.deepEqual([...OPTIONS.canali_ordini], CANALI_ORDINI.map((o) => o.value));
assert.deepEqual([...OPTIONS.interesse], INTERESSE.map((o) => o.value));
assert.equal(API_PRIVACY_VERSION, PRIVACY_VERSION);

// Valid submit
const r = validate(ok);
assert.ok('data' in r);
if ('data' in r) {
  assert.equal(r.data.email, 'test.lead@example.com');
  assert.equal(r.data.marketing_opt_in, false);
}
// Optional fields may be missing entirely
assert.ok('data' in validate({ ...ok, referente: undefined, sito: undefined, canali_ordini: undefined, fascia_dipendenti: undefined, interesse: undefined, strumenti: undefined, marketing_opt_in: undefined }));

// Spam: honeypot and too-fast submits are silently accepted
assert.deepEqual(validate({ ...ok, 'bot-field': 'x' }), { spam: true });
assert.deepEqual(validate({ ...ok, elapsed_ms: 300 }), { spam: true });
assert.deepEqual(validate({ ...ok, elapsed_ms: undefined }), { spam: true });

// Invalid submits
assert.deepEqual(validate({ ...ok, submission_id: 'nope' }), { error: 'submission_id' });
assert.deepEqual(validate({ ...ok, azienda: 'x' }), { error: 'azienda' });
assert.deepEqual(validate({ ...ok, email: 'nope' }), { error: 'email' });
assert.deepEqual(validate({ ...ok, criticita: 'breve' }), { error: 'criticita' });
assert.deepEqual(validate({ ...ok, lavorazioni: [] }), { error: 'lavorazioni' });
assert.deepEqual(validate({ ...ok, lavorazioni: ['serigrafia', 'hacking'] }), { error: 'lavorazioni' });
assert.deepEqual(validate({ ...ok, lavorazioni: 'serigrafia' }), { error: 'lavorazioni' });
assert.deepEqual(validate({ ...ok, fascia_dipendenti: '1000' }), { error: 'fascia_dipendenti' });
assert.deepEqual(validate({ ...ok, sito: 'not a site' }), { error: 'sito' });
assert.deepEqual(validate({ ...ok, criticita: 'x'.repeat(1501) }), { error: 'criticita' });
// Privacy ack is required and must be a real boolean true; marketing must be a boolean
assert.deepEqual(validate({ ...ok, privacy_ack: false }), { error: 'privacy_ack' });
assert.deepEqual(validate({ ...ok, privacy_ack: 'true' }), { error: 'privacy_ack' });
assert.deepEqual(validate({ ...ok, marketing_opt_in: 'yes' }), { error: 'marketing_opt_in' });
assert.deepEqual(validate(null), { spam: true });
// Unknown fields are dropped, foreign page URLs are dropped
const extra = validate({ ...ok, evil: '<script>', page_url: 'https://evil.example/x' });
assert.ok('data' in extra && !('evil' in extra.data) && extra.data.page_url === '');

// Payload: consent record present, marketing opt-in and opt-out carried through
if ('data' in r) {
  const now = new Date('2026-12-14T08:00:00Z');
  const p = buildPayload(r.data, now, 'https://humanaise.com');
  assert.equal(p.form_name, 'serigrafie-analisi');
  assert.equal(p.submission_id, ok.submission_id);
  assert.equal(p.consent.privacy_ack, true);
  assert.equal(p.consent.privacy_version, PRIVACY_VERSION);
  assert.equal(p.consent.marketing_opt_in, false);
  assert.equal(p.consent.collected_at, now.toISOString());
  assert.ok(!('privacy_ack' in p.lead) && !('marketing_opt_in' in p.lead));
  const optIn = validate({ ...ok, marketing_opt_in: true });
  assert.ok('data' in optIn && buildPayload(optIn.data, now, null).consent.marketing_opt_in === true);
}

// POST handler with a stubbed n8n: success only when n8n confirms, 502 on downstream errors
const calls: { url: string; headers: Record<string, string> }[] = [];
let reply: () => Promise<Response> = async () => Response.json({ ok: true });
globalThis.fetch = (async (url: string, init: RequestInit) => {
  calls.push({ url, headers: init.headers as Record<string, string> });
  return reply();
}) as typeof fetch;
const req = (body: unknown) =>
  new Request('https://humanaise.com/api/lead-serigrafie', { method: 'POST', body: JSON.stringify(body), headers: { origin: 'https://humanaise.com' } });

// Form switched off (default): 503, n8n never called, even with a valid payload
delete process.env.SERIGRAFIE_FORM_ENABLED;
process.env.FORM_WEBHOOK_SECRET = 'test-secret';
assert.equal((await POST(req(ok))).status, 503);
assert.equal(calls.length, 0);
process.env.SERIGRAFIE_FORM_ENABLED = 'true';

delete process.env.FORM_WEBHOOK_SECRET;
assert.equal((await POST(req(ok))).status, 500); // no secret configured: refuse, never call n8n
assert.equal(calls.length, 0);
process.env.FORM_WEBHOOK_SECRET = 'test-secret';

assert.equal((await POST(req(ok))).status, 200);
assert.equal(calls.length, 1);
assert.equal(calls[0].headers['x-humanaise-form-secret'], 'test-secret');

assert.equal((await POST(req({ ...ok, email: 'bad' }))).status, 400);
assert.equal(calls.length, 1); // invalid input never reaches n8n
assert.equal((await POST(req({ ...ok, 'bot-field': 'x' }))).status, 200);
assert.equal(calls.length, 1); // spam never reaches n8n

reply = async () => Response.json({ ok: false }, { status: 500 });
assert.equal((await POST(req(ok))).status, 502); // n8n / HubSpot failure
reply = async () => new Response('Workflow got started.', { status: 200 });
assert.equal((await POST(req(ok))).status, 502); // 200 without confirmation is not success
reply = async () => { throw new Error('ECONNRESET'); };
assert.equal((await POST(req(ok))).status, 502); // network error
reply = async () => Response.json({ ok: true, duplicate: true });
assert.equal((await POST(req(ok))).status, 200); // retry of an already-stored submission
assert.equal((await POST(new Request('https://humanaise.com/api/lead-serigrafie', { method: 'POST', body: '{' }))).status, 400);

console.log('lead-serigrafie api checks passed');
