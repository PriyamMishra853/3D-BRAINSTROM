"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { getAssetPaths, type ProductKey, type SkinKey } from "@/lib/assets";
import { PRODUCT_MAP, SKIN_META } from "@/data/products";
import { ProductPoster } from "@/components/ProductPoster";

export type CameraPreset = "front" | "back" | "side";
export type ViewerMode = "bottle" | "box";

interface Product3DViewerProps {
  productKey: ProductKey;
  skin: SkinKey;
  mode?: ViewerMode;
  autoRotate?: boolean;
  cameraPreset?: CameraPreset;
  exploded?: boolean;
  animationAction?: "Open" | "Close" | null;
  onClipsDetected?: (clips: { hasOpen: boolean; hasClose: boolean }) => void;
  controlSignal?: { type: "left" | "right" | "zoomIn" | "reset"; seq: number } | null;
  className?: string;
}

function ProceduralProductFallback({
  productKey,
  skin,
  mode,
  exploded,
  animationAction,
  autoRotate,
  reducedMotion,
}: {
  productKey: ProductKey;
  skin: SkinKey;
  mode: ViewerMode;
  exploded: boolean;
  animationAction: "Open" | "Close" | null;
  autoRotate: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Mesh>(null);
  const skinMeta = SKIN_META[skin];
  const color = skinMeta.accentColor;

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.35;
    }
    if (capRef.current) {
      const targetY =
        exploded || animationAction === "Open"
          ? productKey === "lipbalm"
            ? 0.95
            : 1.35
          : productKey === "lipbalm"
            ? 0.55
            : 0.92;
      capRef.current.position.y = THREE.MathUtils.lerp(
        capRef.current.position.y,
        targetY,
        0.1
      );
    }
  });

  if (mode === "box") {
    return (
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Outer sleeve */}
        <mesh position={[0, 0.05, 0]} castShadow>
          <boxGeometry args={[1.15, 2.05, 0.72]} />
          <meshStandardMaterial color="#F7F1E7" roughness={0.78} metalness={0.02} />
        </mesh>
        {/* Inner drawer */}
        <mesh
          position={[0, exploded || animationAction === "Open" ? 0.55 : 0.05, 0.02]}
          castShadow
        >
          <boxGeometry args={[1.04, 1.92, 0.64]} />
          <meshStandardMaterial color={color} roughness={0.62} metalness={0.04} />
        </mesh>
      </group>
    );
  }

  const isWideOval = productKey === "facewash" || productKey === "sunscreen";
  const isSmall = productKey === "lipbalm";
  const bodyScale: [number, number, number] = isSmall
    ? [0.42, 0.88, 0.42]
    : isWideOval
      ? [0.76, 1.55, 0.46]
      : [0.58, 1.6, 0.58];

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main body */}
      <mesh position={[0, 0, 0]} scale={bodyScale} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 1, 36]} />
        <meshStandardMaterial color={color} roughness={0.48} metalness={0.04} />
      </mesh>

      {/* Ivory label panel */}
      <mesh
        position={[0, 0.02, isWideOval ? 0.34 : 0.43]}
        scale={[bodyScale[0] * 0.9, bodyScale[1] * 0.65, 0.02]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#F7F1E7" roughness={0.65} metalness={0.02} />
      </mesh>

      {/* Tactile rings */}
      {Array.from({ length: skinMeta.ringCount }).map((_, idx) => (
        <mesh
          key={idx}
          position={[0, -0.52 + idx * 0.09, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[bodyScale[0] * 0.74, bodyScale[2] * 0.74, 1]}
        >
          <torusGeometry args={[1, 0.03, 12, 36]} />
          <meshStandardMaterial color={color} roughness={0.42} metalness={0.05} />
        </mesh>
      ))}

      {/* Navy cap */}
      <mesh
        ref={capRef}
        position={[0, isSmall ? 0.55 : 0.92, 0]}
        scale={[bodyScale[0] * 0.72, isSmall ? 0.32 : 0.38, bodyScale[2] * 0.72]}
        castShadow
      >
        <cylinderGeometry args={[0.75, 0.75, 1, 32]} />
        <meshStandardMaterial color="#14243B" roughness={0.38} metalness={0.08} />
      </mesh>
    </group>
  );
}

