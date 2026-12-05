import React from 'react';
import ReactDOM from 'react-dom/client';
// Self-hosted fonts (no font CDN).
import '@fontsource/barlow/400.css';
import '@fontsource/barlow/500.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/800.css';
import BerlinReport from './components/BerlinReport';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BerlinReport />
  </React.StrictMode>
);
