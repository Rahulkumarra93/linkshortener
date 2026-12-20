"use client";

import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { useState, useTransition } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Link2,
  LoaderCircle,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Link } from "@/db/schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { createLink, deleteLink, updateLink } from "@/app/dashboard/actions";

type FieldErrors = Partial<Record<"originalUrl" | "shortCode", string>>;

function formatCreatedAt(date: Date) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

export function LinksManager({ links }: { links: Link[] }) {
  const router = useRouter();
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingLink, setDeletingLink] = useState<Link | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  function resetForm() {
    setOriginalUrl("");
    setShortCode("");
    setEditingId(null);
    setFieldErrors({});
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    startTransition(async () => {
      try {
        const result = editingId
          ? await updateLink({ id: editingId, originalUrl, shortCode })
          : await createLink({ originalUrl, shortCode });

        if (!result.ok) {
          setError(result.message);
          setFieldErrors(result.fieldErrors ?? {});
          return;
        }

        setSuccess(result.message);
        resetForm();
        router.refresh();
      } catch {
        setError("We couldn't save your link. Please try again.");
      }
    });
  }

  function handleDelete() {
    if (!deletingLink) return;

    startTransition(async () => {
      try {
        const result = await deleteLink({ id: deletingLink.id });

        if (!result.ok) {
          setError(result.message);
          setDeletingLink(null);
          return;
        }

        setError("");
        setSuccess(result.message);
        setDeletingLink(null);
        if (editingId === deletingLink.id) resetForm();
        router.refresh();
      } catch {
        setError("We couldn't delete this link. Please try again.");
      }
    });
  }

  async function copyLink(link: Link) {
    try {
      await navigator.clipboard.writeText(
        new URL(`/${link.shortCode}`, window.location.origin).toString(),
      );
      setError("");
      setCopiedId(link.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setError("Your browser couldn't copy the link. Copy it from the list instead.");
    }
  }

  function editLink(link: Link) {
    setEditingId(link.id);
    setOriginalUrl(link.originalUrl);
    setShortCode(link.shortCode);
    setFieldErrors({});
    setError("");
    setSuccess("");
  }

  return (
    <div className="grid items-start gap-5 lg:gap-6 lg:grid-cols-[minmax(17rem,0.72fr)_minmax(0,1.28fr)]">
      <Card className="border-border/70 bg-card/80 shadow-xl shadow-foreground/[0.04] backdrop-blur-xl transition-shadow duration-300 hover:shadow-primary/5">
        <CardHeader>
          <CardTitle>{editingId ? "Edit your link" : "Create a short link"}</CardTitle>
          <CardDescription>
            {editingId
              ? "Update the destination or choose a new short code."
              : "Turn a long URL into something easy to share."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate>
            <FieldGroup>
              <Field data-invalid={Boolean(fieldErrors.originalUrl)}>
                <FieldLabel htmlFor="original-url">Destination URL</FieldLabel>
                <Input
                  id="original-url"
                  name="originalUrl"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://example.com/your-page"
                  value={originalUrl}
                  onChange={(event) => {
                    setOriginalUrl(event.target.value);
                    setError("");
                    setFieldErrors((current) => ({ ...current, originalUrl: undefined }));
                  }}
                  aria-invalid={Boolean(fieldErrors.originalUrl)}
                  disabled={isPending}
                />
                {fieldErrors.originalUrl ? (
                  <FieldError>{fieldErrors.originalUrl}</FieldError>
                ) : (
                  <FieldDescription>Use a complete http:// or https:// URL.</FieldDescription>
                )}
              </Field>

              <Field data-invalid={Boolean(fieldErrors.shortCode)}>
                <FieldLabel htmlFor="short-code">Custom short code</FieldLabel>
                <Input
                  id="short-code"
                  name="shortCode"
                  autoComplete="off"
                  placeholder="e.g. summer-drop"
                  value={shortCode}
                  onChange={(event) => {
                    setShortCode(event.target.value);
                    setError("");
                    setFieldErrors((current) => ({ ...current, shortCode: undefined }));
                  }}
                  aria-invalid={Boolean(fieldErrors.shortCode)}
                  disabled={isPending}
                />
                {fieldErrors.shortCode ? (
                  <FieldError>{fieldErrors.shortCode}</FieldError>
                ) : (
                  <FieldDescription>
                    3–30 letters, numbers, hyphens, or underscores.
                  </FieldDescription>
                )}
              </Field>

              {error && (
                <Alert variant="destructive" className="motion-enter">
                  <AlertTitle>We couldn’t complete that action</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {success && (
                <Alert className="motion-enter border-signal/20 bg-signal/5">
                  <Check aria-hidden="true" />
                  <AlertTitle>{success}</AlertTitle>
                </Alert>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20"
                >
                  {isPending ? (
                    <LoaderCircle
                      aria-hidden="true"
                      data-icon="inline-start"
                      className="animate-spin"
                    />
                  ) : editingId ? (
                    <Check aria-hidden="true" data-icon="inline-start" />
                  ) : (
                    <Plus aria-hidden="true" data-icon="inline-start" />
                  )}
                  {editingId ? "Save changes" : "Create link"}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={resetForm}
                    disabled={isPending}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      <Card id="links" className="scroll-mt-6 border-border/70 bg-card/80 shadow-xl shadow-foreground/[0.04] backdrop-blur-xl">
        <CardHeader className="flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>Your links</CardTitle>
            <CardDescription className="mt-1">
              All your short links, in one place.
            </CardDescription>
          </div>
          <Badge variant="secondary">{links.length} {links.length === 1 ? "link" : "links"}</Badge>
        </CardHeader>
        <CardContent>
          {deletingLink && (
            <Alert variant="destructive" className="motion-enter mb-4">
              <Trash2 aria-hidden="true" />
              <AlertTitle>Delete /{deletingLink.shortCode}?</AlertTitle>
              <AlertDescription className="flex flex-col gap-3">
                Anyone using this short link will no longer be redirected.
                <span className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setDeletingLink(null)}
                    disabled={isPending}
                  >
                    Keep link
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={isPending}
                  >
                    {isPending ? "Deleting…" : "Delete link"}
                  </Button>
                </span>
              </AlertDescription>
            </Alert>
          )}

          {links.length === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Link2 aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>Your first short link is one step away</EmptyTitle>
                <EmptyDescription>
                  Add a destination on the left and we’ll make a link you can share.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <ul>
              {links.map((link, index) => (
                <li
                  key={link.id}
                  className="link-row group flex flex-col gap-3 rounded-xl border border-transparent px-3 py-4 transition-all duration-200 hover:border-border/80 hover:bg-muted/40 first:pt-4 last:pb-4"
                >
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-200 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Link2 aria-hidden="true" size={17} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <NextLink
                            href={`/${link.shortCode}`}
                            className="rounded-md bg-primary/10 px-2 py-1 font-mono text-sm font-medium text-primary underline-offset-4 transition-colors hover:bg-primary/15 hover:underline"
                          >
                            /{link.shortCode}
                          </NextLink>
                          <span className="text-xs text-muted-foreground">
                            Created {formatCreatedAt(link.createdAt)}
                          </span>
                        </div>
                        <a
                          href={link.originalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 block max-w-full truncate text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                          title={link.originalUrl}
                        >
                          {link.originalUrl}
                          <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 pl-12 sm:pl-0">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => copyLink(link)}
                        disabled={isPending}
                        className="transition-colors duration-200 hover:text-primary"
                        aria-label={`Copy short link /${link.shortCode}`}
                      >
                        {copiedId === link.id ? (
                          <Check aria-hidden="true" data-icon="inline-start" />
                        ) : (
                          <Copy aria-hidden="true" data-icon="inline-start" />
                        )}
                        {copiedId === link.id ? "Copied" : "Copy"}
                      </Button>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => editLink(link)}
                        disabled={isPending}
                        className="transition-colors duration-200 hover:text-primary"
                        aria-label={`Edit /${link.shortCode}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => setDeletingLink(link)}
                        disabled={isPending}
                        className="transition-colors duration-200 hover:text-destructive"
                        aria-label={`Delete /${link.shortCode}`}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  {index < links.length - 1 && <Separator className="mx-3" />}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
