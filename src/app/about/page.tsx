import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyResetButton } from "@/components/PrivacyResetButton";

export const metadata: Metadata = {
  title: "About, Privacy & AI Disclosure",
  description:
    "Why UN'SKIP exists, privacy controls, pre-launch disclosures, and AI-use notes.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-mode-ink">
          About UN&apos;SKIP
        </p>
        <h1 className="mt-2">Routine-first beginner skincare.</h1>
        <p className="mt-4 text-lg text-muted">
          Don&apos;t skip your skin. 3 steps. 30 days. Start simple. Stay
          consistent.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        <section className="card-surface p-6 sm:p-8">
          <h2>The problem</h2>
          <p className="mt-3 text-muted">
            Most beginners—especially male college students—skip skincare not
            because they do not care, but because product shelves do not tell
            them what to use, when to use it, or in what order.
          </p>
        </section>

        <section className="card-surface p-6 sm:p-8">
          <h2>The system</h2>
          <p className="mt-3 text-muted">
            UN&apos;SKIP pairs a 2-minute Skin Check, 3 core steps grouped by
            skin type (1 ring Dry, 2 rings Oily, 3 rings Normal), clear Morning /
            Night / Anytime symbols, QR quick guides on every bottle, and a
            30-day mirror card tracker.
          </p>
          <p className="mt-3 text-sm font-semibold text-mode-ink">
            Concept project. Products are not yet on sale. Formulas, SPF
            testing, and dermatological review of assessment rules happen before
            commercial launch.
          </p>
        </section>

        <section
          id="privacy"
          className="card-surface scroll-mt-24 p-6 sm:p-8"
        >
          <h2>Privacy &amp; saved data</h2>
          <p className="mt-3 text-muted">
            Your Skin Check result, kit bag, 30-day ticks, and Morning/Night
            mode stay locally on your device inside browser storage. Nothing is
            sent to third-party ad networks. You can erase all saved data at any
            time below.
          </p>
          <PrivacyResetButton />
        </section>

        <section
          id="ai-disclosure"
          className="card-surface scroll-mt-24 p-6 sm:p-8"
        >
          <h2>AI-use disclosure</h2>
          <p className="mt-3 text-muted">
            AI tools assisted with early concept drafting, UI engineering, and
            Blender showcase iteration under team review. All claims, legal
            boundaries (zero unauthorized celebrity likeness), and product
            specifications remain team-verified.
          </p>
        </section>

        <section className="card-surface p-6 sm:p-8">
          <h2>Care desk &amp; returns note</h2>
          <p className="mt-3 text-sm text-muted">
            Care email:{" "}
            <strong className="text-ink">care@unskip.example</strong> · Returns
            and warranty policies will publish prior to commercial launch.
          </p>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/find"
          className="inline-flex min-h-[44px] items-center rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
        >
          Check my skin
        </Link>
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-elevated px-6 text-sm font-semibold text-ink"
        >
          Explore skin systems
        </Link>
      </div>
    </div>
  );
}
