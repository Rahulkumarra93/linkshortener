---
applyTo: "**/*.{ts,tsx}"
---

# Data mutations

- Perform all application data mutations through Next.js Server Actions (Server Functions). Do not mutate data from Route Handlers, Server Components, or directly from client components.
- Invoke Server Actions from Client Components. Do not pass them as native form actions that receive `FormData`.
- Give every Server Action an explicit, strict TypeScript argument type. Do not use `FormData` for action arguments; use a typed object (or other specific shape) instead.
- Validate every value received by a Server Action with a Zod schema before using it. Keep the action argument type aligned with the schema, preferably using `z.infer`.
- Server Actions must delegate database work to helper functions in the root `/data` directory. They must not import or call Drizzle directly, execute raw SQL, or contain database queries.
- Keep Drizzle ORM queries inside `/data` helpers. Helpers should encapsulate the database access and be called by Server Actions; do not use raw SQL for these queries.
