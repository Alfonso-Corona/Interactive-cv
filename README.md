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
- Responsive layout, keyboard controls, and reduced-motion support

## Getting started

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

## Editing the content

Edit [`src/data/cv.ts`](src/data/cv.ts) to change the profile, work history, skills, projects,
education, and contact details.

The source PDF, `Alfonso_Corona_CV_ES.pdf`, stays out of Git. You can find it in `.gitignore`.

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
    └── icons.tsx
```

## Theming

Define colors as CSS custom properties at the top of `src/index.css` under `:root` and
`[data-theme="dark"]`. Change `--accent`, `--bg`, `--surface`, and related tokens to change the look
of the page.

## Downloading the PDF

Click **Descargar CV** in the hero. The app builds an A4 PDF with `@react-pdf/renderer` and downloads
it as `Alfonso_Corona_CV_ES.pdf`. The layout follows the source CV: blue header band, blue section
rules, a light-blue skills table, and two pages of content.

The PDF library loads on demand, so it does not affect the initial page load. `Ctrl/Cmd + P` still
works for a browser printout.
