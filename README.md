# AI Product Copy Studio

Dashboard web para equipos de e-commerce: sube la foto de un producto y genera automáticamente
**título, descripción, categoría, subcategoría y tags** usando el proveedor de IA que elijas
(OpenAI, Anthropic o Google). Incluye catálogo, historial de versiones, flujo de aprobación y
gestión de equipo con roles (Admin/Editor).

## Stack
- **Next.js 14** (App Router) + TypeScript + Tailwind CSS
- **Supabase**: Auth (login/roles) + Postgres (datos) + Storage (imágenes)
- **Prisma** como ORM sobre la base de datos de Supabase
- **IA multi-proveedor**: OpenAI, Anthropic (Claude) y Google (Gemini) — configurable por variables de entorno
- Despliegue en **Vercel**

## 1. Configurar Supabase
1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En **Project Settings → API**, copia `Project URL`, `anon public key` y `service_role key`.
3. En **Project Settings → Database**, copia la cadena de conexión (`Connection string` en modo *Transaction* para `DATABASE_URL` y modo *Session*/directo para `DIRECT_URL`).
4. En **Authentication → Providers**, deja habilitado Email/Password. Si no quieres verificación por correo en desarrollo, desactiva "Confirm email".

## 2. Variables de entorno
Copia `.env.example` a `.env.local` y completa:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
DIRECT_URL=
OPENAI_API_KEY=       # opcional, al menos uno de los tres es obligatorio
ANTHROPIC_API_KEY=    # opcional
GOOGLE_API_KEY=       # opcional
SUPABASE_STORAGE_BUCKET=product-images
```

## 3. Instalar y preparar la base de datos
```bash
npm install
npx prisma migrate dev --name init
```
Luego, en el **SQL Editor de Supabase**, ejecuta el archivo `prisma/supabase-setup.sql`
(crea el bucket de imágenes y las políticas de seguridad RLS).

## 4. Desarrollo local
```bash
npm run dev
```
Abre `http://localhost:3000`. Crea tu primer usuario en `/register` (queda con rol `EDITOR`);
para convertirlo en `ADMIN`, actualízalo manualmente una vez en la tabla `profiles` de Supabase:
```sql
update public.profiles set role = 'ADMIN' where email = 'tu-correo@ejemplo.com';
```
Desde ahí ya podrás gestionar roles del resto del equipo en `/dashboard/settings`.

## 5. Despliegue en Vercel
1. Sube este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), **Add New Project** → importa el repositorio.
3. En **Environment Variables**, agrega las mismas variables del paso 2.
4. Vercel detecta Next.js automáticamente. El comando de build (`prisma generate && next build`)
   ya está configurado en `package.json`.
5. Despliega. Antes del primer despliegue (o tras cambios de esquema), corre las migraciones
   contra la base de producción:
   ```bash
   npx prisma migrate deploy
   ```

## Estructura del proyecto
```
app/         → páginas y rutas de API (App Router)
components/  → componentes de UI reutilizables
lib/         → clientes de Supabase, Prisma y helpers de auth
services/    → lógica de negocio (productos, usuarios)
ai/          → adaptadores multi-proveedor de IA (OpenAI, Anthropic, Google)
prisma/      → schema, migraciones y script de setup de Supabase
tests/       → pruebas unitarias (Vitest)
docs/        → PRD, arquitectura, modelo de datos, API, UI y roadmap
```

## Flujo principal
1. El usuario sube una foto de producto desde el dashboard.
2. La imagen se guarda en Supabase Storage.
3. El proveedor de IA seleccionado analiza la imagen y devuelve título, descripción, categoría,
   subcategoría y tags en formato JSON.
4. Se crea el producto con su primera versión en la base de datos.
5. El equipo puede editar el copy, cambiar el proveedor en futuras regeneraciones, y moverlo por
   el flujo de estados: Borrador → En revisión → Aprobado/Rechazado.
