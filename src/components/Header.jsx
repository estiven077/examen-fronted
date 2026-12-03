
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function Header() {
  const navigate = useNavigate();

  // calculamos el TOTAL de unidades del carrito.
  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );

  // useEffectse ejecuta después de pintar y cada vez que
  useEffect(() => {
    document.title =
      totalUnidades > 0 ? `(${totalUnidades}) FrutiValle` : 'FrutiValle';
  }, [totalUnidades]);

  return (
    <header className="header">
      <div className="header__marca">
        <img src={logo} alt="Logo de FrutiValle" className="header__logo" />
        <div>
          <h1 className="header__titulo">FrutiValle</h1>
          <p className="header__lema">Tu mercado en línea</p>
        </div>
      </div>

      {/* Botón del carrito: navega a /compras y muestra el contador */}
      <button
        type="button"
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`Ver carrito, ${totalUnidades} productos`}
      >
        🛒
        {/* Solo mostramos la burbuja si hay productos */}
        {totalUnidades > 0 && (
          <span className="header__burbuja">{totalUnidades}</span>
        )}
      </button>
    </header>
  );
}

export default Header;
