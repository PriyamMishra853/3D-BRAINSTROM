import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-wider text-navy/60">
        404 · Page not found
      </p>
      <h1 className="mt-2">We could not find that page.</h1>
      <p className="mt-3 text-navy/80">
        Check the address, or pick one of the six UN&apos;SKIP products below.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-5 text-sm font-semibold text-ivory"
        >
          Go home
        </Link>
        <Link
          href="/find"
          className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy"
        >
          Find my skin type
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PRODUCTS.map((p) => (
          <Link
            key={p.key}
            href={`/products/${p.key}`}
            className="card-surface flex items-center justify-between bg-ivory p-4 hover:border-navy/40"
          >
            <div>
              <span className="text-xs font-bold text-navy/60">{p.number}</span>
              <p className="font-heading text-base font-bold text-navy">
                {p.name}
              </p>
              <p className="text-xs text-navy/75">{p.time}</p>
            </div>
            <span className="text-xs font-semibold text-navy underline">
              View
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
