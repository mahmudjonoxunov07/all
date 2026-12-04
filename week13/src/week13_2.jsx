import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './router/App.jsx';
import './week13_2.css';

// BrowserRouter is the pattern from the lecture and is used during development.
// The production build is published on GitHub Pages, which cannot rewrite deep
// links to index.html, so the build swaps in HashRouter to keep refreshes working.
const Router = import.meta.env.PROD ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
