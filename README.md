# Interactive CV

This project renders a one-page interactive CV. It uses Vite, React 19, TypeScript, and plain CSS,
with light and dark themes and a generated PDF.

## Features

- Sticky navigation with scroll-spy highlighting and a mobile menu
- Light and dark theme toggle saved in `localStorage`
- Expandable work experience entries
- Project filters by technology
- Copy-email button with confirmation text
- Download CV button that generates a two-page A4 PDF in the browser
- GSAP light effects on the hero title: entrance animation, moving gradient, glow, and sparkles
- Space theme with a starfield, drifting nebulas, glass panels, and cyan and violet accents
- Responsive layout, keyboard controls, and reduced-motion support

## Getting started

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

## Scripts

| Command             | What it does                                          |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                             |
| `npm run build`     | Type-check the project and build for production       |
| `npm run preview`   | Serve the production build                            |
| `npm run typecheck` | Run the TypeScript compiler without emitting files    |

## Project structure

```
src/
├── App.tsx                 # Page shell and section order
├── index.css               # Design tokens, layout, components, print styles
├── data/cv.ts              # CV content and types
├── hooks/
│   ├── useTheme.ts         # Theme state and persistence
│   ├── useScrollSpy.ts     # Active section for the nav
│   └── useTitleLight.ts    # GSAP light effects for the hero title
├── lib/
│   └── downloadCv.tsx      # Builds the PDF blob and starts the download
├── pdf/
│   └── CvDocument.tsx      # A4 PDF layout that mirrors the source CV
└── components/
    ├── Header.tsx
    ├── Hero.tsx
    ├── About.tsx
    ├── Experience.tsx
    ├── Skills.tsx
    ├── Projects.tsx
    ├── Contact.tsx
    ├── Footer.tsx
    ├── SectionHeading.tsx
    ├── SpaceBackdrop.tsx    # Starfield and nebula layers
    └── icons.tsx
```

## Theming

The site ships with a space theme. Dark mode uses a deep-space palette with a starfield, drifting
nebulas, cyan and violet accents, and glass panels. Light mode keeps the same layout on a pale lunar
palette.

Dark mode is the default for new visitors. The toggle in the header switches modes and stores the
choice in `localStorage`.

Define colors as CSS custom properties at the top of `src/index.css` under `:root` and
`[data-theme="dark"]`. Change `--accent`, `--bg`, `--surface`, `--star`, and related tokens to change
the look of the page. The starfield and nebula layers live in `src/components/SpaceBackdrop.tsx`.

## Downloading the PDF

Click **Descargar CV** in the hero. The app builds an A4 PDF with `@react-pdf/renderer` and downloads
it as `Alfonso_Corona_CV_ES.pdf`. The layout follows the source CV: blue header band, blue section
rules, a light-blue skills table, and two pages of content.

The PDF library loads on demand, so it does not affect the initial page load. `Ctrl/Cmd + P` still
works for a browser printout.
