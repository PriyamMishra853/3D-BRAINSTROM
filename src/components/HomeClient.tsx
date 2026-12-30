"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  KeyRound,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { ALL_SKINS, PRODUCTS, SKIN_META } from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { ProductPoster } from "@/components/ProductPoster";
import { LazyProduct3DViewer } from "@/components/LazyProduct3DViewer";

export function HomeClient() {
  const { skin, setSkin } = useSkinType();
  const [boxOpen, setBoxOpen] = useState(false);
  const currentSkin = SKIN_META[skin];

  return (
    <div>
      {/* Hero */}
      <section
        className="border-b border-navy/10 transition-colors duration-300"
        style={{ backgroundColor: "#F7F1E7" }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8 lg:py-16">
          <div className="md:col-span-6">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold text-navy transition-colors duration-300"
              style={{
                backgroundColor: currentSkin.tintBg,
                borderColor: currentSkin.borderTint,
              }}
            >
              <span>Beginner skincare · 6 products · 3 skin types</span>
            </div>

            <h1 className="mt-5">Skip the confusion. Not the care.</h1>
            <p className="mt-4 max-w-xl text-lg text-navy/80">
              Your first skincare routine starts here.
            </p>

            {/* Three skin pills */}
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/65">
                Preview 01 Face Wash by skin type
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="Choose skin type for 3D preview"
              >
                {ALL_SKINS.map((skinKey) => {
                  const meta = SKIN_META[skinKey];
                  const selected = skin === skinKey;
                  return (
                    <button
                      key={skinKey}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSkin(skinKey)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                        selected
                          ? "bg-navy text-ivory border-navy"
                          : "bg-ivory text-navy border-navy/20 hover:border-navy/50"
                      }`}
                    >
                      <span
                        className="inline-flex items-center gap-1"
                        aria-hidden="true"
                      >
                        {Array.from({ length: meta.ringCount }).map((_, idx) => (
                          <span
                            key={idx}
                            className="h-2.5 w-2.5 rounded-full border-2"
                            style={{
                              borderColor: meta.accentColor,
                              backgroundColor: selected ? "#14243B" : "#F7F1E7",
                            }}
                          />
                        ))}
                      </span>
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/find"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-navy-tint"
              >
                <span>Find my skin type</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center rounded-full border border-navy/25 bg-ivory px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
              >
                See the products
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative">
              <LazyProduct3DViewer
                productKey="facewash"
                skin={skin}
                autoRotate={true}
                className="h-[360px] w-full sm:h-[440px]"
              />
              <p className="mt-3 text-xs text-navy/65">
                Interactive 3D view: 01 Face Wash ({currentSkin.label} skin,{" "}
                {currentSkin.ringCount}{" "}
                {currentSkin.ringCount === 1 ? "ring" : "rings"}). Drag to
                rotate, scroll or pinch to zoom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Three steps to start */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2>Three steps to start</h2>
          <p className="mt-3 text-navy/75">
            Built for people who have never had a skincare routine and want
            clear steps without shelf overload.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Know your skin",
              body: "Answer four plain questions to see if your skin leans Dry, Oily, or Normal.",
              href: "/find",
              cta: "Take the 4-question finder",
            },
            {
              step: "02",
              title: "Pick products",
              body: "Every product comes in all three skin versions, marked by color, word, and raised tactile rings.",
              href: "/products",
              cta: "Browse all 6 products",
            },
            {
              step: "03",
              title: "Follow the routine",
              body: "Morning, Night, and Anytime labels tell you the exact order so you never guess.",
              href: "/routine",
              cta: "Build your routine",
            },
          ].map((item) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3 }}
              className="card-surface flex flex-col justify-between bg-ivory p-6"
            >
              <div>
                <span className="font-heading text-xs font-bold tracking-wider text-navy/60">
                  STEP {item.step}
                </span>
                <h3 className="mt-2">{item.title}</h3>
                <p className="mt-2 text-sm text-navy/80">{item.body}</p>
              </div>
              <Link
                href={item.href}
                className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. Product row: six cards, horizontal snap scroll on mobile */}
      <section className="border-y border-navy/10 bg-ivory-deep/50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2>The six products</h2>
              <p className="mt-2 text-navy/75">
                Shown for{" "}
                <span className="font-semibold text-navy">
                  {currentSkin.label}
                </span>{" "}
                skin. Switch skin type above or on any product page.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-navy/20 bg-ivory px-5 text-sm font-semibold text-navy hover:border-navy"
            >
              <span>View all 18 variants</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-6">
            {PRODUCTS.map((product) => (
              <Link
                key={product.key}
                href={`/products/${product.key}`}
                className="card-surface group flex w-[76vw] shrink-0 snap-start flex-col bg-ivory p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[44vw] md:w-auto"
              >
                <ProductPoster
                  productKey={product.key}
                  skin={skin}
                  aspectClass="aspect-[4/5]"
                />
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-navy/60">
                      <span>{product.number}</span>
                      <span>{product.size}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-navy group-hover:underline">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-navy/80">
                      {product.benefit}
                    </p>
                  </div>
                  <div className="mt-3 pt-2">
                    <RingIndicator skin={skin} size="sm" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Morning / Night / Anytime preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2>Morning. Night. Anytime.</h2>
            <p className="mt-2 text-navy/75">
              Every bottle tells you when it belongs in your day.
            </p>
          </div>
          <Link
            href="/routine"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
          >
            <span>Open routine builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="card-surface bg-ivory p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-navy">
              <Sun className="h-5 w-5 text-clay" aria-hidden="true" />
              <span>Morning</span>
            </div>
            <ol className="mt-4 space-y-2 text-sm text-navy/85">
              <li>1. 01 Face Wash</li>
              <li>2. 05 Serum (optional)</li>
              <li>3. 04 Moisturizer</li>
              <li>4. 03 Sunscreen</li>
            </ol>
          </div>

          <div className="card-surface bg-ivory p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-navy">
              <Moon className="h-5 w-5 text-teal" aria-hidden="true" />
              <span>Night</span>
            </div>
            <ol className="mt-4 space-y-2 text-sm text-navy/85">
              <li>1. 02 Cleanser</li>
              <li>2. 05 Serum (optional)</li>
              <li>3. 04 Moisturizer</li>
            </ol>
          </div>

          <div className="card-surface bg-ivory p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-navy">
              <Clock className="h-5 w-5 text-sage" aria-hidden="true" />
              <span>Anytime</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-navy/85">
              <li>06 Lip Balm Pocket Pod</li>
              <li>01 Face Wash (also after sweat)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Tactile rings explained */}
      <section className="border-y border-navy/10 bg-ivory-deep/50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2>Tactile rings explained</h2>
            <p className="mt-2 text-navy/75">
              You can tell your bottle apart by touch in the shower or in the
              dark—never by color alone.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ALL_SKINS.map((skinKey) => {
              const meta = SKIN_META[skinKey];
              return (
                <div
                  key={skinKey}
                  className="card-surface bg-ivory p-6"
                  style={{ borderColor: meta.borderTint }}
                >
                  <RingIndicator skin={skinKey} size="md" />
                  <h3 className="mt-4">
                    {meta.ringCount} {meta.ringCount === 1 ? "ring" : "rings"} ·{" "}
                    {meta.label}
                  </h3>
                  <p className="mt-2 text-sm text-navy/80">{meta.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Routine Slide Box preview with an Open button */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="card-surface grid grid-cols-1 items-center gap-8 bg-ivory p-6 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-navy/60">
              Innovative carton
            </span>
            <h2 className="mt-2">Routine Slide Box</h2>
            <p className="mt-3 text-navy/80">
              A recyclable-paperboard sleeve with a pull-out drawer, check-mark
              window showing the bottle color, and a 30-day routine card inside.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setBoxOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory hover:bg-navy-tint"
              >
                {boxOpen ? "Close box" : "Open box"}
              </button>
              <Link
                href="/packaging"
                className="inline-flex min-h-[44px] items-center rounded-full border border-navy/20 px-6 text-sm font-semibold text-navy hover:border-navy"
              >
                Explore packaging
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden rounded-2xl border border-navy/12 bg-ivory-deep p-6">
              <motion.div
                animate={{ x: boxOpen ? 76 : 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="w-52 rounded-2xl border border-navy/20 bg-ivory p-4 shadow-sm"
              >
                <p className="text-xs font-bold uppercase text-navy/60">
                  Inside drawer
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  Morning & Night Routine Card + 30-Day Tracker
                </p>
              </motion.div>

              <div
                className="absolute left-6 flex h-36 w-48 flex-col justify-between rounded-2xl border border-navy/20 p-4 text-ivory transition-colors duration-300"
                style={{ backgroundColor: currentSkin.accentColor }}
              >
                <span className="font-heading text-xs font-bold uppercase">
                  UN&apos;SKIP Sleeve
                </span>
                <span className="text-xs font-semibold">
                  {currentSkin.label} · {currentSkin.ringCount}{" "}
                  {currentSkin.ringCount === 1 ? "ring" : "rings"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pocket Pod feature with its keychain */}
      <section className="border-y border-navy/10 bg-ivory-deep/50 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-5">
            <ProductPoster productKey="lipbalm" skin={skin} />
          </div>
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>06 Lip Balm Pocket Pod · 4 g</span>
            </div>
            <h2 className="mt-4">Small product. Always within reach.</h2>
            <p className="mt-3 max-w-xl text-navy/80">
              Twist-up capsule with a locking cap and a detachable keychain
              clip. Only the Lip Balm Pocket Pod carries the keychain clip so it
              stays on your backpack or dorm keys.
            </p>
            <Link
              href="/products/lipbalm"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-ivory hover:bg-navy-tint"
            >
              <span>Inspect Pocket Pod in 3D</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. 30-day challenge invitation */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="card-surface flex flex-col justify-between gap-6 bg-ivory p-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/65">
              <Sparkles className="h-4 w-4 text-clay" aria-hidden="true" />
              <span>Habit tracker</span>
            </div>
            <h2 className="mt-2">Try the 30-day consistency challenge</h2>
            <p className="mt-2 text-navy/80">
              Check off each day at your own pace—Day 7, Day 15, Day 30. Built
              for consistency, with zero guilt for missed days.
            </p>
          </div>
          <Link
            href="/challenge"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-ivory hover:bg-navy-tint"
          >
            <span>Open 30-day tracker</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 8. Closing band */}
      <section className="bg-navy py-14 text-ivory lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-ivory">Skip the confusion. Not the care.</h2>
            <p className="mt-2 text-ivory/80">
              Four quick questions to match your skin type.
            </p>
          </div>
          <Link
            href="/find"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-6 py-3 text-sm font-semibold text-ivory transition-opacity hover:opacity-90"
          >
            <span>Find my skin type</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
