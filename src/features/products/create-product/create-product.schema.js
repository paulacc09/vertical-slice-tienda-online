/**
 * Esquema de Validación Manual para la creación de Productos.
 * Retorna `{ valido: boolean, errores: string[] }`.
 */
export const validate = (data) => {
  const errores = [];

  if (!data || typeof data !== 'object') {
    return { valido: false, errores: ['El cuerpo de la solicitud (body) es requerido.'] };
  }

  // Nombre (requerido)
  if (!data.nombre || typeof data.nombre !== 'string' || data.nombre.trim() === '') {
    errores.push('El campo "nombre" es obligatorio y debe ser un texto válido.');
  }

  // Precio (requerido, > 0)
  if (data.precio === undefined || data.precio === null || typeof Number(data.precio) !== 'number' || isNaN(Number(data.precio))) {
    errores.push('El campo "precio" es obligatorio y debe ser un número.');
  } else if (Number(data.precio) <= 0) {
    errores.push('El "precio" debe ser un número mayor a 0.');
  }

  // Stock (requerido, >= 0)
  if (data.stock === undefined || data.stock === null || typeof Number(data.stock) !== 'number' || isNaN(Number(data.stock))) {
    errores.push('El campo "stock" es obligatorio y debe ser un número.');
  } else if (Number(data.stock) < 0) {
    errores.push('El "stock" no puede ser un número negativo.');
  }

  // Categoria (requerida)
  if (!data.categoria || typeof data.categoria !== 'string' || data.categoria.trim() === '') {
    errores.push('El campo "categoria" es obligatorio y debe ser un texto válido.');
  }

  return {
    valido: errores.length === 0,
    errores
  };
};
