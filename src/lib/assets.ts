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

export interface AssetPaths {
  bottleModel: string;
  cartonModel: string;
  qr: string;
  poster: string;
}

/**
 * Single source of truth for all product and variant asset paths.
 * Never hard-code /models, /qr, or /renders paths in components.
 */
export function getAssetPaths(product: ProductKey, skin: SkinKey): AssetPaths {
  const nn = PRODUCT_NUMBERS[product];
  return {
    bottleModel: `/models/unskip_${nn}_${product}_${skin}.glb`,
    cartonModel: `/models/unskip_${nn}_${product}_${skin}_carton.glb`,
    qr: `/qr/${product}-${skin}.png`,
    poster: `/renders/${product}-${skin}.webp`,
  };
}
