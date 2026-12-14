import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import { LanguageProvider } from './contexts/LanguageContext';
import { captureUtm } from './utils/utm';
import { LANGUAGES } from './constants/languages';
import type { Language } from './types/language';
import './index.css';

captureUtm();

const urlLang = window.location.pathname.split('/')[1];
const initialLanguage = urlLang in LANGUAGES ? (urlLang as Language) : undefined;

const app = (
  <StrictMode>
    <BrowserRouter>
      <HelmetProvider>
        <LanguageProvider initialLanguage={initialLanguage}>
          <App />
        </LanguageProvider>
        <Analytics />
      </HelmetProvider>
    </BrowserRouter>
  </StrictMode>
);

// Sitemap URLs ship prerendered HTML (scripts/prerender.mjs): hydrate it. Any other URL gets the
// empty SPA shell (vercel.json rewrite): render from scratch.
const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
