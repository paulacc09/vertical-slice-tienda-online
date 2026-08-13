# 🍕 Vertical Slice Architecture (Rebanadas Verticales) — Miniproyecto Backend Tienda Online

Este repositorio contiene la implementación académica completa de un backend **CRUD para una Tienda Online** (Gestión de Productos y Pedidos), desarrollado en **Node.js + Express.js** aplicando **Vertical Slice Architecture (Arquitectura de Rebanadas Verticales)**.

El objetivo principal de este miniproyecto es contrastar las arquitecturas tradicionales en capas horizontales (*Clean Architecture / Layered Architecture*) contra el enfoque centrado en características o casos de uso (*Vertical Slice Architecture*).

---

## 📑 Tabla de Contenidos
1. [¿Qué es Vertical Slice Architecture (VSA) en Simple?](#-qué-es-vertical-slice-architecture-vsa-en-simple)
2. [Comparativa Visual y Conceptual](#-comparativa-visual-y-conceptual)
3. [Estructura del Proyecto y Explicación Carpeta por Carpeta](#-estructura-del-proyecto-y-explicación-carpeta-por-carpeta)
4. [La Regla de Oro: Comunicación entre Slices](#-la-regla-de-oro-comunicación-entre-slices)
5. [Qué va en `shared/` y qué NO](#-qué-va-en-shared-y-qué-no)
6. [Dominio y Endpoints de la API](#-dominio-y-endpoints-de-la-api)
7. [Validación y Manejo Global de Errores](#-validación-y-manejo-global-de-errores)
8. [Guía de Instalación, Ejecución y Pruebas](#-guía-de-instalación-ejecución-y-pruebas)
9. [Preguntas Frecuentes para Sustentación / Exposición](#-preguntas-frecuentes-para-sustentación--exposición)

---

## 💡 ¿Qué es Vertical Slice Architecture (VSA) en Simple?

En la arquitectura tradicional en capas horizontales, el código se organiza según el **tipo técnico de archivo**:
- Todos los controladores juntos en `controllers/`.
- Toda la lógica de negocio junta en `services/`.
- Todo el acceso a datos en `repositories/`.

En **Vertical Slice Architecture (VSA)** (popularizada por Jimmy Bogard), el código se organiza según la **funcionalidad o caso de uso completo (Feature/Slice)**.

 Cada carpeta representa una **acción concreta del sistema** (*Crear Producto*, *Listar Pedidos*, etc.), y dentro de esa carpeta habita **TODO** lo que esa acción necesita para funcionar de principio a fin (validación, lógica de negocio y respuesta HTTP).

### 🍽️ La Analogía de la Mesa
- **Arquitectura Horizontal (Por tipo):** Organizada como los cajones de la cocina: un cajón lleno de tenedores, otro lleno de cuchillos y otro lleno de platos. Para armar un servicio tienes que abrir y tocar todos los cajones.
- **Vertical Slice Architecture (Por necesidad):** Organizada como un set individual completo por comensal: un paquete cerrado que contiene el plato, el tenedor y el cuchillo listos para esa persona. Si necesitas cambiar el tenedor de un comensal, no tocas la vajilla de los demás.

---

## 📊 Comparativa Visual y Conceptual

```text
ARQUITECTURA HORIZONTAL (TRADICIONAL)    VERTICAL SLICE ARCHITECTURE (REBANADAS)
┌────────────────────────────────┐      ┌─────────────────┐ ┌───────────---───┐
│   Controllers / Handlers       │      │ Feature:        │ │ Feature:        │
├────────────────────────────────┤      │ Crear Producto  │ │ Listar Pedidos  │
│   Services / Use Cases         │  vs  │ ┌─────────────┐ │ │ ┌─────────────┐ │
├─────────────────────-──────────┤      │ │ Controller  │ │ │ │ Controller  │ │
│   Repositories / Data Access   │      │ │ Logic       │ │ │ │ Logic       │ │
├────────────────────────────────┤      │ │ DB Access   │ │ │ │ DB Access   │ │
│   Database / Entities          │      │ └─────────────┘ │ │ └─────────────┘ │
└────────────────────────────────┘      └─────────────────┘ └─────────────────┘
```

| Criterio | Arquitectura Horizontal (N-Capas) | Vertical Slice Architecture (VSA) |
| :--- | :--- | :--- |
| **Organización** | Por tipo técnico (`controllers/`, `services/`) | Por caso de uso (`create-product/`, `create-order/`) |
| **Cohesión** | Baja: Un cambio requiere tocar 3 a 5 carpetas | Alta: Todo el código del caso de uso vive en la misma carpeta |
| **Acoplamiento** | Alto entre capas globales | Mínimo o nulo entre rebanadas distintas |
| **Modificación** | Riesgo de romper múltiples endpoints | Refactorización aislada y segura por feature |
| **Eliminación** | Difícil: borrar archivos dispersos | Fácil: borrar la carpeta del slice completo |
| **CQRS / Escalabilidad** | Forzado a usar abstracciones rígidas | Natural: cada slice optimiza sus lecturas o escrituras |

---

## 📂 Estructura del Proyecto y Explicación Carpeta por Carpeta

```text
Estructura_Proyecto_Expo/
├── README.md               <- Documentación teórica y guía completa del proyecto
├── package.json          <- Configuración de Node.js (ESM import/export y scripts)
└── src/
    ├── app.js      <- Servidor Express, registro de rutas y middleware de errores
    ├── config/
    │   └── database.js      <- Configuración básica del entorno de almacenamiento
    ├── shared/              <- Elementos transversales VERDADERAMENTE compartidos
    │   ├── database/
    │   │   └── storeDb.js   <- Base de datos en memoria (Única Fuente de Verdad)
    │   ├── contracts/
    │   │   └── product-repository.js   <-  Contrato de interfaz entre módulos (Regla de Oro)
    │   └── middlewares/
    │       └── errorHandler.js      <- Manejador global de excepciones HTTP
    └── features/        <-  REBANADAS VERTICALES (Vertical Slices por Feature)
        ├── products/                   <- Módulo de Productos
        │   ├── create-product/         <- Slice: Crear Producto
        │   │   ├── create-product.controller.js
        │   │   ├── create-product.service.js
        │   │   └── create-product.schema.js
        │   ├── get-product-by-id/      <- Slice: Obtener Producto por ID
        │   │   ├── get-product-by-id.controller.js
        │   │   └── get-product-by-id.service.js
        │   ├── list-products/          <- Slice: Listar Productos (con filtro categoria)
        │   │   ├── list-products.controller.js
        │   │   └── list-products.service.js
        │   ├── update-product/         <-  Slice: Actualizar Producto
        │   │   ├── update-product.controller.js
        │   │   ├── update-product.service.js
        │   │   └── update-product.schema.js
        │   └── delete-product/         <-  Slice: Eliminar Producto
        │       ├── delete-product.controller.js
        │       └── delete-product.service.js
        └── orders/                     <- Módulo de Pedidos
            ├── create-order/  <-  Slice: Crear Pedido (Consume el contrato de productos)
            │   ├── create-order.controller.js
            │   └── create-order.service.js
            └── list-orders/            <-  Slice: Listar Pedidos
                ├── list-orders.controller.js
                └── list-orders.service.js
```

---

### 🔍 Detalle de los Archivos del Proyecto

#### 1. Raíz (`/`)
- **`package.json`**: Define `"type": "module"` para permitir sintaxis ES6 moderna (`import`/`export`). Define scripts `"start": "node src/app.js"` y `"dev": "node --watch src/app.js"`.
- **`src/app.js`**: Punto de entrada principal. Instancia la app de Express, habilita `express.json()`, mapea cada controlador a su ruta `/api/...`, expone una ruta de salud `/`, y registra el middleware `errorHandler` al final de la cadena.

#### 2. Configuración e Infraestructura Compartida (`src/config/` & `src/shared/`)
- **`src/config/database.js`**: Contiene la configuración general del motor de datos.
- **`src/shared/database/storeDb.js`**: Implementa la **Base de Datos en Memoria** como un objeto JavaScript simple (`products` y `orders`). Incluye datos semilla (*seed data*) pre-cargados para probar la API inmediatamente sin configuraciones complejas.
- **`src/shared/contracts/product-repository.js`**: **EL ARCHIVO CLAVE DE LA ARQUITECTURA**. Define los métodos estandarizados (`findById`, `decreaseStock`, `list`, `create`, `update`, `delete`) que permiten que otros módulos (como `orders`) interactúen con la entidad Producto sin conocer los detalles de implementación interna.
- **`src/shared/middlewares/errorHandler.js`**: Middleware global de Express. Captura cualquier excepción lanzada desde los servicios o controladores y formatea la respuesta en un JSON consistente: `{ "error": true, "mensaje": "..." }` asignando el código de estado HTTP adecuado (400, 404, 500).

#### 3. Rebanadas de Productos (`src/features/products/`)
Cada caso de uso está completamente aislado en su propio directorio:
- **`create-product/`**:
  - `create-product.schema.js`: Valida que `nombre`, `precio` (> 0), `stock` (>= 0) y `categoria` sean correctos.
  - `create-product.service.js`: Inserta el producto en la BD a través de la infraestructura.
  - `create-product.controller.js`: Gestiona la petición HTTP `POST /api/products`.
- **`get-product-by-id/`**:
  - `get-product-by-id.service.js`: Busca el producto por ID o lanza un error 404.
  - `get-product-by-id.controller.js`: Responde a `GET /api/products/:id`.
- **`list-products/`**:
  - `list-products.service.js`: Retorna la lista de productos (aplicando filtro por `?categoria=` si se provee).
  - `list-products.controller.js`: Responde a `GET /api/products`.
- **`update-product/`**:
  - `update-product.schema.js`: Valida datos parciales de actualización.
  - `update-product.service.js`: Actualiza los campos especificados o lanza un error 404.
  - `update-product.controller.js`: Responde a `PUT /api/products/:id`.
- **`delete-product/`**:
  - `delete-product.service.js`: Elimina el producto o lanza un error 404.
  - `delete-product.controller.js`: Responde a `DELETE /api/products/:id`.

#### 4. Rebanadas de Pedidos (`src/features/orders/`)
- **`create-order/`**:
  - `create-order.service.js`: **REGLA DE VSA DEMOSTRADA**. Valida la existencia del producto solicitándolo al `productRepository` de `shared/`, verifica el stock disponible, descuenta la cantidad requerida mediante `decreaseStock()`, calcula el total (`precio * cantidad`) y registra la orden.
  - `create-order.controller.js`: Responde a `POST /api/orders`.
- **`list-orders/`**:
  - `list-orders.service.js`: Consulta el historial de pedidos procesados.
  - `list-orders.controller.js`: Responde a `GET /api/orders`.

---

## 🛡️ La Regla de Oro: Comunicación entre Slices

La pregunta principal en sustentaciones de Vertical Slice Architecture es: **¿Cómo se comunican dos slices independientes sin violar la arquitectura?**

### ❌ El Mal Camino (Alto Acoplamiento Directo)
```javascript
// En src/features/orders/create-order/create-order.service.js
// ❌ MAL: Importar directamente el servicio interno de otro slice
import { updateProductService } from '../../products/update-product/update-product.service.js';
```
*¿Por qué es malo?* Si los desarrolladores encargados del módulo `products` deciden refactorizar o cambiar la firma de `updateProductService`, romperán silenciosamente el flujo de creación de pedidos.

### ✅ El Buen Camino (Uso de Contratos Compartidos)
```javascript
// En src/features/orders/create-order/create-order.service.js
// ✅ BIEN: Importar el contrato estandarizado desde shared/
import { productRepository } from '../../../shared/contracts/product-repository.js';

// El slice de pedidos consume la interfaz sin saber cómo funciona internamente
await productRepository.decreaseStock(productoId, cantidad);
```
*¿Por qué es bueno?* El contrato define una **garantía de servicio**. Mientras el contrato se cumpla, el módulo `products` puede cambiar sus algoritmos, bases de datos o servicios internos sin afectar a `orders`.

```text
src/features/orders/create-order/create-order.service.js
        │
        ▼  (Consume exclusivamente el contrato público)
src/shared/contracts/product-repository.js
        ▲
        │  (Provee el acceso y control de stock sobre storeDb.js)
src/shared/database/storeDb.js
```

---

## ⚖️ Qué va en `shared/` y qué NO

| Contenido | ¿Va en `shared/`? | Explicación |
| :--- | :---: | :--- |
| Instancia de BD / ORM (`storeDb.js`) | **SÍ** | El almacenamiento físico es la infraestructura central de la aplicación. |
| Contratos e Interfaces (`product-repository.js`) | **SÍ** | Acuerdos formales de comunicación entre distintas rebanadas verticales. |
| Middlewares Genéricos (`errorHandler.js`) | **SÍ** | Componentes de infraestructura HTTP transversales a toda la API. |
| Lógica de Negocio de un Caso de Uso | **NO** | Debe vivir **exclusivamente dentro del slice** correspondiente en `features/`. |
| Validaciones de entrada (Schemas) | **NO** | Cada slice posee su propia validación en su archivo `.schema.js`. |
| DTOs o Interfaces de un solo Endpoint | **NO** | Deben estar encapsulados dentro de la carpeta del slice. |

> **Regla de oro:** Si un archivo contiene *lógica de negocio específica*, pertenece a un slice en `features/`. Si es *infraestructura pura o un contrato abstracto*, pertenece a `shared/`.

---

## 🛍️ Dominio y Endpoints de la API

La API responde bajo el prefijo `/api` y maneja dos entidades principales:

### Entidad Producto (`Product`)
- `id` (string UUID)
- `nombre` (string)
- `descripcion` (string)
- `precio` (number, > 0)
- `stock` (number, >= 0)
- `categoria` (string)

### Entidad Pedido (`Order`)
- `id` (string UUID)
- `productoId` (string UUID)
- `nombreProducto` (string)
- `cantidad` (number, > 0)
- `total` (number, calculado)
- `fecha` (string ISO Timestamp)

### 🛣️ Resumen de Endpoints HTTP

| Método | Endpoint | Slice Encargado | Descripción | Código Éxito |
| :---: | :--- | :--- | :--- | :---: |
| `GET` | `/` | App Base | Ruta de bienvenida y salud con lista de endpoints | `200 OK` |
| `POST` | `/api/products` | `create-product` | Crea un nuevo producto validando el esquema | `201 Created` |
| `GET` | `/api/products` | `list-products` | Obtiene productos (opcional `?categoria=Tecnologia`) | `200 OK` |
| `GET` | `/api/products/:id` | `get-product-by-id` | Retorna el detalle completo de un producto por ID | `200 OK` |
| `PUT` | `/api/products/:id` | `update-product` | Actualiza precio, stock o datos de un producto | `200 OK` |
| `DELETE` | `/api/products/:id` | `delete-product` | Elimina un producto de la base de datos | `200 OK` |
| `POST` | `/api/orders` | `create-order` | Procesa un pedido validando y reduciendo stock | `201 Created` |
| `GET` | `/api/orders` | `list-orders` | Retorna el historial completo de pedidos | `200 OK` |

---

## 🚨 Validación y Manejo Global de Errores

### 1. Validación Manual en `.schema.js`
Sin requerir dependencias pesadas (como Zod o Joi), cada slice de escritura posee su archivo `.schema.js` exportando una función `validate(data)` que retorna:
```json
{
  "valido": false,
  "errores": ["El 'precio' debe ser un número mayor a 0."]
}
```

### 2. Formato Único de Errores HTTP
Cualquier fallo capturado en los controladores o lanzado por los servicios genera una respuesta JSON estandarizada a través del middleware `errorHandler.js`:

```json
{
  "error": true,
  "mensaje": "Stock insuficiente. Disponible: 3, Solicitado: 10."
}
```

---

## 🚀 Guía de Instalación, Ejecución y Pruebas

### 1. Requisitos Previos
Tener instalado **Node.js** (versión 18 o superior recomendada).

### 2. Ejecutar la Aplicación
Desde la carpeta raíz del proyecto (`Estructura_Proyecto_Expo`):

```bash
# Iniciar el servidor Express
npm start

# O ejecutar en modo desarrollo con recarga automática
npm run dev
```

Verás en la consola:
```text
🚀 Servidor corriendo en http://localhost:3000
📌 Enfoque: Vertical Slice Architecture (Rebanadas Verticales)
📦 Base de Datos: In-Memory Database
```

---

### 🧪 Comandos cURL para Pruebas Completas

Puedes ejecutar estos comandos desde tu terminal (PowerShell, Bash o CMD) para probar todos los endpoints:

#### A) Obtener todos los productos pre-cargados
```bash
curl http://localhost:3000/api/products
```

#### B) Filtrar productos por categoría
```bash
curl http://localhost:3000/api/products?categoria=Tecnologia
```

#### C) Crear un nuevo producto
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"nombre\": \"Mouse Inalámbrico MX Master 3S\", \"descripcion\": \"Ergonómico 8K DPI\", \"precio\": 99.99, \"stock\": 15, \"categoria\": \"Accesorios\"}"
```

#### D) Obtener producto por ID
```bash
curl http://localhost:3000/api/products/p3333333-3333-3333-3333-333333333333
```

#### E) Crear un pedido exitoso (Descuenta 2 unidades del stock)
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d "{\"productoId\": \"p3333333-3333-3333-3333-333333333333\", \"cantidad\": 2}"
```

#### F) Probar error de stock insuficiente (Intentar comprar 100 unidades)
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d "{\"productoId\": \"p3333333-3333-3333-3333-333333333333\", \"cantidad\": 100}"
```

#### G) Ver el historial de pedidos realizados
```bash
curl http://localhost:3000/api/orders
```

---

## ❓ Preguntas Frecuentes para Sustentación / Exposición

### Q1: ¿Por qué separar `get-product-by-id` y `list-products` si ambos leen productos?
> **Respuesta:** Aunque ambos consultan la misma entidad, representan **casos de uso distintos**. En VSA, `list-products` puede evolucionar mañana agregando paginación, filtros complejos y ordenamiento, mientras que `get-product-by-id` se mantiene simple y liviano. Separarlos garantiza que los cambios en uno nunca rompan el otro.

### Q2: ¿Vertical Slice Architecture tolera la duplicación de código?
> **Respuesta:** Sí. VSA adopta la premisa *"Duplicación es más barata que la abstracción equivocada"*. Si dos slices tienen una pequeña función auxiliar idéntica, es preferible duplicar esas 3 líneas de código a crear una dependencia rígida compartida que luego dificulte modificar uno de los slices.

### Q3: ¿Cuál es la mayor ventaja de VSA frente a Clean Architecture convencional?
> **Respuesta:** La velocidad de desarrollo y mantenimiento. En Clean Architecture, para agregar un campo simple a un formulario tienes que tocar la Entidad, el DTO, la Interfaz del Repositorio, la Implementación del Repositorio, el Caso de Uso y el Controlador (6 archivos en 6 carpetas distintas). En VSA solo abres la carpeta del slice correspondiente y modificas el código en un solo lugar.