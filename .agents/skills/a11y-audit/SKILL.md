---
name: a11y-audit
description: Coordinate digital accessibility audits or individual phases, including listing, reporting, quick pre-triage, authorized Jira upload, exhaustive post-triage, feedback and bug fix verification.
metadata:
  version: "10.0.0-public"
  language: es
---
# Accessibility audit
Read references/workflow.md and the relevant phase in references/triage.md or references/wiki.md. Resolve project configuration from the authorized private workspace; use assets/project-config.json as a template. Reuse confirmed context; ask only for missing essentials. Never mix customers. Do not invent findings or evidence.
## Routing
Execute only requested phases and mandatory dependencies. For review and upload of existing reports, skip testing, listing and reporter; do quick pre-triage, upload only current PASS with explicit authorization, then full post-triage. Existing Jira tickets go directly to post-triage. Review alone never authorizes writes.
## Safety
Default read-only. A PASS is not authorization. Validate live Wiki status, exact client verdict and normative WCAG separately. Unavailable evidence or unresolved conflicts block approval. Keep private guidelines, credentials and client data outside this public repository. Report actual actions and limitations.