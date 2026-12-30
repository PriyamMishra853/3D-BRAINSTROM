import React from "react";
import { SKIN_META } from "@/data/products";
import type { SkinKey } from "@/lib/assets";

interface RingIndicatorProps {
  skin: SkinKey;
  showLabel?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Tactile ring indicator paired with the skin-type word.
 * Never communicates skin type by color alone.
 */
export function RingIndicator({
  skin,
  showLabel = true,
  size = "sm",
  className = "",
}: RingIndicatorProps) {
  const meta = SKIN_META[skin];
  const ringCount = meta.ringCount;
  const dotClass = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-navy transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: meta.tintBg,
        borderColor: meta.borderTint,
      }}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: ringCount }).map((_, idx) => (
          <span
            key={idx}
            className={`${dotClass} rounded-full border-2`}
            style={{
              borderColor: meta.accentColor,
              backgroundColor: "#F7F1E7",
            }}
          />
        ))}
      </span>
      {showLabel && (
        <span>
          {meta.label} · {ringCount} {ringCount === 1 ? "ring" : "rings"}
        </span>
      )}
    </span>
  );
}
