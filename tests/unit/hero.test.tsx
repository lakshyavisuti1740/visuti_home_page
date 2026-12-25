import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "@/components/shared/hero-section";

describe("HeroSection", () => {
  it("renders headline and all 4 Visuti Career feature cards", () => {
    render(<HeroSection />);

    expect(
      screen.getByRole("heading", { name: /Smart Guidance for Your Medical Journey/i }),
    ).toBeInTheDocument();

    const cards = screen.getAllByRole("button").filter((btn) => btn.hasAttribute("aria-pressed"));
    expect(cards).toHaveLength(4);
    expect(screen.getByText("College Predictor")).toBeInTheDocument();
    expect(screen.getByText("AI Choice Filling")).toBeInTheDocument();
    expect(screen.getByText("Cutoffs & Fees")).toBeInTheDocument();
    expect(screen.getByText("Live Alerts & Mentors")).toBeInTheDocument();
  });

  it("updates pressed state when selecting a feature card", () => {
    render(<HeroSection />);

    const choiceCard = screen.getByRole("button", { name: /Choice Maker AI Choice Filling/i });
    expect(choiceCard).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(choiceCard);
    expect(choiceCard).toHaveAttribute("aria-pressed", "true");
  });
});
