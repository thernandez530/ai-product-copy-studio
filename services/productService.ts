import { prisma } from "@/lib/prisma";
import type { GeneratedCopy, SupportedAIProvider } from "@/ai/types";
import type { ProductStatus } from "@prisma/client";

export async function listProducts() {
  return prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { createdBy: { select: { email: true, fullName: true } } },
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      createdBy: { select: { email: true, fullName: true } },
      versions: { orderBy: { createdAt: "desc" } },
    },
  });
}

export async function createProductFromAI(params: {
  imageUrl: string;
  createdById: string;
  provider: SupportedAIProvider;
  copy: GeneratedCopy;
  promptUsed?: string;
}) {
  const { imageUrl, createdById, provider, copy, promptUsed } = params;

  return prisma.product.create({
    data: {
      imageUrl,
      createdById,
      aiProvider: provider,
      title: copy.title,
      description: copy.description,
      category: copy.category,
      subcategory: copy.subcategory,
      tags: copy.tags,
      status: "DRAFT",
      versions: {
        create: {
          title: copy.title,
          description: copy.description,
          category: copy.category,
          subcategory: copy.subcategory,
          aiProvider: provider,
          promptUsed,
        },
      },
    },
  });
}

export async function updateProductCopy(
  id: string,
  data: { title?: string; description?: string; category?: string; subcategory?: string }
) {
  const updated = await prisma.product.update({ where: { id }, data });

  await prisma.productVersion.create({
    data: {
      productId: id,
      title: updated.title,
      description: updated.description,
      category: updated.category,
      subcategory: updated.subcategory,
    },
  });

  return updated;
}

export async function updateProductStatus(id: string, status: ProductStatus) {
  return prisma.product.update({ where: { id }, data: { status } });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}
