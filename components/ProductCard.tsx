import Image from "next/image";
import Link from "next/link";
import { ProviderBadge } from "./ProviderBadge";

const STATUS_LABEL: Record<string, string> = {
  DRAFT: "Borrador",
  IN_REVIEW: "En revisión",
  APPROVED: "Aprobado",
  REJECTED: "Rechazado",
};

const STATUS_COLOR: Record<string, string> = {
  DRAFT: "bg-ink-800/10 text-ink-800",
  IN_REVIEW: "bg-signal-soft/40 text-ink-900",
  APPROVED: "bg-emerald-100 text-emerald-800",
  REJECTED: "bg-red-100 text-red-800",
};

type ProductCardProps = {
  id: string;
  imageUrl: string;
  title: string | null;
  category: string | null;
  subcategory: string | null;
  status: string;
  aiProvider: string | null;
};

export function ProductCard({ id, imageUrl, title, category, subcategory, status, aiProvider }: ProductCardProps) {
  return (
    <Link
      href={`/dashboard/products/${id}`}
      className="group block overflow-hidden rounded-md border border-ink-800/10 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square w-full bg-paper-100">
        <Image src={imageUrl} alt={title ?? "Producto"} fill className="object-cover" unoptimized />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-sm px-2 py-0.5 text-xs font-medium ${STATUS_COLOR[status]}`}>
            {STATUS_LABEL[status] ?? status}
          </span>
          <ProviderBadge provider={aiProvider} />
        </div>
        <h3 className="font-display text-base leading-snug text-ink-950 line-clamp-2">
          {title ?? "Sin título"}
        </h3>
        {category && (
          <p className="font-mono text-xs text-ink-700">
            {category}
            {subcategory ? ` / ${subcategory}` : ""}
          </p>
        )}
      </div>
    </Link>
  );
}
