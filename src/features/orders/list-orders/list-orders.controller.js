import { listOrdersService } from './list-orders.service.js';

/**
 * Controlador del Slice: Listar Pedidos (GET /api/orders).
 */
export const listOrdersController = async (req, res, next) => {
  try {
    const pedidos = await listOrdersService();
    return res.status(200).json({
      error: false,
      total: pedidos.length,
      data: pedidos
    });
  } catch (error) {
    next(error);
  }
};
