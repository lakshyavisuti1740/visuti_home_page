import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import { APP_CONSTANTS } from "@/constants";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const currentYear = await getCopyrightYear();

  return (
    <footer className="border-border bg-card/70 mt-auto border-t">
      <Container className="py-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <Link href="/" aria-label={siteConfig.name} className="inline-flex items-center gap-2">
              <Image
                src="/images/visuti-logo.png"
                alt={siteConfig.name}
                width={132}
                height={44}
                className="h-7 w-auto object-contain dark:hidden"
              />
              <span className="hidden items-center gap-2 dark:inline-flex">
                <Image
                  src="/images/visuti-emblem.png"
                  alt=""
                  width={26}
                  height={26}
                  aria-hidden="true"
                  className="size-6 object-contain"
                />
                <span className="text-foreground text-sm font-bold tracking-tight">
                  {siteConfig.name}
                </span>
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm text-xs leading-relaxed">
              {APP_CONSTANTS.COMPANY} — Smart medical admission and NEET counselling platform.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-primary text-xs font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <Separator className="my-6" />
        <div className="text-muted-foreground flex flex-col justify-between gap-2 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {APP_CONSTANTS.COMPANY}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">Next.js 16 &middot; React 19 &middot; TypeScript</p>
        </div>
      </Container>
    </footer>
  );
}
