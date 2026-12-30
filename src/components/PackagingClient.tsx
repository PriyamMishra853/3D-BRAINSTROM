"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { KeyRound } from "lucide-react";
import { ALL_SKINS, PRODUCT_MAP, SKIN_META } from "@/data/products";
import { useSkinType } from "@/context/SkinTypeContext";
import { RingIndicator } from "@/components/RingIndicator";
import { LazyProduct3DViewer } from "@/components/LazyProduct3DViewer";

export function PackagingClient() {
  const { skin, setSkin } = useSkinType();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentSkin = SKIN_META[skin];
  const facewashVariant = PRODUCT_MAP.facewash.variants[skin];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1>Packaging system</h1>
        <p className="mt-3 text-navy/80">
          Designed so you can tell products and skin types apart by touch,
          read ingredients at a glance, and keep lip balm clipped within reach.
        </p>
      </div>

      {/* Routine Slide Box */}
      <section className="card-surface mt-10 bg-ivory p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-navy/60">
              Carton concept
            </span>
            <h2 className="mt-1">Routine Slide Box</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ALL_SKINS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSkin(s)}
                className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold ${
                  skin === s
                    ? "border-navy bg-navy text-ivory"
                    : "border-navy/20 bg-ivory text-navy"
                }`}
              >
                {SKIN_META[s].label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="min-h-[44px] rounded-full bg-navy px-5 text-sm font-semibold text-ivory"
            >
              {drawerOpen ? "Close drawer" : "Open drawer"}
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <LazyProduct3DViewer
              productKey="facewash"
              skin={skin}
              mode="box"
              autoRotate={false}
              animationAction={drawerOpen ? "Open" : "Close"}
              exploded={drawerOpen}
              className="h-[340px] w-full"
            />
            <p className="mt-2 text-xs text-navy/65">
              3D Routine Slide Box ({currentSkin.label}). Click &ldquo;Open
              drawer&rdquo; to slide out the inner tray.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {/* Ingredient panel */}
            <div className="rounded-2xl border-2 border-navy bg-ivory p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
                Sleeve back · Ingredients panel
              </p>
              <p className="mt-2 text-sm font-semibold text-navy">
                01 Face Wash ({currentSkin.label}):{" "}
                {facewashVariant.keyIngredients.join(", ")}
              </p>
              <p className="mt-1 text-xs text-navy/70">
                Full ingredient list: [From formulator]
              </p>
            </div>

            {/* Routine card & Tracker card */}
            <motion.div
              animate={{ y: drawerOpen ? 0 : 4 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-navy/15 bg-ivory-deep/60 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
                Inside drawer · Routine & Tracker card
              </p>
              <p className="mt-2 text-sm font-semibold text-navy">
                MORNING: Cleanse &gt; Moisturize &gt; Sunscreen
              </p>
              <p className="mt-1 text-sm font-semibold text-navy">
                NIGHT: Cleanse &gt; Serum (optional) &gt; Moisturize
              </p>
              <p className="mt-2 text-xs text-navy/80">
                30 checkboxes with: DAY 7 Keep Going! · DAY 15 You&apos;re on
                Track! · DAY 30 Habit Achieved!
              </p>
            </motion.div>

            <p className="text-xs font-semibold text-navy/65">
              Paperboard recyclability and refill claims: proposed, to be
              tested.
            </p>
          </div>
        </div>
      </section>

      {/* Tactile Ring System */}
      <section className="mt-12">
        <h2>Tactile ring system</h2>
        <p className="mt-2 text-navy/80">
          Raised rings around the lower bottle body match the surface finish
          and label word—so you never rely on color alone.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              skin: "dry" as const,
              finish: "Soft matte + shallow waves",
            },
            {
              skin: "oily" as const,
              finish: "Satin + vertical grip ridges",
            },
            {
              skin: "normal" as const,
              finish: "Smooth eggshell",
            },
          ].map((item) => {
            const meta = SKIN_META[item.skin];
            return (
              <div
                key={item.skin}
                className="card-surface bg-ivory p-6"
                style={{ borderColor: meta.borderTint }}
              >
                <div
                  className="flex h-28 items-center justify-center rounded-2xl border border-navy/10"
                  style={{ backgroundColor: meta.tintBg }}
                >
                  <div
                    className="flex h-20 w-24 flex-col items-center justify-end gap-1.5 rounded-xl border border-navy/15 p-3"
                    style={{ backgroundColor: meta.accentColor }}
                    aria-hidden="true"
                  >
                    {Array.from({ length: meta.ringCount }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1.5 w-full rounded-full bg-ivory/90"
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <RingIndicator skin={item.skin} size="md" />
                  <p className="mt-3 text-sm font-semibold text-navy">
                    {item.finish}
                  </p>
                  <p className="mt-1 text-sm text-navy/75">{meta.summary}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pocket Pod */}
      <section className="card-surface mt-12 bg-ivory p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/65">
              <KeyRound className="h-4 w-4 text-navy" aria-hidden="true" />
              <span>06 Lip Balm Pocket Pod</span>
            </div>
            <h2 className="mt-2">Twist-up, locking cap, keychain clip</h2>
            <p className="mt-3 text-navy/80">
              Compact 4 g capsule with a twist-up base, locking over-cap, and
              proposed refill cartridge. The metal split ring, short navy strap,
              and detachable keychain clip appear on the Lip Balm Pocket Pod
              only—never on the other five bottles.
            </p>
            <p className="mt-2 text-xs font-semibold text-navy/65">
              Refill cartridge &amp; recyclability: proposed, to be tested.
            </p>
          </div>

          <Link
            href="/products/lipbalm"
            className="inline-flex min-h-[44px] items-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory"
          >
            View Pocket Pod in 3D
          </Link>
        </div>
      </section>
    </div>
  );
}
