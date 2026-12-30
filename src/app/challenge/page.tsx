import React from "react";
import type { Metadata } from "next";
import { ChallengeClient } from "@/components/ChallengeClient";

export const metadata: Metadata = {
  title: "30-Day Challenge",
  description:
    "Track your daily UN'SKIP skincare routine for 30 days. Consistency without pressure.",
};

export default function ChallengePage() {
  return <ChallengeClient />;
}
