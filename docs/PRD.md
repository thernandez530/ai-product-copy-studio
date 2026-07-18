# PRD — AI Product Copy Studio

## 1. Resumen Ejecutivo
AI Product Copy Studio es una plataforma web que permite a equipos de e-commerce, marketing y agencias generar, editar y gestionar copys (descripciones de producto, títulos, ads, emails) usando modelos de IA generativa, con control de tono de marca, variantes A/B y flujo de aprobación.

## 2. Objetivos del Producto
- Reducir el tiempo de creación de copy de producto en un 80%.
- Mantener consistencia de voz de marca en todos los textos generados.
- Permitir colaboración entre redactores, editores y aprobadores.
- Integrarse con catálogos existentes (CSV, Shopify, APIs propias).

## 3. Usuarios y Roles
| Rol | Descripción | Permisos clave |
|---|---|---|
| Admin | Gestiona la organización y facturación | Full access |
| Editor | Crea y edita proyectos y copys | CRUD sobre contenido |
| Redactor | Genera y ajusta copys con IA | Crear/editar copy propio |
| Revisor | Aprueba o rechaza copys | Aprobar/rechazar |
| Viewer | Solo lectura | Lectura |

## 4. Alcance (Scope)
### In-scope (MVP)
- Autenticación y gestión de organizaciones/usuarios.
- Generación de copy con IA (prompt + parámetros de marca).
- Editor de texto con historial de versiones.
- Biblioteca de plantillas (prompts) reutilizables.
- Exportación (CSV, JSON, copiar al portapapeles).
- Flujo de aprobación básico (borrador → revisión → aprobado).

### Out-of-scope (futuras fases)
- Integraciones nativas con marketplaces (Amazon, Mercado Libre).
- Generación de imágenes de producto.
- Analítica avanzada de conversión de copy.

## 5. Requisitos Funcionales
1. El usuario debe poder crear un proyecto y asociarle un catálogo de productos.
2. El usuario debe poder generar copy a partir de atributos del producto y un tono de marca configurable.
3. El sistema debe guardar un historial de versiones por cada copy generado.
4. El sistema debe permitir exportar copys aprobados en lote.
5. El sistema debe registrar auditoría de cambios (quién, cuándo, qué).

## 6. Requisitos No Funcionales
- Disponibilidad objetivo: 99.5%.
- Tiempo de respuesta de generación IA: < 8s p95.
- Cumplimiento de buenas prácticas de seguridad (OWASP Top 10).
- Escalable horizontalmente en la capa de servicios.

## 7. Métricas de Éxito
- Nº de copys generados / semana.
- Tasa de aprobación en primer intento.
- Tiempo promedio desde borrador hasta aprobación.
- Retención de organizaciones activas (30/60/90 días).

## 8. Riesgos y Supuestos
- Dependencia de disponibilidad y costos de proveedores de IA.
- Calidad del copy depende de la calidad de los datos de producto ingresados.
- Se asume que el usuario cuenta con su propia clave/proveedor de modelo o se usa un proveedor gestionado por la plataforma.

## 9. Referencias
- Ver `Architecture.md` para el diseño técnico.
- Ver `Database.md` para el modelo de datos.
- Ver `API.md` para contratos de API.
- Ver `UI.md` para lineamientos de interfaz.
- Ver `Roadmap.md` para fases de entrega.
