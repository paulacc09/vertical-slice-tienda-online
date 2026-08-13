/**
 * Configuración general del almacenamiento / base de datos en memoria.
 * Define la configuración inicial y el estado del entorno de datos.
 */
export const dbConfig = {
  name: 'StoreInMemoryDB',
  type: 'In-Memory Database',
  env: process.env.NODE_ENV || 'development'
};
