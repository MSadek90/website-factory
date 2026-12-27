import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/store/ProductView";
import { getProduct } from "./products";

export type ProductPageProps = { params: Promise<{ slug: string }> };

export async function productMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: { title: product.name, images: product.images.slice(0, 1) },
  };
}

export async function ProductPageContent({ params }: ProductPageProps) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}
