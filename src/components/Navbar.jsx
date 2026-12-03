import { useNavigate, useLocation } from 'react-router-dom';

// Definimos los botones principales de navegación y su ruta correspondiente en la app
const BOTONES = [
  { texto: 'Inicio', icono: '🏠', ruta: '/', exacta: true },
  { texto: 'Vitrina', icono: '🛍️', ruta: '/catalogo', exacta: false },
  { texto: 'Mi Canasta', icono: '🛒', ruta: '/compras', exacta: true },
  { texto: 'Mi Pedido', icono: '🛒', ruta: '/compras/resumen', exacta: true },
];

function Navbar() {
  // Usamos navigate para cambiar de vista y pathname para saber cuál ruta está activa
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Marcamos el botón como activo según requiera coincidencia exacta o por sección
  const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

  return (
    <nav className="navbar" aria-label="Navegación principal">
      {BOTONES.map((boton) => (
        <button
          key={boton.ruta}
          type="button"
          // Sumamos la clase activa cuando la ruta coincide con el botón actual
          className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
          onClick={() => navigate(boton.ruta)}
        >
          <span aria-hidden="true">{boton.icono}</span> {boton.texto}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;