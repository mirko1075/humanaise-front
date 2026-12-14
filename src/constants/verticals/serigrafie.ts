// Landing /it/soluzioni/serigrafie (decisione D11, Notion "04 — Landing SEO e lead capture").
// Pagina solo in italiano: il copy vive qui e non nei file i18n, che richiederebbero 4 traduzioni
// di un contenuto pensato per il mercato italiano.
// Il contratto del form (opzioni e limiti) è importato anche da api/lead-serigrafie.ts: un'unica fonte.

export const SERIGRAFIE_PATH = '/it/soluzioni/serigrafie';
export const SERIGRAFIE_URL = `https://humanaise.com${SERIGRAFIE_PATH}`;

// Versione dell'informativa mostrata accanto al form: registrata con ogni richiesta.
// Aggiornarla quando cambia la sezione "Richieste di analisi dal sito" della privacy policy.
export const PRIVACY_VERSION = '2026-12-14-v2';
export const FORM_ID = 'serigrafie-analisi';

export const LAVORAZIONI = [
  { value: 'serigrafia', label: 'Serigrafia' },
  { value: 'ricamo', label: 'Ricamo' },
  { value: 'dtf', label: 'DTF' },
  { value: 'stampa_digitale', label: 'Stampa digitale' },
  { value: 'gadget', label: 'Gadget e oggettistica' },
  { value: 'altro', label: 'Altro' },
] as const;

export const FASCE_DIPENDENTI = [
  { value: '1-2', label: '1–2' },
  { value: '3-10', label: '3–10' },
  { value: '11-30', label: '11–30' },
  { value: 'oltre_30', label: 'Oltre 30' },
] as const;

export const CANALI_ORDINI = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telefono', label: 'Telefono' },
  { value: 'negozio', label: 'Negozio / di persona' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'altro', label: 'Altro' },
] as const;

export const INTERESSE = [
  { value: 'analisi', label: 'Solo l’analisi gratuita dei processi' },
  { value: 'pilota', label: 'Analisi e, se c’è compatibilità, un progetto pilota' },
  { value: 'da_valutare', label: 'Non lo so ancora' },
] as const;

export const LIMITS = {
  azienda: 120,
  email: 254,
  referente: 100,
  sito: 200,
  strumenti: 300,
  criticita: 1500,
  criticitaMin: 10,
} as const;

