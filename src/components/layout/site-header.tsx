"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { siteConfig } from "@/config/site";
import { SECTION_IDS } from "@/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const observedSections = [SECTION_IDS.top] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(observedSections);

  return (
    <header className="pointer-events-none sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      <div className="border-border/80 bg-background/85 pointer-events-auto mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-4 shadow-[var(--shadow-card)] backdrop-blur-xl sm:px-6">
        <Link
          href="/"
          aria-label={siteConfig.name}
          className="focus-visible:ring-ring inline-flex shrink-0 items-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <Image
            src="/images/visuti-logo.png"
            alt={siteConfig.name}
            width={150}
            height={50}
            priority
            className="h-8 w-auto object-contain sm:h-9 dark:hidden"
          />
          <span className="hidden items-center gap-2 dark:inline-flex">
            <Image
              src="/images/visuti-emblem.png"
              alt=""
              width={32}
              height={32}
              priority
              aria-hidden="true"
              className="size-7 object-contain sm:size-8"
            />
            <span className="text-foreground text-base font-bold tracking-tight whitespace-nowrap">
              {siteConfig.name}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="bg-muted/60 hidden items-center gap-1 rounded-full p-1 md:flex"
        >
          {siteConfig.navigation.map((item, index) => {
            const isActive = index === 0 && activeSection === SECTION_IDS.top;

            return (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="bg-background shadow-subtle absolute inset-0 -z-10 rounded-full"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          <Button asChild size="sm" className="hidden rounded-full px-4 font-medium sm:inline-flex">
            <a href={`#${SECTION_IDS.top}`}>
              Explore App
              <ArrowUpRight className="ml-1 size-3.5" aria-hidden="true" />
            </a>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="size-4" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72" data-lenis-prevent>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left">
                  <Image
                    src="/images/visuti-emblem.png"
                    alt=""
                    width={28}
                    height={28}
                    aria-hidden="true"
                    className="size-7 object-contain"
                  />
                  <span>{siteConfig.name}</span>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1 px-2">
                {siteConfig.navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-foreground hover:bg-muted rounded-full px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <Button asChild className="mt-4 rounded-full">
                  <a href={`#${SECTION_IDS.top}`} onClick={() => setMobileOpen(false)}>
                    Explore App
                    <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
