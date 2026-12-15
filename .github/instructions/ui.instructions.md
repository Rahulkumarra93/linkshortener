---
applyTo: "app/**/*,components/**/*"
---

# UI implementation

- Build UI with the ShadCN UI components installed in `components/ui`; compose these components rather than creating custom UI components.
- Before adding or using a ShadCN component, consult the ShadCN skill for the current workflow. Check the installed components and project configuration first, then use the CLI and current component documentation when needed.
- Treat `components.json` as the source of truth for the ShadCN base, aliases, icon library, and styling setup. Do not assume APIs from a different base or copy outdated examples.
- Use semantic HTML for page structure, but do not hand-build controls or styled UI primitives that ShadCN provides. Add a custom component only when no suitable ShadCN component or composition works; keep it minimal.
- Prefer existing component variants and semantic theme tokens. Use `className` for layout and spacing, not to replace component styling or introduce unrelated visual systems.
- Preserve accessibility and responsive behavior. Use client components only when interactivity or browser APIs require them.