export const COPY = {
  seo: {
    title: 'Automazione AI per serigrafie e ricamifici | HumanAIse',
    description:
      'Scopri come digitalizzare ordini, schede di lavorazione e avanzamento della produzione nella tua serigrafia. Richiedi un’analisi dei tuoi processi.',
    keywords:
      'gestionale serigrafia, automazione serigrafia, gestione ordini serigrafia, software ricamifici, schede di lavorazione digitali, stampa personalizzata',
    ogImageAlt: 'HumanAIse: automazione per serigrafie e ricamifici. Richiedi un’analisi gratuita dei tuoi processi.',
  },
  // Visible breadcrumb: same items as the BreadcrumbList JSON-LD in App.tsx.
  breadcrumb: { home: 'HumanAIse', current: 'Serigrafie e ricamifici' },
  hero: {
    eyebrow: 'Serigrafie, ricamifici e stampa personalizzata',
    title: 'Automatizza gli ordini e la produzione della tua serigrafia',
    subtitle:
      'Dalle richieste via email e WhatsApp alle schede di lavorazione: scopri come semplificare i processi della tua azienda con HumanAIse.',
    cta: 'Richiedi un’analisi gratuita',
    microcopy: 'Si parte via email. Nessuna telefonata obbligatoria, nessun impegno.',
  },
  problems: {
    title: 'Ti riconosci in queste situazioni?',
    items: [
      {
        title: 'Ordini sparsi su più canali',
        text: 'Richieste che arrivano da email, WhatsApp, telefono e negozio, da ricopiare a mano prima di partire.',
      },
      {
        title: 'Schede di lavorazione cartacee',
        text: 'Quantità, taglie, colori e posizioni di stampa su fogli che si perdono o vanno reinterpretati.',
      },
      {
        title: 'Stato delle commesse poco chiaro',
        text: 'Per sapere a che punto è un ordine bisogna chiedere in laboratorio o cercare tra i messaggi.',
      },
      {
        title: 'Passaggi lenti verso l’amministrazione',
        text: 'I dati per fatture e consegne vengono raccolti di nuovo, con il rischio di errori e dimenticanze.',
      },
    ],
  },
  solution: {
    title: 'Cosa possiamo valutare insieme',
    intro:
      'Non vendiamo un gestionale già pronto: analizziamo il tuo modo di lavorare e valutiamo quali di queste automazioni hanno senso per te, anche accanto agli strumenti che usi oggi.',
    items: [
      {
        title: 'Acquisizione assistita degli ordini',
        text: 'Le richieste in arrivo da email e WhatsApp raccolte in un unico punto, con i dati principali estratti e da confermare.',
      },
      {
        title: 'Schede di lavorazione digitali',
        text: 'Una scheda chiara per ogni commessa, condivisa tra ufficio e laboratorio.',
      },
      {
        title: 'Avanzamento della produzione',
        text: 'Uno stato aggiornato di ogni ordine, senza dover chiedere a voce.',
      },
      {
        title: 'Notifiche all’amministrazione',
        text: 'I dati della commessa completata pronti per fatturazione e consegna.',
      },
    ],
    note: 'Sono possibilità da valutare caso per caso, non funzionalità di un prodotto già disponibile.',
  },
  benefits: {
    title: 'Cosa ci aspettiamo di migliorare',
    items: [
      'Meno tempo speso a ricopiare ordini da un canale all’altro',
      'Meno errori su quantità, taglie e personalizzazioni',
      'Una visione più chiara di cosa è in lavorazione e cosa è in ritardo',
      'Passaggi più rapidi tra produzione e amministrazione',
    ],
    disclaimer:
      'Sono obiettivi, non risultati garantiti: li verifichiamo insieme durante l’analisi e, se si procede, nel pilota.',
  },
  howItWorks: {
    title: 'Come funziona',
    steps: [
      { title: 'Raccontaci come lavori', text: 'Compila il modulo: bastano pochi minuti. Ti risponderemo via email.' },
      {
        title: 'Analizziamo i tuoi processi',
        text: 'Individuiamo dove si perde tempo e quali automazioni possono aiutarti. L’analisi iniziale è gratuita.',
      },
      {
        title: 'Se c’è compatibilità, un pilota',
        text: 'Definiamo insieme un progetto pilota a pagamento, con obiettivi e perimetro chiari, su proposta.',
      },
    ],
    note: 'Nessun obbligo di telefonata: possiamo fare tutto via email.',
  },
  faq: {
    title: 'Domande frequenti',
    items: [
      {
        question: 'Devo cambiare gestionale?',
        answer: 'Non necessariamente. Valutiamo prima le integrazioni con gli strumenti che usi già.',
      },
      {
        question: 'È già disponibile un gestionale per serigrafie?',
        answer: 'Stiamo validando soluzioni e progetti pilota con aziende del settore: per questo partiamo da un’analisi dei tuoi processi.',
      },
      {
        question: 'Quanto costa?',
        answer: 'L’analisi iniziale è gratuita. L’eventuale pilota è a pagamento e viene definito su proposta, in base a quello che emerge dall’analisi.',
      },
      {
        question: 'Devo prenotare una chiamata?',
        answer: 'No. Possiamo iniziare e proseguire via email; una chiamata si fa solo se sei tu a preferirla.',
      },
    ],
  },
  related: {
    title: 'Approfondisci',
    links: [
      {
        to: '/it/email-automation',
        label: 'Automazione di email e documenti',
        text: 'Come trasformiamo le richieste che arrivano via email in dati e documenti pronti.',
      },
      {
        to: '/it/whatsapp-business-automation-cagliari',
        label: 'Automazione di WhatsApp Business',
        text: 'Come gestire in modo ordinato le richieste dei clienti che arrivano su WhatsApp.',
      },
      {
        to: '/it#contact',
        label: 'Contatta HumanAIse',
        text: 'Preferisci scriverci direttamente? Trovi email e recapiti nella pagina principale.',
      },
    ],
  },
  form: {
    title: 'Richiedi un’analisi gratuita',
    subtitle: 'Raccontaci come lavori oggi. Ti risponderemo via email.',
    requiredNote: 'I campi contrassegnati con * sono obbligatori.',
    submit: 'Richiedi un’analisi gratuita',
    submitting: 'Invio in corso…',
    success: { title: 'Grazie, abbiamo ricevuto la tua richiesta.', text: 'Ti risponderemo via email.' },
    error: 'Non siamo riusciti a inviare la richiesta. Riprova.',
    privacyLabelBefore: 'Ho preso visione dell’',
    privacyLinkText: 'informativa sulla privacy',
    privacyLabelAfter: '',
    marketingLabel: 'Acconsento a ricevere comunicazioni promozionali da HumanAIse via email.',
    marketingHint: 'Facoltativo: la risposta alla tua richiesta non dipende da questa scelta.',
    noAttachments: 'Non inserire dati sensibili né dati dei tuoi clienti.',
    disabled: {
      title: 'Il modulo sarà attivo a breve',
      text: 'Stiamo completando la configurazione del modulo di richiesta. Nel frattempo puoi scriverci a',
      after: 'raccontandoci come lavorate oggi: ti risponderemo via email.',
    },
  },
} as const;
