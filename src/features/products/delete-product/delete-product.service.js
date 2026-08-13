import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * Servicio del Slice: Eliminar Producto.
 */
export const deleteProductService = async (id) => {
  const success = await productRepository.delete(id);
  if (!success) {
    const error = new Error(`Imposible eliminar: El producto con ID '${id}' no existe.`);
    error.status = 404;
    throw error;
  }
  return true;
};
