import { validate } from './update-product.schema.js';
import { updateProductService } from './update-product.service.js';

/**
 * Controlador del Slice: Actualizar Producto (PUT /api/products/:id).
 */
export const updateProductController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validacion = validate(req.body);

    if (!validacion.valido) {
      return res.status(400).json({
        error: true,
        mensaje: validacion.errores.join(' ')
      });
    }

    const productoActualizado = await updateProductService(id, req.body);
    return res.status(200).json({
      error: false,
      mensaje: 'Producto actualizado exitosamente.',
      data: productoActualizado
    });
  } catch (error) {
    next(error);
  }
};
