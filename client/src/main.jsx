import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bubblegum-sans/latin.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/luckiest-guy/latin.css';
import '@fontsource/patrick-hand/latin.css';
import '@fontsource/pacifico/latin.css';
import './styles.css';
import './panel.css';
import './studio.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
