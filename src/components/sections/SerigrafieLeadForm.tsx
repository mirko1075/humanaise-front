import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { trackEvent } from '../../utils/tracking';
import { getUtm } from '../../utils/utm';
import {
  CANALI_ORDINI,
  COPY,
  FASCE_DIPENDENTI,
  INTERESSE,
  LAVORAZIONI,
  LIMITS,
} from '../../constants/verticals/serigrafie';

type Errors = Partial<Record<string, string>>;

// The page URL ends up in the HubSpot note as the lead's source. If the visitor moved around the
// site before submitting, the current URL has lost the campaign parameters: fall back to the UTMs
// captured on landing (utils/utm.ts, stored for the browser session).
const pageUrlWithUtm = (): string => {
  const url = new URL(window.location.href.split('#')[0]);
  const hasUtm = [...url.searchParams.keys()].some((k) => k.startsWith('utm_'));
  if (!hasUtm) {
    Object.entries(getUtm()).forEach(([k, v]) => {
      if (v) url.searchParams.set(k, v);
    });
  }
  return url.toString();
};

interface FormState {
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
  privacy_ack: boolean;
  marketing_opt_in: boolean;
  'bot-field': string;
}

const EMPTY: FormState = {
  azienda: '',
  email: '',
  referente: '',
  sito: '',
  lavorazioni: [],
  fascia_dipendenti: '',
  canali_ordini: [],
  strumenti: '',
  criticita: '',
  interesse: '',
  privacy_ack: false,
  marketing_opt_in: false,
  'bot-field': '',
};

// Same rules as api/lead-serigrafie.ts; the server re-checks everything.
function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.azienda.trim().length < 2) e.azienda = 'Inserisci il nome dell’azienda.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Inserisci un indirizzo email valido.';
  if (f.lavorazioni.length === 0) e.lavorazioni = 'Seleziona almeno una lavorazione.';
  if (f.criticita.trim().length < LIMITS.criticitaMin)
    e.criticita = `Descrivi la criticità principale (almeno ${LIMITS.criticitaMin} caratteri).`;
  if (f.sito.trim() && !/^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]{2,}$/i.test(f.sito.trim()))
    e.sito = 'Inserisci un indirizzo web valido, ad esempio www.tuaazienda.it.';
  if (!f.privacy_ack) e.privacy_ack = 'Per inviare la richiesta devi prendere visione dell’informativa.';
  return e;
}

const ORDER = ['azienda', 'email', 'lavorazioni', 'sito', 'criticita', 'privacy_ack'];

const inputClasses =
  'w-full rounded-xl bg-white/[0.06] border border-white/[0.2] text-white placeholder-indigo-300/50 focus:border-blue-400 focus:ring-blue-400/30 focus:ring-2 focus:outline-none transition-colors px-4 py-3';
const labelClasses = 'block text-sm font-medium text-indigo-100 mb-2';
const errorClasses = 'mt-2 text-sm text-red-300';

function Required() {
  return (
    <span className="text-red-300 ml-1" aria-hidden="true">
      *
    </span>
  );
}

