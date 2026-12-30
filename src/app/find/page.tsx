import React from "react";
import type { Metadata } from "next";
import { FindClient } from "@/components/FindClient";

export const metadata: Metadata = {
  title: "Find My Skin Type",
  description:
    "Four quick questions to match your UN'SKIP skin type: Dry, Oily, or Normal.",
};

export default function FindPage() {
  return <FindClient />;
}
