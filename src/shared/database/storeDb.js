import crypto from 'node:crypto';

/**
 * BASE DE DATOS EN MEMORIA (In-Memory Database)
 * 
 * En una aplicación real con Vertical Slice Architecture, este archivo representaría
 * la conexión a PostgreSQL, MongoDB o SQLite (ej. Prisma, TypeORM, Mongoose).
 * 
 * Para este proyecto académico, mantenemos una estructura de arrays en memoria
 * que actúa como la ÚNICA FUENTE DE VERDAD de datos compartida por la infraestructura.
 */

// Colección inicial de productos pre-cargados para facilitar pruebas inmediatas
export const storeDb = {
  products: [
    {
      id: 'p1111111-1111-1111-1111-111111111111',
      nombre: 'Laptop Gamer ASUS ROG Strix',
      descripcion: 'Intel Core i9, 32GB RAM, RTX 4080',
      precio: 2499.99,
      stock: 10,
      categoria: 'Tecnologia'
    },
    {
      id: 'p2222222-2222-2222-2222-222222222222',
      nombre: 'Teclado Mecánico Keychron K2',
      descripcion: 'Switches Brown, RGB, Bluetooth',
      precio: 89.90,
      stock: 25,
      categoria: 'Accesorios'
    },
    {
      id: 'p3333333-3333-3333-3333-333333333333',
      nombre: 'Monitor LG UltraGear 27"',
      descripcion: '4K IPS, 144Hz, 1ms',
      precio: 450.00,
      stock: 5,
      categoria: 'Tecnologia'
    }
  ],
  orders: []
};

/**
 * Función auxiliar para generar UUIDs únicos.
 */
export const generateId = () => crypto.randomUUID();
