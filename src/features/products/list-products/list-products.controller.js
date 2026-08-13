import { listProductsService } from './list-products.service.js';

/**
 * Controlador del Slice: Listar Productos (GET /api/products).
 */
export const listProductsController = async (req, res, next) => {
  try {
    const { categoria } = req.query;
    const productos = await listProductsService(categoria);
    return res.status(200).json({
      error: false,
      total: productos.length,
      data: productos
    });
  } catch (error) {
    next(error);
  }
};
