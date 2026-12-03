import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

// Consultamos los productos de DummyJSON y filtramos solo los que correspondan a frutas
const URL_FRUTAS = 'https://dummyjson.com/products?limit=100';
const FRUTAS = [
  'apple',
  'banana',
  'orange',
  'strawberry',
  'mango',
  'pineapple',
  'grape',
  'watermelon',
  'kiwi',
  'peach',
  'pear',
  'cherry',
  'lemon',
  'lime',
  'avocado',
  'coconut',
  'papaya',
  'plum',
  'melon',
  'berry',
];

function ProductosFetch() {
  // Manejamos los estados locales del catálogo de frutas y el buscador
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  // Obtenemos la acción de Zustand para agregar frutas al carrito global
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  useEffect(() => {
    // Creamos un controlador para cancelar la petición si cambiamos de vista antes de que termine
    const controlador = new AbortController();

    const cargarFrutas = async () => {
      try {
        setCargando(true);

        const respuesta = await fetch(URL_FRUTAS, {
          signal: controlador.signal,
        });

        // Validamos el código HTTP porque fetch no lanza error automáticamente en 404 o 500
        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        // Filtramos únicamente las frutas y normalizamos los campos para la tarjeta
        const normalizados = datos.products
          .filter((p) =>
            FRUTAS.some((fruta) => p.title.toLowerCase().includes(fruta))
          )
          .map((p) => ({
            id: `fruta-${p.id}`,
            titulo: p.title,
            precio: p.price,
            imagen: p.thumbnail,
            categoria: p.category,
          }));

        setProductos(normalizados);
        setError(null);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('No se pudieron cargar las frutas. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    };

    cargarFrutas();

    return () => controlador.abort();
  }, []);

  // Calculamos el filtro en cada render sin añadir estados adicionales
  const productosFiltrados = productos.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando frutas...
      </div>
    );
  }

  if (error) {
    return <div className="estado estado--error">⚠️ {error}</div>;
  }

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          Catálogo de frutas <span className="etiqueta">fetch</span>
        </h2>

        <input
          type="search"
          className="buscador"
          placeholder="Buscar fruta..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="estado">No hay frutas que coincidan con "{busqueda}".</p>
      ) : (
        <div className="grilla">
          {/* Renderizamos cada tarjeta directamente aquí sin pasar props */}
          {productosFiltrados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>

              <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
              >
                Agregar al carrito
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductosFetch;