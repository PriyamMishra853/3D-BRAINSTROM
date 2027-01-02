import type { MetadataRoute } from "next";
import { ALL_SKINS, PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/find",
    "/result",
    "/products",
    "/ingredients",
    "/routine",
    "/challenge",
    "/packaging",
    "/learn",
    "/about",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${SITE_URL}/products/${p.key}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const qrRoutes = PRODUCTS.flatMap((p) =>
    ALL_SKINS.map((s) => ({
      url: `${SITE_URL}/use/${p.key}-${s}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  return [...staticRoutes, ...productRoutes, ...qrRoutes];
}
