import React from "react";
import Link from "next/link";
import { UnskipLogo } from "@/components/UnskipLogo";

const FOOTER_LINKS = [
  { href: "/find", label: "Find my skin type" },
  { href: "/products", label: "Products" },
  { href: "/routine", label: "Routine builder" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/challenge", label: "30-day challenge" },
  { href: "/packaging", label: "Packaging" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label="UN'SKIP Home" className="inline-block">
              <UnskipLogo variant="on-navy" width={120} withClearSpace={false} />
            </Link>
            <p className="mt-4 max-w-sm text-base font-semibold text-ivory">
              Skip the confusion. Not the care.
            </p>
            <p className="mt-2 max-w-sm text-sm text-ivory/75">
              A beginner skincare system for male college students. Six clear
              products, tailored for Dry, Oily, and Normal skin.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ivory/70">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ivory/70">
              Care & Concept Note
            </h2>
            <p className="mt-4 text-sm text-ivory/85">
              Care contact:{" "}
              <span className="font-semibold text-ivory">
                care@unskip.example
              </span>
            </p>
            <p className="mt-3 text-sm font-semibold text-clay">
              Concept project. Products are not yet on sale.
            </p>
            <Link
              href="/about#ai-disclosure"
              className="mt-3 inline-flex min-h-[44px] items-center text-sm underline decoration-ivory/40 underline-offset-4 hover:text-ivory"
            >
              AI-use disclosure
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory/15 pt-6 text-xs text-ivory/65">
          <p>UN&apos;SKIP — Routine-first beginner skincare concept.</p>
        </div>
      </div>
    </footer>
  );
}
