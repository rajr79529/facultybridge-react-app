import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { MarketplaceProvider } from './context/MarketplaceContext';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <MarketplaceProvider>
        <App />
      </MarketplaceProvider>
    </HashRouter>
  </StrictMode>
);
