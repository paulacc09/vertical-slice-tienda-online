import { createOrderService } from './create-order.service.js';

/**
 * Controlador del Slice: Crear Pedido (POST /api/orders).
 */
export const createOrderController = async (req, res, next) => {
  try {
    const { productoId, cantidad } = req.body || {};
    const nuevoPedido = await createOrderService({ productoId, cantidad });

    return res.status(201).json({
      error: false,
      mensaje: 'Pedido procesado exitosamente.',
      data: nuevoPedido
    });
  } catch (error) {
    next(error);
  }
};
