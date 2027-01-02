export type ProductKey =
  | "facewash"
  | "cleanser"
  | "sunscreen"
  | "moisturizer"
  | "serum"
  | "lipbalm";

export type SkinKey = "dry" | "oily" | "normal";

export const PRODUCT_NUMBERS: Record<ProductKey, string> = {
  facewash: "01",
  cleanser: "02",
  sunscreen: "03",
  moisturizer: "04",
  serum: "05",
  lipbalm: "06",
};

/**
 * Custom photo-matched Three.js translucent glass & liquid CAD assemblies
 * render directly from the /labels/ textures below without external GLB mismatches.
 */
export const HAS_SHOWCASE_GLB = false;

export interface RenderImageEntry {
  front: string;
  back: string;
  open?: string;
  all?: string;
  frontLabel: string;
  backLabel: string;
}

export const CATALOG_RENDERS: Record<
  `${ProductKey}-${SkinKey}`,
  RenderImageEntry
> = {
  "facewash-dry": {
    front: "/renders/facewash-dry-front.webp",
    back: "/renders/facewash-dry-back.webp",
    frontLabel: "/labels/facewash-dry-front.png",
    backLabel: "/labels/facewash-dry-back.png",
  },
  "facewash-oily": {
    front: "/renders/facewash-oily-front.webp",
    back: "/renders/facewash-oily-back.webp",
    frontLabel: "/labels/facewash-oily-front.png",
    backLabel: "/labels/facewash-oily-back.png",
  },
  "facewash-normal": {
    front: "/renders/facewash-normal-front.webp",
    back: "/renders/facewash-normal-back.webp",
    frontLabel: "/labels/facewash-normal-front.png",
    backLabel: "/labels/facewash-normal-back.png",
  },
  "cleanser-dry": {
    front: "/renders/cleanser-dry-front.webp",
    back: "/renders/cleanser-dry-back.webp",
    frontLabel: "/labels/cleanser-dry-front.png",
    backLabel: "/labels/cleanser-dry-back.png",
  },
  "cleanser-oily": {
    front: "/renders/cleanser-oily-front.webp",
    back: "/renders/cleanser-oily-back.webp",
    frontLabel: "/labels/cleanser-oily-front.png",
    backLabel: "/labels/cleanser-oily-back.png",
  },
  "cleanser-normal": {
    front: "/renders/cleanser-normal-front.webp",
    back: "/renders/cleanser-normal-back.webp",
    frontLabel: "/labels/cleanser-normal-front.png",
    backLabel: "/labels/cleanser-normal-back.png",
  },
  "sunscreen-dry": {
    front: "/renders/sunscreen-dry-front.webp",
    back: "/renders/sunscreen-dry-back.webp",
    frontLabel: "/labels/sunscreen-dry-front.png",
    backLabel: "/labels/sunscreen-dry-back.png",
  },
  "sunscreen-oily": {
    front: "/renders/sunscreen-oily-front.webp",
    back: "/renders/sunscreen-oily-back.webp",
    frontLabel: "/labels/sunscreen-oily-front.png",
    backLabel: "/labels/sunscreen-oily-back.png",
  },
  "sunscreen-normal": {
    front: "/renders/sunscreen-normal-front.webp",
    back: "/renders/sunscreen-normal-back.webp",
    frontLabel: "/labels/sunscreen-normal-front.png",
    backLabel: "/labels/sunscreen-normal-back.png",
  },
  "moisturizer-dry": {
    front: "/renders/moisturizer-dry-front.webp",
    back: "/renders/moisturizer-dry-back.webp",
    frontLabel: "/labels/moisturizer-dry-front.png",
    backLabel: "/labels/moisturizer-dry-back.png",
  },
  "moisturizer-oily": {
    front: "/renders/moisturizer-oily-front.webp",
    back: "/renders/moisturizer-oily-back.webp",
    frontLabel: "/labels/moisturizer-oily-front.png",
    backLabel: "/labels/moisturizer-oily-back.png",
  },
  "moisturizer-normal": {
    front: "/renders/moisturizer-normal-front.webp",
    back: "/renders/moisturizer-normal-back.webp",
    frontLabel: "/labels/moisturizer-normal-front.png",
    backLabel: "/labels/moisturizer-normal-back.png",
  },
  "serum-dry": {
    front: "/renders/serum-dry-front.webp",
    back: "/renders/serum-dry-back.webp",
    frontLabel: "/labels/serum-dry-front.png",
    backLabel: "/labels/serum-dry-back.png",
  },
  "serum-oily": {
    front: "/renders/serum-oily-front.webp",
    back: "/renders/serum-oily-back.webp",
    frontLabel: "/labels/serum-oily-front.png",
    backLabel: "/labels/serum-oily-back.png",
  },
  "serum-normal": {
    front: "/renders/serum-normal-front.webp",
    back: "/renders/serum-normal-back.webp",
    frontLabel: "/labels/serum-normal-front.png",
    backLabel: "/labels/serum-normal-back.png",
  },
  "lipbalm-dry": {
    front: "/renders/lipbalm-front.webp",
    back: "/renders/lipbalm-back.webp",
    open: "/renders/lipbalm-open.webp",
    all: "/renders/lipbalm-all.webp",
    frontLabel: "/labels/lipbalm-front.png",
    backLabel: "/labels/lipbalm-back.png",
  },
  "lipbalm-oily": {
    front: "/renders/lipbalm-front.webp",
    back: "/renders/lipbalm-back.webp",
    open: "/renders/lipbalm-open.webp",
    all: "/renders/lipbalm-all.webp",
    frontLabel: "/labels/lipbalm-front.png",
    backLabel: "/labels/lipbalm-back.png",
  },
  "lipbalm-normal": {
    front: "/renders/lipbalm-front.webp",
    back: "/renders/lipbalm-back.webp",
    open: "/renders/lipbalm-open.webp",
    all: "/renders/lipbalm-all.webp",
    frontLabel: "/labels/lipbalm-front.png",
    backLabel: "/labels/lipbalm-back.png",
  },
};

export interface AssetPaths {
  bottleModel: string;
  cartonModel: string;
  qr: string;
  poster: string;
  frontPoster: string;
  backPoster: string;
  openPoster?: string;
  allPoster?: string;
  frontLabel: string;
  backLabel: string;
  resolvedPoster: string;
}

export function getResolvedPosterUrl(
  product: ProductKey,
  skin: SkinKey,
  side: "front" | "back" | "open" | "all" = "front"
): string {
  const entry = CATALOG_RENDERS[`${product}-${skin}`];
  if (side === "back") return entry.back;
  if (side === "open" && entry.open) return entry.open;
  if (side === "all" && entry.all) return entry.all;
  return entry.front;
}

/**
 * Single source of truth for all product and variant asset paths.
 */
export function getAssetPaths(product: ProductKey, skin: SkinKey): AssetPaths {
  const nn = PRODUCT_NUMBERS[product];
  const entry = CATALOG_RENDERS[`${product}-${skin}`];
  return {
    bottleModel: `/models/unskip_${nn}_${product}_${skin}.glb`,
    cartonModel: `/models/unskip_${nn}_${product}_${skin}_carton.glb`,
    qr: `/qr/${product}-${skin}.png`,
    poster: entry.front,
    frontPoster: entry.front,
    backPoster: entry.back,
    openPoster: entry.open,
    allPoster: entry.all,
    frontLabel: entry.frontLabel,
    backLabel: entry.backLabel,
    resolvedPoster: entry.front,
  };
}
