import { requireRole } from "@/lib/auth";
import { listProfiles } from "@/services/userService";
import { getAvailableProviders } from "@/ai";
import { TeamTable } from "@/components/TeamTable";

export default async function SettingsPage() {
  await requireRole("ADMIN");
  const [profiles, availableProviders] = await Promise.all([
    listProfiles(),
    Promise.resolve(getAvailableProviders()),
  ]);

  return (
    <div className="space-y-10">
      <section>
        <h1 className="font-display text-2xl text-ink-950 mb-1">Configuración</h1>
        <p className="text-sm text-ink-700">Gestiona el equipo y revisa los proveedores de IA disponibles.</p>
      </section>

      <section>
        <h2 className="mb-3 font-display text-lg text-ink-950">Proveedores de IA configurados</h2>
        {availableProviders.length === 0 ? (
          <p className="text-sm text-red-600">
            No hay ningún proveedor configurado. Agrega OPENAI_API_KEY, ANTHROPIC_API_KEY o GOOGLE_API_KEY
            en las variables de entorno del proyecto en Vercel.
          </p>
        ) : (
          <ul className="flex gap-2">
            {availableProviders.map((p) => (
              <li key={p} className="rounded-sm border border-ink-800/20 bg-white px-3 py-1 font-mono text-xs">
                {p}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-3 font-display text-lg text-ink-950">Equipo</h2>
        <TeamTable profiles={profiles} />
      </section>
    </div>
  );
}
