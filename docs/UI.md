# UI — AI Product Copy Studio

## 1. Principios de Diseño
- Claridad ante todo: el copy generado siempre debe ser fácil de leer y comparar entre versiones.
- Feedback inmediato: estados de carga, error y éxito visibles en cada acción de IA.
- Consistencia: un único sistema de componentes (`/components`) reutilizado en toda la app.

## 2. Estructura de Navegación
```
/ (Dashboard)
├── /projects
│   ├── /projects/:id                → Detalle del proyecto
│   ├── /projects/:id/products       → Listado de productos
│   └── /projects/:id/products/:pid  → Detalle de producto + copys
├── /templates                       → Biblioteca de plantillas de prompt
├── /settings                        → Configuración de organización
└── /settings/team                   → Gestión de usuarios y roles
```

## 3. Pantallas Clave

### Dashboard
- Resumen de proyectos activos, copys pendientes de revisión y actividad reciente.

### Detalle de Producto
- Panel izquierdo: atributos del producto.
- Panel derecho: editor de copy con historial de versiones y botón "Generar con IA".
- Selector de tono de marca y plantilla de prompt.

### Editor de Copy
- Área de texto enriquecido con control de versiones (línea de tiempo lateral).
- Acciones: Generar, Regenerar, Editar manualmente, Enviar a revisión.

### Flujo de Revisión
- Vista de cola con copys en estado `IN_REVIEW`.
- Acciones de Aprobar / Rechazar con comentario obligatorio en rechazo.

### Biblioteca de Plantillas
- Listado de plantillas con variables resaltadas (`{{producto}}`, `{{tono}}`, etc.).
- Editor de plantilla con vista previa.

## 4. Componentes Base (`/components`)
- `Button`, `Input`, `Select`, `Modal`, `Toast`.
- `CopyEditor`, `VersionTimeline`, `StatusBadge`, `ToneSelector`.
- `DataTable` (para listados de productos y proyectos).

## 5. Estados de UI a contemplar
- Carga (skeletons) durante generación IA.
- Error de proveedor IA con opción de reintentar.
- Vacío (empty states) para proyectos y productos sin copy generado.

## 6. Accesibilidad
- Contraste mínimo AA (WCAG 2.1).
- Navegación completa por teclado en el editor de copy.
- Etiquetas ARIA en componentes interactivos.
