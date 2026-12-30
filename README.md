# UN'SKIP — Beginner Skincare Website

> **"Skip the Confusion. Not the Care."**

UN'SKIP is a routine-first beginner skincare system for male college students: **6 products** across **Dry, Oily, and Normal** skin types (**18 variants**). This repository contains the static-exportable Next.js showcase website.

*(Concept project. Products are not yet on sale.)*

---

## Tech Stack

- **Next.js (App Router)** with `output: "export"` for static hosting
- **React 19** + **TypeScript** (`strict: true`)
- **Tailwind CSS v4** with locked brand tokens (`#14243B` Ink Navy, `#F7F1E7` Warm Ivory, `#C88963` Clay, `#398C86` Mineral Teal, `#92A47A` Sage)
- **Three.js / React Three Fiber / Drei** for lazy-loaded interactive 3D product & carton viewing
- **Framer Motion** for gentle transitions (`prefers-reduced-motion` aware)
- **Lucide** for interface icons

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To build the static export into `out/`:

```bash
npm run build
```

---

## Adding 3D Models, Renders & QR Codes

All asset paths are generated from one helper in [`src/lib/assets.ts`](src/lib/assets.ts). Place files inside `public/` using these exact filenames:

| Asset | Path pattern |
| :--- | :--- |
| **Bottle GLB** | `public/models/unskip_[NN]_[product]_[skin].glb` |
| **Carton GLB** | `public/models/unskip_[NN]_[product]_[skin]_carton.glb` |
| **Poster WebP** | `public/renders/[product]-[skin].webp` |
| **QR PNG** | `public/qr/[product]-[skin].png` |

Where:
- `[NN]` + `[product]`: `01` `facewash`, `02` `cleanser`, `03` `sunscreen`, `04` `moisturizer`, `05` `serum`, `06` `lipbalm`
- `[skin]`: `dry`, `oily`, `normal`

### 3D Animation & Compression Notes
- Name GLB animation clips **`Open`** and **`Close`** so the viewer's Open/Close buttons enable automatically.
- Compress GLBs with Meshopt while preserving part names and animation clips.
- If any GLB or WebP file is missing, the site automatically shows a labelled placeholder and keeps every page functional.

---

## Editing Copy & Data

All product copy, sizes, variants, caution text, and ingredients live in typed data files:
- [`src/data/products.ts`](src/data/products.ts) — product metadata, locked copy, and build-time validation for all 18 variants.
- [`src/data/ingredients.ts`](src/data/ingredients.ts) — plain-language ingredient descriptions and product mappings.
- [`public/brand/unskip_logo.svg`](public/brand/unskip_logo.svg) — official vector wordmark.

---

## Deployment (Vercel)

This repository includes [`vercel.json`](vercel.json) and [`.env.example`](.env.example) preconfigured for Next.js static export (`output: "export"`).

1. Import `PriyamMishra853/3D-BRAINSTROM` in [Vercel](https://vercel.com/new).
2. Leave **Framework Preset** as **Next.js** (Vercel detects `output: "export"` automatically and serves `out/`).
3. *(Optional)* Set `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** (no trailing slash). If unset on Vercel, it automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL`.
4. Click **Deploy**.

### Other Static Hosts

Build locally with:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build
```

Deploy the generated `out/` directory to Cloudflare Pages, Netlify, GitHub Pages, or S3.
