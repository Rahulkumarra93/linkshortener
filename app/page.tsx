import { Suspense } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChartNoAxesCombined,
  Link2,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Show, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import { LandingAuthActions } from "@/components/landing-auth-actions";

const features = [
  {
    icon: Link2,
    title: "Links that look the part",
    description:
      "Turn long, forgettable URLs into clean links people actually want to click.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Know what’s working",
    description:
      "See every click at a glance and learn which channels bring people in.",
  },
  {
    icon: ShieldCheck,
    title: "Built to be dependable",
    description:
      "Keep your links organized in one place and ready whenever you need them.",
  },
];

const chartBars = ["h-10", "h-16", "h-12", "h-20", "h-14", "h-24", "h-16", "h-28", "h-20", "h-32"];

export default function Home() {
  return (
    <div className="ambient-shell flex min-h-screen flex-1 flex-col">
      <header className="motion-enter mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a href="#" className="flex items-center gap-2.5" aria-label="snip home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-transform duration-300 hover:-rotate-6 hover:scale-105">
            <Link2 aria-hidden="true" size={19} />
          </span>
          <span className="text-xl font-semibold tracking-tight">snip<span className="text-signal">.</span></span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <a className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#features">
            Features
          </a>
          <a className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground" href="#how-it-works">
            How it works
          </a>
        </nav>

        <LandingAuthActions />
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="motion-enter motion-enter-delay-1 max-w-xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm shadow-primary/10 sm:text-sm">
              <Sparkles aria-hidden="true" size={15} />
              The link tool for what’s next
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Make every link
              <span className="mt-1 block bg-gradient-to-r from-primary via-primary to-signal bg-clip-text text-transparent">
                work harder.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Shorten the messy URLs. Share the good stuff. See what gets the clicks.
              All your links, finally in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Suspense fallback={null}>
                <Show when="signed-out">
                  <SignUpButton mode="modal">
                    <Button size="lg" className="h-11 px-5 shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25">
                      Start for free
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <Link
                    href="/dashboard"
                    className={buttonVariants({ size: "lg", className: "h-11 px-5" })}
                  >
                    Go to your dashboard
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Show>
              </Suspense>
              <a
                href="#features"
                className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5" })}
              >
                Explore features
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="text-primary" size={15} />
                Free to get started
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check aria-hidden="true" className="text-primary" size={15} />
                No credit card needed
              </span>
            </div>
          </div>

          <div id="how-it-works" className="motion-enter motion-enter-delay-2 relative mx-auto w-full max-w-2xl scroll-mt-12">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/20 via-signal/10 to-transparent blur-2xl" aria-hidden="true" />
            <section aria-label="Preview of the snip link dashboard" className="relative rounded-[1.6rem] border border-border/80 bg-card/60 p-2.5 shadow-2xl shadow-primary/10 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 sm:p-3.5">
              <div className="overflow-hidden rounded-[1.1rem] border border-border/80 bg-muted/40">
                <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3.5 sm:px-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20">
                      <Link2 aria-hidden="true" size={16} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold tracking-tight">Your workspace</p>
                      <p className="text-xs text-muted-foreground">Good morning, Alex</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/20 bg-signal/10 px-2.5 py-1 text-[10px] font-semibold text-signal sm:text-xs">
                    <span className="motion-pulse size-1.5 rounded-full bg-signal" />
                    Sample preview
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="mb-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {[
                      ["Total clicks", "24.8k", "+18.2%"],
                      ["Active links", "128", "+12"],
                      ["Top channel", "Instagram", "Social"],
                    ].map(([label, value, note]) => (
                      <div key={label} className="group min-w-0 rounded-xl border border-border/80 bg-background/80 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 sm:p-4">
                        <p className="truncate text-[10px] font-medium text-muted-foreground sm:text-xs">{label}</p>
                        <p className="mt-2 truncate text-base font-semibold tracking-tight sm:text-xl">{value}</p>
                        <p className="mt-1 truncate text-[10px] font-medium text-signal sm:text-xs">{note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">Clicks over time</p>
                        <p className="mt-1 text-xs text-muted-foreground">Your links are getting noticed</p>
                      </div>
                      <span className="text-xs text-muted-foreground">Last 7 days</span>
                    </div>
                    <div aria-hidden="true" className="motion-bars mt-5 flex h-32 items-end gap-2 border-b border-border px-1">
                      {chartBars.map((height, index) => (
                        <div key={index} className="flex h-full flex-1 items-end">
                          <div className={`w-full rounded-t-md bg-gradient-to-t from-primary/60 to-signal/80 shadow-[0_0_16px_color-mix(in_oklch,var(--signal)_20%,transparent)] ${height}`} />
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                      <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                  </div>

                  <div className="group mt-4 rounded-xl border border-border bg-background p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-sm font-semibold">Recent links</p>
                      <span className="text-xs font-medium text-primary transition-colors group-hover:text-signal">View all</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-border py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                          <Link2 aria-hidden="true" size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">snip.to/summer-drop</p>
                          <p className="truncate text-[10px] text-muted-foreground">shop.example.com/summer-collection</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-medium">8.2k clicks</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-border py-3 pb-0">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                          <Link2 aria-hidden="true" size={15} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">snip.to/launch-day</p>
                          <p className="truncate text-[10px] text-muted-foreground">example.com/products/new-launch</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-medium">3.6k clicks</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="motion-float absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-border/80 bg-card/85 px-4 py-3 shadow-xl shadow-foreground/10 backdrop-blur-xl sm:flex lg:-left-8">
              <span className="flex size-8 items-center justify-center rounded-lg bg-signal/15 text-signal">
                <MousePointerClick aria-hidden="true" size={17} />
              </span>
              <div>
                <p className="text-xs font-semibold">Every click counts</p>
                <p className="text-[10px] text-muted-foreground">Track the little things</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-12 border-t border-border/60 bg-card/40 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
            <div className="motion-enter mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-signal sm:text-sm">Small links, big energy</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Everything your links need.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Spend less time managing URLs and more time getting your ideas out there.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {features.map(({ icon: Icon, title, description }, index) => (
                <article key={title} className="motion-enter group rounded-2xl border border-border/80 bg-background/75 p-6 shadow-sm shadow-foreground/[0.03] backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10 sm:p-7" style={{ animationDelay: `${index * 100}ms` }}>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <p className="mt-6 text-sm font-medium text-muted-foreground">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="motion-enter relative isolate flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-foreground via-foreground to-primary/80 px-6 py-10 text-background shadow-2xl shadow-primary/15 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-signal/20 blur-3xl" aria-hidden="true" />
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-background/70">
                <Zap aria-hidden="true" size={15} className="text-signal" />
                Ready when you are
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Make your next link a little more you.
              </h2>
              <p className="mt-3 leading-7 text-background/65">
                Start with a free account. Bring your links, we’ll keep them tidy.
              </p>
            </div>
            <Suspense fallback={null}>
              <Show when="signed-out">
                <SignUpButton mode="modal">
                  <Button size="lg" className="h-11 shrink-0 px-5">
                    Create your free account
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className={buttonVariants({
                    size: "lg",
                    className: "h-11 shrink-0 px-5",
                  })}
                >
                  Manage your links
                  <ArrowUpRight data-icon="inline-end" />
                </Link>
              </Show>
            </Suspense>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-border/70 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:px-8 lg:px-10">
        <a href="#" className="font-semibold tracking-tight text-foreground">snip<span className="text-signal">.</span></a>
        <p>Short links. Room to grow.</p>
        <a className="inline-flex items-center gap-1 transition-colors hover:text-foreground" href="#features">
          Made for your next big thing <ArrowRight aria-hidden="true" size={14} />
        </a>
      </footer>
    </div>
  );
}
