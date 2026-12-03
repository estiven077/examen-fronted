import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    {/* BrowserRouter usa la URL del navegador (historial) para saber
        qué componente mostrar. Todo lo que use rutas debe ir dentro. */}
    <BrowserRouter basename="/examen-fronted">
      <App />
    </BrowserRouter>
  </StrictMode>
);
