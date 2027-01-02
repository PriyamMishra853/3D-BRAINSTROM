"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function MobileQuickCta() {
  const pathname = usePathname();
  const { isDrawerOpen } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || isDrawerOpen || pathname?.startsWith("/find")) {
    return null;
  }

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 md:hidden">
      <Link
        href="/find"
        className="pointer-events-auto inline-flex min-h-[46px] items-center gap-2 rounded-full bg-cta-bg px-6 text-sm font-semibold text-cta-ink shadow-xl ring-1 ring-white/20"
      >
        <Sparkles className="h-4 w-4 text-mode" aria-hidden="true" />
        <span>Check my skin</span>
      </Link>
    </div>
  );
}
