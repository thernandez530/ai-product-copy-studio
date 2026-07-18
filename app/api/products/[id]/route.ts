import { NextResponse } from "next/server";
import { requireUser, requireRole } from "@/lib/auth";
import {
  getProductById,
  updateProductCopy,
  updateProductStatus,
  deleteProduct,
} from "@/services/productService";
import type { ProductStatus } from "@prisma/client";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Producto no encontrado" } }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const body = await request.json();

  if (body.status) {
    const updated = await updateProductStatus(id, body.status as ProductStatus);
    return NextResponse.json(updated);
  }

  const updated = await updateProductCopy(id, {
    title: body.title,
    description: body.description,
    category: body.category,
    subcategory: body.subcategory,
  });

  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  // Solo un admin puede eliminar productos del catálogo
  await requireRole("ADMIN");
  const { id } = await params;
  await deleteProduct(id);
  return NextResponse.json({ deleted: true });
}