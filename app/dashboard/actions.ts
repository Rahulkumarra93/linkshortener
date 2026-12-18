"use server";

import { randomBytes } from "node:crypto";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import {
  createLinkForUser,
  deleteLinkForUser,
  updateLinkForUser,
} from "@/data/links";
import {
  createLinkSchema,
  deleteLinkSchema,
  getLinkFieldErrors,
  updateLinkSchema,
  type DeleteLinkInput,
  type LinkActionInput,
  type UpdateLinkInput,
} from "@/lib/link-validation";

export type LinkActionResult =
  | { ok: true; message: string }
  | {
      ok: false;
      message: string;
      fieldErrors?: Partial<Record<"originalUrl" | "shortCode", string>>;
    };

function isUniqueConstraintViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  );
}

export async function createLink(input: LinkActionInput): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = createLinkSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: getLinkFieldErrors(parsed.error),
    };
  }

  const linkInput = parsed.data;
  let link;

  try {
    link = await createLinkForUser({
      clerkUserId: userId,
      originalUrl: linkInput.originalUrl,
      shortCode: linkInput.shortCode || randomBytes(5).toString("hex"),
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error)) {
      return {
        ok: false,
        message: "That short code is already in use. Choose another or leave it blank.",
      };
    }

    throw error;
  }

  revalidatePath("/dashboard");
  return { ok: true, message: `Your link /${link.shortCode} is ready.` };
}

export async function updateLink(input: UpdateLinkInput): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = updateLinkSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please correct the highlighted fields.",
      fieldErrors: getLinkFieldErrors(parsed.error),
    };
  }

  const linkInput = parsed.data;
  let link;

  try {
    link = await updateLinkForUser({
      id: linkInput.id,
      clerkUserId: userId,
      originalUrl: linkInput.originalUrl,
      shortCode: linkInput.shortCode || randomBytes(5).toString("hex"),
    });
  } catch (error) {
    if (isUniqueConstraintViolation(error)) {
      return {
        ok: false,
        message: "That short code is already in use. Choose another or leave it blank.",
      };
    }

    throw error;
  }

  if (!link) {
    return { ok: false, message: "This link could not be found or was removed." };
  }

  revalidatePath("/dashboard");
  return { ok: true, message: `Your link /${link.shortCode} was updated.` };
}

export async function deleteLink(input: DeleteLinkInput): Promise<LinkActionResult> {
  const { userId } = await auth.protect();
  const parsed = deleteLinkSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, message: "The selected link is invalid." };
  }

  const deleted = await deleteLinkForUser({
    id: parsed.data.id,
    clerkUserId: userId,
  });

  if (!deleted) {
    return { ok: false, message: "This link could not be found or was removed." };
  }

  revalidatePath("/dashboard");
  return { ok: true, message: "Your link was deleted." };
}
