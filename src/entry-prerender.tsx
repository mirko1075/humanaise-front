// Build-time only: renders the real app for one URL, returning the page's body HTML and the
// <head> tags react-helmet-async collected. Used by scripts/prerender.mjs; the client hydrates it (main.tsx).
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import type { Language } from './types/language';
import { LanguageProvider } from './contexts/LanguageContext';

export function render(url: string, language: Language): { html: string; helmet: HelmetServerState } {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <StaticRouter location={url}>
      <HelmetProvider context={context}>
        <LanguageProvider initialLanguage={language}>
          <App />
        </LanguageProvider>
      </HelmetProvider>
    </StaticRouter>
  );
  return { html, helmet: context.helmet! };
}
