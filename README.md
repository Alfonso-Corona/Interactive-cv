# Interactive CV

This project renders a one-page interactive CV. It uses Vite, React 19, TypeScript, and plain CSS,
with light and dark themes and print styles.

## Features

- Sticky navigation with scroll-spy highlighting and a mobile menu
- Light and dark theme toggle saved in `localStorage`
- Expandable work experience entries
- Project filters by technology
- Copy-email button with confirmation text
- Download CV button that opens the browser print dialog
- Responsive layout, keyboard controls, and reduced-motion support

## Getting started

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

## Editing the content

Edit [`src/data/cv.ts`](src/data/cv.ts) to change the profile, work history, skills, projects, and
social links.

The repo ships sample content and placeholder links. Replace the email, social handles, and project
URLs before you publish.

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
│   └── useScrollSpy.ts     # Active section for the nav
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

## Printing

Click **Download CV** in the hero or press `Ctrl/Cmd + P`. The print stylesheet hides navigation and
interactive controls, expands experience entries, and fits the content to A4 or Letter paper.
