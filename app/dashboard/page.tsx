import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { Activity, ArrowUpRight, Link2, Sparkles } from "lucide-react";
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
    <main className="ambient-shell flex-1">
      <div className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-8 sm:py-8">
        <header className="motion-enter flex items-center justify-between border-b border-border/70 pb-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="snip home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-300 hover:-rotate-6 hover:scale-105">
              <Link2 aria-hidden="true" size={19} />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              snip<span className="text-signal">.</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              Back to home
            </Link>
            <UserButton />
          </div>
        </header>

        <section className="motion-enter motion-enter-delay-1 flex flex-col justify-between gap-6 py-9 sm:flex-row sm:items-end sm:py-12">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-signal/20 bg-signal/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-signal">
              <Sparkles aria-hidden="true" size={14} />
              Your workspace
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Your links, <span className="bg-gradient-to-r from-primary to-signal bg-clip-text text-transparent">all in one place.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Create a clean link, keep destinations up to date, and share with confidence.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-border/70 bg-card/70 px-4 py-3 shadow-sm shadow-foreground/[0.03] backdrop-blur-xl">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Activity aria-hidden="true" size={18} />
            </span>
            <div>
              <p className="text-lg font-semibold leading-none tracking-tight">{links.length}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {links.length === 1 ? "active link" : "active links"}
              </p>
            </div>
            <span className="motion-pulse ml-1 size-2 rounded-full bg-signal" aria-label="Workspace active" />
          </div>
        </section>

        <div className="motion-enter motion-enter-delay-2">
          <LinksManager links={links} />
        </div>

        <footer className="mt-10 flex items-center justify-between border-t border-border/70 py-5 text-xs text-muted-foreground">
          <span>Short links. Room to grow.</span>
          <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
            snip home <ArrowUpRight aria-hidden="true" size={13} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
