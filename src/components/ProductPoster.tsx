"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";
import { getAssetPaths, type ProductKey, type SkinKey } from "@/lib/assets";
import { PRODUCT_MAP, SKIN_META } from "@/data/products";

interface ProductPosterProps {
  productKey: ProductKey;
  skin: SkinKey;
  side?: "front" | "back" | "open" | "all";
  allowFlip?: boolean;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
}

/**
 * Renders the real catalog bottle image from public/renders/.
 * Supports an interactive Front / Back flip toggle when allowFlip is enabled.
 */
export function ProductPoster({
  productKey,
  skin,
  side = "front",
  allowFlip = false,
  className = "",
  aspectClass = "aspect-[4/5]",
  compact = false,
}: ProductPosterProps) {
  const [viewSide, setViewSide] = useState<"front" | "back" | "open" | "all">(
    side
  );
  const product = PRODUCT_MAP[productKey];
  const skinMeta = SKIN_META[skin];
  const paths = getAssetPaths(productKey, skin);

  const activeSide = allowFlip ? viewSide : side;
  const src =
    activeSide === "back"
      ? paths.backPoster
      : activeSide === "open" && paths.openPoster
        ? paths.openPoster
        : activeSide === "all" && paths.allPoster
          ? paths.allPoster
          : paths.frontPoster;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-[#EFECE6] ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={`${product.number} ${product.name} (${skinMeta.label} skin) — ${activeSide} view`}
        width={895}
        height={1120}
        loading="lazy"
        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
          activeSide === "all" ? "object-cover" : "object-cover object-center"
        }`}
      />

      {allowFlip && !compact && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setViewSide((prev) => (prev === "front" ? "back" : "front"));
          }}
          aria-label={`Flip ${product.name} to ${
            viewSide === "front" ? "back ingredients" : "front label"
          }`}
          className="absolute right-2.5 top-2.5 z-10 inline-flex min-h-[32px] items-center gap-1 rounded-full border border-navy/20 bg-white/90 px-2.5 text-[11px] font-bold text-navy shadow-xs backdrop-blur-xs transition-colors hover:bg-white"
        >
          <RotateCw className="h-3 w-3" aria-hidden="true" />
          <span>{viewSide === "front" ? "Back" : "Front"}</span>
        </button>
      )}
    </div>
  );
}
