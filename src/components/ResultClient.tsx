"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, CheckCircle2, RotateCcw, ShieldAlert, Stethoscope } from "lucide-react";
import {
  ASSESSMENT_STORAGE_KEY,
  decodeResultFromParams,
  type AssessmentResult,
} from "@/lib/assessment";
import { CONCERN_META, PRODUCT_MAP, SKIN_META } from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { SkinIdCard } from "@/components/SkinIdCard";
import { ProductPoster } from "@/components/ProductPoster";
import { SymbolBadge } from "@/components/SymbolBadge";

export function ResultClient() {
  const searchParams = useSearchParams();
  const { skin, setSkin } = useSkinType();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const fromUrl = decodeResultFromParams(searchParams);
    if (fromUrl) {
      setResult(fromUrl);
      setSkin(fromUrl.skin);
      setLoaded(true);
      return;
    }

    try {
      const raw = window.localStorage.getItem(ASSESSMENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AssessmentResult;
        if (parsed && parsed.skin) {
          setResult(parsed);
          setSkin(parsed.skin);
          setLoaded(true);
          return;
        }
      }
    } catch {
      // Ignore storage read errors
    }

    // Graceful default fallback if user opens /result directly
    setResult({
      skin,
      isTieMixed: false,
      skippedPart1: false,
      topConcern: "pimples",
      dermatologistRecommended: false,
      patchTestRecommended: false,
      medicalConsultRequired: false,
      coreThreeSteps: ["facewash", "moisturizer", "sunscreen"],
      optionalAddOns: ["serum", "lipbalm"],
      createdAtIso: new Date().toISOString(),
    });
    setLoaded(true);
  }, [searchParams, setSkin, skin]);

  if (!loaded || !result) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-muted">
        Loading your Skin ID…
      </div>
    );
  }

  const skinMeta = SKIN_META[result.skin];
  const concernMeta = CONCERN_META[result.topConcern];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
            <CheckCircle2 className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
            <span>Your Skin ID &amp; 3-Step Routine</span>
          </span>
          <h1 className="mt-2">
            Start with {skinMeta.label} ({skinMeta.ringCount}{" "}
            {skinMeta.ringCount === 1 ? "ring" : "rings"}).
          </h1>
          <p className="mt-1 text-sm font-semibold text-muted">
            Top concern: {concernMeta.label} — {concernMeta.shortNote}
          </p>
        </div>

        <Link
          href="/find"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-elevated px-4 text-sm font-semibold text-ink hover:border-mode"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Retake Skin Check</span>
        </Link>
      </div>

      {/* Clinical & Safety Guardrails */}
      <div className="mt-6 space-y-3">
        {result.medicalConsultRequired && (
          <div className="flex items-start gap-3 rounded-2xl border-2 border-morning bg-mode-soft p-4 text-ink">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-mode-ink" aria-hidden="true" />
            <div>
              <p className="font-heading text-base font-bold">
                Consult your doctor before buying or starting
              </p>
              <p className="mt-1 text-sm">
                You indicated you are under skin treatment or have a known
                ingredient allergy. Share our full ingredient list with your
                doctor before trying new products.
              </p>
            </div>
          </div>
        )}

        {result.dermatologistRecommended && (
          <div className="flex items-start gap-3 rounded-2xl border border-mode/50 bg-elevated p-4 text-ink">
            <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-mode" aria-hidden="true" />
            <div>
              <p className="font-heading text-base font-bold">
                Dermatologist review recommended for painful or deep pimples
              </p>
              <p className="mt-1 text-sm text-muted">
                Deep or painful breakouts respond best to clinical medical care
                rather than over-the-counter washes alone.
              </p>
            </div>
          </div>
        )}

        {result.patchTestRecommended && (
          <div className="flex items-start gap-3 rounded-2xl border border-line bg-elevated p-4 text-ink">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-mode" aria-hidden="true" />
            <div>
              <p className="font-heading text-base font-bold">
                Stick to gentle products &amp; do a 48-hour patch test
              </p>
              <p className="mt-1 text-sm text-muted">
                Because your skin stings or turns red often, test a pea-sized
                amount on your inner forearm for 48 hours before applying to your
                whole face.
              </p>
            </div>
          </div>
        )}

        {result.isTieMixed && (
          <div className="rounded-2xl border border-line bg-elevated p-4 text-sm text-ink">
            <strong>Mixed / Combination Skin Note:</strong> Your answers tied
            across skin types, which means your skin may be mixed. Starting with{" "}
            <strong>Normal (3 rings)</strong> gives you a balanced, gentle
            baseline.
          </div>
        )}

        {(result.sunCoachingTip || result.shaveCoachingTip) && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {result.sunCoachingTip && (
              <div className="rounded-2xl border border-line bg-elevated p-4 text-sm text-muted">
                <strong className="text-ink">Sun Habit Tip:</strong>{" "}
                {result.sunCoachingTip}
              </div>
            )}
            {result.shaveCoachingTip && (
              <div className="rounded-2xl border border-line bg-elevated p-4 text-sm text-muted">
                <strong className="text-ink">Shave Care Tip:</strong>{" "}
                {result.shaveCoachingTip}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Collectible Skin ID Card */}
      <div className="mt-8">
        <SkinIdCard result={result} />
      </div>

      {/* Personalized 3-Step Product Cards */}
      <section className="mt-10">
        <h2>Your matched 3-step routine</h2>
        <p className="mt-1 text-sm text-muted">
          No more than three core steps so you can finish in under 2 minutes and
          stay consistent for 30 days.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {result.coreThreeSteps.map((key, idx) => {
            const p = PRODUCT_MAP[key];
            return (
              <Link
                key={key}
                href={`/products/${key}?skin=${result.skin}`}
                className="card-surface group flex flex-col justify-between p-4 hover:border-mode"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="tabular-mono text-xs font-bold uppercase text-mode-ink">
                      Step {idx + 1} · {p.stepRole}
                    </span>
                    <span className="tabular-mono text-xs font-bold text-ink">
                      ₹{p.mrpInr}
                    </span>
                  </div>
                  <div className="mt-3">
                    <ProductPoster
                      productKey={key}
                      skin={result.skin}
                      aspectClass="aspect-[4/5]"
                    />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-ink group-hover:underline">
                    {p.number} {p.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{p.benefit}</p>
                </div>
                <div className="mt-3 border-t border-line pt-3">
                  <SymbolBadge mode={p.symbolMode} />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Optional Add-ons kept cleanly separate */}
        <div className="mt-6 rounded-2xl border border-line bg-subtle/50 p-4 text-sm text-muted">
          <strong className="text-ink">Optional extras (not required to start):</strong>{" "}
          02 Cleanser at night if wearing heavy water-resistant sunscreen, 05
          Serum for targeted dark spots/oil control, or 06 Lip Balm Pocket Pod
          clipped to your keys.
        </div>
      </section>
    </div>
  );
}
