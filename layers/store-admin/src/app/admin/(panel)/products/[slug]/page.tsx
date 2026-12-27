import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ProductInput } from "@/lib/product-types";

const blank: ProductInput = { slug: "", name: "", description: "", price: 0, compareAt: null, category: "", images: [], options: [], stock: null, featured: false, active: true };

// "new" is reserved by the address of this page: the form refuses it as a product link.
export default async function ProductEditPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  if (slug === "new") return <ProductForm currentSlug={null} initial={blank} />;
  const [row] = await db()<ProductInput[]>`
    select slug, name, description, price, compare_at as "compareAt", category, images, options, stock, featured, active from products where slug = ${slug}`;
  if (!row) notFound();
  return <ProductForm currentSlug={slug} initial={{ ...row, price: row.price / 100, compareAt: row.compareAt === null ? null : row.compareAt / 100 }} />;
}
