export const APP_CONSTANTS = {
  NAME: "Visuti Career",
  COMPANY: "Visuti Edu & Tech",
  DEFAULT_LOCALE: "en_IN",
  DEFAULT_URL: "http://localhost:3000",
  VERSION: "0.1.0",
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const MOTION_TIMINGS = {
  fast: 0.18,
  base: 0.32,
  slow: 0.55,
  enter: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const SECTION_IDS = {
  top: "top",
  foundation: "foundation",
  architecture: "architecture",
  motion: "motion",
  standards: "standards",
} as const;
