# SISTEMA DE GESTIÓN PARA TIENDA VIRTUAL DE ROPA DEPORTIVA

## Stack Tecnológico

- **Frontend:** React 19, Vite, TailwindCSS, React Router v6, Axios, Context API
- **Backend:** Node.js, Express.js, JWT, bcrypt, Multer, Nodemailer, PDFKit
- **Base de Datos:** MySQL
- **Testing:** Jest, Supertest
- **Documentación API:** Swagger (Swagger UI en /api-docs)
- **Infraestructura:** Docker, docker-compose

## Arquitectura

Backend por capas:
```
src/
├── controllers/     → Manejo de peticiones HTTP
├── services/        → Lógica de negocio
├── models/          → Acceso a datos (consultas SQL)
├── routes/          → Definición de endpoints
├── middlewares/      → Auth JWT, authorize, errorHandler, upload (Multer), validator, audit
├── validators/      → Schemas de validación (auth, producto, inventario, pedido)
├── config/          → Conexión DB, variables de entorno
├── utils/           → generateToken, generatePDF, sendEmail
├── docs/            → Swagger, schema.sql, diagramas UML, manuales
└── tests/           → Pruebas Jest + Supertest (6 archivos)
```

Principios: SOLID, DRY, KISS, Clean Code, Clean Architecture.

## Roles

- **Administrador:** CRUD usuarios, productos, inventario, pedidos, reportes, configuración
- **Empleado:** Gestión inventario, actualización pedidos, consulta reportes
- **Cliente:** Registro, login, catálogo, búsqueda, compra, pedidos

## Módulos

1. **Autenticación:** Registro, login, refresh token, change-password, forgot-password, reset-password, profile. Seguridad: bcrypt, JWT, rate limiting, helmet, CORS.
2. **Productos:** CRUD, búsqueda, filtros (categoría, precio, talla, color, disponibilidad), subida de imágenes (Multer), stock crítico.
3. **Inventario:** Entradas, salidas, ajustes, historial de movimientos.
4. **Carrito:** Agregar/eliminar/modificar cantidad, vaciar, calcular subtotal/total.
5. **Pedidos:** Validar stock → crear pedido → descontar inventario → generar factura PDF → enviar correo → actualizar estado (Pendiente, En proceso, Enviado, Entregado, Cancelado).
6. **Facturación:** PDF automático (PDFKit) con logo, número, fecha, cliente, productos, IVA, total.
7. **Reportes:** Dashboard con ventas diarias/semanales/mensuales, productos más vendidos, clientes frecuentes, inventario crítico, ingresos totales.

## Base de Datos

**Tablas:** usuarios, categorias, productos, inventario_movimientos, carritos, carrito_detalle, pedidos, pedido_detalle, facturas, auditoria.

**Columnas adicionales:**
- usuarios: reset_token, reset_expires (para recuperación de contraseña)
- productos: stock_minimo (para alertas de stock crítico)

**Vistas:** vista_stock_critico, vista_ventas
**Procedimientos:** sp_generar_numero_pedido, sp_generar_numero_factura
**Triggers:** trg_auditoria_productos

## Frontend

**Páginas:** Login, Registro, Inicio, Catálogo (con filtros), Producto Detalle, Carrito, Checkout, Mis Pedidos, Dashboard Admin (6 tabs: Dashboard, Productos, Pedidos, Inventario, Reportes, Usuarios), Dashboard Empleado (3 tabs: Pedidos, Inventario, Reportes).

**Contextos:** AuthContext (login, register, logout), CartContext (items, add, update, remove, clear).

**Servicios (8):** api, auth, producto, categoria, carrito, pedido, inventario, reporte, usuario.

Diseño: Responsive, Mobile First, TailwindCSS.

## API REST

| Método | Ruta | Auth | Roles |
|---|---|---|---|
| POST | /api/auth/register | No | - |
| POST | /api/auth/login | No | - |
| GET | /api/auth/profile | Sí | - |
| POST | /api/auth/refresh-token | Sí | - |
| PUT | /api/auth/change-password | Sí | - |
| POST | /api/auth/forgot-password | No | - |
| POST | /api/auth/reset-password | No | - |
| GET/POST | /api/usuarios | Sí | admin |
| GET/PUT/DELETE | /api/usuarios/:id | Sí | admin |
| GET | /api/productos | No | - |
| GET | /api/productos/low-stock | Sí | admin, empleado |
| GET/POST/PUT/DELETE | /api/productos/:id | Según acción | admin |
| GET/POST | /api/categorias | Según acción | - |
| GET/PUT/DELETE | /api/categorias/:id | Según acción | admin |
| GET/POST | /api/inventario | Sí | admin, empleado |
| GET/POST/PUT/DELETE | /api/carrito | Sí | cliente |
| GET/POST | /api/pedidos | Sí | - |
| GET/PUT | /api/pedidos/:id/status | Sí | admin, empleado |
| GET | /api/reportes/* | Sí | admin, empleado |

## Comandos

```bash
# Backend
cd backend && npm install && npm run dev    # Desarrollo (nodemon)
cd backend && npm start                      # Producción
cd backend && npm test                       # Tests

# Frontend
cd frontend && npm install && npm run dev    # Desarrollo (Vite)
cd frontend && npm run build                 # Build producción

# Docker
docker-compose up -d                         # Full stack
docker-compose up -d mysql                   # Solo BD

# Documentación API
# http://localhost:3000/api-docs
```

## Testing

- 6 archivos de test: auth, productos, categorias, carrito, pedidos, reportes
- Requiere MySQL corriendo con datos iniciales (schema.sql ejecutado)
- Jest + Supertest, cobertura mínima 80%

## DevOps

- Dockerfile backend (Node 20 Alpine)
- Dockerfile frontend (multi-stage: build + nginx)
- docker-compose con 3 servicios: frontend (puerto 80), backend (3000), mysql (3306)
- Nginx config con proxy reverso para /api y /uploads

## Documentación Generada

1. README.md
2. Manual técnico (backend/src/docs/manual-tecnico.md)
3. Manual de usuario (backend/src/docs/manual-usuario.md)
4. Swagger API (/api-docs)
5. Scripts SQL (backend/src/docs/schema.sql)
6. Diagramas UML Mermaid (backend/src/docs/diagramas.md)

## Plan de Generación (Fases)

1. **FASE 1 ✅** Estructura completa de carpetas
2. **FASE 2 ✅** Modelo entidad-relación (Mermaid)
3. **FASE 3 ✅** Scripts SQL
4. **FASE 4 ✅** Backend completo
5. **FASE 5 ✅** Frontend completo
6. **FASE 6 ✅** Pruebas (pendiente ejecutar: requiere MySQL)
7. **FASE 7 ✅** Docker
8. **FASE 8 ✅** Documentación

## Convenciones

- Commits en español o inglés, descriptivos y atómicos
- No hacer commit sin instrucción explícita
- Seguridad: no exponer secretos, usar variables de entorno
- Código limpio, sin comentarios redundantes
- Seguir la arquitectura por capas estrictamente
- Validar datos de entrada en middlewares
- Manejo de errores centralizado en errorHandler
