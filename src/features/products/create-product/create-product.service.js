import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * Servicio del Slice: Crear Producto.
 * Contiene la lógica de negocio específica para registrar un producto en el sistema.
 */
export const createProductService = async (productData) => {
  const newProduct = await productRepository.create(productData);
  return newProduct;
};
