"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getAssetPaths, type ProductKey, type SkinKey } from "@/lib/assets";
import { SKIN_META } from "@/data/products";

interface Catalog3DBottleProps {
  productKey: ProductKey;
  skin: SkinKey;
  exploded?: boolean;
  highlightRings?: boolean;
  isOpen?: boolean;
  autoRotate?: boolean;
  reducedMotion?: boolean;
  scaleMultiplier?: number;
}

function useLabelTextures(frontUrl: string, backUrl: string) {
  const [textures, setTextures] = useState<{
    front: THREE.Texture | null;
    back: THREE.Texture | null;
  }>({ front: null, back: null });

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    let fTex: THREE.Texture | null = null;
    let bTex: THREE.Texture | null = null;

    Promise.all([
      loader.loadAsync(frontUrl).catch(() => null),
      loader.loadAsync(backUrl).catch(() => null),
    ]).then(([f, b]) => {
      if (!active) {
        f?.dispose();
        b?.dispose();
        return;
      }
      if (f) {
        f.colorSpace = THREE.SRGBColorSpace;
        f.anisotropy = 8;
      }
      if (b) {
        b.colorSpace = THREE.SRGBColorSpace;
        b.anisotropy = 8;
      }
      fTex = f;
      bTex = b;
      setTextures({ front: f, back: b });
    });

    return () => {
      active = false;
      fTex?.dispose();
      bTex?.dispose();
    };
  }, [frontUrl, backUrl]);

  return textures;
}

function createBottleLathe(
  productKey: ProductKey
): { outer: THREE.LatheGeometry; inner: THREE.LatheGeometry } {
  const pts: THREE.Vector2[] = [];
  const innerPts: THREE.Vector2[] = [];

  if (productKey === "facewash") {
    pts.push(
      new THREE.Vector2(0.0, -0.68),
      new THREE.Vector2(0.41, -0.68),
      new THREE.Vector2(0.45, -0.62),
      new THREE.Vector2(0.45, 0.22),
      new THREE.Vector2(0.42, 0.36),
      new THREE.Vector2(0.32, 0.48),
      new THREE.Vector2(0.16, 0.56),
      new THREE.Vector2(0.16, 0.68)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.6),
      new THREE.Vector2(0.405, -0.6),
      new THREE.Vector2(0.405, 0.2),
      new THREE.Vector2(0.36, 0.32),
      new THREE.Vector2(0.2, 0.42),
      new THREE.Vector2(0.0, 0.42)
    );
  } else if (productKey === "cleanser") {
    pts.push(
      new THREE.Vector2(0.0, -0.74),
      new THREE.Vector2(0.39, -0.74),
      new THREE.Vector2(0.42, -0.67),
      new THREE.Vector2(0.42, 0.44),
      new THREE.Vector2(0.37, 0.5),
      new THREE.Vector2(0.15, 0.53),
      new THREE.Vector2(0.15, 0.65)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.65),
      new THREE.Vector2(0.375, -0.65),
      new THREE.Vector2(0.375, 0.4),
      new THREE.Vector2(0.0, 0.4)
    );
  } else if (productKey === "sunscreen") {
    // Barrel-oval flask profile (scaled along Z later for oval silhouette)
    pts.push(
      new THREE.Vector2(0.0, -0.62),
      new THREE.Vector2(0.34, -0.62),
      new THREE.Vector2(0.46, -0.45),
      new THREE.Vector2(0.52, -0.15),
      new THREE.Vector2(0.52, 0.14),
      new THREE.Vector2(0.46, 0.36),
      new THREE.Vector2(0.34, 0.48),
      new THREE.Vector2(0.18, 0.54),
      new THREE.Vector2(0.18, 0.63)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.54),
      new THREE.Vector2(0.31, -0.54),
      new THREE.Vector2(0.44, -0.25),
      new THREE.Vector2(0.46, 0.15),
      new THREE.Vector2(0.36, 0.35),
      new THREE.Vector2(0.0, 0.4)
    );
  } else if (productKey === "moisturizer") {
    pts.push(
      new THREE.Vector2(0.0, -0.54),
      new THREE.Vector2(0.49, -0.54),
      new THREE.Vector2(0.52, -0.47),
      new THREE.Vector2(0.52, 0.34),
      new THREE.Vector2(0.46, 0.39),
      new THREE.Vector2(0.22, 0.42),
      new THREE.Vector2(0.22, 0.52)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.45),
      new THREE.Vector2(0.46, -0.45),
      new THREE.Vector2(0.46, 0.31),
      new THREE.Vector2(0.0, 0.31)
    );
  } else if (productKey === "serum") {
    pts.push(
      new THREE.Vector2(0.0, -0.64),
      new THREE.Vector2(0.31, -0.64),
      new THREE.Vector2(0.33, -0.58),
      new THREE.Vector2(0.33, 0.36),
      new THREE.Vector2(0.27, 0.43),
      new THREE.Vector2(0.16, 0.46),
      new THREE.Vector2(0.16, 0.56)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.56),
      new THREE.Vector2(0.29, -0.56),
      new THREE.Vector2(0.29, 0.33),
      new THREE.Vector2(0.0, 0.33)
    );
  } else {
    // 06 Lip Balm crystal barrel
    pts.push(
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(0.23, -0.34),
      new THREE.Vector2(0.23, 0.44),
      new THREE.Vector2(0.19, 0.46),
      new THREE.Vector2(0.19, 0.52)
    );
    innerPts.push(
      new THREE.Vector2(0.0, -0.3),
      new THREE.Vector2(0.175, -0.3),
      new THREE.Vector2(0.175, 0.56),
      new THREE.Vector2(0.0, 0.56)
    );
  }

  return {
    outer: new THREE.LatheGeometry(pts, 48),
    inner: new THREE.LatheGeometry(innerPts, 36),
  };
}

