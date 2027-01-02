"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { ALL_SKINS, SKIN_META } from "@/data/products";
import type { SkinKey } from "@/lib/assets";
import {
  ASSESSMENT_STORAGE_KEY,
  TEST1_QUESTIONS,
  TEST2_QUESTIONS,
  encodeResultToQuery,
  evaluateAssessment,
  type AssessmentAnswers,
  type SkinTestChoice,
} from "@/lib/assessment";
import { useSkinType } from "@/context/SkinTypeContext";

const DEFAULT_ANSWERS: AssessmentAnswers = {
  q1AfterWash: "C",
  q2Afternoon: "C",
  q3Pores: "C",
  q4Flaky: "C",
  q5NoMoisturiser: "C",
  concern: "pimples",
  pimpleFrequency: "sometimes",
  stingingRedness: "no",
  outdoorsDaily: "1-3h",
  shaveMethod: "trimmer",
  shaveIrritation: "never",
  sunscreenUse: "sometimes",
  treatmentOrAllergy: "no",
};

const START_NOTES: Record<string, string> = {
  oily: "Starting from your Oily check-in — confirm with 5 quick skin-type questions + concerns.",
  dry: "Starting from your Dry check-in — let’s verify hydration and sensitivity needs.",
  breakouts:
    "Starting from Breakouts — we’ll match your base skin type and check sensitivity safely.",
  unsure:
    "Starting from zero — answer 13 quick questions (takes under 2 minutes).",
};

export function FindClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setSkin } = useSkinType();

  const startSignal = searchParams.get("start");
  const totalSteps = TEST1_QUESTIONS.length + TEST2_QUESTIONS.length;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>(DEFAULT_ANSWERS);
  const [overrideSkin, setOverrideSkin] = useState<SkinKey | null>(null);

  useEffect(() => {
    if (startSignal === "breakouts") {
      setAnswers((prev) => ({ ...prev, concern: "pimples" }));
    }
  }, [startSignal]);

  const isPart1 = step < TEST1_QUESTIONS.length;
  const part1Q = isPart1 ? TEST1_QUESTIONS[step] : null;
  const part2Q = !isPart1
    ? TEST2_QUESTIONS[step - TEST1_QUESTIONS.length]
    : null;

  const completeQuiz = (
    nextAnswers: AssessmentAnswers,
    chosenSkinOverride: SkinKey | null
  ) => {
    const result = evaluateAssessment(nextAnswers, chosenSkinOverride);
    setSkin(result.skin);
    try {
      window.localStorage.setItem(
        ASSESSMENT_STORAGE_KEY,
        JSON.stringify(result)
      );
    } catch {
      // Ignore storage write errors
    }
    const query = encodeResultToQuery(result);
    router.push(`/result?${query}`);
  };

  const handleSelectPart1 = (code: SkinTestChoice) => {
    if (!part1Q) return;
    const nextAnswers = { ...answers, [part1Q.id]: code };
    setAnswers(nextAnswers);
    setOverrideSkin(null);
    setStep((prev) => prev + 1);
  };

  const handleSelectPart2 = (value: string) => {
    if (!part2Q) return;
    const nextAnswers = {
      ...answers,
      [part2Q.id]: value,
    } as AssessmentAnswers;
    setAnswers(nextAnswers);
    if (step + 1 >= totalSteps) {
      completeQuiz(nextAnswers, overrideSkin);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handleSkipToPart2 = (pickedSkin: SkinKey) => {
    setOverrideSkin(pickedSkin);
    setSkin(pickedSkin);
    setStep(TEST1_QUESTIONS.length);
  };

  const progressPct = Math.round(((step + 1) / totalSteps) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
          <Sparkles className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
          <span>2-Minute Skin Scan Journey</span>
        </span>
        <h1 className="mt-3">Check your skin in 13 quick steps.</h1>
        <p className="mt-2 text-sm font-semibold text-muted">
          This is a guide, not a medical diagnosis.
        </p>
        {startSignal && START_NOTES[startSignal] && (
          <p className="mt-3 rounded-xl border border-line bg-elevated px-4 py-2.5 text-xs font-semibold text-ink">
            {START_NOTES[startSignal]}
          </p>
        )}
      </div>

      <div className="card-surface mt-7 p-6 sm:p-8">
        {/* Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="text-mode-ink">
            {isPart1
              ? `Test 1 of 2 · Skin Type (${step + 1}/${TEST1_QUESTIONS.length})`
              : `Test 2 of 2 · Concerns & Safety (${step - TEST1_QUESTIONS.length + 1}/${TEST2_QUESTIONS.length})`}
          </span>
          <span className="tabular-mono text-muted">
            Question {step + 1} of {totalSteps} ({progressPct}%)
          </span>
        </div>

        <div
          className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-subtle"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        >
          <div
            className="h-full rounded-full bg-mode transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Prompt */}
        <h2 className="mt-7 text-2xl font-bold text-ink sm:text-3xl">
          {isPart1 ? part1Q?.prompt : part2Q?.prompt}
        </h2>

        {/* Option List */}
        <div className="mt-6 space-y-3">
          {isPart1 &&
            part1Q?.options.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => handleSelectPart1(opt.code)}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-subtle/40 px-5 py-3.5 text-left transition-all hover:border-mode hover:bg-mode-soft"
              >
                <div className="flex items-center gap-3.5">
                  <span className="tabular-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-xs font-bold text-ink">
                    {opt.code}
                  </span>
                  <span className="text-base font-semibold text-ink">
                    {opt.label}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
              </button>
            ))}

          {!isPart1 &&
            part2Q?.options.map((opt, idx) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectPart2(opt.value)}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-line bg-subtle/40 px-5 py-3.5 text-left transition-all hover:border-mode hover:bg-mode-soft"
              >
                <div className="flex items-center gap-3.5">
                  <span className="tabular-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-xs font-bold text-ink">
                    {idx + 1}
                  </span>
                  <span className="text-base font-semibold text-ink">
                    {opt.label}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
              </button>
            ))}
        </div>

        {/* Footer Controls */}
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous question</span>
            </button>
          ) : (
            <span className="text-xs text-muted">
              5 skin-type questions, then 8 concern &amp; safety checks.
            </span>
          )}

          {isPart1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-muted">
                Know your skin type? Skip to concerns:
              </span>
              {ALL_SKINS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSkipToPart2(s)}
                  className="inline-flex min-h-[38px] items-center rounded-full border border-line bg-elevated px-3.5 text-xs font-bold text-ink hover:border-mode"
                >
                  {SKIN_META[s].label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
