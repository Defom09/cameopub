# Cameo Pub

A responsive agency landing page built with Next.js, React, TypeScript, and
Tailwind CSS. Sections include services, process, portfolio, pricing, testimonials,
and a quote request dialog. GSAP, Framer Motion, and Lenis provide animation.

[Live frontend preview](https://defom09.github.io/cameopub/)

![Actual screenshot of the deployed Cameo Pub frontend](docs/images/site.png)

This capture shows the running frontend. The marketing figures and client names
shown in the design are not verified achievements of the repository owner.

## Run locally

```sh
git clone https://github.com/Defom09/cameopub.git
cd cameopub
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run typecheck` for TypeScript validation and `npm run build` to create
the production output.
The Next.js configuration exports a static site; the existing deployment workflow
publishes to GitHub Pages. Review the configured base path before deploying elsewhere.

## Structure

- `app/`: page composition, layout, and global styles.
- `components/`: page sections, navigation, animations, and quote dialog.
- `public/`: images and icons.
- `lib/`: asset path and class-name helpers.

## Scope and verification

This repository demonstrates frontend implementation. Marketing copy, client logos,
testimonials, pricing, and displayed metrics are page content, not independently
verified claims about the repository owner's experience or business results.
Review and replace that content before using this as a personal portfolio.
The quote dialog does not establish that an external CRM or email delivery works.
No automated application test suite is included. Build results are recorded in
`AUDIT.md` when available.
