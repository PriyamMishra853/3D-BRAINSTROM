import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "UN'SKIP — Skip the Confusion. Not the Care.",
  description:
    "Your first skincare routine starts here. Six clear products across Dry, Oily, and Normal skin.",
};

export default function HomePage() {
  return <HomeClient />;
}
