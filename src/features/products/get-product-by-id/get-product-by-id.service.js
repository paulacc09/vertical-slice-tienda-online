import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * Servicio del Slice: Obtener Producto por ID.
 */
export const getProductByIdService = async (id) => {
  const product = await productRepository.findById(id);
  if (!product) {
    const error = new Error(`No se encontró ningún producto con el ID '${id}'.`);
    error.status = 404;
    throw error;
  }
  return product;
};
