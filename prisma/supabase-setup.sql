-- Ejecutar en el SQL Editor de Supabase después de correr las migraciones de Prisma.
-- Prisma crea las tablas (profiles, products, product_versions, audit_logs);
-- este script agrega Row Level Security y el bucket de Storage para imágenes.

-- 1. Bucket público para imágenes de producto
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- 2. Habilitar RLS en las tablas de la aplicación
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_versions enable row level security;
alter table public.audit_logs enable row level security;

-- 3. Políticas: todo usuario autenticado del equipo puede leer/escribir
-- (el control fino de roles ADMIN/EDITOR se hace en la capa de aplicación con Prisma)
create policy "Usuarios autenticados pueden leer perfiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Usuarios autenticados pueden leer productos"
  on public.products for select
  to authenticated
  using (true);

create policy "Usuarios autenticados pueden leer versiones"
  on public.product_versions for select
  to authenticated
  using (true);

create policy "Usuarios autenticados pueden leer auditoría"
  on public.audit_logs for select
  to authenticated
  using (true);

-- Nota: las escrituras (INSERT/UPDATE/DELETE) se realizan desde los Route Handlers
-- de Next.js usando la conexión directa de Prisma (DATABASE_URL), no desde el cliente
-- del navegador, por lo que no requieren políticas adicionales de escritura aquí.

-- 4. Política de Storage: lectura pública de imágenes, escritura solo autenticada
create policy "Lectura pública de imágenes de producto"
  on storage.objects for select
  to public
  using (bucket_id = 'product-images');

create policy "Usuarios autenticados pueden subir imágenes"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');
