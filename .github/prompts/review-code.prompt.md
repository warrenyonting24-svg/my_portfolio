---
description: "Review code for bugs, security, performance, accessibility, and maintainability"
argument-hint: "Specify files or changes to review"
---

Independently review the requested changes or files: ${input:Files or changes}

Do not modify files.

1. Inspect the diff and relevant context.
2. Identify confirmed bugs, regressions, security risks, performance issues, accessibility defects, and maintainability concerns.
3. Include severity, file location, impact, and a recommended fix.
4. Separate confirmed findings from unverified concerns.
5. Check for missing test coverage.
6. Report build and browser verification gaps explicitly.
