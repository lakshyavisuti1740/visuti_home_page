import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";
import { AppError, getErrorMessage } from "@/lib/errors";
import { contactInquirySchema } from "@/lib/validation";

describe("cn utility", () => {
  it("merges conditional classes and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", false && "hidden", "px-4")).toBe("py-1 px-4");
  });
});

describe("error utilities", () => {
  it("preserves code and statusCode on AppError", () => {
    const err = new AppError("Not found", "NOT_FOUND", 404);
    expect(err.message).toBe("Not found");
    expect(err.code).toBe("NOT_FOUND");
    expect(err.statusCode).toBe(404);
    expect(getErrorMessage(err)).toBe("Not found");
  });

  it("returns fallback for unknown error values", () => {
    expect(getErrorMessage(null, "Fallback message")).toBe("Fallback message");
    expect(getErrorMessage("Custom error")).toBe("Custom error");
  });
});

describe("contactInquirySchema", () => {
  it("accepts a valid inquiry payload", () => {
    const result = contactInquirySchema.safeParse({
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "Analytical Engines Ltd",
      message: "Checking schema validation rules for Visuti Tech.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short message", () => {
    const result = contactInquirySchema.safeParse({
      name: "A",
      email: "not-an-email",
      message: "Short",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.length).toBeGreaterThanOrEqual(3);
    }
  });
});
