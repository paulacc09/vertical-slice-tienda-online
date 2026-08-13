import { storeDb, generateId } from '../database/storeDb.js';

/**
 * ====================================================================================
 * CONTRATO COMPARTIDO: PRODUCT REPOSITORY (CONTRATO DE COMUNICACIÓN ENTRE SLICES)
 * ====================================================================================
 * 
 * 💡 EXPLICACIÓN PEDAGÓGICA PARA LA EXPOSICIÓN (REGLA DE ORO DE VSA):
 * 
 * En Vertical Slice Architecture (VSA), cada slice (caso de uso) busca ser 100% independiente.
 * Sin embargo, en un sistema real existen dependencias de datos cruzadas. Por ejemplo,
 * al CREAR UN PEDIDO (`orders/create-order`), se necesita verificar si el producto existe,
 * validar que haya suficiente stock y reducir ese stock.
 * 
 * ❌ MAL ENFOQUE (Alto Acoplamiento):
 * `create-order.service.js` importa directamente `get-product-by-id.service.js` o
 * `update-product.service.js`. Si el slice de productos refactoriza sus funciones internas,
 * el módulo de órdenes se rompe.
 * 
 * ✅ BUEN ENFOQUE (Contrato en Shared):
 * Este archivo actúa como una INTERFAZ / CONTRATO estandarizado. El slice de `orders`
 * consume ÚNICAMENTE este contrato sin saber cómo `products` procesa su lógica interna.
 * Así se preserva la independencia entre rebanadas verticales.
 * ====================================================================================
 */

export const productRepository = {
  /**
   * Obtiene todos los productos (con opción de filtrado por categoría).
   */
  async list(categoria) {
    if (categoria) {
      return storeDb.products.filter(
        p => p.categoria.toLowerCase() === categoria.toLowerCase()
      );
    }
    return storeDb.products;
  },

  /**
   * Busca un producto por su ID.
   */
  async findById(id) {
    return storeDb.products.find(p => p.id === id) || null;
  },

  /**
   * Crea un nuevo producto en la base de datos.
   */
  async create(productData) {
    const newProduct = {
      id: generateId(),
      nombre: productData.nombre.trim(),
      descripcion: productData.descripcion ? productData.descripcion.trim() : '',
      precio: Number(productData.precio),
      stock: Number(productData.stock),
      categoria: productData.categoria.trim()
    };
    storeDb.products.push(newProduct);
    return newProduct;
  },

  /**
   * Actualiza un producto existente.
   */
  async update(id, updateData) {
    const index = storeDb.products.findIndex(p => p.id === id);
    if (index === -1) return null;

    const currentProduct = storeDb.products[index];
    const updatedProduct = {
      ...currentProduct,
      ...(updateData.nombre !== undefined && { nombre: updateData.nombre.trim() }),
      ...(updateData.descripcion !== undefined && { descripcion: updateData.descripcion.trim() }),
      ...(updateData.precio !== undefined && { precio: Number(updateData.precio) }),
      ...(updateData.stock !== undefined && { stock: Number(updateData.stock) }),
      ...(updateData.categoria !== undefined && { categoria: updateData.categoria.trim() })
    };

    storeDb.products[index] = updatedProduct;
    return updatedProduct;
  },

  /**
   * Elimina un producto por su ID.
   */
  async delete(id) {
    const index = storeDb.products.findIndex(p => p.id === id);
    if (index === -1) return false;

    storeDb.products.splice(index, 1);
    return true;
  },

  /**
   * Descuenta la cantidad requerida del stock de un producto si hay disponibilidad suficiente.
   * Método clave consumido por el slice de `create-order`.
   */
  async decreaseStock(id, cantidad) {
    const product = await this.findById(id);
    if (!product) {
      const error = new Error(`El producto con ID '${id}' no existe.`);
      error.status = 404;
      throw error;
    }

    if (product.stock < cantidad) {
      const error = new Error(`Stock insuficiente. Disponible: ${product.stock}, Solicitado: ${cantidad}.`);
      error.status = 400;
      throw error;
    }

    product.stock -= cantidad;
    return product;
  }
};
