import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import {
  ALL_SKINS,
  PRODUCTS,
  PRODUCT_MAP,
  SKIN_META,
  getProductByKey,
  isSkinKey,
} from "@/data/products";
import type { ProductKey, SkinKey } from "@/lib/assets";
import { UnskipLogo } from "@/components/UnskipLogo";
import { RingIndicator } from "@/components/RingIndicator";

function parseQrSlug(slug: string): { productKey: ProductKey; skin: SkinKey } | null {
  const parts = slug.split("-");
  if (parts.length !== 2) return null;
  const [prod, skin] = parts;
  const product = getProductByKey(prod);
  if (!product || !isSkinKey(skin)) return null;
  return { productKey: product.key, skin };
}

function getNextInRoutine(productKey: ProductKey): {
  title: string;
  key: ProductKey;
  note: string;
} {
  switch (productKey) {
    case "facewash":
      return {
        title: "04 Moisturizer (or 05 Serum first)",
        key: "moisturizer",
        note: "Apply moisturizer while skin is lightly damp, then finish with 03 Sunscreen.",
      };
    case "cleanser":
      return {
        title: "04 Moisturizer (or 05 Serum first)",
        key: "moisturizer",
        note: "Lock in evening hydration after rinsing off your sunscreen.",
      };
    case "serum":
      return {
        title: "04 Moisturizer",
        key: "moisturizer",
        note: "Seal your serum with moisturizer morning or night.",
      };
    case "moisturizer":
      return {
        title: "03 Sunscreen (in the morning)",
        key: "sunscreen",
        note: "In the morning, sunscreen is your last step. At night, you are done.",
      };
    case "sunscreen":
      return {
        title: "06 Lip Balm Pocket Pod",
        key: "lipbalm",
        note: "Your morning routine is complete. Keep lip balm on hand anytime.",
      };
    case "lipbalm":
      return {
        title: "01 Face Wash",
        key: "facewash",
        note: "Ready for your full morning or night routine? Start with cleansing.",
      };
  }
}

export function generateStaticParams() {
  const params: Array<{ slug: string }> = [];
  for (const product of PRODUCTS) {
    for (const skin of ALL_SKINS) {
      params.push({ slug: `${product.key}-${skin}` });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseQrSlug(slug);
  if (!parsed) {
    return { title: "Product not found" };
  }
  const product = PRODUCT_MAP[parsed.productKey];
  const skinMeta = SKIN_META[parsed.skin];
  return {
    title: `Use ${product.number} ${product.name} (${skinMeta.label})`,
    description: `Quick guide for ${product.name} (${skinMeta.label} skin): ${product.time}.`,
    openGraph: {
      images: [`/renders/${product.key}-${parsed.skin}.webp`],
    },
  };
}

export default async function QrUsePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseQrSlug(slug);
  if (!parsed) {
    notFound();
  }

  const product = PRODUCT_MAP[parsed.productKey];
  const skinMeta = SKIN_META[parsed.skin];
  const nextStep = getNextInRoutine(product.key);

  return (
    <div className="mx-auto max-w-lg px-4 py-6 sm:px-6 sm:py-10">
      {/* Top bar: logo, product name, skin type */}
      <div
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: skinMeta.tintBg,
          borderColor: skinMeta.borderTint,
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <UnskipLogo variant="on-ivory" width={88} withClearSpace={false} />
          <RingIndicator skin={parsed.skin} size="sm" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-navy/65">
          Product {product.number} · {product.size}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-navy">{product.name}</h1>
        <p className="mt-1 text-base font-semibold text-navy/85">
          {product.benefit}
        </p>
        {product.spfNote && (
          <p className="mt-2 inline-flex rounded-full border border-navy/20 bg-ivory px-3 py-0.5 text-xs font-semibold text-navy">
            {product.spfNote}
          </p>
        )}
      </div>

      {/* When to use */}
      <section className="card-surface mt-5 bg-ivory p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/65">
          <Clock className="h-4 w-4 text-navy" aria-hidden="true" />
          <span>When to use</span>
        </div>
        <p className="mt-1.5 text-lg font-bold text-navy">{product.time}</p>
      </section>

      {/* Numbered steps */}
      <section className="card-surface mt-4 bg-ivory p-5">
        <h2 className="text-lg font-bold text-navy">How to use</h2>
        <ol className="mt-3 space-y-3">
          {product.howTo.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-ivory">
                {i + 1}
              </span>
              <span className="pt-0.5 text-base text-navy">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Caution */}
      <section className="card-surface mt-4 bg-ivory p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy/70">
          Caution
        </h2>
        <p className="mt-2 text-sm text-navy/85">{product.caution}</p>
      </section>

      {/* What comes next */}
      <section className="card-surface mt-4 bg-ivory-deep/60 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
          What comes next
        </p>
        <p className="mt-1 font-heading text-base font-bold text-navy">
          {nextStep.title}
        </p>
        <p className="mt-1 text-sm text-navy/80">{nextStep.note}</p>
        <Link
          href={`/use/${nextStep.key}-${parsed.skin}`}
          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
        >
          <span>Open next step</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/products/${product.key}?skin=${parsed.skin}`}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-ivory"
        >
          See in 3D
        </Link>
        <Link
          href="/challenge"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-navy/25 bg-ivory px-5 text-sm font-semibold text-navy"
        >
          Start 30-day challenge
        </Link>
      </div>
    </div>
  );
}
