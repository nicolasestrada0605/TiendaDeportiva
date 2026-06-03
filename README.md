# Sistema de Gestión para Tienda Virtual de Ropa Deportiva

Sistema web completo para la gestión de una tienda virtual de ropa deportiva con roles de administrador, empleado y cliente.

## Stack Tecnológico 

| Frontend | Backend | Base de Datos |
|---|---|---|
| React 19 | Node.js + Express | MySQL |
| Vite | JWT + bcrypt | |
| TailwindCSS | Multer | |
| React Router | Nodemailer | |
| Axios | PDFKit | |
| Context API | Swagger | |

## Arquitectura

Backend por capas siguiendo principios SOLID, DRY y Clean Architecture.

```
src/
├── controllers/   → Manejo de peticiones HTTP
├── services/      → Lógica de negocio
├── models/        → Acceso a datos (consultas SQL)
├── routes/        → Definición de endpoints
├── middlewares/    → Auth, validación, errores, upload
├── validators/    → Schemas de validación
├── config/        → Configuración (DB, env)
├── utils/         → PDF, email, JWT
├── docs/          → Swagger, SQL, diagramas
└── tests/         → Pruebas Jest + Supertest
```

## Roles y Permisos

- **Administrador**: CRUD usuarios, productos, inventario, pedidos, reportes
- **Empleado**: Gestión inventario, actualización pedidos, consulta reportes
- **Cliente**: Registro, login, catálogo, compras, historial pedidos

## Instalación y Ejecución

### Requisitos

- Node.js 20+
- MySQL 8+
- npm

### Backend

```bash
cd backend
npm install
cp .env.example .env   # Configurar variables de entorno
npm run dev            # Desarrollo con nodemon
npm start              # Producción
```

### Frontend

```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
npm run build          # Build producción
```

### Base de Datos

Ejecutar el script SQL en `backend/src/docs/schema.sql` para crear la base de datos, tablas, vistas, procedimientos y datos iniciales.

**Credenciales por defecto:**
- Admin: admin@tiendadeportiva.com / admin123

### Docker

```bash
docker-compose up -d
```

Esto levanta MySQL, backend (puerto 3000) y frontend (puerto 80).

## Documentación API

Con el servidor corriendo, acceder a `/api-docs` para ver la documentación Swagger interactiva.

## Endpoints Principales

| Método | Ruta | Descripción |
|---|---|---|
| POST | /api/auth/register | Registro de usuario |
| POST | /api/auth/login | Inicio de sesión |
| GET | /api/productos | Listar productos (con filtros) |
| GET | /api/productos/:id | Detalle producto |
| POST | /api/productos | Crear producto (admin) |
| GET | /api/carrito | Ver carrito |
| POST | /api/carrito/items | Agregar al carrito |
| POST | /api/pedidos | Crear pedido desde carrito |
| GET | /api/pedidos | Listar pedidos |
| PUT | /api/pedidos/:id/status | Actualizar estado |
| GET | /api/reportes/ventas-diarias | Ventas del día |

## Testing

```bash
cd backend
npm test
```

Pruebas unitarias y de integración con Jest + Supertest.
