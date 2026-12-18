import { z } from "zod";

export const originalUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL.")
  .refine(
    (value) => /^https?:/i.test(value),
    "Use a URL that starts with http:// or https://.",
  );

export const shortCodeSchema = z
  .string()
  .trim()
  .transform((value) => value.toLowerCase())
  .refine(
    (value) => value === "" || /^[a-z0-9_-]{3,30}$/.test(value),
    "Use 3–30 letters, numbers, hyphens, or underscores.",
  )
  .refine((value) => value !== "dashboard", "That short code is reserved.");

export const createLinkSchema = z
  .object({
    originalUrl: originalUrlSchema,
    shortCode: shortCodeSchema,
  })
  .strict();

export const updateLinkSchema = z
  .object({
    id: z.number().int().positive(),
    originalUrl: originalUrlSchema,
    shortCode: shortCodeSchema,
  })
  .strict();

export const deleteLinkSchema = z
  .object({ id: z.number().int().positive() })
  .strict();

export type LinkActionInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;
export type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;
export type LinkFieldErrors = Partial<
  Record<"originalUrl" | "shortCode", string>
>;

export function getLinkFieldErrors(error: z.ZodError): LinkFieldErrors {
  const fieldErrors: LinkFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      (field === "originalUrl" || field === "shortCode") &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}
