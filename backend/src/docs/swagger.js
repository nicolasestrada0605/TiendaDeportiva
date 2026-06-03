const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Tienda Deportiva API',
    version: '1.0.0',
    description: 'API REST para Sistema de Gestión de Tienda Virtual de Ropa Deportiva',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor de desarrollo',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Autenticación'],
        summary: 'Registro de usuario',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nombre: { type: 'string' },
                  apellido: { type: 'string' },
                  correo: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 6 },
                  telefono: { type: 'string' },
                },
                required: ['nombre', 'apellido', 'correo', 'password'],
              },
            },
          },
        },
        responses: { 201: { description: 'Usuario registrado exitosamente' } },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Autenticación'],
        summary: 'Inicio de sesión',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  correo: { type: 'string', format: 'email' },
                  password: { type: 'string' },
                },
                required: ['correo', 'password'],
              },
            },
          },
        },
        responses: { 200: { description: 'Login exitoso' } },
      },
    },
    '/api/auth/profile': {
      get: {
        tags: ['Autenticación'],
        summary: 'Obtener perfil del usuario autenticado',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Perfil del usuario' } },
      },
    },
    '/api/auth/refresh-token': {
      post: {
        tags: ['Autenticación'],
        summary: 'Renovar token de acceso',
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'Token renovado' } },
      },
    },
    '/api/auth/change-password': {
      put: {
        tags: ['Autenticación'],
        summary: 'Cambiar contraseña',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  currentPassword: { type: 'string' },
                  newPassword: { type: 'string', minLength: 6 },
                },
                required: ['currentPassword', 'newPassword'],
              },
            },
          },
        },
        responses: { 200: { description: 'Contraseña actualizada' } },
      },
    },
    '/api/auth/forgot-password': {
      post: {
        tags: ['Autenticación'],
        summary: 'Solicitar recuperación de contraseña',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { correo: { type: 'string', format: 'email' } },
                required: ['correo'],
              },
            },
          },
        },
        responses: { 200: { description: 'Correo de recuperación enviado' } },
      },
    },
    '/api/auth/reset-password': {
      post: {
        tags: ['Autenticación'],
        summary: 'Restablecer contraseña con token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  token: { type: 'string' },
                  password: { type: 'string', minLength: 6 },
                },
                required: ['token', 'password'],
              },
            },
          },
        },
        responses: { 200: { description: 'Contraseña restablecida' } },
      },
    },
    '/api/productos': {
      get: {
        tags: ['Productos'],
        summary: 'Listar productos',
        parameters: [
          { name: 'categoria_id', in: 'query', schema: { type: 'integer' } },
          { name: 'precio_min', in: 'query', schema: { type: 'number' } },
          { name: 'precio_max', in: 'query', schema: { type: 'number' } },
          { name: 'talla', in: 'query', schema: { type: 'string' } },
          { name: 'color', in: 'query', schema: { type: 'string' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
        ],
        responses: { 200: { description: 'Lista de productos' } },
      },
      post: {
        tags: ['Productos'],
        summary: 'Crear producto',
        security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'multipart/form-data': { schema: { type: 'object', properties: { categoria_id: { type: 'integer' }, nombre: { type: 'string' }, descripcion: { type: 'string' }, precio: { type: 'number' }, stock: { type: 'integer' }, color: { type: 'string' }, talla: { type: 'string' }, imagen: { type: 'string', format: 'binary' } }, required: ['categoria_id', 'nombre', 'precio'] } } } },
        responses: { 201: { description: 'Producto creado' } },
      },
    },
    '/api/productos/{id}': {
      get: {
        tags: ['Productos'],
        summary: 'Obtener producto por ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Producto encontrado' } },
      },
      put: {
        tags: ['Productos'],
        summary: 'Actualizar producto',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: { content: { 'multipart/form-data': { schema: { type: 'object', properties: { categoria_id: { type: 'integer' }, nombre: { type: 'string' }, descripcion: { type: 'string' }, precio: { type: 'number' }, stock: { type: 'integer' }, color: { type: 'string' }, talla: { type: 'string' }, imagen: { type: 'string', format: 'binary' } } } } } },
        responses: { 200: { description: 'Producto actualizado' } },
      },
      delete: {
        tags: ['Productos'],
        summary: 'Desactivar producto',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: { 200: { description: 'Producto desactivado' } },
      },
    },
    '/api/categorias': {
      get: { tags: ['Categorías'], summary: 'Listar categorías', responses: { 200: { description: 'Lista de categorías' } } },
      post: { tags: ['Categorías'], summary: 'Crear categoría', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { nombre: { type: 'string' }, descripcion: { type: 'string' } }, required: ['nombre'] } } } }, responses: { 201: { description: 'Categoría creada' } } },
    },
    '/api/categorias/{id}': {
      get: { tags: ['Categorías'], summary: 'Obtener categoría por ID', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Categoría encontrada' } } },
      put: { tags: ['Categorías'], summary: 'Actualizar categoría', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { nombre: { type: 'string' }, descripcion: { type: 'string' } } } } } }, responses: { 200: { description: 'Categoría actualizada' } } },
      delete: { tags: ['Categorías'], summary: 'Eliminar categoría', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Categoría eliminada' } } },
    },
    '/api/carrito': {
      get: { tags: ['Carrito'], summary: 'Obtener carrito del cliente', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Carrito del cliente' } } },
      delete: { tags: ['Carrito'], summary: 'Vaciar carrito', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Carrito vaciado' } } },
    },
    '/api/carrito/items': {
      post: { tags: ['Carrito'], summary: 'Agregar producto al carrito', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { producto_id: { type: 'integer' }, cantidad: { type: 'integer', default: 1 } }, required: ['producto_id'] } } } }, responses: { 200: { description: 'Producto agregado' } } },
    },
    '/api/carrito/items/{id}': {
      put: { tags: ['Carrito'], summary: 'Modificar cantidad de un item', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { cantidad: { type: 'integer' } }, required: ['cantidad'] } } } }, responses: { 200: { description: 'Cantidad actualizada' } } },
      delete: { tags: ['Carrito'], summary: 'Eliminar item del carrito', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Item eliminado' } } },
    },
    '/api/pedidos': {
      get: { tags: ['Pedidos'], summary: 'Listar pedidos', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista de pedidos' } } },
      post: { tags: ['Pedidos'], summary: 'Crear pedido desde carrito', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Pedido creado' } } },
    },
    '/api/pedidos/{id}': {
      get: { tags: ['Pedidos'], summary: 'Obtener pedido por ID', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Pedido encontrado' } } },
    },
    '/api/pedidos/{id}/status': {
      put: { tags: ['Pedidos'], summary: 'Actualizar estado del pedido', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { estado: { type: 'string', enum: ['Pendiente', 'En proceso', 'Enviado', 'Entregado', 'Cancelado'] } }, required: ['estado'] } } } }, responses: { 200: { description: 'Estado actualizado' } } },
    },
    '/api/inventario': {
      get: { tags: ['Inventario'], summary: 'Listar movimientos de inventario', security: [{ bearerAuth: [] }], parameters: [{ name: 'producto_id', in: 'query', schema: { type: 'integer' } }], responses: { 200: { description: 'Movimientos de inventario' } } },
      post: { tags: ['Inventario'], summary: 'Registrar movimiento de inventario', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { producto_id: { type: 'integer' }, tipo_movimiento: { type: 'string', enum: ['entrada', 'salida', 'ajuste'] }, cantidad: { type: 'integer' }, observacion: { type: 'string' } }, required: ['producto_id', 'tipo_movimiento', 'cantidad'] } } } }, responses: { 201: { description: 'Movimiento registrado' } } },
    },
    '/api/reportes/ventas-diarias': {
      get: { tags: ['Reportes'], summary: 'Ventas diarias', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Reporte de ventas diarias' } } },
    },
    '/api/reportes/ventas-semanales': {
      get: { tags: ['Reportes'], summary: 'Ventas semanales', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Reporte de ventas semanales' } } },
    },
    '/api/reportes/ventas-mensuales': {
      get: { tags: ['Reportes'], summary: 'Ventas mensuales', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Reporte de ventas mensuales' } } },
    },
    '/api/reportes/productos-mas-vendidos': {
      get: { tags: ['Reportes'], summary: 'Productos más vendidos', security: [{ bearerAuth: [] }], parameters: [{ name: 'limit', in: 'query', schema: { type: 'integer' } }], responses: { 200: { description: 'Top productos vendidos' } } },
    },
    '/api/reportes/clientes-frecuentes': {
      get: { tags: ['Reportes'], summary: 'Clientes frecuentes', security: [{ bearerAuth: [] }], parameters: [{ name: 'limit', in: 'query', schema: { type: 'integer' } }], responses: { 200: { description: 'Top clientes' } } },
    },
    '/api/reportes/inventario-critico': {
      get: { tags: ['Reportes'], summary: 'Inventario crítico', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Productos con stock bajo' } } },
    },
    '/api/reportes/ingresos-totales': {
      get: { tags: ['Reportes'], summary: 'Ingresos totales', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Ingresos totales' } } },
    },
    '/api/usuarios': {
      get: { tags: ['Usuarios'], summary: 'Listar usuarios', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista de usuarios' } } },
      post: { tags: ['Usuarios'], summary: 'Crear usuario (admin)', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { nombre: { type: 'string' }, apellido: { type: 'string' }, correo: { type: 'string', format: 'email' }, password: { type: 'string' }, telefono: { type: 'string' }, rol: { type: 'string', enum: ['admin', 'empleado', 'cliente'] } }, required: ['nombre', 'apellido', 'correo', 'password'] } } } }, responses: { 201: { description: 'Usuario creado' } } },
    },
    '/api/usuarios/{id}': {
      get: { tags: ['Usuarios'], summary: 'Obtener usuario por ID', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Usuario encontrado' } } },
      put: { tags: ['Usuarios'], summary: 'Actualizar usuario', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { nombre: { type: 'string' }, apellido: { type: 'string' }, correo: { type: 'string' }, telefono: { type: 'string' }, rol: { type: 'string' }, estado: { type: 'boolean' } } } } } }, responses: { 200: { description: 'Usuario actualizado' } } },
      delete: { tags: ['Usuarios'], summary: 'Desactivar usuario', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Usuario desactivado' } } },
    },
  },
};

module.exports = swaggerDefinition;
