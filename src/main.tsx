import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Register Service Worker after initial render/load (handles deferred module timing safely)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const registerSw = () => {
    void navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => undefined);
  };
  if (document.readyState === 'complete') {
    window.setTimeout(registerSw, 120);
  } else {
    window.addEventListener('load', () => window.setTimeout(registerSw, 120), { once: true });
  }
}
