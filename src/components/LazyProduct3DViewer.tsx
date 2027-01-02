"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import type { Product3DViewer } from "@/components/Product3DViewer";
import type { GroupedKit3DStage } from "@/components/GroupedKit3DStage";

export const LazyProduct3DViewer = dynamic<
  ComponentProps<typeof Product3DViewer>
>(() => import("@/components/Product3DViewer").then((m) => m.Product3DViewer), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[320px] w-full animate-pulse items-center justify-center rounded-3xl border border-line bg-subtle p-6 text-sm font-semibold text-muted">
      Loading 3D product studio…
    </div>
  ),
});

export const LazyGroupedKit3DStage = dynamic<
  ComponentProps<typeof GroupedKit3DStage>
>(
  () =>
    import("@/components/GroupedKit3DStage").then((m) => m.GroupedKit3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full animate-pulse items-center justify-center rounded-3xl border border-line bg-subtle p-6 text-sm font-semibold text-muted sm:h-[440px]">
        Loading grouped 3D kit plinth…
      </div>
    ),
  }
);
