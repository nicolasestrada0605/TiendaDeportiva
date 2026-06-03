# Manual de Usuario - Tienda Deportiva

## 1. Introducción

Sistema web para la gestión de una tienda virtual de ropa deportiva. Permite a clientes comprar productos, a empleados gestionar inventario y pedidos, y a administradores controlar todo el sistema.

## 2. Roles de Usuario

### 2.1 Cliente

- Registrarse e iniciar sesión.
- Navegar por el catálogo de productos.
- Filtrar por categoría, precio, talla, color.
- Agregar productos al carrito.
- Realizar compras.
- Consultar historial de pedidos.

### 2.2 Empleado

- Gestionar inventario (entradas, salidas, ajustes).
- Actualizar estado de pedidos.
- Consultar reportes y dashboard.

### 2.3 Administrador

- CRUD completo de usuarios.
- CRUD de productos y categorías.
- Gestión de inventario.
- Gestión de pedidos.
- Reportes y dashboard completo.
- Configuración del sistema.

## 3. Páginas del Sistema

### 3.1 Inicio

Página principal con acceso rápido al catálogo y categorías destacadas.

### 3.2 Registro

Formulario para crear una cuenta. Campos: nombre, apellido, correo, contraseña, teléfono.

### 3.3 Inicio de Sesión

Acceso con correo y contraseña. Al iniciar sesión se habilita el carrito y las secciones según el rol.

### 3.4 Catálogo

Lista de productos con filtros por:
- Búsqueda por texto.
- Categoría.
- Talla (XS, S, M, L, XL, 42, 43, Única).
- Color (Negro, Blanco, Azul, Gris, Rojo).

Cada producto muestra: imagen, nombre, categoría, precio y disponibilidad.

### 3.5 Detalle del Producto

Información completa: nombre, descripción, precio, talla, color, stock. Permite seleccionar cantidad y agregar al carrito.

### 3.6 Carrito de Compras

Lista de productos seleccionados con:
- Modificar cantidad (+/-).
- Eliminar producto.
- Vaciar carrito.
- Resumen con subtotal y total.
- Botón para proceder al pago.

### 3.7 Checkout

Confirmación de compra. Al confirmar:
1. Se valida el stock.
2. Se crea el pedido.
3. Se descuenta el inventario.
4. Se genera la factura PDF.
5. Se envía el comprobante por correo.
6. Se vacía el carrito.

### 3.8 Mis Pedidos

Historial de pedidos del cliente con número, fecha, total y estado (Pendiente, En proceso, Enviado, Entregado, Cancelado).

### 3.9 Dashboard Administrador

Panel con pestañas:
- **Dashboard**: Resumen de ingresos, pedidos y stock crítico.
- **Productos**: CRUD de productos con tabla editable.
- **Pedidos**: Lista de pedidos con cambio de estado.
- **Inventario**: Registrar movimientos y ver historial.
- **Reportes**: Ventas mensuales, productos más vendidos, clientes frecuentes.
- **Usuarios**: Lista de usuarios del sistema.

### 3.10 Panel Empleado

Pestañas:
- **Pedidos**: Actualizar estado de pedidos.
- **Inventario**: Registrar movimientos y ver historial.
- **Reportes**: Ventas del día y stock crítico.

## 4. Navegación

- Header con enlaces a: Catálogo, Admin (si aplica), Panel (si aplica), Pedidos, Carrito.
- Indicador de cantidad de items en el carrito.
- Botón de cerrar sesión.
- Footer con información de la tienda.

## 5. Solución de Problemas

| Problema | Solución |
|---|---|
| No puedo iniciar sesión | Verificar correo y contraseña, o registrarse |
| Producto sin stock | El botón de compra aparece deshabilitado |
| Error al agregar al carrito | Verificar que haya stock suficiente |
| No veo mis pedidos | Asegurarse de haber iniciado sesión |
| El carrito está vacío | Navegar al catálogo y agregar productos |
