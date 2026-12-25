"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    // Replace with your structured observability logger (e.g. Sentry, OpenTelemetry).
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <Container
      size="narrow"
      className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center"
    >
      <div className="bg-destructive/10 text-destructive mb-5 flex size-12 items-center justify-center rounded-full">
        <AlertTriangle className="size-6" aria-hidden="true" />
      </div>
      <h1 className="text-foreground text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
        An unexpected error occurred while rendering this page. You can retry the operation or
        return later.
      </p>
      {error.digest ? (
        <p className="text-muted-foreground mt-3 font-mono text-xs">Digest: {error.digest}</p>
      ) : null}
      <Button className="mt-6" onClick={() => reset()}>
        <RotateCcw className="mr-2 size-4" aria-hidden="true" />
        Try again
      </Button>
    </Container>
  );
}