export function SerigrafieLeadForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // One id per filled-in form: a retry after an error reuses it, so n8n can drop duplicates.
  const submissionId = useRef<string>('');
  const startedAt = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggle = (key: 'lavorazioni' | 'canali_ordini', value: string) =>
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));

  const describedBy = (field: string, hint?: string) =>
    [hint, errors[field] ? `${field}-error` : undefined].filter(Boolean).join(' ') || undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = ORDER.find((k) => found[k]);
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
      return;
    }

    setStatus('sending');
    try {
      // crypto.randomUUID: every current browser on HTTPS; without it the submit shows the error message.
      if (!submissionId.current) submissionId.current = crypto.randomUUID();
      const res = await fetch('/api/lead-serigrafie', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submission_id: submissionId.current,
          elapsed_ms: Date.now() - startedAt.current,
          page_url: pageUrlWithUtm(),
        }),
      });
      const reply = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      // Show success only when the server confirms the lead was stored.
      if (!res.ok || reply?.ok !== true) throw new Error(`HTTP ${res.status}`);
      trackEvent('form_submit_success', { page: 'soluzioni/serigrafie', form: 'serigrafie-analisi' });
      setStatus('sent');
    } catch {
      trackEvent('form_error', { page: 'soluzioni/serigrafie', form: 'serigrafie-analisi' });
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className="flex items-center justify-center min-h-[300px] text-center">
        <div>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Send className="w-7 h-7 text-emerald-400" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">{COPY.form.success.title}</h3>
          <p className="text-indigo-200">{COPY.form.success.text}</p>
        </div>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} name="serigrafie-analisi" noValidate onSubmit={handleSubmit} className="space-y-6">
      <p className="text-sm text-indigo-200">{COPY.form.requiredNote}</p>

      <div aria-live="assertive" role="alert">
        {status === 'error' && (
          <p className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm">{COPY.form.error}</p>
        )}
        {errorCount > 0 && (
          <p className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
            Controlla {errorCount === 1 ? 'il campo evidenziato' : `i ${errorCount} campi evidenziati`}.
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, filled only by bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Non compilare: <input name="bot-field" tabIndex={-1} autoComplete="off" value={form['bot-field']} onChange={(e) => set('bot-field', e.target.value)} />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="azienda" className={labelClasses}>
            Azienda<Required />
          </label>
          <input
            id="azienda"
            data-field="azienda"
            className={inputClasses}
            value={form.azienda}
            onChange={(e) => set('azienda', e.target.value)}
            maxLength={LIMITS.azienda}
            autoComplete="organization"
            required
            aria-required="true"
            aria-invalid={!!errors.azienda}
            aria-describedby={describedBy('azienda')}
          />
          {errors.azienda && <p id="azienda-error" className={errorClasses}>{errors.azienda}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email professionale<Required />
          </label>
          <input
            id="email"
            data-field="email"
            type="email"
            inputMode="email"
            className={inputClasses}
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            maxLength={LIMITS.email}
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
          />
          {errors.email && <p id="email-error" className={errorClasses}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="referente" className={labelClasses}>
            Nome del referente <span className="text-indigo-300 font-normal">(facoltativo)</span>
          </label>
          <input
            id="referente"
            className={inputClasses}
            value={form.referente}
            onChange={(e) => set('referente', e.target.value)}
            maxLength={LIMITS.referente}
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="sito" className={labelClasses}>
            Sito web <span className="text-indigo-300 font-normal">(facoltativo)</span>
          </label>
          <input
            id="sito"
            data-field="sito"
            className={inputClasses}
            value={form.sito}
            onChange={(e) => set('sito', e.target.value)}
            maxLength={LIMITS.sito}
            autoComplete="url"
            inputMode="url"
            placeholder="www.tuaazienda.it"
            aria-invalid={!!errors.sito}
            aria-describedby={describedBy('sito')}
          />
          {errors.sito && <p id="sito-error" className={errorClasses}>{errors.sito}</p>}
        </div>
      </div>

      <fieldset aria-describedby={describedBy('lavorazioni')}>
        <legend className={labelClasses}>
          Che lavorazioni fate?<Required /> <span className="text-indigo-300 font-normal">(anche più di una)</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {LAVORAZIONI.map((o, i) => (
            <label key={o.value} className="flex items-center gap-3 text-indigo-100 cursor-pointer">
              <input
                type="checkbox"
                data-field={i === 0 ? 'lavorazioni' : undefined}
                className="h-5 w-5 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400"
                checked={form.lavorazioni.includes(o.value)}
                onChange={() => toggle('lavorazioni', o.value)}
                aria-invalid={!!errors.lavorazioni}
              />
              {o.label}
            </label>
          ))}
        </div>
        {errors.lavorazioni && <p id="lavorazioni-error" className={errorClasses}>{errors.lavorazioni}</p>}
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fascia_dipendenti" className={labelClasses}>
            Quante persone lavorano in azienda? <span className="text-indigo-300 font-normal">(facoltativo)</span>
          </label>
          <select
            id="fascia_dipendenti"
            className={`${inputClasses} [&>option]:text-gray-900`}
            value={form.fascia_dipendenti}
            onChange={(e) => set('fascia_dipendenti', e.target.value)}
          >
            <option value="">Seleziona</option>
            {FASCE_DIPENDENTI.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="strumenti" className={labelClasses}>
            Che strumenti usate oggi per gli ordini? <span className="text-indigo-300 font-normal">(facoltativo)</span>
          </label>
          <input
            id="strumenti"
            className={inputClasses}
            value={form.strumenti}
            onChange={(e) => set('strumenti', e.target.value)}
            maxLength={LIMITS.strumenti}
            placeholder="Es. Excel, un gestionale, carta"
          />
        </div>
      </div>

      <fieldset>
        <legend className={labelClasses}>
          Da quali canali arrivano gli ordini? <span className="text-indigo-300 font-normal">(facoltativo)</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CANALI_ORDINI.map((o) => (
            <label key={o.value} className="flex items-center gap-3 text-indigo-100 cursor-pointer">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400"
                checked={form.canali_ordini.includes(o.value)}
                onChange={() => toggle('canali_ordini', o.value)}
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="criticita" className={labelClasses}>
          Qual è oggi la criticità principale?<Required />
        </label>
        <textarea
          id="criticita"
          data-field="criticita"
          rows={4}
          className={inputClasses}
          value={form.criticita}
          onChange={(e) => set('criticita', e.target.value)}
          maxLength={LIMITS.criticita}
          placeholder="Es. gli ordini via WhatsApp vanno ricopiati a mano e a volte si perdono"
          required
          aria-required="true"
          aria-invalid={!!errors.criticita}
          aria-describedby={describedBy('criticita', 'criticita-hint')}
        />
        <p id="criticita-hint" className="mt-2 text-xs text-indigo-300">{COPY.form.noAttachments}</p>
        {errors.criticita && <p id="criticita-error" className={errorClasses}>{errors.criticita}</p>}
      </div>

      <fieldset>
        <legend className={labelClasses}>
          Cosa ti interessa? <span className="text-indigo-300 font-normal">(facoltativo)</span>
        </legend>
        <div className="space-y-3">
          {INTERESSE.map((o) => (
            <label key={o.value} className="flex items-center gap-3 text-indigo-100 cursor-pointer">
              <input
                type="radio"
                name="interesse"
                className="h-5 w-5 border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400"
                checked={form.interesse === o.value}
                onChange={() => set('interesse', o.value)}
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-4 pt-2 border-t border-white/10">
        <div>
          <label className="flex items-start gap-3 text-indigo-100 cursor-pointer pt-4">
            <input
              type="checkbox"
              data-field="privacy_ack"
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400"
              checked={form.privacy_ack}
              onChange={(e) => set('privacy_ack', e.target.checked)}
              required
              aria-required="true"
              aria-invalid={!!errors.privacy_ack}
              aria-describedby={describedBy('privacy_ack')}
            />
            <span>
              {COPY.form.privacyLabelBefore}
              <Link to="/it/privacy-policy" target="_blank" className="underline text-blue-300 hover:text-white">
                {COPY.form.privacyLinkText}
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </Link>
              <Required />
            </span>
          </label>
          {errors.privacy_ack && <p id="privacy_ack-error" className={errorClasses}>{errors.privacy_ack}</p>}
        </div>

        <div>
          <label className="flex items-start gap-3 text-indigo-100 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-white/30 bg-white/10 text-blue-500 focus:ring-2 focus:ring-blue-400"
              checked={form.marketing_opt_in}
              onChange={(e) => set('marketing_opt_in', e.target.checked)}
              aria-describedby="marketing-hint"
            />
            <span>{COPY.form.marketingLabel}</span>
          </label>
          <p id="marketing-hint" className="mt-1 ml-8 text-xs text-indigo-300">{COPY.form.marketingHint}</p>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={status === 'sending'} aria-busy={status === 'sending'}>
        {status === 'sending' ? COPY.form.submitting : COPY.form.submit}
      </Button>
    </form>
  );
}
