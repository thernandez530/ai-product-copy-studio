"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function Navbar({ userEmail, role }: { userEmail: string; role: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const links = [
    { href: "/dashboard", label: "Catálogo" },
    ...(role === "ADMIN" ? [{ href: "/dashboard/settings", label: "Configuración" }] : []),
  ];

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="border-b border-line/20 bg-ink-950 text-paper-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <span className="font-display text-lg tracking-tight">Product Copy Studio</span>
          <nav className="flex gap-4 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-1 pb-1 border-b-2 border-transparent transition-colors",
                  pathname === link.href
                    ? "border-signal text-paper-50"
                    : "text-paper-100/60 hover:text-paper-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-paper-100/60">
            {userEmail} · <span className="uppercase text-signal">{role}</span>
          </span>
          <button onClick={handleLogout} className="text-paper-100/60 hover:text-paper-50 underline">
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
