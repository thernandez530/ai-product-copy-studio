# Arquitectura — AI Product Copy Studio

## 1. Visión General
Aplicación web full-stack basada en un monolito modular (Next.js) con capas separadas de dominio, preparada para escalar servicios críticos (generación IA) de forma independiente.

## 2. Stack Tecnológico
- **Frontend/SSR**: Next.js (App Router), React, TypeScript.
- **Estilos/UI**: Tailwind CSS + componentes propios (`/components`).
- **Backend**: Route Handlers de Next.js (`/app/api`) + capa de servicios (`/services`).
- **ORM/DB**: Prisma + PostgreSQL (`/prisma`).
- **Capa IA**: Módulo `/ai` que abstrae proveedores (OpenAI, Anthropic, etc.) mediante un adaptador común.
- **Autenticación**: JWT / sesiones vía proveedor de auth (NextAuth o similar).
- **Testing**: `/tests` (unitarios, integración, e2e).
- **Infra/Deploy**: Contenedor Docker, despliegue en plataforma serverless o PaaS (Vercel/Render/Railway).

## 3. Diagrama de Capas
```
┌───────────────────────────────┐
│           Cliente (UI)         │  → /app, /components
├───────────────────────────────┤
│      API / Route Handlers      │  → /app/api
├───────────────────────────────┤
│      Capa de Servicios (lib)   │  → /services, /lib
├───────────────────────────────┤
│      Capa de IA (adaptador)    │  → /ai
├───────────────────────────────┤
│      Persistencia (Prisma)     │  → /prisma
└───────────────────────────────┘
```

## 4. Módulos Principales
- **app/**: rutas, páginas y endpoints (App Router de Next.js).
- **components/**: componentes de UI reutilizables (presentacionales y de dominio).
- **lib/**: utilidades transversales (auth, validaciones, helpers, clientes HTTP).
- **services/**: lógica de negocio (proyectos, copys, organizaciones, exportaciones).
- **ai/**: orquestación de prompts, adaptadores de proveedores de IA, control de tono de marca.
- **prisma/**: esquema de base de datos, migraciones y seeds.
- **public/**: assets estáticos.
- **tests/**: pruebas unitarias, de integración y e2e.

## 5. Flujo de Generación de Copy
1. El usuario envía atributos de producto + parámetros de marca desde la UI.
2. El endpoint de API valida el request y lo delega al servicio de generación.
3. El servicio construye el prompt usando plantillas y lo envía al módulo `/ai`.
4. El módulo `/ai` llama al proveedor configurado y normaliza la respuesta.
5. El resultado se persiste como una nueva versión del copy (Prisma) y se retorna al cliente.

## 6. Seguridad
- Autenticación obligatoria en todas las rutas de API salvo login/registro.
- Autorización basada en roles por organización (multi-tenant).
- Validación de entradas en cada endpoint.
- Rate limiting en endpoints de generación IA.

## 7. Escalabilidad
- Separación clara entre lógica de negocio (`services`) y orquestación IA (`ai`) permite extraer esta última a un microservicio si el volumen lo requiere.
- Base de datos PostgreSQL con índices sobre entidades de alta consulta (copys, proyectos).

## 8. Consideraciones de Despliegue
- Variables de entorno gestionadas fuera del repositorio (`.env`, no versionado).
- Migraciones de Prisma ejecutadas como paso previo al arranque en producción.
- Build reproducible vía Docker o pipeline CI/CD.
