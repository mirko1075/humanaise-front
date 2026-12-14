import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import { LanguageProvider } from './contexts/LanguageContext';
import { captureUtm } from './utils/utm';
import './index.css';

captureUtm();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <HelmetProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
        <Analytics />
      </HelmetProvider>
    </BrowserRouter>
  </StrictMode>
);
