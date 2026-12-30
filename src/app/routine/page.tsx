import React, { Suspense } from "react";
import type { Metadata } from "next";
import { RoutineClient } from "@/components/RoutineClient";

export const metadata: Metadata = {
  title: "Routine Builder",
  description:
    "Build your Morning, Night, and Anytime UN'SKIP skincare routine by skin type.",
};

export default function RoutinePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-navy/70">
          Loading routine…
        </div>
      }
    >
      <RoutineClient />
    </Suspense>
  );
}
