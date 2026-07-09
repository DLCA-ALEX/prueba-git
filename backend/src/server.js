const express = require('express');
const cors = require('cors');
const Database = require('./config/database');
const productRoutes = require('./routes/product.routes');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 5000;
    
    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
  }

  routes() {
    this.app.use('/api/productos', productRoutes);
  }

  async start() {
    const db = Database.getInstance();
    await db.connect();

    this.app.listen(this.port, () => {
      console.log(`Servidor backend corriendo en http://localhost:${this.port}`);
    });
  }
}

module.exports = Server;
