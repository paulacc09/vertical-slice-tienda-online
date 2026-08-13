import { deleteProductService } from './delete-product.service.js';

/**
 * Controlador del Slice: Eliminar Producto (DELETE /api/products/:id).
 */
export const deleteProductController = async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteProductService(id);
    return res.status(200).json({
      error: false,
      mensaje: `Producto con ID '${id}' eliminado exitosamente.`
    });
  } catch (error) {
    next(error);
  }
};
