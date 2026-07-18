"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({ email, password });

    if (signUpError || !data.user) {
      setError("No pudimos crear tu cuenta. Intenta nuevamente.");
      setLoading(false);
      return;
    }

    // Crea el perfil (rol EDITOR por defecto) en nuestra base de datos
    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: data.user.id, email, fullName }),
    });

    if (!res.ok) {
      setError("Tu cuenta se creó, pero hubo un problema configurando tu perfil.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper-50 px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl text-ink-950 mb-1">Crear cuenta</h1>
        <p className="text-ink-700 mb-8 text-sm">
          El primer usuario de tu equipo puede ser ascendido a administrador desde Configuración.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm mb-1 text-ink-900">Nombre</label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm focus:border-signal outline-none"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm mb-1 text-ink-900">Correo</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm focus:border-signal outline-none"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm mb-1 text-ink-900">Contraseña</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm focus:border-signal outline-none"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-sm bg-ink-950 text-paper-50 py-2 text-sm font-medium hover:bg-ink-900 disabled:opacity-50"
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-6 text-sm text-ink-700">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-signal underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
