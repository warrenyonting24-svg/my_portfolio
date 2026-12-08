# Warren Yonting — Personal Developer Portfolio

A responsive editorial-style portfolio built with semantic HTML, modular CSS, strict TypeScript, and Vite. No framework and no backend.

## Structure
- `index.html` holds all page content.
- `src/styles/` holds design tokens (`tokens.css`), base rules, layout and components.
- `src/modules/` holds theme, navigation, scroll reveal and the project dialog (project details live in `projects-data.ts`).
- `src/assets/images/` holds optimized WebP images; originals are kept in `assets-original/`.
- `public/` holds the resume PDF, favicon and the social-sharing photo.
- Fonts (Instrument Serif and Manrope) are self-hosted through Fontsource.

## Requirements
- Node.js 20 or newer
- npm

## Run locally in VS Code
1. Extract this ZIP.
2. Open the `portfolio` folder in VS Code.
3. Open the integrated terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite.

## Production build
Run `npm run build`, then `npm run preview` to inspect the production build locally. The generated site is placed in `dist/`.

## Contact setup
The portfolio uses a direct `mailto:warrenyonting24@gmail.com` link.
It does not submit through a backend or third-party form service.

## Deployment
This is a static site and can be deployed to Vercel, Cloudflare Pages, or Netlify.
- Build command: `npm run build`
- Output directory: `dist`

## Resume
`Warren-Yonting-Resume.pdf` is an initial resume draft. The NC II qualification title, LGU OJT dates/tasks, and exact award names were not supplied yet, so the draft labels the NC II details as pending and avoids inventing duties or award titles. Update these details before sending the resume to employers.

## Project information
Edit project details, screenshots, and gallery slides in `src/modules/portfolio-data.ts`; case studies are rendered in `src/modules/views.ts` and use the `#/projects/<id>` route. Project links and live demos are only shown where a verified URL was provided. TrabahoLink's supplied screenshots are included as interface references; its source code and technology stack were not provided for verification. For link previews on social sites, set `og:image` in `index.html` to the full URL of `warren.jpg` once the site is deployed.
