# Repository Agent Guidelines

## Project

This is a static personal portfolio built with HTML, CSS, strict TypeScript, and Vite.
The main entry points are `index.html`, `src/main.ts`, the modules in `src/modules/`, and the styles in `src/styles/`.
The contact form uses FormSubmit and is the only application feature that depends on an external service.

## Before Changes

- Inspect the existing implementation and related files before editing.
- Preserve established typography, spacing, colors, content, and interactive behavior.
- Do not assume functionality that is not present in the source.
- Use the existing stack and avoid new dependencies unless they provide a clear project need.
- Read `package.json`, `vite.config.ts`, `tsconfig.json`, and relevant source files before implementation.

## Engineering Standards

- Write clear, maintainable, accessible code.
- Use semantic HTML and meaningful names.
- Keep JavaScript/TypeScript behavior predictable and defensive.
- Avoid duplicate logic and unrelated refactoring.
- Validate user input and handle loading, success, and error states.
- Never add credentials, API keys, private tokens, or `.env` secrets.
- Do not add fake project data or claim an integration was verified unless it was actually tested.
- Preserve working functionality and avoid destructive changes.

## Frontend

- Prioritize real portfolio workflows: navigation, project discovery, case studies, theme switching, and contact.
- Maintain the existing editorial visual identity.
- Ensure layouts work across desktop, tablet, and mobile sizes.
- Preserve keyboard operation and accessible names, states, and focus behavior.
- Minimize unnecessary animation and decoration.

## Testing and Verification

- Run `npm run build` after relevant source changes.
- Run `npm run dev` for browser-level verification when practical.
- Check console errors and responsive behavior for frontend changes.
- Report exact verification performed and any limitations.
- Do not claim browser or external-service behavior was verified if it was not exercised.

## Workflow

1. Understand the request and inspect affected files.
2. Plan the approach and identify acceptance criteria.
3. Explain significant changes before major implementation.
4. Make focused edits.
5. Build and test relevant behavior.
6. Review the diff for regressions and accessibility issues.
7. Report implementation, verification, and remaining manual steps.
