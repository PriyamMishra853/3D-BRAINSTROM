import React, { Suspense } from "react";
import type { Metadata } from "next";
import { FindClient } from "@/components/FindClient";

export const metadata: Metadata = {
  title: "Skin Check (2-Minute Assessment)",
  description:
    "Answer 13 quick beginner questions to match your UN'SKIP skin type, concerns, and 3-step routine.",
};

export default function FindPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted">
          Loading Skin Check…
        </div>
      }
    >
      <FindClient />
    </Suspense>
  );
}
