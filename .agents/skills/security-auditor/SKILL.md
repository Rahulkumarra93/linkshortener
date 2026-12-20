---
name: security-auditor
description: Performs a repository-wide defensive security audit when the user asks for a security audit or to analyze a codebase for vulnerabilities. Collects evidence-backed findings and delegates each confirmed issue to a Security Issue Fixer agent in parallel.
user-invocable: true
---

# Security Auditor

Use this skill whenever the user asks for a security audit, a codebase-wide security review, or analysis of a codebase for vulnerabilities.

## Workflow

1. **Set scope.** Audit the current repository/workspace the user asked about. If the request targets a third-party system or requires interacting with a live target, stop and clarify authorization; do not probe external systems.
2. **Inspect the whole repository.** Review application source, route handlers, server actions, authentication and authorization, data access, configuration, dependency manifests, migrations, tests, and deployment-related files. Skip generated output, vendored code, and installed dependencies unless the user specifically asks about them. Never print or copy secret values into reports or subagent prompts.
3. **Find and verify issues.** Prefer read-only source inspection and trace untrusted input through relevant data flows. Do not run exploit payloads, attack live services, or make external requests. Include only actionable, evidence-supported vulnerabilities; check callers and surrounding controls before reporting. Deduplicate related symptoms.
4. **Record each finding** with a stable identifier, severity, affected file and line, concise evidence/root cause, realistic impact, relevant preconditions, and confidence. Keep speculative concerns separate from confirmed findings.
5. **Delegate confirmed findings.** After assembling the finding list, start one `Security Issue Fixer` subagent per confirmed finding, in parallel. Give each agent only the evidence and local code context necessary for its assigned issue, plus applicable repository instructions. Ask it to verify the issue and return a focused defensive fix and validation guidance. Check the agent profile's actual permissions first; never claim it edited files or ran tests unless it did. If it is read-only, review its proposal and implement the verified minimal fix in the main session. Avoid concurrent edits to overlapping files.
6. **Validate and review.** Run focused existing tests/checks for changes, inspect the final diff, and confirm fixes address the root cause without unrelated edits. Report any failed checks or issues that could not be fixed; do not present unverified proposals as completed fixes.

## Final report

Summarize the audit scope and list findings by severity, with file/line references, impact, and status (fixed, proposed, or unresolved). Include the delegated agents' outcomes and validation results. If no actionable issues are found, say so and note any meaningful scope limitations.
