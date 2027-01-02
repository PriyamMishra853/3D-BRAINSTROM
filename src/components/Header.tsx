"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, RefreshCw, ShoppingBag, Sparkles, Sun, X } from "lucide-react";
import { UnskipLogo } from "@/components/UnskipLogo";
import { useThemeMode } from "@/context/ThemeModeContext";
import { useCart } from "@/context/CartContext";
import type { ThemeTimeMode } from "@/data/products";

const NAV_LINKS = [
  { href: "/products", label: "Shop" },
  { href: "/find", label: "Skin Check" },
  { href: "/routine", label: "Routine" },
  { href: "/challenge", label: "Challenge" },
  { href: "/packaging", label: "3D Packaging" },
  { href: "/learn", label: "Learn" },
];

const MODE_OPTIONS: Array<{
  id: ThemeTimeMode;
  label: string;
  shortLabel: string;
  icon: typeof Sun;
}> = [
  { id: "morning", label: "Morning", shortLabel: "AM", icon: Sun },
  { id: "night", label: "Night", shortLabel: "PM", icon: Moon },
  { id: "anytime", label: "Anytime", shortLabel: "All", icon: RefreshCw },
];

export function Header() {
  const pathname = usePathname();
  const { timeMode, setTimeMode } = useThemeMode();
  const { totalCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-b border-line shadow-xs" : "border-b border-transparent"
      }`}
      style={{ backgroundColor: "var(--header-bg)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-3 py-2 sm:gap-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="UN'SKIP Home"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg"
        >
          <UnskipLogo
            variant="auto"
            width={88}
            withClearSpace={false}
            className="w-[74px] sm:w-[98px]"
          />
        </Link>

        {/* Routine Mode Switcher */}
        <div
          role="radiogroup"
          aria-label="Switch routine time theme"
          className="inline-flex shrink-0 items-center rounded-full border border-line bg-elevated p-0.5 sm:p-1"
        >
          {MODE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = timeMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={`${opt.label} mode`}
                onClick={() => setTimeMode(opt.id)}
                className={`inline-flex min-h-[36px] items-center gap-1 rounded-full px-2 text-[11px] font-semibold transition-all duration-200 sm:min-h-[34px] sm:px-3 sm:text-xs ${
                  active
                    ? "bg-cta-bg text-cta-ink shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Icon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{opt.label}</span>
                <span className="sm:hidden">{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-mode-soft text-mode-ink"
                    : "text-muted hover:bg-subtle hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open kit bag, ${totalCount} items`}
            className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-elevated text-ink transition-colors hover:border-mode"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {totalCount > 0 && (
              <span className="tabular-mono absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-mode px-1 text-[11px] font-bold text-navy">
                {totalCount}
              </span>
            )}
          </button>

          <Link
            href="/find"
            className="hidden min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-cta-bg px-4 text-sm font-semibold text-cta-ink transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-mode" aria-hidden="true" />
            <span>Check my skin</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dialog"
            onClick={() => setMobileOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-elevated text-ink xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-dialog"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-5 text-ink xl:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="UN'SKIP Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <UnskipLogo variant="auto" width={104} withClearSpace={false} />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line bg-elevated text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary"
            className="mt-8 flex flex-1 flex-col gap-2 overflow-y-auto"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[48px] items-center rounded-2xl px-4 text-lg font-semibold ${
                    active
                      ? "bg-cta-bg text-cta-ink"
                      : "text-ink hover:bg-subtle"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/ingredients"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-2xl px-4 text-lg font-semibold text-ink hover:bg-subtle"
            >
              Ingredients
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-2xl px-4 text-lg font-semibold text-ink hover:bg-subtle"
            >
              About &amp; Privacy
            </Link>
          </nav>

          <Link
            href="/find"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-cta-bg px-6 text-base font-semibold text-cta-ink"
          >
            <Sparkles className="h-4 w-4 text-mode" aria-hidden="true" />
            <span>Check my skin</span>
          </Link>
        </div>
      )}
    </header>
  );
}
