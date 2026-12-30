import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About & AI Disclosure",
  description:
    "Why UN'SKIP exists, our routine-first approach, and our AI-use disclosure.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
          About UN&apos;SKIP
        </p>
        <h1 className="mt-2">Routine-first beginner skincare.</h1>
        <p className="mt-4 text-lg text-navy/85">
          Skip the confusion. Not the care.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        <section className="card-surface bg-ivory p-6 sm:p-8">
          <h2>The problem</h2>
          <p className="mt-3 text-navy/80">
            Most beginners—especially male college students—skip skincare not
            because they do not care, but because product shelves do not tell
            them what to use, when to use it, or in what order.
          </p>
        </section>

        <section className="card-surface bg-ivory p-6 sm:p-8">
          <h2>The idea</h2>
          <p className="mt-3 text-navy/80">
            UN&apos;SKIP is a six-product system built around clear timing
            (Morning, Night, Anytime), numbered steps, tactile skin-type rings
            (1 Dry, 2 Oily, 3 Normal), and QR codes on every bottle that open a
            phone-ready guide in seconds.
          </p>
          <p className="mt-3 text-sm font-semibold text-clay">
            Concept project. Products are not yet on sale. Formulas and SPF
            ratings are pending formulator review and testing.
          </p>
        </section>

        <section
          id="ai-disclosure"
          className="card-surface scroll-mt-24 bg-ivory p-6 sm:p-8"
        >
          <h2>AI-use disclosure</h2>
          <p className="mt-3 text-navy/80">
            AI tools were used as concept and development aids. Replace or
            update this list with your final submission details:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-navy/85">
            <li>
              <strong>Front-end code &amp; layout:</strong> [Tool name — assisted
              with Next.js, TypeScript, and Three.js viewer scaffolding]
            </li>
            <li>
              <strong>3D packaging &amp; renders:</strong> [Tool name — assisted
              with Blender Python scripting / render iteration, if used]
            </li>
            <li>
              <strong>Copy &amp; editing:</strong> [Tool name — assisted with
              plain-language formatting under human review]
            </li>
          </ul>
        </section>

        <section className="card-surface bg-ivory p-6 sm:p-8">
          <h2>Team</h2>
          <p className="mt-3 text-sm text-navy/75">
            Add team member names and roles here before final presentation.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { role: "Product & Brand Strategy", name: "[Team Member 1]" },
              { role: "Packaging & 3D Design", name: "[Team Member 2]" },
              { role: "Formulation & Research", name: "[Team Member 3]" },
              { role: "Web & Digital Experience", name: "[Team Member 4]" },
            ].map((member) => (
              <li
                key={member.role}
                className="rounded-2xl border border-navy/12 bg-ivory-deep/50 p-4"
              >
                <p className="text-xs font-bold uppercase text-navy/60">
                  {member.role}
                </p>
                <p className="mt-1 font-heading text-base font-bold text-navy">
                  {member.name}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10">
        <Link
          href="/find"
          className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory"
        >
          Find my skin type
        </Link>
      </div>
    </div>
  );
}
