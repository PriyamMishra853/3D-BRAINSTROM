import React from "react";
import type { Metadata } from "next";
import { PackagingClient } from "@/components/PackagingClient";

export const metadata: Metadata = {
  title: "Packaging",
  description:
    "Explore the UN'SKIP Routine Slide Box, tactile ring system, and Lip Balm Pocket Pod.",
};

export default function PackagingPage() {
  return <PackagingClient />;
}
