import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FolderOpen } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";

describe("shared components", () => {
  it("renders SectionHeading with eyebrow, title, and description", () => {
    render(
      <SectionHeading
        eyebrow="01 · Foundation"
        title="Core architecture"
        description="Scalable setup"
      />,
    );

    expect(screen.getByText("01 · Foundation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Core architecture" })).toBeInTheDocument();
    expect(screen.getByText("Scalable setup")).toBeInTheDocument();
  });

  it("renders EmptyState with action slot", () => {
    render(
      <EmptyState
        icon={FolderOpen}
        title="No records yet"
        description="Create a record to get started."
        action={<Button>Create</Button>}
      />,
    );

    expect(screen.getByRole("heading", { name: "No records yet" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
  });

  it("renders accessible LoadingState status region", () => {
    render(<LoadingState rows={2} />);
    expect(screen.getByRole("status", { name: "Loading content" })).toBeInTheDocument();
  });
});
