// Lead form of the /it/soluzioni/serigrafie landing (Notion D11).
// Same pattern as api/contact.ts: the browser posts here, never to n8n, so the webhook URL and the
// shared secret stay server-side. n8n answers only after the HubSpot write, and this function
// returns ok only when n8n says ok: the page never shows "sent" before the lead is stored.
//
// Option lists mirror src/constants/verticals/serigrafie.ts (kept self-contained so the Vercel
// function bundles without importing app code); scripts/check-lead-serigrafie-api.ts fails if they drift.

const DEFAULT_WEBHOOK = 'https://n8n.humanaise.com/webhook/humanaise-lead-serigrafie';
export const FORM_NAME = 'serigrafie-analisi';
export const PRIVACY_VERSION = '2026-12-14-v2';
const MIN_ELAPSED_MS = 2500;

export const OPTIONS = {
  lavorazioni: ['serigrafia', 'ricamo', 'dtf', 'stampa_digitale', 'gadget', 'altro'],
  fascia_dipendenti: ['1-2', '3-10', '11-30', 'oltre_30'],
  canali_ordini: ['email', 'whatsapp', 'telefono', 'negozio', 'ecommerce', 'altro'],
  interesse: ['analisi', 'pilota', 'da_valutare'],
} as const;

const MAX = { azienda: 120, email: 254, referente: 100, sito: 200, strumenti: 300, criticita: 1500 } as const;
const MIN_CRITICITA = 10;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface Lead {
  submission_id: string;
  azienda: string;
  email: string;
  referente: string;
  sito: string;
  lavorazioni: string[];
  fascia_dipendenti: string;
  canali_ordini: string[];
  strumenti: string;
  criticita: string;
  interesse: string;
  privacy_ack: true;
  marketing_opt_in: boolean;
  page_url: string;
}

type Result = { spam: true } | { error: string } | { data: Lead };

// Control characters out, whitespace trimmed: values end up in CRM notes and emails.
// eslint-disable-next-line no-control-regex
const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim() : '');

function pickList(v: unknown, allowed: readonly string[]): string[] | null {
  if (v === undefined || v === null || v === '') return [];
  if (!Array.isArray(v)) return null;
  const out = [...new Set(v.map(clean))];
  return out.every((x) => allowed.includes(x)) ? out : null;
}

export function validate(body: unknown): Result {
  const raw = (body && typeof body === 'object' && !Array.isArray(body) ? body : {}) as Record<string, unknown>;

  // Honeypot and too-fast submissions: pretend success so bots learn nothing.
  if (clean(raw['bot-field']) !== '') return { spam: true };
  const elapsed = Number(raw.elapsed_ms);
  if (!Number.isFinite(elapsed) || elapsed < MIN_ELAPSED_MS) return { spam: true };

  const submission_id = clean(raw.submission_id);
  if (!UUID.test(submission_id)) return { error: 'submission_id' };

  const text: Record<keyof typeof MAX, string> = { azienda: '', email: '', referente: '', sito: '', strumenti: '', criticita: '' };
  for (const k of Object.keys(MAX) as (keyof typeof MAX)[]) {
    const v = clean(raw[k]);
    if (v.length > MAX[k]) return { error: k };
    text[k] = v;
  }
  text.email = text.email.toLowerCase();

  if (text.azienda.length < 2) return { error: 'azienda' };
  if (!EMAIL.test(text.email)) return { error: 'email' };
  if (text.criticita.length < MIN_CRITICITA) return { error: 'criticita' };
  if (text.sito && !/^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]{2,}$/i.test(text.sito)) return { error: 'sito' };

  const lavorazioni = pickList(raw.lavorazioni, OPTIONS.lavorazioni);
  if (!lavorazioni || lavorazioni.length === 0) return { error: 'lavorazioni' };
  const canali_ordini = pickList(raw.canali_ordini, OPTIONS.canali_ordini);
  if (!canali_ordini) return { error: 'canali_ordini' };

  const fascia_dipendenti = clean(raw.fascia_dipendenti);
  if (fascia_dipendenti && !(OPTIONS.fascia_dipendenti as readonly string[]).includes(fascia_dipendenti)) return { error: 'fascia_dipendenti' };
  const interesse = clean(raw.interesse);
  if (interesse && !(OPTIONS.interesse as readonly string[]).includes(interesse)) return { error: 'interesse' };

  // Privacy acknowledgement is required; marketing consent is separate, optional and must be an explicit true.
  if (raw.privacy_ack !== true) return { error: 'privacy_ack' };
  if (raw.marketing_opt_in !== undefined && typeof raw.marketing_opt_in !== 'boolean') return { error: 'marketing_opt_in' };

  const page = clean(raw.page_url);
  return {
    data: {
      submission_id,
      ...text,
      lavorazioni,
      fascia_dipendenti,
      canali_ordini,
      interesse,
      privacy_ack: true,
      marketing_opt_in: raw.marketing_opt_in === true,
      page_url: /^https:\/\/([a-z0-9-]+\.)*(humanaise\.com|vercel\.app)\//i.test(page) ? page.slice(0, 300) : '',
    },
  };
}

// What n8n receives: the lead plus the consent record the spec asks to keep
// (purpose, timestamp, privacy version, marketing choice, source).
export function buildPayload(data: Lead, now: Date, origin: string | null) {
  const { privacy_ack, marketing_opt_in, page_url, submission_id, ...lead } = data;
  return {
    form_name: FORM_NAME,
    submission_id,
    created_at: now.toISOString(),
    site_url: origin ?? 'https://humanaise.com',
    environment: process.env.VERCEL_ENV ?? 'development',
    lead,
    consent: {
      purpose: 'Risposta alla richiesta di analisi gratuita dei processi (serigrafie e ricamifici)',
      privacy_ack,
      privacy_version: PRIVACY_VERSION,
      privacy_url: 'https://humanaise.com/it/privacy-policy',
      marketing_opt_in,
      marketing_text: 'Acconsento a ricevere comunicazioni promozionali da HumanAIse via email.',
      collected_at: now.toISOString(),
      source: page_url || 'https://humanaise.com/it/soluzioni/serigrafie',
    },
  };
}

// ponytail: no rate limit / captcha, like api/contact.ts; honeypot + timing + validation + secret. Add Turnstile if spam gets through.
export async function POST(request: Request): Promise<Response> {
  // Off until the HubSpot HumanAIse credential and the end-to-end test are done: refuse, never fake success.
  if (process.env.SERIGRAFIE_FORM_ENABLED !== 'true') return Response.json({ ok: false, error: 'form_disabled' }, { status: 503 });
  const secret = process.env.FORM_WEBHOOK_SECRET;
  if (!secret) return Response.json({ ok: false }, { status: 500 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid json' }, { status: 400 });
  }

  const result = validate(body);
  if ('spam' in result) return Response.json({ ok: true });
  if ('error' in result) return Response.json({ ok: false, error: result.error }, { status: 400 });

  try {
    const upstream = await fetch(process.env.SERIGRAFIE_WEBHOOK_URL || DEFAULT_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-humanaise-form-secret': secret },
      body: JSON.stringify(buildPayload(result.data, new Date(), request.headers.get('origin'))),
      signal: AbortSignal.timeout(20000),
    });
    const reply = (await upstream.json().catch(() => null)) as { ok?: boolean } | null;
    // Success only when n8n confirms it stored the lead.
    if (!upstream.ok || reply?.ok !== true) return Response.json({ ok: false }, { status: 502 });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
