"use client";

import React, { useState } from "react";
import { Check, Trash2 } from "lucide-react";

const UNSKIP_KEYS = [
  "unskip_skin_type",
  "unskip_assessment_result",
  "unskip_challenge_days_v2",
  "unskip_challenge_days",
  "unskip_kit_bag",
  "unskip_time_mode",
];

export function PrivacyResetButton() {
  const [deleted, setDeleted] = useState(false);

  const handleDeleteAll = () => {
    try {
      for (const k of UNSKIP_KEYS) {
        window.localStorage.removeItem(k);
      }
      setDeleted(true);
      setTimeout(() => setDeleted(false), 4000);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleDeleteAll}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
      >
        <Trash2 className="h-4 w-4 text-mode" aria-hidden="true" />
        <span>Delete all my saved data</span>
      </button>

      {deleted && (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-anytime">
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>
            Cleared Skin ID, 30-day progress, kit bag, and mode preference.
          </span>
        </span>
      )}
    </div>
  );
}
