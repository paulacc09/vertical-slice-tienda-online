import { getProductByIdService } from './get-product-by-id.service.js';

/**
 * Controlador del Slice: Obtener Producto por ID (GET /api/products/:id).
 */
export const getProductByIdController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await getProductByIdService(id);
    return res.status(200).json({
      error: false,
      data: producto
    });
  } catch (error) {
    next(error);
  }
};
