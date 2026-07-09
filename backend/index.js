const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const Producto = require('./models/Producto');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

class Database {
  constructor() {
    this.URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/agileflow';
  }

  static getInstance() {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  async connect() {
    try {
      await mongoose.connect(this.URI);
      console.log(' Conectado a MongoDB');
      await this.seedData();
    } catch (err) {
      console.error(' Error conectando a MongoDB:', err);
    }
  }

  async seedData() {
    const count = await Producto.countDocuments();
    if (count === 0) {
      const productosIniciales = [
        { nombre: 'Laptop Pro 15"', precio: 1299.99, categoria: 'Computación' },
        { nombre: 'Smartphone X', precio: 799.50, categoria: 'Telefonía' },
        { nombre: 'Audífonos Inalámbricos Noise Cancelling', precio: 199.99, categoria: 'Audio' },
        { nombre: 'Monitor 4K 27"', precio: 349.00, categoria: 'Computación' }
      ];
      await Producto.insertMany(productosIniciales);
      console.log(' Datos de prueba insertados en la base de datos.');
    }
  }
}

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
      console.error('Error al obtener productos:', error);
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
      console.error('Error al actualizar producto:', error);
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
      console.error('Error al eliminar producto:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 5000;
    this.productController = new ProductController();

    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
  }

  routes() {
    this.app.get('/api/productos', this.productController.getProducts);
    this.app.patch('/api/productos/:id/favorito', this.productController.toggleFavorite);
    this.app.delete('/api/productos/:id', this.productController.eliminarProducto);
  }

  async start() {
    const db = Database.getInstance();
    await db.connect();

    this.app.listen(this.port, () => {
      console.log(` Servidor backend corriendo en http://localhost:${this.port}`);
    });
  }
}

const server = new Server();
server.start();
