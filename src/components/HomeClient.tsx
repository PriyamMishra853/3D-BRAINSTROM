"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Droplets,
  Flame,
  HelpCircle,
  KeyRound,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";
import {
  ALL_SKINS,
  BEGINNER_FAQS,
  PRODUCTS,
  REAL_GUYS_WALL,
  SKIN_META,
  formatPerDayInr,
} from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";
import {
  LazyGroupedKit3DStage,
  LazyProduct3DViewer,
} from "@/components/LazyProduct3DViewer";
import { SkinTypeGroupShowcase } from "@/components/SkinTypeGroupShowcase";

const QUICK_SCAN_CARDS = [
  {
    id: "oily",
    title: "Oily",
    subtitle: "Shiny forehead & nose by afternoon",
    badge: "2 Rings · Gel & Matte",
    icon: Droplets,
    accent: "#398C86",
    tint: "#E0ECEA",
  },
  {
    id: "dry",
    title: "Dry",
    subtitle: "Tight after washing, rough or flaky",
    badge: "1 Ring · Barrier Rich",
    icon: Wind,
    accent: "#C88963",
    tint: "#F3E6DC",
  },
  {
    id: "breakouts",
    title: "Breakouts",
    subtitle: "Pimples, clogged pores, or shave bumps",
    badge: "Concern Focus",
    icon: Flame,
    accent: "#FF7A30",
    tint: "#FFF1E8",
  },
  {
    id: "unsure",
    title: "Not sure",
    subtitle: "Starting from zero — check in 2 mins",
    badge: "Guided Scan",
    icon: HelpCircle,
    accent: "#92A47A",
    tint: "#E9EDE2",
  },
] as const;

const UNBOXING_STEPS = [
  { step: "01", title: "Slide the sleeve", detail: "Pull inner tray from recyclable outer box" },
  { step: "02", title: "Feel the rings", detail: "1 Dry · 2 Oily · 3 Normal raised on bottle" },
  { step: "03", title: "Stick the A6 card", detail: "Peel onto mirror for 30 AM/PM ticks" },
  { step: "04", title: "Scan bottle QR", detail: "15-second phone guide with zero guessing" },
];

