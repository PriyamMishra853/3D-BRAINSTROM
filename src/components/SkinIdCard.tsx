"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, ShieldAlert } from "lucide-react";
import { CONCERN_META, PRODUCT_MAP, SKIN_META } from "@/data/products";
import { encodeResultToQuery, type AssessmentResult } from "@/lib/assessment";
import { RingIndicator } from "@/components/RingIndicator";

interface SkinIdCardProps {
  result: AssessmentResult;
}

export function SkinIdCard({ result }: SkinIdCardProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const skinMeta = SKIN_META[result.skin];
  const concernMeta = CONCERN_META[result.topConcern];
  const shareQuery = encodeResultToQuery(result);
  const formattedDate = result.createdAtIso.slice(0, 10);

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}/result?${shareQuery}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPng = () => {
    setDownloading(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Card base
      ctx.fillStyle = "#F7F5F0";
      ctx.fillRect(0, 0, 1080, 1350);
      ctx.strokeStyle = "#101828";
      ctx.lineWidth = 10;
      ctx.strokeRect(20, 20, 1040, 1310);

      // Zone 1: Top Navy Header
      ctx.fillStyle = "#101828";
      ctx.fillRect(20, 20, 1040, 210);

      ctx.fillStyle = "#F7F5F0";
      ctx.font = "700 54px sans-serif";
      ctx.fillText("UN'SKIP", 72, 128);

      ctx.fillStyle = "#FF7A30";
      ctx.fillRect(72, 148, 128, 10);

      ctx.fillStyle = "#FF7A30";
      ctx.fillRect(670, 74, 330, 58);
      ctx.fillStyle = "#101828";
      ctx.font = "700 28px monospace";
      ctx.fillText("SKIN ID CARD", 715, 113);

      ctx.fillStyle = "#B8C4D9";
      ctx.font = "600 24px monospace";
      ctx.fillText(`ISSUED ${formattedDate}`, 670, 178);

      // Zone 2: Skin Identity Band
      ctx.fillStyle = skinMeta.tintBg;
      ctx.fillRect(64, 270, 952, 300);
      ctx.strokeStyle = skinMeta.accentColor;
      ctx.lineWidth = 4;
      ctx.strokeRect(64, 270, 952, 300);

      ctx.fillStyle = "#101828";
      ctx.font = "700 24px monospace";
      ctx.fillText("MATCHED SKIN TYPE", 104, 330);

      ctx.font = "700 84px sans-serif";
      ctx.fillText(skinMeta.label.toUpperCase(), 104, 428);

      // Tactile ring circles
      for (let i = 0; i < skinMeta.ringCount; i += 1) {
        const cx = 760 + i * 72;
        ctx.strokeStyle = skinMeta.accentColor;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, 395, 22, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#101828";
      ctx.font = "700 24px monospace";
      ctx.fillText(
        `${skinMeta.ringCount} ${skinMeta.ringCount === 1 ? "RING" : "RINGS"} · ${skinMeta.tactileFinish.toUpperCase()}`,
        104,
        482
      );

      ctx.fillStyle = "#101828";
      ctx.font = "600 28px sans-serif";
      ctx.fillText(`Top Concern: ${concernMeta.label}`, 104, 535);

      // Zone 3: 3-Step Routine
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(64, 608, 952, 430);
      ctx.strokeStyle = "rgba(16,24,40,0.16)";
      ctx.lineWidth = 3;
      ctx.strokeRect(64, 608, 952, 430);

      ctx.fillStyle = "#101828";
      ctx.font = "700 30px sans-serif";
      ctx.fillText("YOUR 3-STEP CORE ROUTINE", 104, 674);

      ctx.font = "700 28px sans-serif";
      ctx.fillStyle = "#8C3405";
      ctx.fillText("MORNING (3 STEPS)", 104, 745);
      ctx.fillStyle = "#101828";
      ctx.font = "600 28px sans-serif";
      ctx.fillText("1. Cleanse — 01 Face Wash", 104, 798);
      ctx.fillText("2. Moisturise — 04 Moisturizer", 104, 845);
      ctx.fillText("3. Protect — 03 Sunscreen", 104, 892);

      ctx.font = "700 28px sans-serif";
      ctx.fillStyle = "#1D44A8";
      ctx.fillText("NIGHT (2 STEPS)", 580, 745);
      ctx.fillStyle = "#101828";
      ctx.font = "600 28px sans-serif";
      ctx.fillText("1. Cleanse — 02 Cleanser", 580, 798);
      ctx.fillText("2. Moisturise — 04 Moisturizer", 580, 845);

      if (result.isTieMixed) {
        ctx.fillStyle = "#475467";
        ctx.font = "500 22px sans-serif";
        ctx.fillText(
          "Note: Tied answers suggest mixed skin — Normal gives a balanced baseline.",
          104,
          985
        );
      }

      // Zone 4: Safety & Disclaimer
      ctx.fillStyle = "#101828";
      ctx.fillRect(64, 1080, 952, 200);

      ctx.fillStyle = "#F7F5F0";
      ctx.font = "700 26px sans-serif";
      const alerts: string[] = [];
      if (result.medicalConsultRequired) alerts.push("Consult doctor (allergy/treatment)");
      if (result.dermatologistRecommended) alerts.push("See dermatologist (deep pimples)");
      if (result.patchTestRecommended) alerts.push("48h patch test advised");
      ctx.fillText(
        alerts.length > 0 ? alerts.join(" · ") : "Consistency goal: 3 steps for 30 days",
        104,
        1152
      );

      ctx.fillStyle = "#FF7A30";
      ctx.font = "700 26px monospace";
      ctx.fillText("This is a guide, not a medical diagnosis.", 104, 1225);

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `unskip-skin-id-${result.skin}.png`;
      link.href = url;
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="card-surface overflow-hidden">
      {/* Dark Collector Top Band */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-navy px-6 py-5 text-ivory">
        <div>
          <span className="tabular-mono inline-block rounded-full bg-morning px-3 py-0.5 text-[11px] font-bold uppercase text-navy">
            UN&apos;SKIP SKIN ID CARD
          </span>
          <p className="tabular-mono mt-1.5 text-xs text-ivory/75">
            Issued {formattedDate} · 3-Step Beginner Baseline
          </p>
        </div>
        <RingIndicator skin={result.skin} size="md" />
      </div>

      {/* Identity Body */}
      <div className="p-6">
        <div
          className="rounded-2xl border p-5"
          style={{
            backgroundColor: skinMeta.tintBg,
            borderColor: skinMeta.borderTint,
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="tabular-mono text-xs font-bold uppercase text-navy/70">
                Recommended System
              </p>
              <h2 className="mt-0.5 text-3xl font-bold text-navy sm:text-4xl">
                {skinMeta.label} Skin
              </h2>
            </div>
            <span className="rounded-full border border-navy/20 bg-white px-3.5 py-1 text-xs font-bold text-navy">
              Top concern: {concernMeta.label}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium text-navy/85">
            {skinMeta.summary} Tactile bottle cue: {skinMeta.tactileFinish}.
          </p>
        </div>

        {/* Core 3 Steps Summary */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {result.coreThreeSteps.map((pKey, idx) => {
            const p = PRODUCT_MAP[pKey];
            return (
              <div
                key={pKey}
                className="rounded-2xl border border-line bg-subtle/50 p-3.5"
              >
                <span className="tabular-mono text-[11px] font-bold uppercase text-mode-ink">
                  Step {idx + 1} · {p.stepRole}
                </span>
                <p className="mt-1 font-heading text-base font-bold text-ink">
                  {p.number} {p.name}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {p.variants[result.skin].texture}
                </p>
              </div>
            );
          })}
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-subtle/70 px-4 py-3 text-xs font-semibold text-ink">
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4 text-mode" aria-hidden="true" />
            <span>This is a guide, not a medical diagnosis.</span>
          </span>
          <span className="tabular-mono text-muted">Max 3 core steps</span>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/products?skin=${result.skin}&autofill=1`}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
          >
            <span>Auto-Fill My 3-Step Kit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloading}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{downloading ? "Generating PNG…" : "Save Skin ID Card"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-anytime" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Share Result</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
