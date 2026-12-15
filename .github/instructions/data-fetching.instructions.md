---
applyTo: "**/*.{ts,tsx}"
---

# Data fetching

- Perform application data fetching in Server Components only. Do not fetch application data from Client Components, Route Handlers, or Server Actions.
- Server Components must call data-fetching helper functions from the root `/data` directory; do not put database access in components.
- Keep Drizzle ORM queries inside `/data` helpers. Server Components must not import or call Drizzle, execute raw SQL, or contain database queries.
- Keep `/data` helpers focused on wrapping Drizzle ORM queries, and call them from Server Components.
