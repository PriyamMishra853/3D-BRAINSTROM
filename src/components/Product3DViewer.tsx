"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ProductKey, SkinKey } from "@/lib/assets";
import { PRODUCT_MAP, SKIN_META } from "@/data/products";
import { createBottleLabelTexture } from "@/lib/bottleLabelTexture";
import { useThemeMode } from "@/context/ThemeModeContext";
import { ProductPoster } from "@/components/ProductPoster";
import { Catalog3DBottle } from "@/components/Catalog3DBottle";

export type CameraPreset = "hero" | "front" | "back" | "side" | "rings";
export type ViewerMode = "bottle" | "box" | "collector";

interface Product3DViewerProps {
  productKey: ProductKey;
  skin: SkinKey;
  mode?: ViewerMode;
  autoRotate?: boolean;
  cameraPreset?: CameraPreset;
  exploded?: boolean;
  highlightRings?: boolean;
  showViewToggle?: boolean;
  animationAction?: "Open" | "Close" | null;
  onClipsDetected?: (clips: { hasOpen: boolean; hasClose: boolean }) => void;
  controlSignal?: { type: "left" | "right" | "zoomIn" | "reset"; seq: number } | null;
  className?: string;
}

function SlideBoxCAD({
  productKey,
  skin,
  exploded,
  isOpen,
  autoRotate,
  reducedMotion,
}: {
  productKey: ProductKey;
  skin: SkinKey;
  exploded: boolean;
  isOpen: boolean;
  autoRotate: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const drawerRef = useRef<THREE.Group>(null);
  const [cardTexture, setCardTexture] = useState<THREE.CanvasTexture | null>(
    null
  );

  useEffect(() => {
    const tex = createBottleLabelTexture(productKey, skin);
    setCardTexture(tex);
    return () => {
      tex.dispose();
    };
  }, [productKey, skin]);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    if (drawerRef.current) {
      drawerRef.current.position.x = THREE.MathUtils.lerp(
        drawerRef.current.position.x,
        exploded || isOpen ? 0.72 : 0,
        0.12
      );
    }
  });

  const color = SKIN_META[skin].accentColor;

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      {/* Recyclable Outer Sleeve */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.18, 2.02, 0.64]} />
        <meshStandardMaterial color="#F7F5F0" roughness={0.82} metalness={0.02} />
      </mesh>
      {/* Front Skin-Color Die-Cut Window */}
      <mesh position={[0, 0.18, 0.325]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.02, 32]} />
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.06} />
      </mesh>
      {/* Pull-Out Inner Drawer + Routine Card */}
      <group ref={drawerRef}>
        <mesh position={[0, 0, 0.01]} castShadow>
          <boxGeometry args={[1.08, 1.88, 0.56]} />
          <meshStandardMaterial color={color} roughness={0.55} metalness={0.04} />
        </mesh>
        {cardTexture && (
          <mesh position={[0.12, 0.16, 0.31]} castShadow>
            <boxGeometry args={[0.82, 1.32, 0.03]} />
            <meshStandardMaterial map={cardTexture} roughness={0.6} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function SceneCameraController({
  cameraPreset,
  controlSignal,
}: {
  cameraPreset: CameraPreset;
  controlSignal?: { type: "left" | "right" | "zoomIn" | "reset"; seq: number } | null;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const cam = ctrl.object;
    if (cameraPreset === "hero") {
      cam.position.set(1.35, 0.55, 2.85);
      ctrl.target.set(0, 0, 0);
    } else if (cameraPreset === "front") {
      cam.position.set(0, 0.2, 3.15);
      ctrl.target.set(0, 0, 0);
    } else if (cameraPreset === "back") {
      cam.position.set(0, 0.2, -3.15);
      ctrl.target.set(0, 0, 0);
    } else if (cameraPreset === "side") {
      cam.position.set(3.15, 0.2, 0);
      ctrl.target.set(0, 0, 0);
    } else if (cameraPreset === "rings") {
      cam.position.set(0.7, -0.25, 2.15);
      ctrl.target.set(0, -0.32, 0);
    }
    ctrl.update();
  }, [cameraPreset]);

  useEffect(() => {
    if (!controlSignal || !controlsRef.current) return;
    const ctrl = controlsRef.current;
    const cam = ctrl.object;
    const offset = cam.position.clone().sub(ctrl.target);

    if (controlSignal.type === "left") {
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 6);
      cam.position.copy(ctrl.target).add(offset);
    } else if (controlSignal.type === "right") {
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 6);
      cam.position.copy(ctrl.target).add(offset);
    } else if (controlSignal.type === "zoomIn") {
      offset.multiplyScalar(0.82);
      if (offset.length() >= 1.55) {
        cam.position.copy(ctrl.target).add(offset);
      }
    } else if (controlSignal.type === "reset") {
      cam.position.set(1.35, 0.55, 2.85);
      ctrl.target.set(0, 0, 0);
    }
    ctrl.update();
  }, [controlSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={1.55}
      maxDistance={6.0}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 1.72}
    />
  );
}

