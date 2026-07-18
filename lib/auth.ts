import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import type { Role } from "@prisma/client";

export type CurrentUser = {
  id: string;
  email: string;
  fullName: string | null;
  role: Role;
};

// ID fijo del perfil de desarrollo usado cuando DISABLE_AUTH=true.
// Debes crear una fila en la tabla `profiles` con este mismo id (ver README).
const DEV_USER_ID = process.env.DEV_USER_ID || "00000000-0000-0000-0000-000000000001";

/**
 * Obtiene el usuario autenticado junto con su perfil (rol) desde la base de datos.
 * Retorna null si no hay sesión activa.
 *
 * Si DISABLE_AUTH=true, se omite Supabase Auth por completo y se usa un perfil
 * de desarrollo fijo (útil mientras se prueba la app sin login).
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (process.env.DISABLE_AUTH === "false") {
    const devProfile = await prisma.profile.findUnique({ where: { id: DEV_USER_ID } });
    if (devProfile) {
      return {
        id: devProfile.id,
        email: devProfile.email,
        fullName: devProfile.fullName,
        role: devProfile.role,
      };
    }
    return { id: DEV_USER_ID, email: "dev@local.test", fullName: "Usuario de prueba", role: "ADMIN" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const profile = await prisma.profile.findUnique({ where: { id: user.id } });
  if (!profile) return null;

  return {
    id: profile.id,
    email: profile.email,
    fullName: profile.fullName,
    role: profile.role,
  };
}

/**
 * Exige una sesión activa. Redirige a /login si no existe.
 */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user!;
}

/**
 * Exige que el usuario autenticado tenga el rol indicado (o superior).
 * Redirige al dashboard si no tiene permisos suficientes.
 */
export async function requireRole(role: Role): Promise<CurrentUser> {
  const user = await requireUser();
  if (role === "ADMIN" && user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}