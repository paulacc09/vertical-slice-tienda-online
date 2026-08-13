import { validate } from './create-product.schema.js';
import { createProductService } from './create-product.service.js';

/**
 * Controlador del Slice: Crear Producto (POST /api/products).
 * Valida la entrada HTTP y delega la ejecución al servicio del slice.
 */
export const createProductController = async (req, res, next) => {
  try {
    const validacion = validate(req.body);
    if (!validacion.valido) {
      return res.status(400).json({
        error: true,
        mensaje: validacion.errores.join(' ')
      });
    }

    const nuevoProducto = await createProductService(req.body);
    return res.status(201).json({
      error: false,
      mensaje: 'Producto creado exitosamente.',
      data: nuevoProducto
    });
  } catch (error) {
    next(error);
  }
};
