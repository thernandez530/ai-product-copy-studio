import { prisma } from "@/lib/prisma";
import type { Role } from "@prisma/client";

export async function listProfiles() {
  return prisma.profile.findMany({ orderBy: { createdAt: "asc" } });
}

/** Crea el perfil de un usuario recién registrado en Supabase Auth. */
export async function createProfile(params: {
  id: string;
  email: string;
  fullName?: string;
  role?: Role;
}) {
  return prisma.profile.create({
    data: {
      id: params.id,
      email: params.email,
      fullName: params.fullName,
      role: params.role ?? "EDITOR",
    },
  });
}

export async function updateProfileRole(id: string, role: Role) {
  return prisma.profile.update({ where: { id }, data: { role } });
}
