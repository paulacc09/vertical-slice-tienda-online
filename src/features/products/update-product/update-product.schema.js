/**
 * Esquema de Validación Manual para la actualización de Productos (PUT).
 * Permite actualización parcial o total.
 */
export const validate = (data) => {
  const errores = [];

  if (!data || typeof data !== 'object') {
    return { valido: false, errores: ['El cuerpo de la solicitud (body) es requerido.'] };
  }

  if (data.nombre !== undefined && (typeof data.nombre !== 'string' || data.nombre.trim() === '')) {
    errores.push('El campo "nombre" debe ser un texto válido.');
  }

  if (data.precio !== undefined) {
    if (typeof Number(data.precio) !== 'number' || isNaN(Number(data.precio)) || Number(data.precio) <= 0) {
      errores.push('El "precio" debe ser un número mayor a 0.');
    }
  }

  if (data.stock !== undefined) {
    if (typeof Number(data.stock) !== 'number' || isNaN(Number(data.stock)) || Number(data.stock) < 0) {
      errores.push('El "stock" no puede ser un número negativo.');
    }
  }

  if (data.categoria !== undefined && (typeof data.categoria !== 'string' || data.categoria.trim() === '')) {
    errores.push('El campo "categoria" debe ser un texto válido.');
  }

  return {
    valido: errores.length === 0,
    errores
  };
};
