import { useNavigate } from 'react-router-dom';

// Importamos las imágenes de los banners desde assets para mostrarlas en las tarjetas de inicio
import bannerCatalogo from '../assets/banner-catalogo.svg';
import bannerCompras from '../assets/banner-compras.svg';

function Inicio() {
  // Usamos useNavigate para movernos a otras rutas al hacer clic en los botones
  const navigate = useNavigate();

  return (
    <div className="inicio">
      <h2 className="inicio__titulo">Bienvenido a FrutiValle</h2>
      <p className="inicio__texto">
        Explora nuestros deliciosos productos y llévalos en tu carrito
      </p>

      <div className="inicio__tarjetas">
        {/* Mostramos el acceso al catálogo principal y usamos la ruta correspondiente */}
        <article className="tarjeta-inicio">
          <img src={bannerCatalogo} alt="Vista previa del catálogo" />
          <h3>Catálogo</h3>
          <p>Catálogo exclusivo de frutas disponibles.</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Ver catálogo
          </button>
        </article>

        {/* Mostramos el acceso a las compras y al estado global de Zustand */}
        <article className="tarjeta-inicio">
          <img src={bannerCompras} alt="Vista previa del carrito" />
          <h3>Mis compras</h3>
          <p>Carrito global con Zustand: agregar, sumar, restar y eliminar.</p>
          <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
          >
            Ir al carrito
          </button>
        </article>
      </div>
    </div>
  );
}

export default Inicio;