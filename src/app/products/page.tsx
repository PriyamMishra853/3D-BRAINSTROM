import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsClient } from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Know what to use. Know when to use it. Explore all 6 UN'SKIP products across Dry, Oily, and Normal skin.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-navy/70">
          Loading products…
        </div>
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
