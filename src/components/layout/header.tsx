"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;
  const normalizePath = (p: string) => (p === "/" ? "/" : p.replace(/\/+$/, ""));
  const currentPath = normalizePath(pathname);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-250 ease-out",
        isTransparent
          ? "bg-transparent text-on-surface-dark"
          : "bg-surface text-on-surface border-b border-outline"
      )}
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-2xl tracking-widest uppercase whitespace-nowrap"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {site.nav.map((item) => {
            const active = currentPath === normalizePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-label text-xs font-medium tracking-[0.13em] uppercase transition-colors duration-250",
                  active
                    ? isTransparent
                      ? "text-warm-beige border-b border-warm-beige pb-1 opacity-100"
                      : "text-accent-dark border-b border-accent-dark pb-1 opacity-100"
                    : "opacity-80 hover:opacity-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Button
            render={<Link href="/contact/" />}
            nativeButton={false}
            variant="outline"
            className="hidden sm:inline-flex h-auto bg-transparent border-current px-6 py-2.5 text-[11px] font-medium uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:border-primary"
          >
            Book a Consultation
          </Button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-current"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface text-on-surface border-b border-outline px-4 py-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {site.nav.map((item) => {
              const active = currentPath === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-label text-[13px] font-medium tracking-[0.13em] uppercase",
                    active ? "text-accent-dark" : "text-on-surface"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button
              render={<Link href="/contact/" onClick={() => setMobileOpen(false)} />}
              nativeButton={false}
              className="mt-2 h-auto bg-primary text-primary-foreground px-8 py-4 text-xs font-medium uppercase tracking-widest"
            >
              Book a Consultation
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
