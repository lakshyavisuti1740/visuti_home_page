"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  GraduationCap,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { FoundationPlayground } from "@/components/shared/foundation-playground";
import { MOTION_TIMINGS, SECTION_IDS } from "@/constants";
import { cn } from "@/lib/utils";

type FeatureKey = "predictor" | "choice" | "cutoffs" | "alerts";

interface HeroFeature {
  id: FeatureKey;
  title: string;
  subtitle: string;
  badge: string;
  accentHex: string;
  softBgClass: string;
  icon: LucideIcon;
  positionClass: string;
  floatDelay: number;
}

const heroFeatures: readonly HeroFeature[] = [
  {
    id: "predictor",
    title: "College Predictor",
    subtitle: "Rank, quota & budget matching",
    badge: "AI Predictor",
    accentHex: "#1756BA",
    softBgClass: "bg-[#1756BA]/10 text-[#1756BA] dark:bg-[#1756BA]/20 dark:text-[#6ea8ff]",
    icon: GraduationCap,
    positionClass: "md:top-6 md:left-0 lg:-left-2",
    floatDelay: 0,
  },
  {
    id: "choice",
    title: "AI Choice Filling",
    subtitle: "Smart MCC & state order",
    badge: "Choice Maker",
    accentHex: "#087665",
    softBgClass: "bg-[#087665]/10 text-[#087665] dark:bg-[#17b398]/20 dark:text-[#5eead4]",
    icon: ListChecks,
    positionClass: "md:top-10 md:right-0 lg:-right-2",
    floatDelay: 0.4,
  },
  {
    id: "cutoffs",
    title: "Cutoffs & Fees",
    subtitle: "Compare ranks, stipend & bonds",
    badge: "Insights",
    accentHex: "#F57101",
    softBgClass: "bg-[#F57101]/10 text-[#c95900] dark:bg-[#F57101]/20 dark:text-[#fdba74]",
    icon: BarChart3,
    positionClass: "md:bottom-10 md:left-0 lg:-left-2",
    floatDelay: 0.8,
  },
  {
    id: "alerts",
    title: "Live Alerts & Mentors",
    subtitle: "Round updates & 1:1 support",
    badge: "Real-Time",
    accentHex: "#F90275",
    softBgClass: "bg-[#F90275]/10 text-[#c2005b] dark:bg-[#F90275]/20 dark:text-[#f9a8d4]",
    icon: BellRing,
    positionClass: "md:bottom-6 md:right-0 lg:-right-2",
    floatDelay: 1.2,
  },
];