export function Catalog3DBottle({
  productKey,
  skin,
  exploded = false,
  highlightRings = false,
  isOpen = false,
  autoRotate = false,
  reducedMotion = false,
  scaleMultiplier = 1,
}: Catalog3DBottleProps) {
  const rootRef = useRef<THREE.Group>(null);
  const capGroupRef = useRef<THREE.Group>(null);
  const collarGroupRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const frontLblRef = useRef<THREE.Mesh>(null);
  const backLblRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const skinMeta = SKIN_META[skin];
  const paths = getAssetPaths(productKey, skin);
  const { front: frontTex, back: backTex } = useLabelTextures(
    paths.frontLabel,
    paths.backLabel
  );

  const geometries = useMemo(() => createBottleLathe(productKey), [productKey]);

  useEffect(() => {
    return () => {
      geometries.outer.dispose();
      geometries.inner.dispose();
    };
  }, [geometries]);

  const isSunscreen = productKey === "sunscreen";
  const isLipbalm = productKey === "lipbalm";
  const isMoisturizer = productKey === "moisturizer";
  const isSerum = productKey === "serum";

  // Skin-specific glass/liquid colors matching the uploaded product renders
  const glassColor = isLipbalm ? "#F7F8FA" : skinMeta.glassTintColor;
  const liquidColor = isLipbalm
    ? "#F3E8C8"
    : isMoisturizer
      ? skin === "dry"
        ? "#EFE2CA"
        : skin === "oily"
          ? "#C2E6E0"
          : "#D8E5CD"
      : skinMeta.liquidColor;

  // Label arc dimensions calibrated per bottle silhouette
  const labelSpec = useMemo(() => {
    if (productKey === "facewash") return { r: 0.456, h: 0.64, y: -0.15, span: 1.48 };
    if (productKey === "cleanser") return { r: 0.426, h: 0.78, y: -0.12, span: 1.5 };
    if (productKey === "sunscreen") return { r: 0.526, h: 0.64, y: -0.14, span: 1.24 };
    if (productKey === "moisturizer") return { r: 0.526, h: 0.56, y: -0.1, span: 1.46 };
    if (productKey === "serum") return { r: 0.336, h: 0.72, y: -0.12, span: 1.62 };
    return { r: 0.236, h: 0.56, y: 0.04, span: 1.85 };
  }, [productKey]);

  const ringYPositions = useMemo(() => {
    if (isSunscreen) {
      return skin === "dry"
        ? [-0.15, 0.22]
        : skin === "oily"
          ? [-0.34, -0.02, 0.26]
          : [-0.32, 0.0, 0.28];
    }
    if (isMoisturizer) {
      return skin === "dry"
        ? [-0.42, -0.34]
        : skin === "oily"
          ? [-0.42, -0.34, 0.26]
          : [0.16, 0.24, 0.32];
    }
    if (isSerum) {
      return [-0.52, -0.45, 0.3];
    }
    if (isLipbalm) {
      return [-0.34];
    }
    return skin === "dry"
      ? [-0.56]
      : skin === "oily"
        ? [-0.58, -0.5, 0.24]
        : [-0.58, -0.5, -0.42];
  }, [isSunscreen, isMoisturizer, isSerum, isLipbalm, skin]);

  const ringRadius =
    productKey === "facewash"
      ? 0.45
      : productKey === "cleanser"
        ? 0.42
        : productKey === "sunscreen"
          ? 0.515
          : productKey === "moisturizer"
            ? 0.52
            : productKey === "serum"
              ? 0.332
              : 0.235;

  useFrame((state, delta) => {
    if (rootRef.current && autoRotate && !reducedMotion) {
      rootRef.current.rotation.y += delta * 0.34;
    }

    const capLift = (isOpen ? 0.36 : 0) + (exploded ? 0.52 : 0);
    if (capGroupRef.current) {
      capGroupRef.current.position.y = THREE.MathUtils.lerp(
        capGroupRef.current.position.y,
        capLift,
        0.12
      );
    }
    if (collarGroupRef.current) {
      collarGroupRef.current.position.y = THREE.MathUtils.lerp(
        collarGroupRef.current.position.y,
        exploded ? 0.24 : 0,
        0.12
      );
    }
    if (coreGroupRef.current) {
      coreGroupRef.current.position.y = THREE.MathUtils.lerp(
        coreGroupRef.current.position.y,
        isLipbalm && isOpen ? 0.14 : exploded ? 0.12 : 0,
        0.12
      );
    }
    if (frontLblRef.current) {
      frontLblRef.current.position.z = THREE.MathUtils.lerp(
        frontLblRef.current.position.z,
        exploded ? 0.12 : 0,
        0.12
      );
    }
    if (backLblRef.current) {
      backLblRef.current.position.z = THREE.MathUtils.lerp(
        backLblRef.current.position.z,
        exploded ? -0.12 : 0,
        0.12
      );
    }
    if (ringsRef.current) {
      const pulse = highlightRings
        ? 1.035 + 0.02 * Math.sin(state.clock.elapsedTime * 5)
        : 1;
      ringsRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringsRef.current.scale.x, pulse, 0.15)
      );
    }
  });

  const bodyScale: [number, number, number] = isSunscreen
    ? [1.05, 1, 0.62]
    : [1, 1, 1];

  return (
    <group ref={rootRef} scale={scaleMultiplier}>
      <group scale={bodyScale}>
        {/* Translucent Glass Outer Body */}
        <mesh geometry={geometries.outer} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={glassColor}
            transparent
            opacity={isLipbalm ? 0.3 : 0.44}
            roughness={0.08}
            metalness={0.02}
            clearcoat={1}
            clearcoatRoughness={0.06}
            ior={1.5}
            reflectivity={0.9}
            depthWrite={false}
          />
        </mesh>

        {/* Inner Liquid / Cream / Balm Bullet */}
        <group ref={coreGroupRef}>
          <mesh geometry={geometries.inner}>
            {isMoisturizer || isLipbalm ? (
              <meshStandardMaterial
                color={liquidColor}
                roughness={0.55}
                metalness={0.02}
              />
            ) : (
              <meshPhysicalMaterial
                color={liquidColor}
                transparent
                opacity={0.58}
                roughness={0.14}
                clearcoat={0.4}
              />
            )}
          </mesh>

          {/* Visible internal glass pump dip-tube / serum pipette */}
          {!isLipbalm && (
            <mesh position={[0, isSerum ? 0.18 : 0.06, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.92, 16]} />
              <meshPhysicalMaterial
                color="#F7F8FA"
                transparent
                opacity={0.55}
                roughness={0.1}
              />
            </mesh>
          )}
        </group>

        {/* Molded Glass Tactile Rings */}
        <group ref={ringsRef}>
          {ringYPositions.map((y, idx) => (
            <mesh
              key={idx}
              position={[0, y, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[ringRadius, 0.018, 12, 48]} />
              <meshPhysicalMaterial
                color={highlightRings ? skinMeta.accentColor : glassColor}
                transparent={!highlightRings}
                opacity={highlightRings ? 1 : 0.65}
                roughness={0.14}
                clearcoat={0.9}
                emissive={highlightRings ? skinMeta.accentColor : "#000000"}
                emissiveIntensity={highlightRings ? 0.45 : 0}
              />
            </mesh>
          ))}
        </group>

        {/* Front Real Photo Label */}
        {frontTex && (
          <mesh ref={frontLblRef} position={[0, labelSpec.y, 0]}>
            <cylinderGeometry
              args={[
                labelSpec.r,
                labelSpec.r,
                labelSpec.h,
                32,
                1,
                true,
                -labelSpec.span / 2,
                labelSpec.span,
              ]}
            />
            <meshStandardMaterial
              map={frontTex}
              transparent
              roughness={0.62}
              metalness={0.02}
            />
          </mesh>
        )}

        {/* Back Real Photo Label (Ingredients + Directions + QR) */}
        {backTex && (
          <mesh ref={backLblRef} position={[0, labelSpec.y, 0]}>
            <cylinderGeometry
              args={[
                labelSpec.r,
                labelSpec.r,
                labelSpec.h,
                32,
                1,
                true,
                Math.PI - labelSpec.span / 2,
                labelSpec.span,
              ]}
            />
            <meshStandardMaterial
              map={backTex}
              transparent
              roughness={0.62}
              metalness={0.02}
            />
          </mesh>
        )}
      </group>

      {/* Neck Collars */}
      <group ref={collarGroupRef}>
        {(isMoisturizer || isSerum || isSunscreen) && (
          <mesh
            position={[
              0,
              isMoisturizer ? 0.46 : isSunscreen ? 0.56 : 0.49,
              0,
            ]}
          >
            <cylinderGeometry
              args={[
                isMoisturizer ? 0.24 : 0.175,
                isMoisturizer ? 0.24 : 0.175,
                0.06,
                32,
              ]}
            />
            <meshStandardMaterial
              color="#D4D9E2"
              roughness={0.22}
              metalness={0.86}
            />
          </mesh>
        )}

        {/* Lip Balm Twist Base Dial + Carabiner Keychain */}
        {isLipbalm && (
          <group position={[0, -0.46, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.22, 32]} />
              <meshStandardMaterial
                color="#13223E"
                roughness={0.42}
                metalness={0.08}
              />
            </mesh>
            {/* Bottom loop */}
            <mesh position={[0, -0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.07, 0.025, 10, 24]} />
              <meshStandardMaterial color="#13223E" roughness={0.42} />
            </mesh>
            {/* Silver split ring */}
            <mesh position={[0, -0.24, 0.02]} rotation={[0.35, 0, 0]}>
              <torusGeometry args={[0.11, 0.016, 10, 32]} />
              <meshStandardMaterial
                color="#C7CDD6"
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
            {/* Navy strap + carabiner */}
            <mesh position={[0, -0.36, 0.06]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.1, 0.18, 0.025]} />
              <meshStandardMaterial color="#1B2E52" roughness={0.85} />
            </mesh>
            <mesh position={[0, -0.5, 0.1]} rotation={[0.3, Math.PI / 2, 0]}>
              <torusGeometry args={[0.11, 0.02, 10, 24]} />
              <meshStandardMaterial
                color="#3A4252"
                roughness={0.28}
                metalness={0.85}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Cap / Pump / Dropper / Over-Cap Assembly */}
      <group ref={capGroupRef}>
        {(productKey === "facewash" || productKey === "cleanser") && (
          <group position={[0, productKey === "facewash" ? 0.68 : 0.66, 0]}>
            {/* Navy Screw Collar */}
            <mesh position={[0, 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.19, 0.195, 0.18, 32]} />
              <meshStandardMaterial
                color="#13223E"
                roughness={0.38}
                metalness={0.08}
              />
            </mesh>
            {/* Pump neck stem */}
            <mesh position={[0, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.18, 24]} />
              <meshStandardMaterial color="#13223E" roughness={0.36} />
            </mesh>
            {/* Curved pump spout head */}
            <mesh position={[0.09, 0.31, 0]} rotation={[0, 0, -0.08]} castShadow>
              <boxGeometry args={[0.34, 0.065, 0.11]} />
              <meshStandardMaterial color="#13223E" roughness={0.36} />
            </mesh>
          </group>
        )}

        {isSunscreen && (
          <group position={[0, 0.68, 0]}>
            {/* Metallic blue-navy pump inside */}
            <mesh position={[0, 0.04, 0]} castShadow>
              <cylinderGeometry args={[0.155, 0.16, 0.28, 32]} />
              <meshStandardMaterial
                color="#26477A"
                roughness={0.26}
                metalness={0.68}
              />
            </mesh>
            {/* Crystal-clear over-cap */}
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.188, 0.188, 0.38, 36]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                transparent
                opacity={0.32}
                roughness={0.06}
                clearcoat={1}
                ior={1.5}
              />
            </mesh>
          </group>
        )}

        {isMoisturizer && (
          <group position={[0, 0.56, 0]}>
            <mesh position={[0, 0.06, 0]} castShadow>
              <cylinderGeometry args={[0.23, 0.235, 0.22, 32]} />
              <meshStandardMaterial color="#13223E" roughness={0.38} />
            </mesh>
            <mesh position={[0.05, 0.21, 0]} rotation={[0, 0, -0.15]} castShadow>
              <cylinderGeometry args={[0.15, 0.18, 0.14, 28]} />
              <meshStandardMaterial color="#13223E" roughness={0.36} />
            </mesh>
          </group>
        )}

        {isSerum && (
          <group position={[0, 0.56, 0]}>
            {/* Navy dropper collar */}
            <mesh position={[0, 0.08, 0]} castShadow>
              <cylinderGeometry args={[0.185, 0.19, 0.22, 32]} />
              <meshStandardMaterial color="#13223E" roughness={0.38} />
            </mesh>
            {/* Silicone pipette bulb */}
            <mesh position={[0, 0.28, 0]} castShadow>
              <capsuleGeometry args={[0.085, 0.14, 12, 24]} />
              <meshStandardMaterial color="#172A4D" roughness={0.55} />
            </mesh>
          </group>
        )}

        {isLipbalm && (
          <group position={[0, 0.5, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.34, 32]} />
              <meshStandardMaterial color="#13223E" roughness={0.38} />
            </mesh>
            <mesh position={[0, 0.17, 0]}>
              <cylinderGeometry args={[0.21, 0.24, 0.04, 32]} />
              <meshStandardMaterial color="#13223E" roughness={0.38} />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
}
