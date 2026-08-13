import express from 'express';
import { dbConfig } from './config/database.js';
import { errorHandler } from './shared/middlewares/errorHandler.js';

// Importación de controladores por Slice (Vertical Slices)
import { createProductController } from './features/products/create-product/create-product.controller.js';
import { getProductByIdController } from './features/products/get-product-by-id/get-product-by-id.controller.js';
import { listProductsController } from './features/products/list-products/list-products.controller.js';
import { updateProductController } from './features/products/update-product/update-product.controller.js';
import { deleteProductController } from './features/products/delete-product/delete-product.controller.js';

import { createOrderController } from './features/orders/create-order/create-order.controller.js';
import { listOrdersController } from './features/orders/list-orders/list-orders.controller.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en las solicitudes HTTP
app.use(express.json());

// ====================================================================
// RUTAS / ENDPOINTS DE LA API (Prefijo /api)
// ====================================================================

// --- Módulo: Products (Vertical Slices) ---
app.post('/api/products', createProductController);
app.get('/api/products/:id', getProductByIdController);
app.get('/api/products', listProductsController);
app.put('/api/products/:id', updateProductController);
app.delete('/api/products/:id', deleteProductController);

// --- Módulo: Orders (Vertical Slices) ---
app.post('/api/orders', createOrderController);
app.get('/api/orders', listOrdersController);

// Ruta base de bienvenida / salud de la API
app.get('/', (req, res) => {
  res.json({
    mensaje: '🍕 API Tienda Online - Vertical Slice Architecture (VSA)',
    baseDeDatos: dbConfig.name,
    endpoints: [
      'POST /api/products',
      'GET /api/products',
      'GET /api/products/:id',
      'PUT /api/products/:id',
      'DELETE /api/products/:id',
      'POST /api/orders',
      'GET /api/orders'
    ]
  });
});

// ====================================================================
// MIDDLEWARE GLOBAL DE ERRORES (Debe ser el último registrado)
// ====================================================================
app.use(errorHandler);

// Iniciar servidor Express
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📌 Enfoque: Vertical Slice Architecture (Rebanadas Verticales)`);
  console.log(`📦 Base de Datos: ${dbConfig.type}\n`);
});
