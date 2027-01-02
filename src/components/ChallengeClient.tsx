"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Award, Check, Moon, Printer, QrCode, RotateCcw, Sun, X } from "lucide-react";

const STORAGE_KEY_V2 = "unskip_challenge_days_v2";
const LEGACY_STORAGE_KEY = "unskip_challenge_days";

export interface DayTickState {
  am: boolean;
  pm: boolean;
}

type ChallengeMap = Record<number, DayTickState>;

const MILESTONES: Array<{
  day: number;
  badge: string;
  reward: string;
}> = [
  { day: 7, badge: "Starter", reward: "Sticker pack unlock" },
  { day: 15, badge: "Regular", reward: "Student kit discount perk" },
  { day: 30, badge: "Unskippable", reward: "Free mini Pocket Pod concept" },
];

export function ChallengeClient() {
  const searchParams = useSearchParams();
  const fromCard = searchParams.get("from") === "card";

  const [days, setDays] = useState<ChallengeMap>({});
  const [confirmReset, setConfirmReset] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);

  useEffect(() => {
    try {
      const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const parsed = JSON.parse(rawV2) as Record<string, DayTickState>;
        const clean: ChallengeMap = {};
        for (const [k, v] of Object.entries(parsed)) {
          const dayNum = Number(k);
          if (dayNum >= 1 && dayNum <= 30 && v) {
            clean[dayNum] = { am: Boolean(v.am), pm: Boolean(v.pm) };
          }
        }
        setDays(clean);
        return;
      }

      // Migrate v1 completed array gracefully
      const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const arr = JSON.parse(legacy);
        if (Array.isArray(arr)) {
          const migrated: ChallengeMap = {};
          for (const d of arr) {
            if (typeof d === "number" && d >= 1 && d <= 30) {
              migrated[d] = { am: true, pm: true };
            }
          }
          setDays(migrated);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (next: ChallengeMap) => {
    setDays(next);
    try {
      window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const togglePeriod = (day: number, period: "am" | "pm") => {
    const cur = days[day] ?? { am: false, pm: false };
    const updated: DayTickState = { ...cur, [period]: !cur[period] };
    const next = { ...days };
    if (!updated.am && !updated.pm) {
      delete next[day];
    } else {
      next[day] = updated;
    }
    persist(next);
  };

  const stats = useMemo(() => {
    let completedDays = 0;
    let amTicks = 0;
    let pmTicks = 0;
    for (let d = 1; d <= 30; d += 1) {
      const entry = days[d];
      if (entry?.am || entry?.pm) completedDays += 1;
      if (entry?.am) amTicks += 1;
      if (entry?.pm) pmTicks += 1;
    }
    const pct = Math.round((completedDays / 30) * 100);
    return { completedDays, amTicks, pmTicks, pct };
  }, [days]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      {fromCard && (
        <div className="no-print mb-6 flex items-center gap-3 rounded-2xl border border-mode/40 bg-mode-soft px-4 py-3 text-sm font-semibold text-mode-ink">
          <QrCode className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            QR Card Synced — tap today&apos;s ☀️ Morning or 🌙 Night half-circle
            to update your digital twin.
          </span>
        </div>
      )}

      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
            <Award className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
            <span>Digital Twin of the A6 Sticker Card</span>
          </span>
          <h1 className="mt-3">30-day challenge hub</h1>
          <p className="mt-2 text-muted">
            Tap the ☀️ Morning or 🌙 Night half of each day&apos;s circle once
            you finish. A missed day does not reset the card—the goal is to
            return, not to be perfect.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPrintModal(true)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-line bg-elevated px-4 text-xs font-bold text-ink hover:border-mode"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print A6 Sticker Card</span>
        </button>
      </div>

      {/* Progress & Milestone Badges */}
      <div className="card-surface no-print mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Consistency Progress
            </p>
            <p className="font-heading text-3xl font-bold text-ink">
              {stats.completedDays} of 30 days
            </p>
            <p className="tabular-mono mt-1 text-xs text-muted">
              ☀️ {stats.amTicks} Morning ticks · 🌙 {stats.pmTicks} Night ticks
            </p>
          </div>
          <span className="tabular-mono rounded-full border border-line bg-subtle px-4 py-1.5 text-sm font-bold text-ink">
            {stats.pct}%
          </span>
        </div>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-subtle"
          role="progressbar"
          aria-valuenow={stats.completedDays}
          aria-valuemin={0}
          aria-valuemax={30}
          aria-label="30-day challenge progress"
        >
          <div
            className="h-full rounded-full bg-mode transition-all duration-300"
            style={{ width: `${stats.pct}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {MILESTONES.map((m) => {
            const unlocked = stats.completedDays >= m.day;
            return (
              <div
                key={m.day}
                className={`rounded-2xl border p-4 transition-all ${
                  unlocked
                    ? "border-anytime bg-anytime/15 text-ink"
                    : "border-line bg-subtle/50 text-muted"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="tabular-mono text-xs font-bold uppercase">
                    Day {m.day}
                  </span>
                  {unlocked && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-anytime px-2 py-0.5 text-[10px] font-bold text-navy">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Unlocked
                    </span>
                  )}
                </div>
                <p className="mt-1 font-heading text-lg font-bold text-ink">
                  {m.badge}
                </p>
                <p className="mt-0.5 text-xs">{m.reward}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 30 Split AM/PM Tiles */}
      <div className="no-print mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-6">
        {Array.from({ length: 30 }, (_, idx) => idx + 1).map((day) => {
          const state = days[day] ?? { am: false, pm: false };
          const bothDone = state.am && state.pm;
          const milestone = MILESTONES.find((m) => m.day === day);

          return (
            <div
              key={day}
              className={`flex flex-col justify-between rounded-2xl border p-3 transition-all ${
                bothDone
                  ? "border-mode bg-mode-soft"
                  : "border-line bg-elevated"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="tabular-mono text-sm font-bold text-ink">
                  Day {String(day).padStart(2, "0")}
                </span>
                {milestone && (
                  <span className="rounded-full bg-cta-bg px-2 py-0.5 text-[10px] font-bold text-cta-ink">
                    {milestone.badge}
                  </span>
                )}
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  aria-pressed={state.am}
                  aria-label={`Day ${day} Morning routine`}
                  onClick={() => togglePeriod(day, "am")}
                  className={`flex min-h-[44px] flex-col items-center justify-center rounded-xl border text-[11px] font-bold transition-colors ${
                    state.am
                      ? "border-morning bg-morning text-navy"
                      : "border-line bg-subtle/60 text-muted hover:text-ink"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AM</span>
                </button>
                <button
                  type="button"
                  aria-pressed={state.pm}
                  aria-label={`Day ${day} Night routine`}
                  onClick={() => togglePeriod(day, "pm")}
                  className={`flex min-h-[44px] flex-col items-center justify-center rounded-xl border text-[11px] font-bold transition-colors ${
                    state.pm
                      ? "border-night bg-night text-white"
                      : "border-line bg-subtle/60 text-muted hover:text-ink"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PM</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Honest Disclaimer + Reset */}
      <div className="no-print mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold text-muted">
          Note: We track habit consistency only and do not promise clear skin in
          30 days.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-elevated px-4 text-sm font-semibold text-ink hover:border-mode"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset card</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-subtle p-3.5">
            <span className="text-xs font-bold text-ink">
              Clear all {stats.completedDays} tracked days?
            </span>
            <button
              type="button"
              onClick={() => {
                persist({});
                setConfirmReset(false);
              }}
              className="inline-flex min-h-[38px] items-center rounded-full bg-cta-bg px-4 text-xs font-bold text-cta-ink"
            >
              Yes, reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="inline-flex min-h-[38px] items-center rounded-full border border-line bg-elevated px-4 text-xs font-bold text-ink"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Printable A6 Sticker Card Modal */}
      {showPrintModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Printable A6 30-Day Sticker Card"
        >
          <div className="w-full max-w-md rounded-3xl border border-line bg-canvas p-5 text-ink shadow-2xl">
            <div className="no-print mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">A6 Mirror Sticker Card</h2>
              <button
                type="button"
                aria-label="Close A6 card preview"
                onClick={() => setShowPrintModal(false)}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-line bg-elevated"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="print-a6-card rounded-2xl border-2 border-navy bg-ivory p-4 text-navy">
              <div className="flex items-center justify-between border-b border-navy/20 pb-2">
                <div>
                  <p className="font-heading text-base font-bold">
                    UN&apos;SKIP · 30-DAY CARD
                  </p>
                  <p className="text-[11px] text-navy/70">
                    Peel &amp; stick to mirror. Return tomorrow if missed.
                  </p>
                </div>
                <span className="tabular-mono rounded bg-navy px-2 py-0.5 text-[10px] font-bold text-ivory">
                  A6
                </span>
              </div>

              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                  <div
                    key={d}
                    className="flex flex-col items-center rounded-lg border border-navy/30 p-1 text-center"
                  >
                    <span className="tabular-mono text-[9px] font-bold">
                      {d}
                    </span>
                    <div className="mt-0.5 flex gap-1 text-[8px]">
                      <span>☀️</span>
                      <span>🌙</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="tabular-mono mt-3 text-center text-[10px] font-bold">
                7: Starter · 15: Regular · 30: Unskippable · Scan QR for digital
                twin
              </p>
            </div>

            <div className="no-print mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-cta-bg px-4 text-sm font-semibold text-cta-ink"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPrintModal(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line bg-elevated px-4 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
