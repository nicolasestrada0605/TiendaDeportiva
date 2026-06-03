# Diagramas UML

## Diagrama Entidad-Relación (ER)

```mermaid
erDiagram
    usuarios ||--o{ carritos : tiene
    usuarios ||--o{ pedidos : realiza
    usuarios ||--o{ auditoria : genera
    categorias ||--o{ productos : pertenece
    productos ||--o{ inventario_movimientos : registra
    productos ||--o{ carrito_detalle : incluye
    productos ||--o{ pedido_detalle : contiene
    carritos ||--o{ carrito_detalle : compone
    pedidos ||--o{ pedido_detalle : compone
    pedidos ||--o| facturas : genera

    usuarios {
        int id PK
        varchar nombre
        varchar apellido
        varchar correo UK
        varchar password
        varchar telefono
        enum rol "admin|empleado|cliente"
        boolean estado
        datetime fecha_registro
    }

    categorias {
        int id PK
        varchar nombre
        text descripcion
    }

    productos {
        int id PK
        int categoria_id FK
        varchar nombre
        text descripcion
        decimal precio
        int stock
        int stock_minimo
        varchar color
        varchar talla
        varchar imagen
        boolean estado
    }

    inventario_movimientos {
        int id PK
        int producto_id FK
        enum tipo_movimiento "entrada|salida|ajuste"
        int cantidad
        datetime fecha
        text observacion
    }

    carritos {
        int id PK
        int cliente_id FK
        datetime fecha
    }

    carrito_detalle {
        int id PK
        int carrito_id FK
        int producto_id FK
        int cantidad
        decimal precio
    }

    pedidos {
        int id PK
        int cliente_id FK
        varchar numero_pedido UK
        enum estado "Pendiente|En proceso|Enviado|Entregado|Cancelado"
        decimal total
        datetime fecha
    }

    pedido_detalle {
        int id PK
        int pedido_id FK
        int producto_id FK
        int cantidad
        decimal precio
    }

    facturas {
        int id PK
        int pedido_id FK UK
        varchar numero_factura UK
        datetime fecha
        varchar archivo_pdf
    }

    auditoria {
        int id PK
        int usuario_id FK
        varchar accion
        varchar tabla_afectada
        datetime fecha
    }
```

## Diagrama de Casos de Uso

```mermaid
graph TD
    subgraph Administrador
        A1[Gestionar Usuarios]
        A2[Gestionar Productos]
        A3[Gestionar Inventario]
        A4[Gestionar Pedidos]
        A5[Ver Reportes]
        A6[Configurar Sistema]
    end

    subgraph Empleado
        E1[Gestionar Inventario]
        E2[Actualizar Pedidos]
        E3[Consultar Reportes]
    end

    subgraph Cliente
        C1[Registrarse]
        C2[Iniciar Sesion]
        C3[Ver Catalogo]
        C4[Buscar Productos]
        C5[Comprar]
        C6[Consultar Pedidos]
    end

    Admin((Admin)) --> A1
    Admin --> A2
    Admin --> A3
    Admin --> A4
    Admin --> A5
    Admin --> A6

    Empleado((Empleado)) --> E1
    Empleado --> E2
    Empleado --> E3

    Cliente((Cliente)) --> C1
    Cliente --> C2
    Cliente --> C3
    Cliente --> C4
    Cliente --> C5
    Cliente --> C6

    C3 --> A2
    C5 --> A4
```

## Diagrama de Clases

```mermaid
classDiagram
    class Usuario {
        +int id
        +string nombre
        +string apellido
        +string correo
        +string password
        +string telefono
        +string rol
        +bool estado
        +datetime fecha_registro
        +registrar()
        +login()
        +actualizarPerfil()
    }

    class Categoria {
        +int id
        +string nombre
        +string descripcion
        +listarProductos()
    }

    class Producto {
        +int id
        +int categoria_id
        +string nombre
        +string descripcion
        +float precio
        +int stock
        +int stock_minimo
        +string color
        +string talla
        +string imagen
        +bool estado
        +verificarStock()
        +descontarStock()
    }

    class InventarioMovimiento {
        +int id
        +int producto_id
        +string tipo_movimiento
        +int cantidad
        +datetime fecha
        +string observacion
        +registrarMovimiento()
    }

    class Carrito {
        +int id
        +int cliente_id
        +datetime fecha
        +agregarProducto()
        +eliminarProducto()
        +modificarCantidad()
        +calcularSubtotal()
        +calcularTotal()
        +vaciar()
    }

    class Pedido {
        +int id
        +int cliente_id
        +string numero_pedido
        +string estado
        +float total
        +datetime fecha
        +crear()
        +actualizarEstado()
        +generarFactura()
    }

    class Factura {
        +int id
        +int pedido_id
        +string numero_factura
        +datetime fecha
        +string archivo_pdf
        +generarPDF()
        +enviarPorCorreo()
    }

    class Auditoria {
        +int id
        +int usuario_id
        +string accion
        +string tabla_afectada
        +datetime fecha
        +registrar()
    }

    Usuario "1" --> "*" Pedido : realiza
    Usuario "1" --> "*" Carrito : tiene
    Usuario "1" --> "*" Auditoria : genera
    Categoria "1" --> "*" Producto : contiene
    Producto "1" --> "*" InventarioMovimiento : tiene
    Producto "*" --> "*" Carrito : agregado en
    Producto "*" --> "*" Pedido : incluido en
    Carrito "1" --> "*" Producto : contiene
    Pedido "1" --> "*" Producto : detalla
    Pedido "1" --> "1" Factura : genera
```

## Diagrama de Secuencia - Compra

```mermaid
sequenceDiagram
    participant C as Cliente
    participant F as Frontend
    participant A as API
    participant S as Servicio Pedidos
    participant I as Inventario
    participant P as PDF
    participant M as Mail

    C->>F: Confirma compra
    F->>A: POST /api/orders
    A->>S: crearPedido()
    S->>I: validarStock()
    I-->>S: stock OK
    S->>I: descontarInventario()
    S->>S: crearPedido()
    S->>P: generarFactura()
    P-->>S: factura.pdf
    S->>M: enviarCorreo()
    M-->>C: Factura enviada
    S-->>A: Pedido creado
    A-->>F: 201 Created
    F-->>C: Confirmacion
```

## Diagrama de Arquitectura

```mermaid
graph TD
    subgraph Cliente
        Browser[Navegador Web]
    end

    subgraph Frontend
        React[React 19 + Vite]
        Tailwind[TailwindCSS]
        Router[React Router]
        Axios[Axios HTTP Client]
        Context[Context API]
    end

    subgraph Backend
        Express[Express.js]
        JWT[JWT Auth]
        Multer[Multer Uploads]
        Nodemailer[Nodemailer]
        PDFKit[PDFKit]
        Swagger[Swagger Docs]
    end

    subgraph Capas Backend
        Controllers[Controllers]
        Services[Services]
        Repositories[Repositories]
        Models[Models]
    end

    subgraph BaseDatos
        MySQL[(MySQL)]
    end

    Browser --> React
    React --> Axios
    Axios --> Express
    Express --> Controllers
    Controllers --> Services
    Services --> Repositories
    Repositories --> Models
    Models --> MySQL
```
