import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductByKey } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ product: p.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>;
}): Promise<Metadata> {
  const { product: key } = await params;
  const product = getProductByKey(key);
  if (!product) {
    return { title: "Product not found" };
  }
  return {
    title: `${product.number} ${product.name}`,
    description: `${product.benefit} (${product.size}) — ${product.time}.`,
    openGraph: {
      images: [
        product.key === "lipbalm"
          ? "/renders/lipbalm-front.webp"
          : `/renders/${product.key}-normal-front.webp`,
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: key } = await params;
  const product = getProductByKey(key);
  if (!product) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-navy/70">
          Loading product…
        </div>
      }
    >
      <ProductDetailClient product={product} />
    </Suspense>
  );
}
