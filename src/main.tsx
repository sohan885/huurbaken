import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from './i18n/LanguageContext';
import { InquiryProvider } from './state/InquiryContext';
import App from './App';
import './styles/fonts.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/era2.css';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <InquiryProvider>
        <App />
      </InquiryProvider>
    </LanguageProvider>
  </StrictMode>,
);
