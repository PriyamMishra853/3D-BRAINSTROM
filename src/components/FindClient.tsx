"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { ALL_SKINS, PRODUCTS, SKIN_META } from "@/data/products";
import type { SkinKey } from "@/lib/assets";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { ProductPoster } from "@/components/ProductPoster";

interface Question {
  id: string;
  prompt: string;
  options: Array<{
    label: string;
    score: SkinKey;
  }>;
}

const QUESTIONS: Question[] = [
  {
    id: "after-wash",
    prompt: "How does your face feel an hour after washing?",
    options: [
      { label: "Tight, dry, or slightly rough", score: "dry" },
      { label: "Greasy or shiny, especially on nose and forehead", score: "oily" },
      { label: "Comfortable and balanced", score: "normal" },
    ],
  },
  {
    id: "afternoon-shine",
    prompt: "How shiny does it look by afternoon?",
    options: [
      { label: "Rarely shiny; looks dull or dry", score: "dry" },
      { label: "Noticeably shiny across most of the face", score: "oily" },
      { label: "Only a slight sheen, or barely any", score: "normal" },
    ],
  },
  {
    id: "flaky-patches",
    prompt: "Do you notice flaky or rough patches?",
    options: [
      { label: "Often, around cheeks, chin, or sides of nose", score: "dry" },
      { label: "Almost never; skin feels slick instead", score: "oily" },
      { label: "Occasionally, in harsh weather only", score: "normal" },
    ],
  },
  {
    id: "tightness",
    prompt: "How often does your face feel tight?",
    options: [
      { label: "Frequently after showering or in AC", score: "dry" },
      { label: "Almost never", score: "oily" },
      { label: "Rarely, only if I use harsh soap", score: "normal" },
    ],
  },
];

