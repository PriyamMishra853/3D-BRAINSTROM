import * as THREE from "three";
import { PRODUCT_MAP, SKIN_META } from "@/data/products";
import type { ProductKey, SkinKey } from "@/lib/assets";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let curY = y;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function drawSymbolIcon(
  ctx: CanvasRenderingContext2D,
  mode: "morning" | "night" | "anytime" | "both",
  cx: number,
  cy: number
) {
  ctx.save();
  if (mode === "morning" || mode === "both") {
    const x = mode === "both" ? cx - 28 : cx;
    ctx.fillStyle = "#FF7A30";
    ctx.beginPath();
    ctx.arc(x, cy, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FF7A30";
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 24, cy + Math.sin(a) * 24);
      ctx.lineTo(x + Math.cos(a) * 32, cy + Math.sin(a) * 32);
      ctx.stroke();
    }
  }
  if (mode === "night" || mode === "both") {
    const x = mode === "both" ? cx + 28 : cx;
    ctx.fillStyle = "#4C7DFF";
    ctx.beginPath();
    ctx.arc(x, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#F7F5F0";
    ctx.beginPath();
    ctx.arc(x + 8, cy - 5, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  if (mode === "anytime") {
    ctx.strokeStyle = "#2EAD74";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0.3, Math.PI * 1.75);
    ctx.stroke();
    ctx.fillStyle = "#2EAD74";
    ctx.beginPath();
    ctx.moveTo(cx + 18, cy - 16);
    ctx.lineTo(cx + 28, cy - 2);
    ctx.lineTo(cx + 10, cy - 2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Generates a high-DPI 1024x1024 wrap texture with Front packaging identity
 * and Back usage steps / QR matrix for procedural 3D bottles.
 */
export function createBottleLabelTexture(
  productKey: ProductKey,
  skin: SkinKey
): THREE.CanvasTexture {
  const product = PRODUCT_MAP[productKey];
  const skinMeta = SKIN_META[skin];
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Base warm off-white sleeve
    ctx.fillStyle = "#F7F5F0";
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle divider between back (left half) and front (right half / wrap center)
    // Standard CylinderGeometry UV puts u=0.25/0.5 around front; map Front on x: 256..768, Back on sides
    ctx.strokeStyle = "rgba(16, 24, 40, 0.14)";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 976, 976);

    // FRONT PANEL (x: 262..762 -> width 500)
    const fx = 512;
    ctx.fillStyle = "#101828";
    ctx.font = "700 44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("UN'SKIP", fx, 128);

    // Accent checkmark under logo
    ctx.fillStyle = "#FF7A30";
    ctx.fillRect(fx - 46, 146, 92, 8);

    // Step number + time symbol
    ctx.fillStyle = "#101828";
    ctx.font = "700 72px monospace";
    ctx.fillText(product.number, fx - 95, 290);

    drawSymbolIcon(ctx, product.symbolMode, fx + 75, 258);
    ctx.fillStyle = "#101828";
    ctx.font = "700 22px sans-serif";
    const symLabel =
      product.symbolMode === "both"
        ? "AM + PM"
        : product.symbolMode.toUpperCase();
    ctx.fillText(symLabel, fx + 75, 316);

    // Product title + benefit
    ctx.fillStyle = "#101828";
    ctx.font = "700 48px sans-serif";
    ctx.fillText(product.name.toUpperCase(), fx, 440);

    ctx.fillStyle = "#475467";
    ctx.font = "500 26px sans-serif";
    drawWrapText(ctx, product.benefit, fx, 496, 420, 34);

    ctx.fillStyle = "#101828";
    ctx.font = "600 24px monospace";
    ctx.fillText(`${product.size}  ·  ${product.capType}`, fx, 610);

    // Skin-type color band & tactile rings
    ctx.fillStyle = skinMeta.accentColor;
    drawRoundedRect(ctx, 292, 690, 440, 210, 28);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 36px sans-serif";
    ctx.fillText(
      `${skinMeta.label.toUpperCase()} SKIN · ${skinMeta.ringCount} ${skinMeta.ringCount === 1 ? "RING" : "RINGS"}`,
      fx,
      768
    );

    // Drawn ring dots
    const spacing = 42;
    const startX = fx - ((skinMeta.ringCount - 1) * spacing) / 2;
    for (let i = 0; i < skinMeta.ringCount; i += 1) {
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(startX + i * spacing, 835, 13, 0, Math.PI * 2);
      ctx.stroke();
    }

    // BACK PANEL (split across x: 40..240 and x: 780..980)
    ctx.textAlign = "left";
    ctx.fillStyle = "#101828";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("HOW TO USE", 52, 130);
    ctx.font = "500 18px sans-serif";
    let stepY = 175;
    product.howTo.slice(0, 3).forEach((step, idx) => {
      stepY = drawWrapText(ctx, `${idx + 1}. ${step}`, 52, stepY, 190, 24) + 12;
    });

    ctx.fillStyle = "#101828";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("KEY ACTIVES", 790, 130);
    ctx.font = "500 18px sans-serif";
    let actY = 175;
    product.variants[skin].keyIngredients.slice(0, 4).forEach((ing) => {
      actY = drawWrapText(ctx, `• ${ing}`, 790, actY, 190, 24) + 8;
    });

    // Simple QR matrix block on back
    ctx.fillStyle = "#101828";
    ctx.fillRect(796, 690, 160, 160);
    ctx.fillStyle = "#F7F5F0";
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        if ((r + c + product.number.charCodeAt(1)) % 2 === 0) {
          ctx.fillRect(810 + c * 19, 704 + r * 19, 14, 14);
        }
      }
    }
    ctx.fillStyle = "#475467";
    ctx.font = "600 15px monospace";
    ctx.fillText(`unskip/use/${product.key}-${skin}`, 784, 882);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
