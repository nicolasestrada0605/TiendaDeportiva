# Manual Técnico - Tienda Deportiva

## 1. Introducción

Documento técnico del Sistema de Gestión para Tienda Virtual de Ropa Deportiva. Describe la arquitectura, componentes, configuración y despliegue del sistema.

## 2. Arquitectura del Sistema

### 2.1 Diagrama de Arquitectura

```mermaid
graph TD
    Cliente[Cliente Web] --> Frontend[React + Vite]
    Frontend --> API[Express.js]
    API --> Capas[Controllers -> Services -> Models]
    Capas --> MySQL[(MySQL)]
```

### 2.2 Patrón por Capas

El backend sigue una arquitectura por capas estricta:

- **Controllers**: Reciben y responden peticiones HTTP. No contienen lógica de negocio.
- **Services**: Contienen la lógica de negocio y orquestan operaciones.
- **Models**: Acceso a base de datos mediante consultas SQL parametrizadas.
- **Middlewares**: Autenticación JWT, autorización por roles, validación, manejo de errores, subida de archivos.
- **Utils**: Funciones auxiliares (generación de PDF, envío de correos, tokens).

### 2.3 Principios Aplicados

- **SOLID**: Cada clase tiene una responsabilidad única.
- **DRY**: Código reutilizable en servicios y middlewares.
- **KISS**: Lógica simple y directa.
- **Clean Code**: Nombres descriptivos, funciones pequeñas.
- **Clean Architecture**: Separación clara de responsabilidades.

## 3. Base de Datos

### 3.1 Motor

MySQL 8.0 con InnoDB, charset utf8mb4.

### 3.2 Tablas

| Tabla | Descripción |
|---|---|
| usuarios | Clientes, empleados y administradores |
| categorias | Categorías de productos |
| productos | Catálogo de productos |
| inventario_movimientos | Historial de movimientos de stock |
| carritos | Carrito por cliente (1:1) |
| carrito_detalle | Items en el carrito |
| pedidos | Órdenes de compra |
| pedido_detalle | Detalle de productos por pedido |
| facturas | Facturas generadas (1:1 con pedido) |
| auditoria | Registro de acciones |

### 3.3 Vistas

- `vista_stock_critico`: Productos con stock por debajo del mínimo.
- `vista_ventas`: Ventas realizadas (excluye cancelados).

### 3.4 Procedimientos Almacenados

- `sp_generar_numero_pedido`: Genera número único de pedido (PED-YYYYMMDD-NNNN).
- `sp_generar_numero_factura`: Genera número único de factura (FAC-YYYYMMDD-NNNN).

## 4. API REST

### 4.1 Autenticación

- JWT con tokens de acceso (1h) y refresh (7d).
- Passwords hasheados con bcrypt (10 rondas).
- Rate limiting: 100 peticiones por ventana de 15 minutos.
- Headers de seguridad con Helmet.
- CORS configurable.

### 4.2 Módulos

| Módulo | Endpoints |
|---|---|
| Auth | register, login, profile, refresh-token, change-password |
| Usuarios | CRUD completo (admin) |
| Productos | CRUD + filtros + stock crítico |
| Categorías | CRUD |
| Inventario | Registrar movimientos + historial |
| Carrito | Ver, agregar, modificar, eliminar, vaciar |
| Pedidos | Crear (desde carrito), listar, ver detalle, actualizar estado |
| Reportes | Ventas diarias/semanales/mensuales, top productos, clientes frecuentes, stock crítico, ingresos |

## 5. Seguridad

- Autenticación mediante JWT en headers `Authorization: Bearer <token>`.
- Autorización por roles: `admin`, `empleado`, `cliente`.
- contraseñas hasheadas con bcrypt.
- Rate limiting por IP.
- Helmet para headers de seguridad HTTP.
- CORS restringido a origen configurado.
- Validación de datos de entrada en middlewares.

## 6. Despliegue

### 6.1 Desarrollo

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev

# BD: Ejecutar schema.sql en MySQL
```

### 6.2 Producción (Docker)

```bash
docker-compose up -d
```

Servicios:
- `mysql`: Base de datos con inicialización automática.
- `backend`: API Express en puerto 3000.
- `frontend`: Nginx sirviendo React build en puerto 80.

## 7. Testing

```bash
cd backend
npm test
```

Framework: Jest + Supertest.
Cobertura: Archivos en `src/tests/`.
