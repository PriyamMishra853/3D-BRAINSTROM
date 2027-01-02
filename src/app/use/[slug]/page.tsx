import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckSquare, Clock } from "lucide-react";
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
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";

function parseQrSlug(
  slug: string
): { productKey: ProductKey; skin: SkinKey } | null {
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
        note: "Your morning routine is complete. Keep lip balm clipped anytime.",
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
      <div
        className="rounded-3xl border p-5 text-navy"
        style={{
          backgroundColor: skinMeta.tintBg,
          borderColor: skinMeta.borderTint,
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <UnskipLogo variant="on-ivory" width={88} withClearSpace={false} />
          <RingIndicator skin={parsed.skin} size="sm" />
        </div>

        <div className="mt-4 grid grid-cols-12 items-center gap-4">
          <div className="col-span-5">
            <ProductPoster
              productKey={product.key}
              skin={parsed.skin}
              aspectClass="aspect-square"
              compact
            />
          </div>
          <div className="col-span-7">
            <SymbolBadge
              mode={product.symbolMode}
              stepNumber={product.number}
            />
            <h1 className="mt-2 text-2xl font-bold text-navy">
              {product.name}
            </h1>
            <p className="mt-1 text-xs font-semibold text-navy/80">
              {product.size} · {product.benefit}
            </p>
          </div>
        </div>
      </div>

      {/* When to use */}
      <section className="card-surface mt-5 p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
          <Clock className="h-4 w-4 text-mode" aria-hidden="true" />
          <span>When to use</span>
        </div>
        <p className="mt-1.5 text-lg font-bold text-ink">{product.time}</p>
      </section>

      {/* Numbered steps */}
      <section className="card-surface mt-4 p-5">
        <h2 className="text-lg font-bold text-ink">How to use</h2>
        <ol className="mt-3 space-y-3">
          {product.howTo.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="tabular-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta-bg text-xs font-bold text-cta-ink">
                {i + 1}
              </span>
              <span className="pt-0.5 text-base text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Caution */}
      <section className="card-surface mt-4 p-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
          Caution &amp; Patch Test
        </h2>
        <p className="mt-2 text-sm text-ink/90">{product.caution}</p>
      </section>

      {/* What comes next */}
      <section className="card-surface mt-4 bg-subtle/60 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-muted">
          What comes next
        </p>
        <p className="mt-1 font-heading text-base font-bold text-ink">
          {nextStep.title}
        </p>
        <p className="mt-1 text-sm text-muted">{nextStep.note}</p>
        <Link
          href={`/use/${nextStep.key}-${parsed.skin}`}
          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-mode underline-offset-4"
        >
          <span>Open next step</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/challenge?from=card"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-cta-bg px-5 text-sm font-semibold text-cta-ink"
        >
          <CheckSquare className="h-4 w-4 text-mode" aria-hidden="true" />
          <span>Tick Today on 30-Day Card</span>
        </Link>
        <Link
          href={`/products/${product.key}?skin=${parsed.skin}`}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink"
        >
          Inspect in 3D
        </Link>
      </div>
    </div>
  );
}
