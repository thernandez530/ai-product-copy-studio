"use client";

import { useRouter } from "next/navigation";

type Profile = {
  id: string;
  email: string;
  fullName: string | null;
  role: string;
};

export function TeamTable({ profiles }: { profiles: Profile[] }) {
  const router = useRouter();

  async function handleRoleChange(id: string, role: string) {
    await fetch(`/api/profile/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    router.refresh();
  }

  return (
    <table className="w-full overflow-hidden rounded-md border border-ink-800/10 bg-white text-sm">
      <thead className="bg-paper-100 text-left text-xs uppercase tracking-wide text-ink-700">
        <tr>
          <th className="px-4 py-2">Nombre</th>
          <th className="px-4 py-2">Correo</th>
          <th className="px-4 py-2">Rol</th>
        </tr>
      </thead>
      <tbody>
        {profiles.map((p) => (
          <tr key={p.id} className="border-t border-ink-800/10">
            <td className="px-4 py-2">{p.fullName ?? "—"}</td>
            <td className="px-4 py-2">{p.email}</td>
            <td className="px-4 py-2">
              <select
                value={p.role}
                onChange={(e) => handleRoleChange(p.id, e.target.value)}
                className="rounded-sm border border-ink-800/20 bg-white px-2 py-1 text-xs"
              >
                <option value="EDITOR">EDITOR</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
