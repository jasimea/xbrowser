import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SidePanel } from './side-panel';
import './styles/globals.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root element not found');
}

createRoot(container).render(
  <StrictMode>
    <SidePanel />
  </StrictMode>
);
