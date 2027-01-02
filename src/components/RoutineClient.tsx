"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Copy, Moon, RefreshCw, ShoppingBag, Sun } from "lucide-react";
import {
  ALL_SKINS,
  PRODUCT_MAP,
  SKIN_META,
  isSkinKey,
} from "@/data/products";
import type { ProductKey } from "@/lib/assets";
import { useSkinType } from "@/context/SkinTypeContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { useCart } from "@/context/CartContext";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";

export function RoutineClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();
  const { timeMode } = useThemeMode();
  const { addKit } = useCart();

  const urlSkin = searchParams.get("skin");
  const urlSerum = searchParams.get("serum");

  const activeSkin = urlSkin && isSkinKey(urlSkin) ? urlSkin : skin;
  const [includeSerum, setIncludeSerum] = useState(urlSerum === "1");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (urlSkin && isSkinKey(urlSkin) && urlSkin !== skin) {
      setSkin(urlSkin);
    }
  }, [urlSkin, skin, setSkin]);

  const updateUrl = (nextSkin: typeof activeSkin, nextSerum: boolean) => {
    setSkin(nextSkin);
    setIncludeSerum(nextSerum);
    const params = new URLSearchParams();
    params.set("skin", nextSkin);
    params.set("serum", nextSerum ? "1" : "0");
    router.replace(`/routine?${params.toString()}`, { scroll: false });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const morningKeys: ProductKey[] = includeSerum
    ? ["facewash", "serum", "moisturizer", "sunscreen"]
    : ["facewash", "moisturizer", "sunscreen"];

  const nightKeys: ProductKey[] = includeSerum
    ? ["cleanser", "serum", "moisturizer"]
    : ["cleanser", "moisturizer"];

  const anytimeKeys: ProductKey[] = ["lipbalm"];

  const sections = [
    {
      id: "morning" as const,
      title: "Morning",
      subtitle: "Before classes or heading outdoors (under 2 mins)",
      icon: <Sun className="h-5 w-5 text-morning" aria-hidden="true" />,
      keys: morningKeys,
    },
    {
      id: "night" as const,
      title: "Night",
      subtitle: "Before sleep to remove sunscreen, sweat, and dust",
      icon: <Moon className="h-5 w-5 text-night" aria-hidden="true" />,
      keys: nightKeys,
    },
    {
      id: "anytime" as const,
      title: "Anytime",
      subtitle: "Keep clipped on your keys or dorm desk",
      icon: <RefreshCw className="h-5 w-5 text-anytime" aria-hidden="true" />,
      keys: anytimeKeys,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h1>Your 3-step daily routine</h1>
          <p className="mt-2 text-muted">
            Morning, night, and anytime—laid out in the exact order to apply.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              addKit(
                (["facewash", "moisturizer", "sunscreen"] as ProductKey[]).map(
                  (productKey) => ({ productKey, skin: activeSkin })
                )
              )
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cta-bg px-5 text-sm font-semibold text-cta-ink"
          >
            <ShoppingBag className="h-4 w-4 text-mode" aria-hidden="true" />
            <span>Add 3-Step Kit to Bag</span>
          </button>

          <button
            type="button"
            onClick={copyLink}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-anytime" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy routine link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="card-surface mt-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Skin type
          </p>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Routine skin type"
          >
            {ALL_SKINS.map((s) => {
              const selected = activeSkin === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateUrl(s, includeSerum)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-mode bg-cta-bg text-cta-ink"
                      : "border-line bg-elevated text-ink hover:border-mode"
                  }`}
                >
                  {SKIN_META[s].label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border border-line bg-subtle px-4 py-2 text-sm font-semibold text-ink">
          <input
            type="checkbox"
            checked={includeSerum}
            onChange={(e) => updateUrl(activeSkin, e.target.checked)}
            className="h-4 w-4 accent-mode"
          />
          <span>Include 05 Serum (optional 4th step)</span>
        </label>
      </div>

      {/* Vertical Timeline */}
      <div className="mt-10 space-y-10">
        {sections.map((section) => {
          const isCurrentMode = timeMode === section.id;
          return (
            <section
              key={section.title}
              className={`rounded-3xl p-4 transition-colors sm:p-6 ${
                isCurrentMode
                  ? "border border-mode/40 bg-mode-soft/40"
                  : "border border-line bg-transparent"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {section.icon}
                  <div>
                    <h2 className="text-2xl font-bold text-ink">
                      {section.title}
                    </h2>
                    <p className="text-sm text-muted">{section.subtitle}</p>
                  </div>
                </div>
                {isCurrentMode && (
                  <span className="rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
                    Active Header Mode
                  </span>
                )}
              </div>

              <ol className="mt-5 space-y-4 border-l-2 border-line pl-6">
                {section.keys.map((key, idx) => {
                  const product = PRODUCT_MAP[key];
                  return (
                    <li key={key} className="relative">
                      <span
                        className="tabular-mono absolute -left-[35px] top-5 flex h-6 w-6 items-center justify-center rounded-full bg-cta-bg text-xs font-bold text-cta-ink"
                        aria-hidden="true"
                      >
                        {idx + 1}
                      </span>

                      <Link
                        href={`/products/${product.key}?skin=${activeSkin}`}
                        className="card-surface flex flex-col gap-4 p-4 transition-colors hover:border-mode sm:flex-row sm:items-center"
                      >
                        <div className="w-24 shrink-0">
                          <ProductPoster
                            productKey={product.key}
                            skin={activeSkin}
                            aspectClass="aspect-square"
                            compact
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <SymbolBadge
                              mode={product.symbolMode}
                              stepNumber={product.number}
                            />
                            <RingIndicator skin={activeSkin} size="sm" />
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-ink">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-sm text-muted">
                            {product.howTo[0]}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
