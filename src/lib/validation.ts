import { z } from "zod";

/**
 * Shared validation schemas reusable across client forms and server actions/API routes.
 */
export const contactInquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
