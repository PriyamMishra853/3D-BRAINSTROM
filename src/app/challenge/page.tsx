import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ChallengeClient } from "@/components/ChallengeClient";

export const metadata: Metadata = {
  title: "30-Day Challenge Hub",
  description:
    "Track your daily Morning and Night UN'SKIP skincare routine for 30 days and unlock milestone badges.",
};

export default function ChallengePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-muted">
          Loading 30-day challenge…
        </div>
      }
    >
      <ChallengeClient />
    </Suspense>
  );
}
