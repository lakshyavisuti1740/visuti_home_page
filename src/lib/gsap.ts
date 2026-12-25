"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP plugins exactly once on the client.
 * Prevents duplicate registrations across route transitions and HMR.
 */
export function registerGsap() {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
  isRegistered = true;
}

export { gsap, ScrollTrigger, useGSAP };
