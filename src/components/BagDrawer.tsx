"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT_MAP, SKIN_META, formatPerDayInr } from "@/data/products";
import { ProductPoster } from "@/components/ProductPoster";
import { RingIndicator } from "@/components/RingIndicator";

export function BagDrawer() {
  const {
    items,
    totalCount,
    mrpSubtotal,
    bundleSavings,
    netTotal,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
    clearBag,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your kit bag"
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-line bg-canvas text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-mode" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-ink">
                Your Kit Bag ({totalCount})
              </h2>
              <p className="text-xs text-muted">
                Concept showcase — checkout disabled
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close kit bag"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-elevated text-ink hover:border-mode"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-line bg-elevated p-6 text-center">
              <p className="font-heading text-base font-bold text-ink">
                Your kit bag is empty
              </p>
              <p className="mt-2 text-sm text-muted">
                Take the 2-minute skin check or build a 3-step kit from any skin
                group.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/find"
                  onClick={closeDrawer}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-cta-bg px-5 text-sm font-semibold text-cta-ink"
                >
                  Check my skin
                </Link>
                <Link
                  href="/products"
                  onClick={closeDrawer}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line px-5 text-sm font-semibold text-ink"
                >
                  Browse grouped kits
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const product = PRODUCT_MAP[item.productKey];
                const skinMeta = SKIN_META[item.skin];
                return (
                  <li
                    key={`${item.productKey}-${item.skin}`}
                    className="flex gap-3.5 rounded-2xl border border-line bg-elevated p-3.5"
                  >
                    <div className="w-20 shrink-0">
                      <ProductPoster
                        productKey={item.productKey}
                        skin={item.skin}
                        aspectClass="aspect-square"
                        compact
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="tabular-mono text-[11px] font-semibold text-muted">
                              {product.number} · {product.size}
                            </p>
                            <p className="font-heading text-sm font-bold text-ink">
                              {product.name}
                            </p>
                          </div>
                          <span className="tabular-mono text-sm font-bold text-ink">
                            ₹{product.mrpInr * item.qty}
                          </span>
                        </div>
                        <div className="mt-1.5">
                          <RingIndicator skin={item.skin} size="sm" />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-line bg-subtle">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name} ${skinMeta.label}`}
                            onClick={() =>
                              updateQty(item.productKey, item.skin, -1)
                            }
                            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-ink"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-mono px-2 text-xs font-bold text-ink">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name} ${skinMeta.label}`}
                            onClick={() =>
                              updateQty(item.productKey, item.skin, 1)
                            }
                            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-ink"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productKey, item.skin)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full text-muted hover:text-ink"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-elevated px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>MRP Subtotal</span>
                <span className="tabular-mono">₹{mrpSubtotal}</span>
              </div>
              {bundleSavings > 0 && (
                <div className="flex justify-between font-semibold text-mode-ink">
                  <span>Kit Bundle Savings</span>
                  <span className="tabular-mono">-₹{bundleSavings}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-line pt-2 text-base font-bold text-ink">
                <span>Estimated Kit Total</span>
                <div className="text-right">
                  <span className="tabular-mono text-lg">₹{netTotal}</span>
                  <span className="tabular-mono ml-2 text-xs font-normal text-muted">
                    ({formatPerDayInr(netTotal, 45)})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-mode-soft px-3 py-2 text-xs font-semibold text-mode-ink">
              Concept prototype: products are not yet on sale. Checkout is
              disabled for competition preview.
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={clearBag}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line px-4 text-xs font-semibold text-ink hover:border-mode"
              >
                Clear bag
              </button>
              <Link
                href="/challenge"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-cta-bg px-5 text-sm font-semibold text-cta-ink"
              >
                Preview 30-day challenge
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
