"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowUpRight, SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button, buttonVariants } from "@/components/ui/button";

export function LandingAuthActions() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Toggle light and dark mode"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <SunMoon aria-hidden="true" />
      </Button>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button variant="ghost" size="sm">Log in</Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button size="default">
            Get started
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <Link
          href="/dashboard"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Dashboard
        </Link>
        <UserButton />
      </Show>
    </div>
  );
}