function PhoneScreenContent({ active }: { active: FeatureKey }) {
  if (active === "predictor") {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-[#1756BA]/8 p-3 dark:bg-[#1756BA]/15">
          <p className="text-[10px] font-semibold tracking-wider text-[#1756BA] uppercase dark:text-[#7db3ff]">
            NEET College Predictor
          </p>
          <div className="border-border/80 bg-background mt-2 flex items-center gap-2 rounded-xl border px-2.5 py-1.5">
            <Search className="text-muted-foreground size-3.5" aria-hidden="true" />
            <span className="text-foreground text-[11px] font-medium">AIR 12,450 · General</span>
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-[#1756BA] px-2 py-0.5 text-[9px] font-medium text-white">
              AIQ 15%
            </span>
            <span className="bg-background text-muted-foreground rounded-full px-2 py-0.5 text-[9px] font-medium">
              State 85%
            </span>
            <span className="bg-background text-muted-foreground rounded-full px-2 py-0.5 text-[9px] font-medium">
              MBBS
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { name: "Govt. Medical College", tag: "High Chance", color: "#2B8F30" },
            { name: "State Medical Institute", tag: "Good Match", color: "#087665" },
            { name: "Deemed Univ. Campus", tag: "Safe Option", color: "#F8980E" },
          ].map((college) => (
            <div
              key={college.name}
              className="border-border/70 bg-card flex items-center justify-between rounded-xl border px-2.5 py-2"
            >
              <div>
                <p className="text-foreground text-[11px] font-semibold">{college.name}</p>
                <p className="text-muted-foreground text-[9px]">MBBS · Closing Trend</p>
              </div>
              <span
                style={{ backgroundColor: `${college.color}18`, color: college.color }}
                className="rounded-full px-2 py-0.5 text-[9px] font-semibold"
              >
                {college.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "choice") {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-[#087665]/10 p-3 dark:bg-[#17b398]/15">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold tracking-wider text-[#087665] uppercase dark:text-[#5eead4]">
              AI Choice List
            </p>
            <Sparkles className="size-3.5 text-[#087665] dark:text-[#5eead4]" aria-hidden="true" />
          </div>
          <p className="text-foreground mt-1 text-xs font-semibold">Optimized Preference Order</p>
        </div>

        <div className="space-y-2">
          {[
            { rank: "01", label: "Top AIQ Govt. College", type: "Dream" },
            { rank: "02", label: "Home State Priority", type: "Target" },
            { rank: "03", label: "Low-Bond Govt. Seat", type: "Target" },
            { rank: "04", label: "Verified Backup Seat", type: "Safe" },
          ].map((item) => (
            <div
              key={item.rank}
              className="border-border/70 bg-card flex items-center gap-2.5 rounded-xl border px-2.5 py-2"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#087665] font-mono text-[10px] font-bold text-white">
                {item.rank}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-foreground truncate text-[11px] font-medium">{item.label}</p>
              </div>
              <span className="bg-muted text-muted-foreground rounded-full px-1.5 py-0.5 text-[9px] font-medium">
                {item.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "cutoffs") {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-[#F57101]/10 p-3 dark:bg-[#F57101]/15">
          <p className="text-[10px] font-semibold tracking-wider text-[#c95900] uppercase dark:text-[#fdba74]">
            Cutoffs &amp; Fee Compare
          </p>
          <p className="text-foreground mt-1 text-xs font-semibold">Round-wise Trend View</p>
        </div>

        <div className="border-border/70 bg-card space-y-2.5 rounded-2xl border p-3">
          {[
            { label: "Round 1 Cutoff", pct: "84%", color: "#F57101" },
            { label: "Round 2 Cutoff", pct: "68%", color: "#F8980E" },
            { label: "Mop-Up Round", pct: "54%", color: "#087665" },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-muted-foreground font-medium">{bar.label}</span>
                <span className="text-foreground font-semibold">Verified</span>
              </div>
              <div className="bg-muted h-2 overflow-hidden rounded-full">
                <div
                  className="h-full rounded-full"
                  style={{ width: bar.pct, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="border-border/70 bg-card rounded-xl border p-2.5">
            <p className="text-muted-foreground text-[9px]">Annual Fees</p>
            <p className="text-foreground mt-0.5 text-[11px] font-bold">Compare Side-by-Side</p>
          </div>
          <div className="border-border/70 bg-card rounded-xl border p-2.5">
            <p className="text-muted-foreground text-[9px]">Bond / Stipend</p>
            <p className="text-foreground mt-0.5 text-[11px] font-bold">State Rules Ready</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-[#F90275]/10 p-3 dark:bg-[#F90275]/15">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold tracking-wider text-[#c2005b] uppercase dark:text-[#f9a8d4]">
            Live Alerts &amp; Mentors
          </p>
          <span className="size-2 rounded-full bg-[#F90275]" />
        </div>
        <p className="text-foreground mt-1 text-xs font-semibold">Counselling Updates</p>
      </div>

      <div className="space-y-2">
        {[
          { title: "MCC Round Schedule", desc: "New official notice published", dot: "#F90275" },
          { title: "State Merit List", desc: "PDF alert & rank tracking", dot: "#BE0124" },
          { title: "1:1 Expert Mentor", desc: "Document & NRI quota check", dot: "#087665" },
        ].map((alert) => (
          <div
            key={alert.title}
            className="border-border/70 bg-card flex items-start gap-2.5 rounded-xl border p-2.5"
          >
            <span
              className="mt-1 size-2 shrink-0 rounded-full"
              style={{ backgroundColor: alert.dot }}
            />
            <div>
              <p className="text-foreground text-[11px] font-semibold">{alert.title}</p>
              <p className="text-muted-foreground text-[9px]">{alert.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("predictor");

  return (
    <section
      id={SECTION_IDS.top}
      className="relative -mt-20 flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle Brand Ambient Prism Glows inspired by the Folded V emblem */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 size-[28rem] rounded-full bg-[#087665]/10 blur-3xl dark:bg-[#17b398]/12" />
        <div className="absolute top-28 left-1/3 size-[22rem] rounded-full bg-[#1756BA]/8 blur-3xl dark:bg-[#1756BA]/12" />
        <div className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-[#F8980E]/10 blur-3xl dark:bg-[#F57101]/10" />
        <div className="absolute bottom-8 left-12 size-[18rem] rounded-full bg-[#F90275]/8 blur-3xl dark:bg-[#F90275]/10" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Mobile Screen Mockup + 4 Main Features Around All 4 Sides */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="relative mx-auto flex max-w-[660px] flex-col items-center justify-center gap-6 md:min-h-[540px] md:flex-row">
              {/* Sleek Smartphone Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: MOTION_TIMINGS.enter }}
                className="relative z-10 w-[268px] shrink-0 sm:w-[288px]"
              >
                <div className="relative rounded-[2.85rem] border-[7px] border-[#1f332e] bg-[#162622] p-2 shadow-[var(--shadow-elevated)] dark:border-[#2a453f]">
                  {/* Dynamic Island / Speaker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-4 left-1/2 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-[#0b1412]"
                  >
                    <span className="size-1.5 rounded-full bg-[#24423b]" />
                  </div>

                  {/* Screen */}
                  <div className="bg-background relative flex h-[488px] flex-col overflow-hidden rounded-[2.2rem] px-3.5 pt-3.5 pb-3">
                    {/* Status Bar */}
                    <div className="text-foreground flex items-center justify-between px-1 pb-3 text-[10px] font-semibold">
                      <span>9:41</span>
                      <div className="flex items-center gap-1.5">
                        <Wifi className="size-3" aria-hidden="true" />
                        <span className="border-foreground/60 relative inline-block h-2.5 w-4 rounded-[3px] border p-[1px]">
                          <span className="block h-full w-4/5 rounded-[1px] bg-[#087665]" />
                        </span>
                      </div>
                    </div>

                    {/* In-App Header */}
                    <div className="border-border/60 mb-3 flex items-center justify-between border-b pb-2.5">
                      <div className="flex items-center gap-2">
                        <Image
                          src="/images/visuti-emblem.png"
                          alt="Visuti Career"
                          width={24}
                          height={24}
                          className="size-6 object-contain"
                        />
                        <div className="leading-tight">
                          <p className="text-foreground text-[11px] font-bold tracking-tight">
                            Visuti Career
                          </p>
                          <p className="text-muted-foreground text-[9px]">NEET Guidance App</p>
                        </div>
                      </div>
                      <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold">
                        LIVE
                      </span>
                    </div>

                    {/* Animated Screen Body */}
                    <div className="flex-1 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeFeature}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.24, ease: MOTION_TIMINGS.enter }}
                        >
                          <PhoneScreenContent active={activeFeature} />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Bottom In-App Navigation */}
                    <div className="border-border/60 bg-muted/60 mt-3 grid grid-cols-4 gap-1 rounded-2xl border p-1">
                      {heroFeatures.map((feature) => {
                        const Icon = feature.icon;
                        const isActive = activeFeature === feature.id;
                        return (
                          <button
                            key={feature.id}
                            type="button"
                            onClick={() => setActiveFeature(feature.id)}
                            aria-label={`Preview ${feature.title} screen`}
                            className={cn(
                              "flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-colors",
                              isActive
                                ? "bg-background text-primary shadow-subtle"
                                : "text-muted-foreground hover:text-foreground",
                            )}
                          >
                            <Icon className="size-3.5" aria-hidden="true" />
                            <span className="text-[8px] font-semibold">
                              {feature.title.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Home Indicator */}
                    <div
                      aria-hidden="true"
                      className="bg-foreground/20 mx-auto mt-2.5 h-1 w-24 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* 4 Main Features around the 4 Sides of the Mobile Screen */}
              <div className="grid w-full grid-cols-2 gap-3 md:contents">
                {heroFeatures.map((feature) => {
                  const Icon = feature.icon;
                  const isActive = activeFeature === feature.id;

                  return (
                    <motion.button
                      key={feature.id}
                      type="button"
                      onClick={() => setActiveFeature(feature.id)}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.15 + feature.floatDelay * 0.25,
                        ease: MOTION_TIMINGS.enter,
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      aria-pressed={isActive}
                      className={cn(
                        "border-border/80 bg-card/95 focus-visible:ring-ring z-20 flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left shadow-[var(--shadow-card)] backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:outline-none md:absolute md:w-[192px] lg:w-[200px]",
                        feature.positionClass,
                        isActive && "border-primary/60 ring-primary/20 ring-2",
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex size-9 items-center justify-center rounded-xl",
                            feature.softBgClass,
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold"
                          style={{
                            backgroundColor: `${feature.accentHex}16`,
                            color: feature.accentHex,
                          }}
                        >
                          {feature.badge}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-foreground text-xs font-semibold tracking-tight sm:text-sm">
                          {feature.title}
                        </p>
                        <p className="text-muted-foreground text-[11px] leading-snug">
                          {feature.subtitle}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Hero Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: MOTION_TIMINGS.enter }}
            className="order-1 space-y-6 lg:order-2 lg:col-span-5"
          >
            <Badge
              variant="secondary"
              className="border-primary/15 bg-card text-secondary-foreground gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] shadow-[var(--shadow-subtle)]"
            >
              <Image
                src="/images/visuti-emblem.png"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="size-4 object-contain"
              />
              Visuti Edu &amp; Tech · NEET Platform
            </Badge>

            <h1 className="text-foreground text-4xl leading-[1.12] font-bold tracking-tight text-balance sm:text-5xl">
              Smart Guidance for Your <span className="text-primary">Medical Journey.</span>
            </h1>

            <p className="text-muted-foreground text-base leading-relaxed text-pretty sm:text-lg">
              Predict best-fit medical colleges, build AI-powered choice filling lists, compare real
              cutoffs and fees, and stay ahead with live counselling alerts — all inside the Visuti
              Career experience.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                className="rounded-full px-6"
                onClick={() => {
                  const order: FeatureKey[] = ["predictor", "choice", "cutoffs", "alerts"];
                  const next = order[(order.indexOf(activeFeature) + 1) % order.length];
                  setActiveFeature(next);
                }}
              >
                Explore Features
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
              <FoundationPlayground />
            </div>

            {/* Clean Factual Highlights Strip */}
            <div className="border-border/70 grid grid-cols-3 gap-3 border-t pt-6">
              {[
                { label: "AIQ & State", sub: "Counselling" },
                { label: "UG & PG", sub: "MBBS · BDS · AYUSH" },
                { label: "Data-Driven", sub: "Verified Tools" },
              ].map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <p className="text-foreground flex items-center gap-1 text-xs font-semibold sm:text-sm">
                    <CheckCircle2 className="text-primary size-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </p>
                  <p className="text-muted-foreground text-[11px]">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Folded V Accent Bar */}
            <div className="flex items-center gap-2 pt-1">
              <ShieldCheck className="text-primary size-4" aria-hidden="true" />
              <span className="text-muted-foreground text-xs">
                Tap any feature card around the phone to preview the app live.
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
