import { productRepository } from '../../../shared/contracts/product-repository.js';

/**
 * Servicio del Slice: Listar Productos.
 * Permite filtrar por categoría opcional mediante query param (?categoria=...).
 */
export const listProductsService = async (categoria) => {
  const products = await productRepository.list(categoria);
  return products;
};
