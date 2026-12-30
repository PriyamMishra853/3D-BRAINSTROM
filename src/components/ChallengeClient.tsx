"use client";

import React, { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

const STORAGE_KEY = "unskip_challenge_days";

const MILESTONES: Record<number, string> = {
  7: "Keep Going!",
  15: "You're on Track!",
  30: "Habit Achieved!",
};

export function ChallengeClient() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCompleted(
            parsed.filter((n) => typeof n === "number" && n >= 1 && n <= 30)
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (next: number[]) => {
    setCompleted(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleDay = (day: number) => {
    const exists = completed.includes(day);
    const next = exists
      ? completed.filter((d) => d !== day)
      : [...completed, day].sort((a, b) => a - b);
    persist(next);
  };

  const count = completed.length;
  const pct = Math.round((count / 30) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1>30-day challenge</h1>
        <p className="mt-3 text-navy/80">
          Tap each day as you complete your morning or night routine. The goal
          is consistency, not guaranteed skin changes—if you miss a day, simply
          pick back up tomorrow.
        </p>
      </div>

      {/* Progress summary */}
      <div className="card-surface mt-8 bg-ivory p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
              Progress
            </p>
            <p className="font-heading text-2xl font-bold text-navy">
              {count} of 30 days
            </p>
          </div>
          <span className="rounded-full border border-navy/15 bg-ivory-deep px-4 py-1.5 text-sm font-semibold text-navy">
            {pct}%
          </span>
        </div>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-ivory-deep"
          role="progressbar"
          aria-valuenow={count}
          aria-valuemin={0}
          aria-valuemax={30}
          aria-label="30-day challenge progress"
        >
          <div
            className="h-full rounded-full bg-navy transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Milestones */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {([7, 15, 30] as const).map((day) => {
            const reached = count >= day;
            return (
              <div
                key={day}
                className={`rounded-2xl border p-3.5 text-sm transition-colors ${
                  reached
                    ? "border-sage bg-sage-tint text-navy"
                    : "border-navy/12 bg-ivory-deep/50 text-navy/70"
                }`}
              >
                <span className="text-xs font-bold uppercase">Day {day}</span>
                <p className="font-heading font-bold">{MILESTONES[day]}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 30-day grid */}
      <div className="mt-8 grid grid-cols-5 gap-2.5 sm:grid-cols-6 sm:gap-3">
        {Array.from({ length: 30 }, (_, idx) => idx + 1).map((day) => {
          const checked = completed.includes(day);
          const milestone = MILESTONES[day];
          return (
            <button
              key={day}
              type="button"
              aria-pressed={checked}
              aria-label={`Day ${day}${milestone ? `, ${milestone}` : ""}`}
              onClick={() => toggleDay(day)}
              className={`flex min-h-[64px] flex-col items-center justify-center rounded-2xl border p-2 text-center transition-all duration-200 ${
                checked
                  ? "border-navy bg-navy text-ivory"
                  : "border-navy/20 bg-ivory text-navy hover:border-navy"
              }`}
            >
              <span className="font-heading text-base font-bold">{day}</span>
              {checked ? (
                <Check className="mt-1 h-4 w-4 text-clay" aria-hidden="true" />
              ) : milestone ? (
                <span className="mt-1 text-[10px] font-semibold leading-tight opacity-70">
                  Goal
                </span>
              ) : (
                <span className="mt-1 h-4" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* In-page reset confirmation */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy/15 pt-6">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:border-navy"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset tracker</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-navy/20 bg-ivory-deep p-4">
            <span className="text-sm font-semibold text-navy">
              Clear all {count} checked days?
            </span>
            <button
              type="button"
              onClick={() => {
                persist([]);
                setConfirmReset(false);
              }}
              className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-4 text-xs font-semibold text-ivory"
            >
              Yes, reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 bg-ivory px-4 text-xs font-semibold text-navy"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
