import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initTheme } from '@careylin/crystals'
import '@careylin/crystals/style.css'
import '@careylin/crystals/fonts.css'
import App from './App.tsx'
import { extend } from "colord";
import labPlugin from "colord/plugins/lab";
extend([labPlugin]);

// Applies the saved theme (or the OS setting) before the first render, so the page doesn't flash.
initTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
