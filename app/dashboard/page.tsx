import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { Link2 } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { getLinksForUser } from "@/data/links";
import { LinksManager } from "@/components/dashboard/links-manager";

export const metadata: Metadata = {
  title: "Your links — snip.",
};

export default async function DashboardPage() {
  const { userId } = await auth.protect();
  const links = await getLinksForUser(userId);

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-8 sm:py-8">
        <header className="flex items-center justify-between border-b border-border/70 pb-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="snip home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Link2 aria-hidden="true" size={19} />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              snip<span className="text-primary">.</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to home
            </Link>
            <UserButton />
          </div>
        </header>

        <section className="flex flex-col justify-between gap-5 py-9 sm:flex-row sm:items-end sm:py-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Your workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Your links, all in one place.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Create a clean link, keep destinations up to date, and share with confidence.
            </p>
          </div>
        </section>

        <LinksManager links={links} />

        <footer className="mt-10 border-t border-border/70 py-5 text-center text-xs text-muted-foreground">
          Short links. Room to grow.
        </footer>
      </div>
    </main>
  );
}
