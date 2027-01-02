import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, XCircle } from "lucide-react";
import { MYTH_VS_FACTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Learn — Myths vs. Facts",
  description:
    "Short plain-language beginner skincare guides for male college students: soap myths, sunscreen, hydration, and shaving care.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
          <BookOpen className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
          <span>Beginner Skincare Education</span>
        </span>
        <h1 className="mt-3">Five skincare myths worth dropping.</h1>
        <p className="mt-3 text-muted">
          Plain-language facts built for male college students starting from
          zero—no overcomplicated 10-step routines.
        </p>
      </div>

      <div className="mt-9 space-y-5">
        {MYTH_VS_FACTS.map((item) => (
          <article key={item.id} className="card-surface p-6">
            <span className="tabular-mono rounded-full border border-line bg-subtle px-3 py-1 text-xs font-bold text-ink">
              {item.topic}
            </span>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-subtle/50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <XCircle className="h-4 w-4 text-morning" aria-hidden="true" />
                  <span>Myth</span>
                </div>
                <p className="mt-2 font-heading text-base font-bold text-ink">
                  &ldquo;{item.myth}&rdquo;
                </p>
              </div>

              <div className="rounded-2xl border border-anytime/40 bg-anytime/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink">
                  <CheckCircle2
                    className="h-4 w-4 text-anytime"
                    aria-hidden="true"
                  />
                  <span>Fact</span>
                </div>
                <p className="mt-2 text-sm text-ink">{item.fact}</p>
              </div>
            </div>

            <p className="mt-4 text-sm font-semibold text-mode-ink">
              UN&apos;SKIP Takeaway: {item.takeaway}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/find"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
        >
          <span>Check my skin</span>
          <ArrowRight className="h-4 w-4 text-mode" aria-hidden="true" />
        </Link>
        <Link
          href="/ingredients"
          className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-elevated px-6 text-sm font-semibold text-ink hover:border-mode"
        >
          Browse ingredient glossary
        </Link>
      </div>
    </div>
  );
}
