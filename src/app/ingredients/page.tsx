import React, { Suspense } from "react";
import type { Metadata } from "next";
import { IngredientsClient } from "@/components/IngredientsClient";

export const metadata: Metadata = {
  title: "Ingredient Library",
  description:
    "Plain-language guide to the proposed ingredients across UN'SKIP products, pending expert review.",
};

export default function IngredientsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-navy/70">
          Loading ingredients…
        </div>
      }
    >
      <IngredientsClient />
    </Suspense>
  );
}
