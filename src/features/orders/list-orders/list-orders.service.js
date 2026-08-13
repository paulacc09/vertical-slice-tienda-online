import { storeDb } from '../../../shared/database/storeDb.js';

/**
 * Servicio del Slice: Listar Pedidos.
 * Accede directamente a la base de datos en memoria para consultar el historial de órdenes.
 */
export const listOrdersService = async () => {
  return storeDb.orders;
};
