# Md. Mahfozor Rahman

Responsive academic portfolio with a persistent day/night theme, research summaries, keyboard-accessible dialogs and downloadable original PDFs. The WebP portrait loads first. The PDF.js worker and Framer Motion viewer load on demand. GSAP adds pointer motion on supported devices.

## Run locally

Use Node 24 and pnpm 11. From this directory run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` for TypeScript validation and a Vite production build. Run `pnpm preview` to inspect it. Serve `dist` from the web root with JavaScript MIME support for .mjs files.

## Maintenance

React components live in src/components. Edit src/data.ts for projects and skills, src/style.css for Tailwind and theme styles, src/assets for files and public/logo.svg for branding. The original CV includes contact details and references. Check permissions before sharing publicly.

## Contributing

Branch from the current release. Keep each change focused and verify academic claims against the supplied documents. Format with pnpm exec prettier --write src, build, and test keyboard navigation, reduced motion, both themes, downloads and page changes on mobile and desktop. Submit a pull request with screenshots and test results.
