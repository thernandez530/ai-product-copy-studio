# Modelo de Datos — AI Product Copy Studio

## 1. Motor
PostgreSQL, gestionado mediante Prisma ORM (`/prisma/schema.prisma`).

## 2. Entidades Principales

### Organization
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| name | String | Nombre de la organización |
| createdAt | DateTime | Fecha de creación |
| updatedAt | DateTime | Fecha de última actualización |

### User
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| organizationId | UUID (FK) | Organización a la que pertenece |
| email | String (unique) | Correo del usuario |
| passwordHash | String | Contraseña encriptada |
| role | Enum (ADMIN, EDITOR, WRITER, REVIEWER, VIEWER) | Rol dentro de la organización |
| createdAt | DateTime | Fecha de creación |

### Project
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| organizationId | UUID (FK) | Organización dueña del proyecto |
| name | String | Nombre del proyecto |
| brandTone | JSON | Configuración de tono de marca |
| createdAt | DateTime | Fecha de creación |

### Product
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| projectId | UUID (FK) | Proyecto asociado |
| sku | String | Código de producto |
| attributes | JSON | Atributos base del producto (nombre, categoría, características) |

### Copy
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| productId | UUID (FK) | Producto al que pertenece |
| status | Enum (DRAFT, IN_REVIEW, APPROVED, REJECTED) | Estado del copy |
| createdById | UUID (FK) | Usuario que generó el copy |
| createdAt | DateTime | Fecha de creación |

### CopyVersion
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| copyId | UUID (FK) | Copy al que pertenece la versión |
| content | Text | Contenido generado/editado |
| promptUsed | Text | Prompt utilizado para la generación |
| aiProvider | String | Proveedor de IA utilizado |
| createdAt | DateTime | Fecha de creación |

### PromptTemplate
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| organizationId | UUID (FK) | Organización dueña de la plantilla |
| name | String | Nombre de la plantilla |
| template | Text | Texto de la plantilla con variables |

### AuditLog
| Campo | Tipo | Descripción |
|---|---|---|
| id | UUID (PK) | Identificador único |
| userId | UUID (FK) | Usuario que realizó la acción |
| entity | String | Entidad afectada |
| entityId | UUID | Id de la entidad afectada |
| action | String | Acción realizada |
| createdAt | DateTime | Fecha de la acción |

## 3. Relaciones
- Organization 1—N User
- Organization 1—N Project
- Organization 1—N PromptTemplate
- Project 1—N Product
- Product 1—N Copy
- Copy 1—N CopyVersion
- User 1—N Copy (como creador)
- User 1—N AuditLog

## 4. Índices Recomendados
- `User.email` (único).
- `Product.sku` (por proyecto).
- `Copy.status` (para filtros de flujo de aprobación).
- `AuditLog.entityId` (para trazabilidad).

## 5. Migraciones
Gestionadas con `prisma migrate`. Los archivos de migración y el `schema.prisma` residen en `/prisma`.
