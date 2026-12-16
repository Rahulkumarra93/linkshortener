"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingAuthActions() {
  return (
    <div className="flex items-center gap-2">
      <Show when="signed-out">
        <SignInButton>
          <Button variant="ghost" size="sm">Log in</Button>
        </SignInButton>
        <SignUpButton>
          <Button size="default">
            Get started
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </div>
  );
}