function LoadedGLBModel({
  url,
  autoRotate,
  reducedMotion,
  exploded,
  animationAction,
  onClipsDetected,
  onMissing,
}: {
  url: string;
  autoRotate: boolean;
  reducedMotion: boolean;
  exploded: boolean;
  animationAction: "Open" | "Close" | null;
  onClipsDetected?: (clips: { hasOpen: boolean; hasClose: boolean }) => void;
  onMissing: () => void;
}) {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const clipsRef = useRef<THREE.AnimationClip[]>([]);
  const basePositionsRef = useRef<Map<THREE.Object3D, THREE.Vector3>>(new Map());
  const wrapperRef = useRef<THREE.Group>(null);

  useEffect(() => {
    let active = true;
    const loader = new GLTFLoader();
    let loadedRoot: THREE.Group | null = null;

    loader.load(
      url,
      (gltf) => {
        if (!active) return;
        loadedRoot = gltf.scene;
        const baseMap = new Map<THREE.Object3D, THREE.Vector3>();
        gltf.scene.traverse((obj) => {
          baseMap.set(obj, obj.position.clone());
        });
        basePositionsRef.current = baseMap;

        clipsRef.current = gltf.animations || [];
        const hasOpen = clipsRef.current.some((c) => c.name === "Open");
        const hasClose = clipsRef.current.some((c) => c.name === "Close");
        onClipsDetected?.({ hasOpen, hasClose });

        if (clipsRef.current.length > 0) {
          mixerRef.current = new THREE.AnimationMixer(gltf.scene);
        }
        setScene(gltf.scene);
      },
      undefined,
      () => {
        if (!active) return;
        onClipsDetected?.({ hasOpen: false, hasClose: false });
        onMissing();
      }
    );

    return () => {
      active = false;
      mixerRef.current?.stopAllAction();
      mixerRef.current = null;
      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material)
              ? obj.material
              : [obj.material];
            mats.forEach((m) => {
              if (!m) return;
              Object.values(m).forEach((val) => {
                if (val instanceof THREE.Texture) val.dispose();
              });
              m.dispose();
            });
          }
        });
      }
    };
  }, [url, onClipsDetected, onMissing]);

  useEffect(() => {
    if (!animationAction || !mixerRef.current) return;
    const clip = clipsRef.current.find((c) => c.name === animationAction);
    if (!clip) return;
    mixerRef.current.stopAllAction();
    const action = mixerRef.current.clipAction(clip);
    action.setLoop(THREE.LoopOnce, 1);
    action.clampWhenFinished = true;
    action.reset().play();
  }, [animationAction]);

  useFrame((_, delta) => {
    mixerRef.current?.update(delta);
    if (wrapperRef.current && autoRotate && !reducedMotion) {
      wrapperRef.current.rotation.y += delta * 0.35;
    }
    if (scene) {
      let idx = 0;
      scene.traverse((obj) => {
        const base = basePositionsRef.current.get(obj);
        if (!base) return;
        if (obj !== scene && obj.children.length === 0) {
          const offset = exploded ? (idx % 2 === 0 ? 0.18 : -0.12) : 0;
          obj.position.y = THREE.MathUtils.lerp(
            obj.position.y,
            base.y + offset,
            0.12
          );
          idx += 1;
        }
      });
    }
  });

  if (!scene) return null;
  return (
    <group ref={wrapperRef}>
      <primitive object={scene} />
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
    if (cameraPreset === "front") cam.position.set(0, 0.25, 3.6);
    if (cameraPreset === "back") cam.position.set(0, 0.25, -3.6);
    if (cameraPreset === "side") cam.position.set(3.6, 0.25, 0);
    ctrl.target.set(0, 0, 0);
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
      if (offset.length() >= 1.8) {
        cam.position.copy(ctrl.target).add(offset);
      }
    } else if (controlSignal.type === "reset") {
      cam.position.set(0, 0.25, 3.6);
      ctrl.target.set(0, 0, 0);
    }
    ctrl.update();
  }, [controlSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={1.8}
      maxDistance={6}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI / 1.75}
    />
  );
}

export function Product3DViewer({
  productKey,
  skin,
  mode = "bottle",
  autoRotate = true,
  cameraPreset = "front",
  exploded = false,
  animationAction = null,
  onClipsDetected,
  controlSignal = null,
  className = "",
}: Product3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [modelMissing, setModelMissing] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const assets = useMemo(
    () => getAssetPaths(productKey, skin),
    [productKey, skin]
  );
  const modelUrl = mode === "box" ? assets.cartonModel : assets.bottleModel;
  const product = PRODUCT_MAP[productKey];
  const skinMeta = SKIN_META[skin];

  useEffect(() => {
    setModelMissing(false);
  }, [modelUrl]);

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
      { rootMargin: "150px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglError(true);
    } catch {
      setWebglError(true);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border border-navy/12 bg-ivory ${className}`}
      style={{ touchAction: "pan-y" }}
      aria-label={`Interactive 3D view of ${product.number} ${product.name}, ${skinMeta.label} skin`}
    >
      {webglError ? (
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <ProductPoster productKey={productKey} skin={skin} />
          <ProductPoster productKey={productKey} skin={skin} />
        </div>
      ) : !inView ? (
        <ProductPoster productKey={productKey} skin={skin} className="h-full w-full" />
      ) : (
        <div className="relative h-full w-full">
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 0.25, 3.6], fov: 38 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <color attach="background" args={["#F7F1E7"]} />
            <ambientLight intensity={0.85} />
            <directionalLight
              position={[3.5, 5, 4]}
              intensity={1.15}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-3, 2, -2]} intensity={0.4} />

            <Suspense fallback={null}>
              {!modelMissing ? (
                <LoadedGLBModel
                  url={modelUrl}
                  autoRotate={autoRotate}
                  reducedMotion={reducedMotion}
                  exploded={exploded}
                  animationAction={animationAction}
                  onClipsDetected={onClipsDetected}
                  onMissing={() => setModelMissing(true)}
                />
              ) : (
                <ProceduralProductFallback
                  productKey={productKey}
                  skin={skin}
                  mode={mode}
                  exploded={exploded}
                  animationAction={animationAction}
                  autoRotate={autoRotate}
                  reducedMotion={reducedMotion}
                />
              )}
              <ContactShadows
                position={[0, -1.02, 0]}
                opacity={0.28}
                scale={5}
                blur={2.2}
                far={2.5}
                color="#14243B"
              />
            </Suspense>

            <SceneCameraController
              cameraPreset={cameraPreset}
              controlSignal={controlSignal}
            />
          </Canvas>

          {modelMissing && (
            <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-navy/15 bg-ivory px-3 py-1 text-[11px] font-semibold text-navy/75">
              Concept 3D preview · add {modelUrl}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
