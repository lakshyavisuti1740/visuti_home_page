import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  rows?: number;
  className?: string;
}

export function LoadingState({ rows = 3, className }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading content"
      className={cn("space-y-4", className)}
    >
      <Skeleton className="h-6 w-1/3" />
      <div className="space-y-2.5">
        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton key={index} className={cn("h-4", index === rows - 1 ? "w-4/5" : "w-full")} />
        ))}
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
