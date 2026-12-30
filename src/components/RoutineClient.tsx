"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Clock, Copy, Moon, Sun } from "lucide-react";
import {
  ALL_SKINS,
  PRODUCT_MAP,
  SKIN_META,
  isSkinKey,
} from "@/data/products";
import type { ProductKey } from "@/lib/assets";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { ProductPoster } from "@/components/ProductPoster";

export function RoutineClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();

  const urlSkin = searchParams.get("skin");
  const urlSerum = searchParams.get("serum");

  const activeSkin = urlSkin && isSkinKey(urlSkin) ? urlSkin : skin;
  const [includeSerum, setIncludeSerum] = useState(urlSerum !== "0");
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
      title: "Morning",
      subtitle: "Before classes or heading outdoors",
      icon: <Sun className="h-5 w-5 text-clay" aria-hidden="true" />,
      keys: morningKeys,
    },
    {
      title: "Night",
      subtitle: "Before sleep to wash off sunscreen and buildup",
      icon: <Moon className="h-5 w-5 text-teal" aria-hidden="true" />,
      keys: nightKeys,
    },
    {
      title: "Anytime",
      subtitle: "Keep within reach in your pocket or backpack",
      icon: <Clock className="h-5 w-5 text-sage" aria-hidden="true" />,
      keys: anytimeKeys,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h1>Your daily routine</h1>
          <p className="mt-2 text-navy/80">
            Morning, night, and anytime—laid out in the exact order to apply.
          </p>
        </div>

        <button
          type="button"
          onClick={copyLink}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-navy/25 bg-ivory px-5 text-sm font-semibold text-navy hover:border-navy"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-sage" aria-hidden="true" />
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

      {/* Controls */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy/12 bg-ivory-deep/50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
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
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-semibold ${
                    selected
                      ? "border-navy bg-navy text-ivory"
                      : "border-navy/20 bg-ivory text-navy"
                  }`}
                >
                  {SKIN_META[s].label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border border-navy/20 bg-ivory px-4 py-2 text-sm font-semibold text-navy">
          <input
            type="checkbox"
            checked={includeSerum}
            onChange={(e) => updateUrl(activeSkin, e.target.checked)}
            className="h-4 w-4 accent-navy"
          />
          <span>Include 05 Serum (optional)</span>
        </label>
      </div>

      {/* Vertical Timeline */}
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <div className="flex items-center gap-2.5">
              {section.icon}
              <div>
                <h2 className="text-2xl font-bold text-navy">
                  {section.title}
                </h2>
                <p className="text-sm text-navy/75">{section.subtitle}</p>
              </div>
            </div>

            <ol className="mt-4 space-y-4 border-l-2 border-navy/15 pl-6">
              {section.keys.map((key, idx) => {
                const product = PRODUCT_MAP[key];
                return (
                  <li key={key} className="relative">
                    <span
                      className="absolute -left-[35px] top-5 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs font-bold text-ivory"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>
                    <Link
                      href={`/products/${product.key}?skin=${activeSkin}`}
                      className="card-surface flex flex-col gap-4 bg-ivory p-4 hover:border-navy/40 sm:flex-row sm:items-center"
                    >
                      <div className="w-24 shrink-0">
                        <ProductPoster
                          productKey={product.key}
                          skin={activeSkin}
                          aspectClass="aspect-square"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-navy/60">
                            {product.number} · {product.size}
                          </span>
                          <RingIndicator skin={activeSkin} size="sm" />
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-navy">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-sm text-navy/80">
                          {product.howTo[0]}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
