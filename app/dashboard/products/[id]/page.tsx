import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/services/productService";
import { getCurrentUser } from "@/lib/auth";
import { ProductForm } from "@/components/ProductForm";
import { ProviderBadge } from "@/components/ProviderBadge";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, user] = await Promise.all([getProductById(id), getCurrentUser()]);

  if (!product) notFound();

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
      <div className="space-y-4">
        <div className="relative aspect-square w-full overflow-hidden rounded-md border border-ink-800/10 bg-paper-100">
          <Image src={product.imageUrl} alt={product.title ?? "Producto"} fill priority className="object-cover" unoptimized />
        </div>
        <div className="flex items-center gap-2">
          <ProviderBadge provider={product.aiProvider} />
          <span className="text-xs text-ink-700">
            Creado por {product.createdBy.fullName ?? product.createdBy.email}
          </span>
        </div>

        {product.versions.length > 1 && (
          <div>
            <h3 className="mb-2 font-display text-sm text-ink-950">Historial de versiones</h3>
            <ul className="space-y-2 text-xs text-ink-700">
              {product.versions.map((v: (typeof product.versions)[number]) => (
                <li key={v.id} className="rounded-sm border border-ink-800/10 p-2">
                  <span className="font-mono">{new Date(v.createdAt).toLocaleString()}</span>
                  <p className="mt-1 line-clamp-2 text-ink-900">{v.title}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <h1 className="mb-6 font-display text-2xl text-ink-950">Editar ficha de producto</h1>
        <ProductForm
          productId={product.id}
          initial={{
            title: product.title,
            description: product.description,
            category: product.category,
            subcategory: product.subcategory,
            status: product.status,
          }}
          canModerate={user?.role === "ADMIN"}
        />
      </div>
    </div>
  );
}
