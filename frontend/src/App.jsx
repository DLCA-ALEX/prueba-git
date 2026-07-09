import { useState, useEffect } from 'react';
import './index.css';

const API_URL = 'http://localhost:5000/api/productos';

function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

  const fetchProductos = async (query = '') => {
    try {
      const url = query ? `${API_URL}?buscar=${encodeURIComponent(query)}` : API_URL;
      const res = await fetch(url);
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error('Error al obtener productos:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProductos(busqueda);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [busqueda]);

  const toggleFavorito = async (id) => {
    setProductos(prev => prev.map(p =>
      p._id === id ? { ...p, esFavorito: !p.esFavorito } : p
    ));

    try {
      const res = await fetch(`${API_URL}/${id}/favorito`, { method: 'PATCH' });
      if (!res.ok) {
        fetchProductos(busqueda);
      }
    } catch (error) {
      console.error('Error al actualizar favorito:', error);
      fetchProductos(busqueda);
    }
  };
  const deleteItem = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchProductos(busqueda);
  }

  return (
    <div className="app">
      <h1>Catálogo </h1>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Buscar productos por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {cargando ? (
        <div className="loader">Cargando catálogo...</div>
      ) : (
        <div className="grid">
          {productos.length > 0 ? (
            productos.map(producto => (
              <div key={producto._id} className="card">
                <div className="card-header">
                  <h2 className="card-title">{producto.nombre}</h2>
                  <button
                    onClick={() => toggleFavorito(producto._id)}
                    className={`fav-btn ${producto.esFavorito ? 'is-fav animate-pop' : ''}`}
                    title={producto.esFavorito ? "Quitar de favoritos" : "Añadir a favoritos"}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={producto.esFavorito ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </button>
                  <button onClick={() => deleteItem(producto._id)} className="delete-btn">Eliminar</button>
                </div>
                <div className="card-category">{producto.categoria}</div>
                <div className="card-price">
                  ${(producto.precio || 0).toFixed(2)}
                </div>
              </div>
            ))
          ) : (
            <div className="loader" style={{ gridColumn: '1 / -1' }}>No se encontraron productos.</div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
