const mongoose = require('mongoose');
const Producto = require('../models/Producto');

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
      console.log('Conexion exitosa a MongoDB');
      await this.seedData();
    } catch (err) {
      console.error('Error al conectar a MongoDB:', err.message);
    }
  }

  async seedData() {
    try {
      const count = await Producto.countDocuments();
      if (count === 0) {
        const productosIniciales = [
          { nombre: 'Laptop Pro 15"', precio: 1299.99, categoria: 'Computación' },
          { nombre: 'Smartphone X', precio: 799.50, categoria: 'Telefonía' },
          { nombre: 'Audífonos Inalámbricos Noise Cancelling', precio: 199.99, categoria: 'Audio' },
          { nombre: 'Monitor 4K 27"', precio: 349.00, categoria: 'Computación' }
        ];
        await Producto.insertMany(productosIniciales);
        console.log('Datos de prueba insertados en la base de datos de forma exitosa.');
      }
    } catch (error) {
      console.error('Error insertando datos de prueba:', error.message);
    }
  }
}

module.exports = Database;
