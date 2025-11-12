import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { routes } from './routes';
import '../styles/globals.css';
import '../styles/tokens.css';

const el = document.getElementById('root')!;
createRoot(el).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>
);
