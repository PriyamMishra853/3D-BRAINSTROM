import React from "react";
import { Moon, RefreshCw, Sun } from "lucide-react";
import type { SymbolMode } from "@/data/products";

interface SymbolBadgeProps {
  mode: SymbolMode;
  stepNumber?: string;
  stacked?: boolean;
  className?: string;
}

export function SymbolBadge({
  mode,
  stepNumber,
  stacked = false,
  className = "",
}: SymbolBadgeProps) {
  const items =
    mode === "both"
      ? [
          { key: "morning", label: "Morning", icon: Sun, bg: "#FFF1E8", ink: "#8C3405", border: "rgba(255,122,48,0.4)" },
          { key: "night", label: "Night", icon: Moon, bg: "#EBF1FF", ink: "#1D44A8", border: "rgba(76,125,255,0.4)" },
        ]
      : mode === "morning"
        ? [{ key: "morning", label: "Morning", icon: Sun, bg: "#FFF1E8", ink: "#8C3405", border: "rgba(255,122,48,0.4)" }]
        : mode === "night"
          ? [{ key: "night", label: "Night", icon: Moon, bg: "#EBF1FF", ink: "#1D44A8", border: "rgba(76,125,255,0.4)" }]
          : [{ key: "anytime", label: "Anytime", icon: RefreshCw, bg: "#E7F7EF", ink: "#0F5938", border: "rgba(46,173,116,0.4)" }];

  return (
    <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      {stepNumber && (
        <span className="tabular-mono inline-flex min-h-[28px] items-center rounded-lg border border-line bg-subtle px-2 py-0.5 text-xs font-bold text-ink">
          {stepNumber}
        </span>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <span
            key={item.key}
            className={`inline-flex items-center rounded-xl border px-2.5 py-1 text-[11px] font-bold ${
              stacked ? "flex-col gap-0.5 px-3 py-1.5" : "gap-1.5"
            }`}
            style={{
              backgroundColor: item.bg,
              color: item.ink,
              borderColor: item.border,
            }}
          >
            <Icon className={stacked ? "h-4 w-4" : "h-3.5 w-3.5"} aria-hidden="true" />
            <span className="leading-none">{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}
