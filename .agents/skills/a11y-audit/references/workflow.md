# Modular workflow
1. Setup: verify scope, WCAG version/level, environment, client policy, tools and permissions.
2. Testing: record actual coverage and evidence; distinguish human observations from automated checks.
3. Listing: identify affected element, location, behavior, candidate criterion and evidence; group only equivalent failures with compatible fixes and approved grouping rules.
4. Reporter: write clear title, reproduction steps, actual and expected results, impact, solution, evidence and other occurrences (OO).
5. Pre-triage: quick gate; PASS, FAIL or PENDING. Record content fingerprint and Wiki trace.
6. Upload: require current PASS plus explicit permission, verify destination and search for duplicates before creation. On uncertain result search before retrying. Read back ticket and record its key.
7. Post-triage: comprehensive expert and Jira review, independent of pre-triage.
8. Feedback: propose corrections; apply only authorized edits; repeat affected review.
9. Delivery: reconcile coverage, issue counts, unresolved findings and ticket links.
10. BFV: retest actual fixes and OOs; record QA passed/failed/on hold only as supported.
No Jira project: perform comprehensive review in the report instead. Do not assume external workflow status names; map them per project.