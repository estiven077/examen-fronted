import { Outlet } from 'react-router-dom';

import banner from '../assets/banner-catalogo.svg';

function SectionCatalogo() {
  return (
    <section className="seccion">
      {/* Imagen de la sección */}
      <img
        src={banner}
        alt="Portada del catálogo con bolsas y cajas de compras"
        className="seccion__banner"
      />

      {/* Catálogo único de frutas */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