export function HomeClient() {
  const { skin, setSkin } = useSkinType();
  const { timeMode, setTimeMode } = useThemeMode();
  const [boxOpen, setBoxOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(BEGINNER_FAQS[0].id);

  const currentSkin = SKIN_META[skin];
  const bestsellers = PRODUCTS.filter((p) => p.bestseller);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-12 lg:px-8 lg:py-16">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-mode-soft px-3.5 py-1.5 text-xs font-bold text-mode-ink">
              <Sparkles className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
              <span>3 steps · 30 days · Built for beginners</span>
            </div>

            <h1 className="mt-5">Don&apos;t skip your skin.</h1>
            <p className="mt-4 max-w-xl text-lg font-medium text-muted">
              Start simple. Stay consistent. Take a 2-minute check, get your
              3-step routine matched to Dry, Oily, or Normal skin, and track 30
              days without confusion.
            </p>

            {/* Skin-Type Preview Pills */}
            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                Preview 01 Face Wash in real 3D by skin type
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="Choose skin type for 3D hero preview"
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
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                        selected
                          ? "border-mode bg-cta-bg text-cta-ink"
                          : "border-line bg-elevated text-ink hover:border-mode"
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
                              backgroundColor: selected ? "#101828" : "#F7F5F0",
                            }}
                          />
                        ))}
                      </span>
                      <span>
                        {meta.label} · {meta.ringCount}R
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/find"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cta-bg px-7 py-3 text-sm font-semibold text-cta-ink shadow-sm transition-opacity hover:opacity-90"
              >
                <span>Check my skin</span>
                <ArrowRight className="h-4 w-4 text-mode" aria-hidden="true" />
              </Link>
              <a
                href="#grouped-systems"
                className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-elevated px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-mode"
              >
                Explore 3D skin groups
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <LazyProduct3DViewer
              productKey="facewash"
              skin={skin}
              mode="bottle"
              autoRotate={true}
              showViewToggle={true}
              className="h-[360px] w-full sm:h-[450px]"
            />
            <p className="mt-3 text-xs text-muted">
              Interactive 3D showcase: 01 Face Wash ({currentSkin.label} skin,{" "}
              {currentSkin.ringCount}{" "}
              {currentSkin.ringCount === 1 ? "ring" : "rings"},{" "}
              {currentSkin.tactileFinish}). Drag to orbit, pinch/scroll to zoom.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quick Skin Scan Cards: "What is your skin doing today?" */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="tabular-mono text-xs font-bold uppercase tracking-wider text-mode-ink">
              Step 01 · Instant Skin Scan
            </span>
            <h2 className="mt-1">What is your skin doing today?</h2>
            <p className="mt-2 text-muted">
              Tap the card closest to how your face feels right now to launch
              your 2-minute Skin Check.
            </p>
          </div>
          <Link
            href="/find"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-ink underline decoration-mode underline-offset-4"
          >
            <span>Start full 13-question check</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_SCAN_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={`/find?start=${card.id}`}
                className="card-surface group flex min-h-[148px] flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-mode"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/10"
                    style={{ backgroundColor: card.tint }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: card.accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[11px] font-bold text-ink">
                    {card.badge}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-ink group-hover:underline">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">{card.subtitle}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Grouped Skin-Type Systems + Live 3D Kit Plinth */}
      <section
        id="grouped-systems"
        className="scroll-mt-20 border-y border-line bg-subtle/40 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="tabular-mono text-xs font-bold uppercase tracking-wider text-mode-ink">
                Product Design Architecture
              </span>
              <h2 className="mt-1">
                All products grouped cleanly by skin type
              </h2>
              <p className="mt-2 text-muted">
                Compare Dry (1 ring), Oily (2 rings), and Normal (3 rings) side
                by side—in interactive 3D and grouped system shelves.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cta-bg px-5 text-sm font-semibold text-cta-ink"
            >
              <span>Open Shop &amp; Kit Builder</span>
              <ArrowRight className="h-4 w-4 text-mode" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <LazyGroupedKit3DStage skin={skin} onSkinChange={setSkin} />
          </div>

          <div className="mt-8">
            <SkinTypeGroupShowcase activeSkin={skin} compactMode={true} />
          </div>
        </div>
      </section>

      {/* 4. Morning / Night / Anytime Routine Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2>Morning. Night. Anytime.</h2>
            <p className="mt-2 text-muted">
              Switch theme mode in the header or tap any card below to preview
              its site atmosphere and exact step order.
            </p>
          </div>
          <Link
            href="/routine"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-ink underline decoration-mode underline-offset-4"
          >
            <span>Open routine builder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {(
            [
              {
                mode: "morning" as const,
                title: "Morning",
                icon: Sun,
                accent: "#FF7A30",
                steps: [
                  "1. 01 Face Wash",
                  "2. 04 Moisturizer",
                  "3. 03 Sunscreen (Essential)",
                ],
              },
              {
                mode: "night" as const,
                title: "Night",
                icon: Moon,
                accent: "#4C7DFF",
                steps: [
                  "1. 02 Cleanser (Remove SPF)",
                  "2. 05 Serum (Optional)",
                  "3. 04 Moisturizer",
                ],
              },
              {
                mode: "anytime" as const,
                title: "Anytime",
                icon: RefreshCw,
                accent: "#2EAD74",
                steps: [
                  "• 06 Lip Balm Pocket Pod",
                  "• 01 Face Wash (Post-gym/sweat)",
                ],
              },
            ] as const
          ).map((card) => {
            const Icon = card.icon;
            const active = timeMode === card.mode;
            return (
              <button
                key={card.mode}
                type="button"
                onClick={() => setTimeMode(card.mode)}
                className={`card-surface flex flex-col items-start p-6 text-left transition-all ${
                  active
                    ? "border-mode ring-2 ring-mode/25"
                    : "hover:border-mode"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2 text-base font-bold text-ink">
                    <Icon
                      className="h-5 w-5"
                      style={{ color: card.accent }}
                      aria-hidden="true"
                    />
                    <span>{card.title}</span>
                  </div>
                  {active && (
                    <span className="rounded-full bg-mode-soft px-2.5 py-0.5 text-[11px] font-bold text-mode-ink">
                      Active Mode
                    </span>
                  )}
                </div>
                <ol className="mt-4 space-y-2 text-sm text-muted">
                  {card.steps.map((s) => (
                    <li key={s} className="font-medium text-ink/90">
                      {s}
                    </li>
                  ))}
                </ol>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Three Core Bestsellers */}
      <section className="border-y border-line bg-subtle/40 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2>The 3 core bestsellers</h2>
              <p className="mt-2 text-muted">
                Shown for <strong className="text-ink">{currentSkin.label}</strong>{" "}
                skin — Cleanse, Moisturise, and Protect under ₹17/day.
              </p>
            </div>
            <Link
              href={`/products?skin=${skin}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
            >
              <span>See all 6 products (18 variants)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {bestsellers.map((product) => (
              <Link
                key={product.key}
                href={`/products/${product.key}?skin=${skin}`}
                className="card-surface group flex flex-col justify-between p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-mode"
              >
                <div>
                  <ProductPoster
                    productKey={product.key}
                    skin={skin}
                    allowFlip={true}
                    aspectClass="aspect-[4/5]"
                  />
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-muted">
                    <span className="tabular-mono">
                      {product.number} · {product.size}
                    </span>
                    <span className="tabular-mono font-bold text-ink">
                      ₹{product.mrpInr} ({formatPerDayInr(product.mrpInr)})
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold text-ink group-hover:underline">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{product.benefit}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <SymbolBadge mode={product.symbolMode} />
                  <RingIndicator skin={skin} size="sm" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Packaging Craft: Routine Slide Box + Pocket Pod + 60-Sec Unboxing */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Slide Box Interactive */}
          <div className="card-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="tabular-mono text-xs font-bold uppercase tracking-wider text-mode-ink">
                Packaging Innovation
              </span>
              <h2 className="mt-2">Routine Slide Box &amp; Tactile Rings</h2>
              <p className="mt-2 text-muted">
                A recyclable sleeve with a circular window showing your bottle
                color, raised shower-grip rings (1 Dry, 2 Oily, 3 Normal), and
                an A6 30-day mirror card inside.
              </p>

              <div className="mt-5 relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-subtle p-6">
                <motion.div
                  animate={{ x: boxOpen ? 82 : 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-56 rounded-2xl border border-navy/20 bg-white p-4 text-navy shadow-sm"
                >
                  <p className="tabular-mono text-[11px] font-bold uppercase text-navy/60">
                    Inside tray
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-navy">
                    3-Step Routine Card + A6 Mirror Tracker
                  </p>
                </motion.div>

                <div
                  className="absolute left-6 flex h-36 w-48 flex-col justify-between rounded-2xl border border-navy/20 p-4 text-white shadow-md transition-colors duration-300"
                  style={{ backgroundColor: currentSkin.accentColor }}
                >
                  <span className="font-heading text-xs font-bold uppercase">
                    UN&apos;SKIP Sleeve
                  </span>
                  <span className="tabular-mono text-xs font-bold">
                    {currentSkin.label} · {currentSkin.ringCount}{" "}
                    {currentSkin.ringCount === 1 ? "ring" : "rings"}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {UNBOXING_STEPS.map((u) => (
                  <div
                    key={u.step}
                    className="rounded-xl border border-line bg-subtle/50 p-2.5"
                  >
                    <span className="tabular-mono text-[11px] font-bold text-mode-ink">
                      {u.step}
                    </span>
                    <p className="font-heading text-xs font-bold text-ink">
                      {u.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">{u.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setBoxOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
              >
                {boxOpen ? "Close slide box" : "Open slide box"}
              </button>
              <Link
                href="/packaging"
                className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-elevated px-5 text-sm font-semibold text-ink hover:border-mode"
              >
                Inspect 3D packaging anatomy
              </Link>
            </div>
          </div>

          {/* Pocket Pod Keychain Spotlight */}
          <div className="card-surface flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-subtle px-3 py-1 text-xs font-bold text-ink">
                <KeyRound className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
                <span>06 Lip Balm Pocket Pod · 4 g</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold text-ink">
                Always clipped within reach.
              </h3>
              <p className="mt-2 text-sm text-muted">
                The only product with our detachable anodized carabiner clip—made
                to hook onto dorm keys or gym zippers.
              </p>
              <div className="mt-4">
                <ProductPoster
                  productKey="lipbalm"
                  skin={skin}
                  side="all"
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>

            <Link
              href="/products/lipbalm"
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
            >
              <span>Inspect Pocket Pod in 3D</span>
              <ArrowRight className="h-4 w-4 text-mode" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. 30-Day Challenge Hub Preview */}
      <section className="border-y border-line bg-subtle/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="card-surface flex flex-col justify-between gap-6 p-7 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mode-ink">
                <Clock className="h-4 w-4 text-mode" aria-hidden="true" />
                <span>30-Day Habit Loop</span>
              </div>
              <h2 className="mt-2">
                Mirror card meets digital AM/PM tracker
              </h2>
              <p className="mt-2 text-muted">
                Tick ☀️ Morning and 🌙 Night circles to unlock{" "}
                <strong className="text-ink">Starter (Day 7)</strong>,{" "}
                <strong className="text-ink">Regular (Day 15)</strong>, and{" "}
                <strong className="text-ink">Unskippable (Day 30)</strong>.
                Missed days never reset your card.
              </p>
            </div>
            <Link
              href="/challenge"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink"
            >
              <span>Open 30-day challenge hub</span>
              <ArrowRight className="h-4 w-4 text-mode" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Real Guys Wall + Beginner FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mode-ink">
              <ShieldCheck className="h-4 w-4 text-mode" aria-hidden="true" />
              <span>Real Guys Wall · Concept Student Ambassadors</span>
            </span>
            <h2 className="mt-2">Real routines. Zero fake before-and-afters.</h2>
            <p className="mt-2 text-muted">
              Honest student routines showing skin type, ring count, and streak
              length—no retouched photos, no unrealistic skin promises.
            </p>
          </div>
          <Link
            href="/learn"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-ink underline decoration-mode underline-offset-4"
          >
            <span>Read Myth vs. Fact guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REAL_GUYS_WALL.map((story) => (
            <article
              key={story.id}
              className="card-surface flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <RingIndicator skin={story.skin} size="sm" />
                  <span className="tabular-mono rounded-full bg-mode-soft px-2.5 py-0.5 text-[11px] font-bold text-mode-ink">
                    Day {story.routineDays}
                  </span>
                </div>
                <p className="mt-4 text-sm text-ink/90">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 border-t border-line pt-3">
                <p className="font-heading text-sm font-bold text-ink">
                  {story.name}
                </p>
                <p className="text-xs text-muted">
                  {story.campusTag} · {story.stepsUsed}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Beginner FAQ Accordion */}
        <div className="mt-14 max-w-3xl">
          <h2>Beginner questions answered</h2>
          <div className="mt-5 space-y-3">
            {BEGINNER_FAQS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id} className="card-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-heading text-base font-bold text-ink">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line px-5 py-4 text-sm text-muted">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Closing Band */}
      <section className="bg-navy py-14 text-ivory lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="tabular-mono text-xs font-bold uppercase tracking-wider text-morning">
              3 steps · 30 days · Starting from zero
            </p>
            <h2 className="mt-2 text-ivory">
              Skip the confusion. Not the care.
            </h2>
            <p className="mt-2 text-ivory/80">
              Take the 2-minute Skin Check and unlock your personalized Skin ID
              card.
            </p>
          </div>
          <Link
            href="/find"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-morning px-7 py-3 text-sm font-bold text-navy transition-opacity hover:opacity-90"
          >
            <span>Check my skin</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
