import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * Servicio del Slice: Actualizar Producto.
 */
export const updateProductService = async (id, updateData) => {
  const updatedProduct = await productRepository.update(id, updateData);
  if (!updatedProduct) {
    const error = new Error(`Imposible actualizar: No existe el producto con ID '${id}'.`);
    error.status = 404;
    throw error;
  }
  return updatedProduct;
};
