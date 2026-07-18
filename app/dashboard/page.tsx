import { listProducts } from "@/services/productService";
import { getAvailableProviders } from "@/ai";
import { UploadDropzone } from "@/components/UploadDropzone";
import { ProductCard } from "@/components/ProductCard";

type ProductListItem = Awaited<ReturnType<typeof listProducts>>[number];

export default async function DashboardPage() {
  const [products, availableProviders] = await Promise.all([
    listProducts(),
    Promise.resolve(getAvailableProviders()),
  ]);

  return (
    <div className="space-y-10">
      <section>
        <h1 className="font-display text-2xl text-ink-950 mb-1">Nueva ficha desde una imagen</h1>
        <p className="mb-5 text-sm text-ink-700">
          Sube la foto de un producto y genera automáticamente título, descripción, categoría y subcategoría.
        </p>
        <UploadDropzone availableProviders={availableProviders} />
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl text-ink-950">Catálogo</h2>
          <span className="text-sm text-ink-700">{products.length} productos</span>
        </div>

        {products.length === 0 ? (
          <div className="rounded-md border border-dashed border-ink-800/20 p-10 text-center text-sm text-ink-700">
            Aún no hay productos. Sube tu primera imagen para generar una ficha.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p: ProductListItem) => (
              <ProductCard
                key={p.id}
                id={p.id}
                imageUrl={p.imageUrl}
                title={p.title}
                category={p.category}
                subcategory={p.subcategory}
                status={p.status}
                aiProvider={p.aiProvider}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
