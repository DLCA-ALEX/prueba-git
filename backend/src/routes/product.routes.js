const { Router } = require('express');
const ProductController = require('../controllers/product.controller');

const router = Router();
const productController = new ProductController();

router.get('/', productController.getProducts.bind(productController));
router.patch('/:id/favorito', productController.toggleFavorite.bind(productController));
router.delete('/:id', productController.eliminarProducto.bind(productController));

module.exports = router;
