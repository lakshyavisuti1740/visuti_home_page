import type { SiteConfig } from "@/types";
import { APP_CONSTANTS, SECTION_IDS } from "@/constants";

export const siteConfig: SiteConfig = {
  name: APP_CONSTANTS.NAME,
  shortName: "VC",
  description:
    "Visuti Career by Visuti Edu & Tech — Smart NEET counselling tools including College Predictor, AI Choice Filling Maker, Cutoffs & Fee Comparison, and Live Alerts.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? APP_CONSTANTS.DEFAULT_URL,
  locale: APP_CONSTANTS.DEFAULT_LOCALE,
  links: {
    x: "https://visuticareer.com",
  },
  navigation: [
    { label: "Features", href: `#${SECTION_IDS.top}` },
    { label: "Predictor", href: `#${SECTION_IDS.top}` },
    { label: "Choice Filling", href: `#${SECTION_IDS.top}` },
    { label: "Alerts", href: `#${SECTION_IDS.top}` },
  ],
};
