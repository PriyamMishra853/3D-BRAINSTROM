"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type { Product3DViewer } from "@/components/Product3DViewer";

export const LazyProduct3DViewer = dynamic<
  ComponentProps<typeof Product3DViewer>
>(() => import("@/components/Product3DViewer").then((m) => m.Product3DViewer), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-navy/12 bg-ivory-deep p-6 text-sm font-semibold text-navy/60">
      Loading 3D view…
    </div>
  ),
});