export function Product3DViewer({
  productKey,
  skin,
  mode = "bottle",
  autoRotate = true,
  cameraPreset = "hero",
  exploded = false,
  highlightRings = false,
  showViewToggle = false,
  animationAction = null,
  onClipsDetected,
  controlSignal = null,
  className = "",
}: Product3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { timeMode } = useThemeMode();
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [surfaceView, setSurfaceView] = useState<"3d" | "front" | "back">(
    "3d"
  );

  const product = PRODUCT_MAP[productKey];
  const skinMeta = SKIN_META[skin];
  const isNight = timeMode === "night";
  const stageBg = isNight
    ? "#0D1524"
    : timeMode === "anytime"
      ? "#EDF5F0"
      : "#F2EDE4";

  useEffect(() => {
    onClipsDetected?.({ hasOpen: true, hasClose: true });
  }, [onClipsDetected]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglError(true);
    } catch {
      setWebglError(true);
    }
  }, []);

  const isOpen = animationAction === "Open";

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-3xl border border-line ${className}`}
      style={{
        touchAction: "pan-y",
        backgroundColor: stageBg,
      }}
      aria-label={`Interactive 3D glass bottle showcase of ${product.number} ${product.name}, ${skinMeta.label} skin`}
    >
      {showViewToggle && (
        <div
          className="absolute right-3 top-3 z-20 inline-flex rounded-full border border-line bg-elevated/95 p-1 shadow-xs backdrop-blur-xs"
          role="group"
          aria-label="Toggle 3D model, front photo, or back photo"
        >
          {(
            [
              { id: "3d", label: "3D Model" },
              { id: "front", label: "Front Photo" },
              { id: "back", label: "Back Label" },
            ] as const
          ).map((viewOpt) => (
            <button
              key={viewOpt.id}
              type="button"
              onClick={() => setSurfaceView(viewOpt.id)}
              className={`min-h-[32px] rounded-full px-3 text-[11px] font-bold transition-colors ${
                surfaceView === viewOpt.id
                  ? "bg-cta-bg text-cta-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {viewOpt.label}
            </button>
          ))}
        </div>
      )}

      {surfaceView !== "3d" || webglError ? (
        <div className="flex h-full w-full items-center justify-center p-4">
          <ProductPoster
            productKey={productKey}
            skin={skin}
            side={surfaceView === "back" ? "back" : "front"}
            className="h-full w-full max-w-[340px]"
            aspectClass="aspect-[4/5]"
          />
        </div>
      ) : !inView ? (
        <div className="flex h-full w-full items-center justify-center p-4">
          <ProductPoster
            productKey={productKey}
            skin={skin}
            side="front"
            className="h-full w-full max-w-[340px]"
            aspectClass="aspect-[4/5]"
          />
        </div>
      ) : (
        <div className="relative h-full w-full">
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [1.35, 0.55, 2.85], fov: 36 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <color attach="background" args={[stageBg]} />
            <ambientLight intensity={isNight ? 0.55 : 0.85} />
            <directionalLight
              position={[3.5, 5, 4]}
              intensity={isNight ? 1.35 : 1.45}
              color="#FFF9F0"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight
              position={[-3.5, 2.5, 2.5]}
              intensity={0.65}
              color="#EBF3FF"
            />
            <directionalLight
              position={[0.5, 3, -4]}
              intensity={isNight ? 1.7 : 1.1}
              color={isNight ? "#6A93FF" : "#FFFFFF"}
            />

            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={1.8}
                position={[0, 5, 0]}
                scale={[8, 4, 1]}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.4}
                position={[4, 2, 3]}
                scale={[3, 6, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.1}
                position={[-4, 2, 2]}
                scale={[3, 6, 1]}
                color="#EBF3FF"
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={isNight ? 2.1 : 1.4}
                position={[0, 2, -5]}
                scale={[6, 3, 1]}
                color={isNight ? "#4C7DFF" : "#FFFFFF"}
                target={[0, 0, 0]}
              />
            </Environment>

            <Suspense fallback={null}>
              {mode === "box" ? (
                <SlideBoxCAD
                  productKey={productKey}
                  skin={skin}
                  exploded={exploded}
                  isOpen={isOpen}
                  autoRotate={autoRotate}
                  reducedMotion={reducedMotion}
                />
              ) : (
                <Catalog3DBottle
                  productKey={productKey}
                  skin={skin}
                  exploded={exploded}
                  highlightRings={highlightRings}
                  isOpen={isOpen}
                  autoRotate={autoRotate}
                  reducedMotion={reducedMotion}
                />
              )}

              <ContactShadows
                position={[0, -0.78, 0]}
                opacity={isNight ? 0.5 : 0.28}
                scale={5}
                blur={2.2}
                far={2.6}
                color="#090F1A"
              />
            </Suspense>

            <SceneCameraController
              cameraPreset={cameraPreset}
              controlSignal={controlSignal}
            />
          </Canvas>

          {/* Subtle HUD badge */}
          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-line bg-elevated/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-xs">
              {mode === "box"
                ? `Routine Slide Box · ${skinMeta.label}`
                : `Photo-Matched 3D Bottle · ${product.number} ${product.name}`}
            </span>
          </div>

          {exploded && (
            <div className="pointer-events-none absolute left-3 top-3 flex max-w-[75%] flex-wrap gap-1.5">
              {[
                skinMeta.tactileFinish,
                product.capType,
                product.dimensionsMm,
              ].map((tag) => (
                <span
                  key={tag}
                  className="tabular-mono rounded-full border border-mode/40 bg-elevated/95 px-2.5 py-0.5 text-[10px] font-bold text-ink shadow-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
