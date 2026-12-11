import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ProductsPage } from './features/products/pages/products-page';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <ProductsPage />
  </StrictMode>,
);