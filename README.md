# Md. Mahfozor Rahman | Academic Portfolio

A single-page portfolio for Md. Mahfozor Rahman, a biochemistry and biotechnology student at North South University. Visitors can explore his research, education, experience and skills, then preview his academic documents or download his CV.

## Features

- Navigate between sections using a responsive header.
- Switch between light and dark themes. The site remembers the selection across visits.
- Enlarge the poster presentation photo and preview research abstracts, a poster, a book chapter and the CV.
- Page through PDFs, jump to a page by number or download the original document.
- Load the PDF renderer on demand and use a WebP portrait to keep the initial page lightweight.

## Technologies

| Technology                    | Role                                                            |
| ----------------------------- | --------------------------------------------------------------- |
| React 19 and TypeScript       | Section components, typed content and UI state                  |
| Vite 7 and pnpm 11            | Development server, production builds and dependency management |
| Tailwind CSS 4 and custom CSS | Responsive layout, typography and themes                        |
| Framer Motion and GSAP        | Viewer transitions and pointer interaction in the hero          |
| PDF.js                        | In-browser PDF rendering                                        |
| Lucide React and Fontsource   | Icons and locally bundled Manrope and Instrument Serif fonts    |
| Prettier                      | Source formatting                                               |

## Installation

Use Node.js 24. The project pins pnpm 11.25.0 in `package.json`. Extract the ZIP or clone the repository, then open a terminal in the folder containing `package.json` and `pnpm-lock.yaml`.

```sh
node --version
pnpm --version
```

If pnpm reports 11.25.0, install the locked dependencies and start Vite.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Press Ctrl+C to stop the server.

### Using pnpm 11 alongside a global pnpm 12 installation

If pnpm is missing or reports another version, use npm's bundled npx command. This leaves the global pnpm installation unchanged.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npx --yes pnpm@11.25.0 dev
```

On Windows, if a previous install failed with `concurrent package import did not settle`, close any running development servers and extract the project into a fresh folder. Run the npx commands there. Keep the original lockfile.

## Build and deploy

```sh
pnpm build
pnpm preview
```

The build runs TypeScript checks before Vite generates `dist/`. Preview serves that build locally. If using npx, replace `pnpm` in each command with `npx --yes pnpm@11.25.0`.

For static hosting, use `pnpm build` as the build command and `dist` as the publish directory. Serve the site from the domain root and configure the host to serve `.mjs` files as JavaScript. After deployment, open a PDF to verify that its worker loads.

**Before publishing**, review the CV for personal contact details and references. Confirm permission to publish every document and photo.

## Editing the portfolio

| To change                            | Edit                                                     |
| ------------------------------------ | -------------------------------------------------------- |
| Section order and shared state       | `src/app.tsx`                                            |
| Education and coursework             | `src/components/Education.tsx`                           |
| Research entries and skills          | `src/data.ts`                                            |
| Shared TypeScript definitions        | `src/types.ts`                                           |
| Layout, colors and responsive styles | `src/style.css`                                          |
| Document controls and rendering      | `src/components/Viewer.tsx` and `src/components/Pdf.tsx` |
| Portrait, CV and research documents  | `src/assets/`                                            |
| Site logo                            | `public/logo.svg`                                        |

To replace the CV, overwrite `src/assets/CV.pdf` using the same capitalization. Rebuild and verify both the preview and the downloaded file.

## Contributing

1. Create a focused branch from the current release, for example `git switch -c feature/education-timeline`.
2. Keep each section in its own React arrow function component under `src/components/`. Reuse shared data and types. Verify academic claims against the original documents.
3. Format changed files with Prettier and run `pnpm build`. For example, use `pnpm exec prettier --write src/components/Education.tsx` after editing the education section.
4. Run `pnpm preview` and complete the relevant manual checks below.
5. Open a pull request describing the change and the checks performed. Include mobile and desktop screenshots for visual changes. Exclude `node_modules/`, `dist/` and `.env` from commits.

### Manual checks

- Check navigation, text wrapping and horizontal overflow at 320, 640, 768, 1024 and 1280 px. For large displays, check 1536, 1920, 2560 and 3840 px.
- Switch themes and reload the page to verify persistence.
- Use the keyboard to open and close the viewer. Check focus visibility and reduced-motion behavior.
- Open a multipage PDF, use previous and next, enter a page number and verify the download.
