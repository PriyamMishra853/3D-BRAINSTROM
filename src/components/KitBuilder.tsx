"use client";

import React, { useState } from "react";
import { Check, Plus, ShoppingBag, Sparkles } from "lucide-react";
import {
  ALL_SKINS,
  PRODUCT_MAP,
  SKIN_META,
  formatPerDayInr,
} from "@/data/products";
import type { ProductKey, SkinKey } from "@/lib/assets";
import { useCart } from "@/context/CartContext";
import { ProductPoster } from "@/components/ProductPoster";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";

interface KitBuilderProps {
  skin: SkinKey;
  onSkinChange: (skin: SkinKey) => void;
}

export function KitBuilder({ skin, onSkinChange }: KitBuilderProps) {
  const { addKit } = useCart();
  const [cleanseChoice, setCleanseChoice] = useState<"facewash" | "cleanser">(
    "facewash"
  );
  const [includeSerum, setIncludeSerum] = useState(false);
  const [includeLipbalm, setIncludeLipbalm] = useState(true);

  const selectedKeys: ProductKey[] = [
    cleanseChoice,
    "moisturizer",
    "sunscreen",
    ...(includeSerum ? (["serum"] as const) : []),
    ...(includeLipbalm ? (["lipbalm"] as const) : []),
  ];

  const mrpTotal = selectedKeys.reduce(
    (sum, k) => sum + PRODUCT_MAP[k].mrpInr,
    0
  );
  const discount = 148;
  const kitTotal = Math.max(0, mrpTotal - discount);

  const coreSlots: Array<{
    slotTitle: string;
    productKey: ProductKey;
    allowSwap?: boolean;
  }> = [
    { slotTitle: "Slot 1 · Cleanse", productKey: cleanseChoice, allowSwap: true },
    { slotTitle: "Slot 2 · Moisturise", productKey: "moisturizer" },
    { slotTitle: "Slot 3 · Protect", productKey: "sunscreen" },
  ];

  const skinMeta = SKIN_META[skin];

  return (
    <section
      id="kit-builder"
      className="card-surface scroll-mt-24 p-5 sm:p-7"
      aria-label="Build your 3-step kit"
    >
      <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
            <Sparkles className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
            <span>Build Your 3-Step Kit</span>
          </span>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            Three slots. Live price. Zero guesswork.
          </h2>
          <p className="mt-1 text-sm text-muted">
            Every slot is automatically matched to your{" "}
            <span className="font-semibold text-ink">{skinMeta.label}</span>{" "}
            skin type ({skinMeta.ringCount}{" "}
            {skinMeta.ringCount === 1 ? "ring" : "rings"}).
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Kit skin type">
          {ALL_SKINS.map((s) => {
            const active = skin === s;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSkinChange(s)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 text-xs font-bold transition-colors ${
                  active
                    ? "border-mode bg-cta-bg text-cta-ink"
                    : "border-line bg-elevated text-ink hover:border-mode"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: SKIN_META[s].accentColor }}
                  aria-hidden="true"
                />
                <span>{SKIN_META[s].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Three Kit Slots */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {coreSlots.map((slot) => {
          const product = PRODUCT_MAP[slot.productKey];
          return (
            <div
              key={slot.slotTitle}
              className="flex flex-col justify-between rounded-2xl border border-line bg-subtle/50 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="tabular-mono text-xs font-bold uppercase text-mode-ink">
                    {slot.slotTitle}
                  </span>
                  <span className="tabular-mono text-xs font-bold text-ink">
                    ₹{product.mrpInr}
                  </span>
                </div>

                {slot.allowSwap && (
                  <div className="mt-2 inline-flex rounded-full border border-line bg-elevated p-0.5">
                    {(["facewash", "cleanser"] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setCleanseChoice(choice)}
                        className={`min-h-[30px] rounded-full px-3 text-[11px] font-bold ${
                          cleanseChoice === choice
                            ? "bg-cta-bg text-cta-ink"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {choice === "facewash" ? "01 AM Wash" : "02 PM Cleanser"}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-3">
                  <ProductPoster
                    productKey={product.key}
                    skin={skin}
                    aspectClass="aspect-square"
                  />
                </div>

                <h3 className="mt-3 font-heading text-base font-bold text-ink">
                  {product.number} {product.name}
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  {product.variants[skin].texture}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <SymbolBadge mode={product.symbolMode} />
                <RingIndicator skin={skin} showLabel={false} size="sm" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional Add-ons + Live Checkout Bar */}
      <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-line bg-subtle/60 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-muted">
            Optional extras:
          </span>
          {(
            [
              {
                key: "serum" as const,
                label: "05 Serum (+₹399)",
                active: includeSerum,
                toggle: () => setIncludeSerum((v) => !v),
              },
              {
                key: "lipbalm" as const,
                label: "06 Pocket Pod Lip Balm (+₹149)",
                active: includeLipbalm,
                toggle: () => setIncludeLipbalm((v) => !v),
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              type="button"
              aria-pressed={opt.active}
              onClick={opt.toggle}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 text-xs font-bold transition-colors ${
                opt.active
                  ? "border-mode bg-mode-soft text-mode-ink"
                  : "border-line bg-elevated text-ink hover:border-mode"
              }`}
            >
              {opt.active ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
          <div className="text-left lg:text-right">
            <div className="flex items-center gap-2">
              <span className="tabular-mono text-xs text-muted line-through">
                ₹{mrpTotal}
              </span>
              <span className="rounded-full bg-mode-soft px-2.5 py-0.5 text-[11px] font-bold text-mode-ink">
                Kit Bundle Save ₹{discount}
              </span>
            </div>
            <p className="tabular-mono text-2xl font-bold text-ink">
              ₹{kitTotal}{" "}
              <span className="text-xs font-normal text-muted">
                · {formatPerDayInr(kitTotal, 45)}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              addKit(selectedKeys.map((productKey) => ({ productKey, skin })))
            }
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink shadow-sm transition-opacity hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4 text-mode" aria-hidden="true" />
            <span>Add Full Kit to Bag</span>
          </button>
        </div>
      </div>
    </section>
  );
}
