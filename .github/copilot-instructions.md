# GitHub Copilot Repository Guidance

## Scope

This repository is the Warren Yonting static portfolio.
Use HTML, CSS, JavaScript, TypeScript, and Vite conventions already present in the project.

## Repository Inspection

- Read related files before modifications.
- Understand `index.html`, `src/main.ts`, `src/modules/`, `src/styles/`, and Vite configuration.
- Do not assume React, Laravel, a backend, or a database exists in this repository.
- Preserve the project content and visual identity.

## Change Rules

- Make small, complete changes.
- Avoid unnecessary dependencies and architectural rewrites.
- Reuse existing classes and functions when appropriate.
- Use semantic HTML, strict TypeScript types, and defensive DOM checks.
- Validate form input and preserve clear loading, success, and error feedback.
- Keep external links and FormSubmit behavior accurate.

## Quality and Security

- Follow responsive design and accessibility practices.
- Preserve keyboard navigation and visible focus.
- Do not expose secrets or commit environment files.
- Validate untrusted input at every boundary, including form submissions.
- Do not fabricate project information, screenshots, URLs, test results, or integration activation.

## Verification

- Use `npm run build` for compilation and production validation.
- Use browser tools or the local Vite server when available to verify UI behavior.
- State exactly what was and was not verified.
