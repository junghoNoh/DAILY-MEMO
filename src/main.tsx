import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MemoProvider } from './context/MemoContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MemoProvider>
        <App />
      </MemoProvider>
    </BrowserRouter>
  </StrictMode>,
);
