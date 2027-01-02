"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { Layers, Plus, Sparkles } from "lucide-react";
import type { ProductKey, SkinKey } from "@/lib/assets";
import {
  ALL_SKINS,
  KIT_BUNDLES,
  PRODUCT_MAP,
  SKIN_META,
  formatPerDayInr,
} from "@/data/products";
import { useThemeMode } from "@/context/ThemeModeContext";
import { useCart } from "@/context/CartContext";
import { RingIndicator } from "@/components/RingIndicator";
import { SymbolBadge } from "@/components/SymbolBadge";
import { ProductPoster } from "@/components/ProductPoster";
import { Catalog3DBottle } from "@/components/Catalog3DBottle";

type StageArrangement = "3-step" | "all-6";

interface GroupedKit3DStageProps {
  skin: SkinKey;
  onSkinChange: (skin: SkinKey) => void;
  className?: string;
}

const THREE_STEP_POSITIONS: Array<{
  key: ProductKey;
  pos: [number, number, number];
}> = [
  { key: "facewash", pos: [-1.1, -0.02, 0.08] },
  { key: "moisturizer", pos: [0, -0.02, 0] },
  { key: "sunscreen", pos: [1.1, -0.02, 0.08] },
];

const ALL_SIX_POSITIONS: Array<{
  key: ProductKey;
  pos: [number, number, number];
}> = [
  { key: "cleanser", pos: [-1.15, 0.1, -0.45] },
  { key: "facewash", pos: [0, 0.1, -0.5] },
  { key: "moisturizer", pos: [1.15, 0.1, -0.45] },
  { key: "sunscreen", pos: [-1.05, -0.04, 0.4] },
  { key: "serum", pos: [0, -0.04, 0.45] },
  { key: "lipbalm", pos: [1.05, -0.04, 0.4] },
];

