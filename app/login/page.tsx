"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("No pudimos iniciar tu sesión. Revisa tu correo y contraseña.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper-50 px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl text-ink-950 mb-1">Product Copy Studio</h1>
        <p className="text-ink-700 mb-8 text-sm">Inicia sesión para gestionar tu catálogo.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        <p className="mt-6 text-sm text-ink-700">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-signal underline">
            Crear una cuenta
          </Link>
        </p>
      </div>
    </main>
  );
}
