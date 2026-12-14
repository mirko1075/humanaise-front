# Landing serigrafie e ricamifici

Decisione D11 (Notion, Printing Industry Discovery — PrintFlow, pagina "04 — Landing SEO e lead capture").
Strategia di rilascio (Mirko, 14/12/2026): la pagina si pubblica subito, il form si attiva dopo.
Finché il form è spento la sezione mostra "Il modulo sarà attivo a breve" con l'email `info@humanaise.com`, e `api/lead-serigrafie` risponde 503 senza chiamare n8n.

Attivazione del form (solo dopo credenziale HubSpot HumanAIse + test end-to-end):
- Vercel env `VITE_SERIGRAFIE_FORM_ENABLED=true` (build: mostra il form) e `SERIGRAFIE_FORM_ENABLED=true` (funzione: accetta invii), poi redeploy.
- Pubblicare il workflow n8n `MARcGADPd645Jkls`.
- Per il test end-to-end attivare le due variabili solo nell'ambiente Preview.

## URL e SEO

- Canonica: `https://humanaise.com/it/soluzioni/serigrafie` (solo italiano).
- `/soluzioni/serigrafie` e `/<lingua>/soluzioni/serigrafie` reindirizzano lì (client-side).
- Perché `/it/...` e non `/soluzioni/serigrafie` come da proposta Notion: tutto il sito usa il prefisso lingua, e il prerender (`scripts/prerender.mjs`) ricava `lang` dal primo segmento del path. Senza prefisso l'HTML avrebbe `lang="soluzioni"`.
- HTML completo prerenderizzato a build (head e body, poi hydration): un crawler senza JavaScript legge H1, sezioni e FAQ. Head: title, description, canonical, hreflang `it` + `x-default` (solo la pagina stessa, prop `languages` aggiunta a `SEO.tsx`), og/twitter con immagine dedicata `public/images/serigrafie-og.png` (rigenerabile con `node scripts/generate-og-serigrafie.mjs`) e relativo alt, JSON-LD `WebPage`, `Service` (senza prezzi né offerte), `FAQPage`, `BreadcrumbList` (stesse voci del breadcrumb visibile, da `COPY.breadcrumb`).
- Hero non animato: con l'animazione l'H1 prerenderizzato restava a `opacity:0` fino all'esecuzione di JavaScript. Le sezioni sotto la piega restano animate (testo presente nell'HTML, visibile dopo l'hydration).
- Sitemap: voce singola senza alternate (`singleLanguageRoutes` in `generateSitemap.js`).
- Link interni verso la landing: prima card della sezione "Casi d'uso per settore" della home (`SectorsSection`, link in `src/constants/sectors.ts`) e footer italiano. Nelle altre lingue la card porta alla landing italiana con "(in italiano)" tradotto nel testo del link e `hreflang="it"`. Profondità: 1 clic dalla home.
- Link in uscita dalla landing (`COPY.related`): automazione email, automazione WhatsApp Business, contatti in home; più il breadcrumb verso `/it`.
- Dopo il deploy: inviare la sitemap e richiedere l'indicizzazione dell'URL in Search Console. Nessuna garanzia di posizionamento.

## Flusso del form

```
Browser (SerigrafieLeadForm)
  └─ POST /api/lead-serigrafie            Vercel function: validazione, honeypot, tempo minimo 2,5 s
       └─ POST n8n /webhook/humanaise-lead-serigrafie   header x-humanaise-form-secret (FORM_WEBHOOK_SECRET)
            ├─ valida di nuovo il payload             → 400 se malformato
            ├─ submission_id già salvato?            → 200 {duplicate:true}
            ├─ HubSpot: GET contatto per email
            ├─ HubSpot: POST nuovo / PATCH solo campi vuoti
            ├─ HubSpot: nota associata (risposte + registro consenso)
            ├─ data table: submission_id = done      → 200 {ok:true}
            ├─ (dopo la risposta) notifica a Mirko via Graph, se HUMANAISE_NOTIFY_ENABLED=true
            └─ (dopo la risposta) conferma al richiedente, se confirmationEnabled=true (oggi false)
            errore HubSpot → riga status=error in data table (senza PII) → 502
```

Il sito mostra "Grazie, abbiamo ricevuto la tua richiesta" solo se n8n risponde `{ok:true}` dopo la scrittura su HubSpot. Qualsiasi altra risposta (n8n spento, 404, 5xx, timeout, 200 senza conferma) mostra l'errore. Il `submission_id` è generato nel browser una volta per compilazione e riusato nei retry: un retry dopo un errore non duplica contatto o nota.

n8n: workflow `[HUMANAISE] [TRIGGER] Lead landing serigrafie` (`MARcGADPd645Jkls`), **non pubblicato**. Data table `humanaise_serigrafie_submissions` (`HdArYlcRZpbdImKu`): solo submission_id, stato, id contatto, ambiente, errore, id esecuzione.

## Mapping HubSpot (portal HumanAIse 149972325)