export function FindClient() {
  const { setSkin } = useSkinType();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<SkinKey[]>([]);
  const [skipped, setSkipped] = useState(false);
  const [chosenOverride, setChosenOverride] = useState<SkinKey | null>(null);

  const isFinished = answers.length === QUESTIONS.length || skipped;

  const computeResult = (): {
    result: SkinKey;
    reason: string;
    isMixed: boolean;
    isTie: boolean;
  } => {
    if (chosenOverride) {
      return {
        result: chosenOverride,
        reason: `You selected ${SKIN_META[chosenOverride].label} skin.`,
        isMixed: false,
        isTie: false,
      };
    }

    const counts: Record<SkinKey, number> = { dry: 0, oily: 0, normal: 0 };
    for (const a of answers) counts[a] += 1;

    const isMixed = counts.dry >= 1 && counts.oily >= 1;
    const maxVal = Math.max(counts.dry, counts.oily, counts.normal);
    const topSkins = ALL_SKINS.filter((s) => counts[s] === maxVal);
    const isTie = topSkins.length > 1;

    if (isTie) {
      return {
        result: "normal",
        reason:
          "Your answers tied across skin types, so we recommend starting with Normal for a balanced baseline.",
        isMixed,
        isTie: true,
      };
    }

    const winner = topSkins[0];
    if (isMixed) {
      return {
        result: winner,
        reason:
          "You reported both dry and oily signs, which is common in combination skin. Consider checking with a dermatologist, and choose the variant that matches how your face feels most days.",
        isMixed: true,
        isTie: false,
      };
    }

    return {
      result: winner,
      reason: SKIN_META[winner].summary,
      isMixed: false,
      isTie: false,
    };
  };

  const handleAnswer = (score: SkinKey) => {
    const next = [...answers.slice(0, step), score];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      const counts: Record<SkinKey, number> = { dry: 0, oily: 0, normal: 0 };
      for (const a of next) counts[a] += 1;
      const maxVal = Math.max(counts.dry, counts.oily, counts.normal);
      const top = ALL_SKINS.filter((s) => counts[s] === maxVal);
      setSkin(top.length > 1 ? "normal" : top[0]);
    } else {
      setStep(step + 1);
    }
  };

  const handleSkipPick = (picked: SkinKey) => {
    setChosenOverride(picked);
    setSkin(picked);
    setSkipped(true);
  };

  const restart = () => {
    setAnswers([]);
    setStep(0);
    setSkipped(false);
    setChosenOverride(null);
  };

  const summary = isFinished ? computeResult() : null;
  const activeResult = chosenOverride ?? summary?.result ?? "normal";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
          Skin type finder
        </p>
        <h1 className="mt-2">Find your starting point.</h1>
        <p className="mt-2 text-sm font-semibold text-navy/75">
          This is a guide, not a medical diagnosis.
        </p>
      </div>

      {!isFinished ? (
        <div className="card-surface mt-8 bg-ivory p-6 sm:p-8">
          {/* Progress bar */}
          <div className="flex items-center justify-between text-xs font-semibold text-navy/70">
            <span>
              Question {step + 1} of {QUESTIONS.length}
            </span>
            <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ivory-deep"
            role="progressbar"
            aria-valuenow={step + 1}
            aria-valuemin={1}
            aria-valuemax={QUESTIONS.length}
          >
            <div
              className="h-full rounded-full bg-navy transition-all duration-300"
              style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-navy">
            {QUESTIONS[step].prompt}
          </h2>

          <div className="mt-6 space-y-3">
            {QUESTIONS[step].options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleAnswer(opt.score)}
                className="flex min-h-[56px] w-full items-center justify-between rounded-2xl border border-navy/20 bg-ivory px-5 py-3 text-left text-base font-semibold text-navy transition-colors hover:border-navy hover:bg-ivory-deep/60"
              >
                <span>{opt.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-navy/60" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy/80 hover:text-navy"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous question</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-navy/65">
                I already know my skin type:
              </span>
              {ALL_SKINS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSkipPick(s)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 px-3.5 text-xs font-semibold text-navy hover:border-navy"
                >
                  {SKIN_META[s].label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          <div
            className="card-surface p-6 sm:p-8"
            style={{
              backgroundColor: SKIN_META[activeResult].tintBg,
              borderColor: SKIN_META[activeResult].borderTint,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/70">
                <CheckCircle2 className="h-4 w-4 text-navy" aria-hidden="true" />
                <span>Your match</span>
              </div>
              <RingIndicator skin={activeResult} size="md" />
            </div>

            <h2 className="mt-3 text-3xl font-bold text-navy">
              {SKIN_META[activeResult].label} skin
            </h2>
            <p className="mt-2 max-w-2xl text-base text-navy/85">
              {summary?.reason}
            </p>

            {summary?.isMixed && (
              <div className="mt-4 rounded-2xl border border-navy/15 bg-ivory p-4">
                <p className="text-sm font-semibold text-navy">
                  Combination skin? Choose the variant you want to use:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ALL_SKINS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setChosenOverride(s);
                        setSkin(s);
                      }}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-semibold ${
                        activeResult === s
                          ? "border-navy bg-navy text-ivory"
                          : "border-navy/20 bg-ivory text-navy"
                      }`}
                    >
                      {SKIN_META[s].label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/routine?skin=${activeResult}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-ivory"
              >
                <span>Build my routine</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-[44px] items-center rounded-full border border-navy/25 bg-ivory px-5 text-sm font-semibold text-navy"
              >
                Retake questions
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-navy">
              Your six {SKIN_META[activeResult].label} products
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.key}
                  href={`/products/${product.key}?skin=${activeResult}`}
                  className="card-surface flex flex-col bg-ivory p-4 hover:border-navy/40"
                >
                  <ProductPoster
                    productKey={product.key}
                    skin={activeResult}
                    aspectClass="aspect-square"
                  />
                  <p className="mt-3 text-xs font-bold text-navy/60">
                    {product.number} · {product.time}
                  </p>
                  <p className="font-heading text-lg font-bold text-navy">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm text-navy/80">
                    {product.benefit}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
