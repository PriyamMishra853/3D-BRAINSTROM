"use client";

import React, { useState } from "react";
import { getAssetPaths, type ProductKey, type SkinKey } from "@/lib/assets";
import { PRODUCT_MAP, SKIN_META } from "@/data/products";

interface ProductPosterProps {
  productKey: ProductKey;
  skin: SkinKey;
  className?: string;
  aspectClass?: string;
}

/**
 * Renders the WebP product poster with fixed dimensions to prevent layout shift.
 * If the WebP render file is missing, displays a labelled architectural placeholder.
 */
export function ProductPoster({
  productKey,
  skin,
  className = "",
  aspectClass = "aspect-square",
}: ProductPosterProps) {
  const [missing, setMissing] = useState(false);
  const product = PRODUCT_MAP[productKey];
  const skinMeta = SKIN_META[skin];
  const { poster } = getAssetPaths(productKey, skin);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-navy/10 bg-ivory-deep ${aspectClass} ${className}`}
    >
      {!missing ? (
        <img
          src={poster}
          alt={`${product.number} ${product.name} — ${skinMeta.label} skin`}
          width={800}
          height={800}
          loading="lazy"
          onError={() => setMissing(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-between p-5 text-center">
          <div className="flex w-full items-center justify-between text-xs font-semibold text-navy/60">
            <span>{product.number}</span>
            <span>{product.size}</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div
              className="flex h-24 w-16 flex-col items-center justify-between rounded-xl border border-navy/15 p-2 shadow-sm transition-colors duration-300"
              style={{ backgroundColor: skinMeta.accentColor }}
            >
              <div className="h-2.5 w-10 rounded-full bg-navy" />
              <div className="flex w-full flex-1 flex-col items-center justify-center rounded-md bg-ivory px-1 py-1.5">
                <span className="font-heading text-[10px] font-bold leading-tight text-navy">
                  UN&apos;SKIP
                </span>
                <span className="mt-0.5 text-[8px] font-semibold uppercase text-navy/70">
                  {product.key}
                </span>
              </div>
              <div className="flex gap-1" aria-hidden="true">
                {Array.from({ length: skinMeta.ringCount }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-ivory"
                  />
                ))}
              </div>
            </div>
            <span className="rounded-full border border-navy/15 bg-ivory px-2.5 py-0.5 text-[11px] font-semibold text-navy/70">
              {skinMeta.label} · {product.name}
            </span>
          </div>

          <span className="text-[11px] text-navy/50">
            Render placeholder ({poster})
          </span>
        </div>
      )}
    </div>
  );
}