Nessuna proprietà nuova. Su un contatto esistente si scrivono solo le proprietà vuote; nome e lifecycle non vengono mai sovrascritti. Se non resta nulla da scrivere il PATCH viene saltato (HubSpot risponde 400 a un PATCH vuoto) e la nota va sul contatto esistente.

| Form | Proprietà HubSpot | Note |
| --- | --- | --- |
| email | `email` | chiave di deduplica |
| referente | `firstname` | solo se nome e cognome sono vuoti |
| azienda | `company` | |
| sito | `website` | `https://` aggiunto se manca |
| (fisso) | `industry` = "Serigrafia, ricamo e stampa personalizzata" | |
| (fisso) | `origine_commerciale` = `sito_web` | |
| (fisso) | `tipo_relazione` = `prospect` | |
| (fisso) | `stato_qualificazione` = `da_valutare` | |
| (fisso) | `hs_lead_status` = `NEW` | |
| (fisso) | `lifecyclestage` = `lead` | nuovi contatti; esistenti solo da vuoto o `subscriber` |
| lavorazioni, dipendenti, canali, strumenti, criticità, interesse, consenso | nota associata al contatto | testo HTML con escaping |

Azienda: nessuna chiamata dedicata. Si usa l'impostazione HubSpot "crea e associa automaticamente le aziende ai contatti" (deduplica per dominio dell'email). Verificata il 14/12/2026 con il test end-to-end reale: due email dello stesso dominio finiscono in un'unica azienda. Con email personali (gmail e simili) non nasce nessuna azienda.

Consenso marketing: registrato nella nota e nella notifica, **nessuna iscrizione automatica** a liste o tipi di iscrizione.

## Registro consenso (inviato da Vercel a n8n)

`consent.purpose`, `privacy_ack`, `privacy_version` (2026-12-14-v2), `privacy_url`, `marketing_opt_in`, `marketing_text`, `collected_at`, `source` (URL pagina). Tutto finisce nella nota HubSpot.

## Configurazione per il go-live

1. HubSpot: creare una Service Key (o private app) nel portal HumanAIse con scope `crm.objects.contacts.read` e `crm.objects.contacts.write` (verificare in HubSpot gli scope richiesti per creare note). In n8n creare la credenziale "HubSpot HumanAIse Service Key" (tipo HubSpot App Token) e assegnarla ai 3 nodi HubSpot. **Non usare "HubSpot Service Key account"**: non punta al portal HumanAIse (il contatto di test che quel workflow ha creato non esiste nel portal HumanAIse e le proprietà `zp_*` non ci sono).
2. Vercel: nessuna nuova variabile obbligatoria (riusa `FORM_WEBHOOK_SECRET`). Opzionale `SERIGRAFIE_WEBHOOK_URL` per puntare a un altro webhook.
3. n8n: env `HUMANAISE_NOTIFY_ENABLED`, `HUMANAISE_MAIL_SENDER`, `HUMANAISE_LEADS_NOTIFY_TO` già usati da altri workflow. Lasciare `confirmationEnabled=false` finché il testo della conferma non è approvato.
4. Approvare la sezione privacy "Richieste di analisi dal sito" (base giuridica, fornitori, conservazione 24 mesi).
5. Test end-to-end su un deploy di preview (variabili attive solo in Preview) con un indirizzo sintetico, poi pubblicare il workflow e attivare le variabili in Production.

## Test

- `node scripts/check-lead-serigrafie-api.ts`: validazione, spam, opt-in/opt-out, payload consenso, risposte n8n (ok, errore, 200 senza conferma, eccezione di rete, duplicato), segreto mancante, allineamento opzioni frontend/API.
- `npm run build`: prerender con controllo canonical e title duplicati.
- Browser (Playwright, preview locale, API stubbata): mobile 390 px e desktop 1440 px senza overflow; tutti i campi con label; CTA hero porta il focus nel form; submit invalido → messaggi accessibili e focus sul primo campo, nessuna chiamata; errore downstream → messaggio d'errore, nessun successo; retry → successo con lo stesso `submission_id`; checkbox marketing non preselezionata; redirect da `/soluzioni/serigrafie` e `/en/soluzioni/serigrafie`.
- n8n (test con dati simulati, nessuna chiamata a HubSpot o Graph): nuovo contatto, duplicato, contatto esistente senza sovrascritture, errore HubSpot → 502 e riga di errore, payload malformato → 400.

Test end-to-end reale (14/12/2026, credenziale "HubSpot Humanaise Service Key account 2"): nuovo contatto, duplicato, stessa email con campi già pieni, collega sullo stesso dominio. Record di test cancellati da HubSpot e dal registro n8n.

## Rollback

- Sito: revert del merge commit su `master` (Vercel ridistribuisce). Nessuna migrazione.
- Solo form: togliere le due variabili `*SERIGRAFIE_FORM_ENABLED` e ridistribuire; spubblicare il workflow `MARcGADPd645Jkls`.
- HubSpot: i contatti creati hanno `origine_commerciale = sito_web` e una nota "landing serigrafie".
