import React from "react";
import Link from "next/link";
import { UnskipLogo } from "@/components/UnskipLogo";

const FOOTER_LINKS = [
  { href: "/find", label: "Check my skin" },
  { href: "/products", label: "Shop & Kit Builder" },
  { href: "/routine", label: "3-Step Routine" },
  { href: "/challenge", label: "30-Day Challenge" },
  { href: "/packaging", label: "3D Packaging" },
  { href: "/learn", label: "Learn Myths" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/about", label: "About & Privacy" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="UN'SKIP Home" className="inline-block">
              <UnskipLogo variant="on-navy" width={120} withClearSpace={false} />
            </Link>
            <p className="mt-4 max-w-sm font-heading text-lg font-bold text-ivory">
              Don&apos;t skip your skin. 3 steps. 30 days.
            </p>
            <p className="mt-2 max-w-sm text-sm text-ivory/75">
              Start simple. Stay consistent. A beginner men&apos;s skincare
              system built for college students across Dry, Oily, and Normal
              skin.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ivory/70">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-1.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center text-sm text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ivory/70">
              Care &amp; Trust
            </h2>
            <p className="mt-4 text-sm text-ivory/85">
              Care desk:{" "}
              <span className="font-semibold text-ivory">
                care@unskip.example
              </span>
            </p>
            <p className="mt-3 text-sm font-semibold text-morning">
              Concept showcase. Products are not yet on sale.
            </p>
            <div className="mt-3 flex flex-col gap-1">
              <Link
                href="/about#privacy"
                className="inline-flex min-h-[40px] items-center text-sm underline decoration-ivory/40 underline-offset-4 hover:text-ivory"
              >
                Privacy &amp; Delete Saved Data
              </Link>
              <Link
                href="/about#ai-disclosure"
                className="inline-flex min-h-[40px] items-center text-sm underline decoration-ivory/40 underline-offset-4 hover:text-ivory"
              >
                AI-use disclosure
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/65">
          <p>UN&apos;SKIP — Routine-first beginner skincare concept.</p>
          <p>Guides are educational, not medical diagnoses.</p>
        </div>
      </div>
    </footer>
  );
}
