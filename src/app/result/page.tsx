import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ResultClient } from "@/components/ResultClient";

export const metadata: Metadata = {
  title: "My Skin ID & Routine",
  description:
    "Your personalized UN'SKIP Skin ID card, safety guidance, and 3-step beginner routine.",
};

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-muted">
          Loading your Skin ID result…
        </div>
      }
    >
      <ResultClient />
    </Suspense>
  );
}
