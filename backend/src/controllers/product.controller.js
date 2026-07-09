const Producto = require('../models/Producto');

class ProductController {
  async getProducts(req, res) {
    try {
      const { buscar } = req.query;
      let filtro = {};
      
      if (buscar) {
        filtro.nombre = { $regex: buscar, $options: 'i' };
      }
      
      const productos = await Producto.find(filtro).sort({ createdAt: -1 });
      res.json(productos);
    } catch (error) {
      console.error('Error al obtener productos:', error.message);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async toggleFavorite(req, res) {
    try {
      const { id } = req.params;
      const producto = await Producto.findById(id);

      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      producto.esFavorito = !producto.esFavorito;
      await producto.save();

      res.json(producto);
    } catch (error) {
      console.error('Error al actualizar producto:', error.message);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async eliminarProducto(req, res) {
    try {
      const { id } = req.params;
      const producto = await Producto.findByIdAndDelete(id);

      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      res.json(producto);
    } catch (error) {
      console.error('Error al eliminar producto:', error.message);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}

module.exports = ProductController;