export function GroupedKit3DStage({
  skin,
  onSkinChange,
  className = "",
}: GroupedKit3DStageProps) {
  const { timeMode } = useThemeMode();
  const { addKit, addItem } = useCart();

  const [arrangement, setArrangement] = useState<StageArrangement>("3-step");
  const [selectedKey, setSelectedKey] = useState<ProductKey>("facewash");
  const [exploded, setExploded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  const skinMeta = SKIN_META[skin];
  const selectedProduct = PRODUCT_MAP[selectedKey];
  const isNight = timeMode === "night";
  const stageBg = isNight
    ? "#0D1524"
    : timeMode === "anytime"
      ? "#EDF5F0"
      : "#F2EDE4";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl2") && !c.getContext("webgl")) {
        setWebglOk(false);
      }
    } catch {
      setWebglOk(false);
    }
  }, []);

  const starterBundle = KIT_BUNDLES["starter-3-step"];
  const slots =
    arrangement === "3-step" ? THREE_STEP_POSITIONS : ALL_SIX_POSITIONS;

  return (
    <div className={`card-surface overflow-hidden p-4 sm:p-6 ${className}`}>
      {/* Top Bar */}
      <div className="flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-mode-soft px-3 py-1 text-xs font-bold text-mode-ink">
              Grouped Skin-Type 3D Showcase
            </span>
            <RingIndicator skin={skin} size="sm" />
          </div>
          <h3 className="mt-2 text-xl font-bold text-ink sm:text-2xl">
            {skinMeta.systemHeadline} — Glass Bottles Grouped in 3D
          </h3>
          <p className="mt-1 text-sm text-muted">{skinMeta.systemThesis}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="radiogroup"
            aria-label="Choose skin-type group in 3D"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-line bg-subtle p-1"
          >
            {ALL_SKINS.map((s) => {
              const meta = SKIN_META[s];
              const active = skin === s;
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSkinChange(s)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors ${
                    active
                      ? "bg-cta-bg text-cta-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: meta.accentColor }}
                    aria-hidden="true"
                  />
                  <span>
                    {meta.label} ({meta.ringCount}R)
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Arrangement Sub-Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-line bg-subtle p-1"
          role="group"
          aria-label="3D Plinth arrangement"
        >
          {(
            [
              { id: "3-step", label: "3-Step Core Kit", icon: Sparkles },
              { id: "all-6", label: "All 6 Bottles", icon: Layers },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = arrangement === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setArrangement(tab.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-elevated text-ink shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setExploded((v) => !v)}
          className={`min-h-[38px] rounded-full border px-4 text-xs font-bold transition-colors ${
            exploded
              ? "border-mode bg-mode-soft text-mode-ink"
              : "border-line bg-elevated text-ink hover:border-mode"
          }`}
        >
          {exploded ? "Reassemble Caps" : "Explode Caps & Labels"}
        </button>
      </div>

      {/* Main 3D Plinth */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div
          className="relative h-[46vh] max-h-[430px] overflow-hidden rounded-2xl border border-line lg:col-span-8 lg:h-[430px] lg:max-h-none"
          style={{ touchAction: "pan-y", backgroundColor: stageBg }}
        >
          {webglOk ? (
            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{ position: [0, 1.15, 4.15], fov: 36 }}
              gl={{ antialias: true, powerPreference: "high-performance" }}
            >
              <color attach="background" args={[stageBg]} />
              <ambientLight intensity={isNight ? 0.55 : 0.85} />
              <directionalLight
                position={[4, 6, 4]}
                intensity={1.45}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
              />
              <directionalLight
                position={[-4, 3, 2]}
                intensity={0.65}
                color="#EBF3FF"
              />
              <directionalLight
                position={[0, 3, -5]}
                intensity={isNight ? 1.65 : 1.0}
                color={isNight ? "#6A93FF" : "#FFFFFF"}
              />

              <Environment resolution={256}>
                <Lightformer
                  form="rect"
                  intensity={1.8}
                  position={[0, 5, 0]}
                  scale={[9, 4, 1]}
                  rotation={[Math.PI / 2, 0, 0]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.3}
                  position={[4, 2, 3]}
                  scale={[4, 5, 1]}
                  target={[0, 0, 0]}
                />
              </Environment>

              <Suspense fallback={null}>
                {/* Studio Podium */}
                <mesh position={[0, -0.78, 0]} receiveShadow>
                  <boxGeometry
                    args={[
                      arrangement === "3-step" ? 3.55 : 3.85,
                      0.16,
                      arrangement === "3-step" ? 1.15 : 1.65,
                    ]}
                  />
                  <meshStandardMaterial
                    color={isNight ? "#1D2B44" : "#E6DFD3"}
                    roughness={0.72}
                  />
                </mesh>
                <mesh position={[0, -0.71, 0]}>
                  <boxGeometry
                    args={[
                      arrangement === "3-step" ? 3.59 : 3.89,
                      0.03,
                      arrangement === "3-step" ? 1.18 : 1.68,
                    ]}
                  />
                  <meshStandardMaterial
                    color={skinMeta.accentColor}
                    roughness={0.35}
                  />
                </mesh>

                {slots.map((item) => {
                  const isSelected = selectedKey === item.key;
                  return (
                    <group
                      key={`${item.key}-${skin}`}
                      position={[
                        item.pos[0],
                        item.pos[1] + (isSelected ? 0.12 : 0),
                        item.pos[2],
                      ]}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedKey(item.key);
                      }}
                      onPointerOver={(e) => {
                        e.stopPropagation();
                        document.body.style.cursor = "pointer";
                      }}
                      onPointerOut={() => {
                        document.body.style.cursor = "auto";
                      }}
                    >
                      <Catalog3DBottle
                        productKey={item.key}
                        skin={skin}
                        exploded={exploded}
                        highlightRings={isSelected}
                        scaleMultiplier={arrangement === "3-step" ? 0.85 : 0.72}
                        autoRotate={false}
                      />
                      {isSelected && (
                        <mesh
                          position={[0, -0.62, 0]}
                          rotation={[-Math.PI / 2, 0, 0]}
                        >
                          <ringGeometry args={[0.38, 0.44, 32]} />
                          <meshStandardMaterial
                            color={skinMeta.accentColor}
                            emissive={skinMeta.accentColor}
                            emissiveIntensity={0.45}
                          />
                        </mesh>
                      )}
                    </group>
                  );
                })}

                <ContactShadows
                  position={[0, -0.87, 0]}
                  opacity={isNight ? 0.5 : 0.28}
                  scale={7}
                  blur={2.4}
                  far={3}
                  color="#090F1A"
                />
              </Suspense>

              <OrbitControls
                enablePan={false}
                autoRotate={!reducedMotion && arrangement === "3-step"}
                autoRotateSpeed={0.45}
                minDistance={2.4}
                maxDistance={6.6}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2.02}
              />
            </Canvas>
          ) : (
            <div className="grid h-full grid-cols-3 gap-3 p-4">
              {(["facewash", "moisturizer", "sunscreen"] as ProductKey[]).map(
                (k) => (
                  <ProductPoster
                    key={k}
                    productKey={k}
                    skin={skin}
                    aspectClass="aspect-[4/5]"
                  />
                )
              )}
            </div>
          )}

          <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-line bg-elevated/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-xs">
            Click any bottle · Drag to orbit · {skinMeta.tactileFinish}
          </div>
        </div>

        {/* Right HUD */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-subtle/60 p-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Focused Bottle
              </span>
              <SymbolBadge
                mode={selectedProduct.symbolMode}
                stepNumber={selectedProduct.number}
              />
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="w-20 shrink-0">
                <ProductPoster
                  productKey={selectedKey}
                  skin={skin}
                  aspectClass="aspect-[4/5]"
                  compact
                />
              </div>
              <div>
                <h4 className="font-heading text-lg font-bold text-ink">
                  {selectedProduct.name}
                </h4>
                <p className="text-xs font-semibold text-muted">
                  {selectedProduct.variants[skin].texture}
                </p>
                <p className="tabular-mono mt-1 text-sm font-bold text-ink">
                  ₹{selectedProduct.mrpInr} ·{" "}
                  <span className="text-xs font-normal text-muted">
                    {formatPerDayInr(selectedProduct.mrpInr)}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                [
                  "facewash",
                  "cleanser",
                  "sunscreen",
                  "moisturizer",
                  "serum",
                  "lipbalm",
                ] as ProductKey[]
              ).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedKey(k)}
                  className={`min-h-[34px] rounded-full border px-2.5 text-[11px] font-bold transition-colors ${
                    selectedKey === k
                      ? "border-mode bg-cta-bg text-cta-ink"
                      : "border-line bg-elevated text-ink hover:border-mode"
                  }`}
                >
                  {PRODUCT_MAP[k].number} {PRODUCT_MAP[k].name.split(" ")[0]}
                </button>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/products/${selectedKey}?skin=${skin}`}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-full border border-line bg-elevated px-3 text-xs font-semibold text-ink hover:border-mode"
              >
                Inspect in 3D
              </Link>
              <button
                type="button"
                onClick={() => addItem(selectedKey, skin, 1)}
                className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-line bg-elevated px-3.5 text-xs font-semibold text-ink hover:border-mode"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-elevated p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-mode-ink">
                {skinMeta.label} 3-Step Kit
              </span>
              <span className="tabular-mono text-sm font-bold text-ink">
                ₹{starterBundle.bundlePriceInr}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              01 Face Wash + 04 Moisturizer + 03 Sunscreen (
              {formatPerDayInr(starterBundle.bundlePriceInr, 45)})
            </p>
            <button
              type="button"
              onClick={() =>
                addKit(
                  starterBundle.includedKeys.map((productKey) => ({
                    productKey,
                    skin,
                  }))
                )
              }
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-cta-bg px-4 text-sm font-semibold text-cta-ink transition-opacity hover:opacity-90"
            >
              Add {skinMeta.label} 3-Step Kit to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
