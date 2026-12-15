---
applyTo: "**/*.{ts,tsx}"
---

# Authentication

- Clerk is the only authentication and authorization system for this app. Use `@clerk/nextjs`; do not add another provider or implement a separate credentials, session, or token-auth system.
- Before creating or changing authentication-related code, invoke and follow the `clerk-nextjs-patterns` skill. Use its guidance for the installed SDK version.
- Keep `clerkMiddleware()` in `proxy.ts` as session middleware. Protect each page, Route Handler, and Server Function that requires authentication at the resource itself, following the skill's patterns.
- Keep public resources public when the feature requires it; do not infer access policy. Use Clerk-supported verification for Clerk webhooks rather than user-session checks.
