"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const normalizedHref = href.endsWith("/") ? href : `${href}/`;
  return normalizedPath === normalizedHref;
}

function hasTransparentHeroRoute(pathname: string): boolean {
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (
    normalizedPath === "/" ||
    normalizedPath === "/areas-of-care/" ||
    normalizedPath === "/about/" ||
    normalizedPath === "/contact/"
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  const hasTransparentHero = hasTransparentHeroRoute(pathname);
  const isTransparent = hasTransparentHero && !isScrolled;

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      setIsScrolled(currentY > 24);

      if (currentY <= 80) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      } else if (delta > 6) {
        setIsVisible(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -2) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const mobileLinks = [...navigation.primary, ...navigation.secondary];

  return (
    <header
      className={cn(
        "top-0 right-0 left-0 z-40 transition-[translate,background-color] duration-300 ease-out has-[:focus-visible]:translate-y-0",
        hasTransparentHero ? "fixed" : "sticky",
        isTransparent ? "bg-transparent" : "bg-background",
        isVisible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="inline-flex shrink-0 items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Image
            src="/images/brand/logo/logo.png"
            alt={siteConfig.name}
            width={2400}
            height={489}
            preload
            className="h-7 w-auto lg:h-8"
          />
        </Link>

        {/* Right: Primary Navigation Capsule (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end"
        >
          <ul
            className={cn(
              "flex h-11 items-center gap-0.5 rounded-full border px-2 transition-colors duration-200 xl:gap-1",
              isTransparent
                ? "border-border/80 bg-white/95 shadow-xs"
                : "border-transparent bg-transparent shadow-none",
            )}
          >
            {navigation.primary.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <li key={item.href} className="h-full">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex h-full items-center rounded-full px-3 font-body text-[length:var(--font-size-nav)] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring xl:px-4",
                      active
                        ? "font-medium text-charcoal"
                        : "font-normal text-muted-slate hover:text-charcoal",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Primary CTA (Desktop) */}
        <div className="hidden shrink-0 lg:flex lg:items-center">
          <Button asChild size="default">
            <Link href={navigation.cta.href}>{navigation.cta.label}</Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger & Drawer */}
        <div className="flex items-center lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full max-w-sm flex-col gap-0 border-l border-border bg-background p-0"
            >
              <SheetHeader className="border-b border-border px-6 py-4 text-left">
                <SheetTitle className="flex items-center">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label={`${siteConfig.name} home`}
                    className="inline-flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <Image
                      src="/images/brand/logo/logo.png"
                      alt={siteConfig.name}
                      width={2400}
                      height={489}
                      className="h-7 w-auto"
                    />
                  </Link>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Main website navigation links
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-6 py-6"
              >
                <ul className="divide-y divide-border/70">
                  {mobileLinks.map((item) => {
                    const active = isActiveRoute(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between font-body text-[length:var(--font-size-nav)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            active
                              ? "font-medium text-charcoal"
                              : "font-normal text-muted-slate hover:text-charcoal",
                          )}
                        >
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="border-t border-border p-6">
                <Button asChild size="lg" className="w-full">
                  <Link
                    href={navigation.cta.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {navigation.cta.label}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
