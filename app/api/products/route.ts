import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { listProducts } from "@/services/productService";

export async function GET() {
  await requireUser();
  const products = await listProducts();
  return NextResponse.json(products);
}
