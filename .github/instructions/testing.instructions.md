---
applyTo: "**/{package.json,tsconfig.json,vite.config.ts,src/**/*.{ts,tsx,js,jsx},index.html}"
---

# Testing Instructions

- Start with the smallest relevant verification command.
- For source or configuration changes, run `npm run build`.
- Use `npm run dev` for local browser verification.
- Check TypeScript compilation, Vite output, console errors, and responsive layout.
- Verify only behaviors changed or newly introduced.
- Do not claim contact-form delivery works until the external FormSubmit activation and submission are actually verified.
- Report build output and browser limitations explicitly.
