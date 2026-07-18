# API — AI Product Copy Studio

## 1. Convenciones Generales
- Formato: JSON.
- Base path: `/api`.
- Autenticación: header `Authorization: Bearer <token>`.
- Errores estándar:
```json
{
  "error": {
    "code": "STRING_CODE",
    "message": "Descripción legible del error"
  }
}
```

## 2. Autenticación
### POST /api/auth/register
Crea un usuario y su organización (si aplica).

### POST /api/auth/login
Autentica un usuario y retorna un token de sesión.

### POST /api/auth/logout
Invalida la sesión actual.

## 3. Organizaciones
### GET /api/organizations/:id
Obtiene los datos de una organización.

### PATCH /api/organizations/:id
Actualiza configuración de la organización (nombre, tono de marca por defecto).

## 4. Proyectos
### GET /api/projects
Lista los proyectos de la organización autenticada.

### POST /api/projects
Crea un nuevo proyecto.

### GET /api/projects/:id
Obtiene el detalle de un proyecto.

### PATCH /api/projects/:id
Actualiza un proyecto (nombre, tono de marca).

### DELETE /api/projects/:id
Elimina un proyecto.

## 5. Productos
### GET /api/projects/:projectId/products
Lista productos de un proyecto.

### POST /api/projects/:projectId/products
Crea un producto (individual o vía carga masiva CSV).

### GET /api/products/:id
Obtiene el detalle de un producto.

## 6. Generación y Gestión de Copy
### POST /api/products/:productId/copies/generate
Genera un nuevo copy usando IA.
**Body:**
```json
{
  "templateId": "uuid | null",
  "customPrompt": "string | null",
  "tone": "string"
}
```
**Response:**
```json
{
  "copyId": "uuid",
  "versionId": "uuid",
  "content": "string"
}
```

### GET /api/copies/:id
Obtiene un copy con su historial de versiones.

### POST /api/copies/:id/versions
Crea una nueva versión (edición manual o regeneración).

### PATCH /api/copies/:id/status
Actualiza el estado del copy (`DRAFT`, `IN_REVIEW`, `APPROVED`, `REJECTED`).

## 7. Plantillas de Prompt
### GET /api/prompt-templates
Lista plantillas disponibles para la organización.

### POST /api/prompt-templates
Crea una nueva plantilla.

### PATCH /api/prompt-templates/:id
Actualiza una plantilla existente.

## 8. Exportación
### POST /api/projects/:projectId/export
Exporta copys aprobados en el formato solicitado (`csv` | `json`).

## 9. Auditoría
### GET /api/audit-logs
Lista el historial de acciones, filtrable por entidad, usuario y rango de fechas.

## 10. Códigos de Error Comunes
| Código | Descripción |
|---|---|
| UNAUTHORIZED | Falta token o token inválido |
| FORBIDDEN | El usuario no tiene permisos suficientes |
| NOT_FOUND | Recurso no encontrado |
| VALIDATION_ERROR | Datos de entrada inválidos |
| AI_PROVIDER_ERROR | Error al comunicarse con el proveedor de IA |
