import { storeDb, generateId } from '../../../shared/database/storeDb.js';
import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * ====================================================================================
 * SERVICIO DEL SLICE: CREAR PEDIDO (COMUNICACIÓN ENTRE SLICES VIA CONTRATO)
 * ====================================================================================
 * 
 * 💡 COMENTARIO PEDAGÓGICO PARA EXPOSICIÓN DE ARQUITECTURA:
 * 
 * En Vertical Slice Architecture, este slice de `orders` NO importa el servicio
 * interno de `products` (`create-product.service` ni `get-product-by-id.service`).
 * 
 * ¿Por qué?
 * 1. Mantiene el bajo acoplamiento: `orders` no necesita conocer cómo `products`
 *    implementa sus casos de uso.
 * 2. Previene dependencia circular y fragilidad: si el slice de `products` cambia
 *    sus métodos de controlador o servicio, este slice de `orders` sigue intacto.
 * 3. En su lugar, `orders` consume el contrato universal `productRepository` definido
 *    en `shared/contracts/product-repository.js`.
 * ====================================================================================
 */
export const createOrderService = async ({ productoId, cantidad }) => {
  if (!productoId) {
    const error = new Error('El campo "productoId" es obligatorio.');
    error.status = 400;
    throw error;
  }

  const numCantidad = Number(cantidad);
  if (!numCantidad || isNaN(numCantidad) || numCantidad <= 0) {
    const error = new Error('La "cantidad" debe ser un número entero mayor a 0.');
    error.status = 400;
    throw error;
  }

  // 1. Validar existencia y stock mediante el CONTRATO compartido
  const product = await productRepository.findById(productoId);
  if (!product) {
    const error = new Error(`El producto solicitado (ID: '${productoId}') no existe.`);
    error.status = 404;
    throw error;
  }

  // 2. Descontar stock usando el método del contrato (lanza error HTTP 400 si stock es insuficiente)
  await productRepository.decreaseStock(productoId, numCantidad);

  // 3. Crear el nuevo Pedido
  const total = Number((product.precio * numCantidad).toFixed(2));
  const newOrder = {
    id: generateId(),
    productoId,
    nombreProducto: product.nombre,
    cantidad: numCantidad,
    total,
    fecha: new Date().toISOString()
  };

  storeDb.orders.push(newOrder);
  return newOrder;
};
