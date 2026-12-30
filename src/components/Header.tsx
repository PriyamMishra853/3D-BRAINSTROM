"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { UnskipLogo } from "@/components/UnskipLogo";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/routine", label: "Routine" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/challenge", label: "Challenge" },
  { href: "/packaging", label: "Packaging" },
];

export function Header() {
  const pathname = usePathname();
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
      className={`sticky top-0 z-40 bg-ivory transition-colors duration-200 ${
        scrolled ? "border-b border-navy/15" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="UN'SKIP Home"
          className="inline-flex min-h-[44px] items-center rounded-lg"
        >
          <UnskipLogo variant="on-ivory" width={104} withClearSpace={true} />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-navy/10 text-navy"
                    : "text-navy/80 hover:bg-navy/5 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/find"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-navy px-5 text-sm font-semibold text-ivory transition-colors duration-200 hover:bg-navy-tint sm:inline-flex"
          >
            Find my skin type
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-dialog"
            onClick={() => setMobileOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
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
          className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 py-5 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="UN'SKIP Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <UnskipLogo variant="on-ivory" width={104} withClearSpace={true} />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setMobileOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-navy/15 text-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary"
            className="mt-8 flex flex-1 flex-col gap-2"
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
                    active ? "bg-navy text-ivory" : "text-navy hover:bg-navy/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center rounded-2xl px-4 text-lg font-semibold text-navy hover:bg-navy/5"
            >
              About & AI disclosure
            </Link>
          </nav>

          <Link
            href="/find"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-full bg-navy px-6 text-base font-semibold text-ivory"
          >
            Find my skin type
          </Link>
        </div>
      )}
    </header>
  );
}
