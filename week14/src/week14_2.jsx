import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Week14Two from './Week14Two.jsx';

/* The page component lives in Week14Two.jsx; this file is the entry so the
   build always has a top-level side effect to keep. */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Week14Two />
  </StrictMode>,
);
