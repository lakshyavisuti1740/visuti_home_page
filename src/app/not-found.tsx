import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <Container
      size="narrow"
      className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center"
    >
      <p className="text-muted-foreground font-mono text-xs font-medium tracking-widest uppercase">
        404 &middot; Not Found
      </p>
      <h1 className="text-foreground mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
        The requested route does not exist or may have been moved.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">
          <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
          Back to home
        </Link>
      </Button>
    </Container>
  );
}
