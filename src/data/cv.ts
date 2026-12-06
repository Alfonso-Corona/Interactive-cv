export type NavItem = {
  id: string
  label: string
}

export type Experience = {
  id: string
  role: string
  company: string
  location: string
  start: string
  end: string
  summary: string
  highlights: string[]
  stack: string[]
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export type Project = {
  id: string
  title: string
  description: string
  year: string
  tags: string[]
  url?: string
}

export type SocialLink = {
  label: string
  handle: string
  href: string
  icon: 'github' | 'linkedin'
}

export const profile = {
  name: 'Jordan Avery',
  initials: 'JA',
  handle: 'jordan.avery',
  role: 'Senior Frontend Engineer',
  location: 'Berlin, Germany',
  email: 'hello@jordanavery.dev',
  availability: 'Open to new opportunities',
  tagline:
    'I turn complex problems into fast, accessible interfaces that people actually enjoy using.',
  currently: 'Leading the design system at Northwind Labs',
  summary: [
    'I’m a senior frontend engineer with 8+ years of experience building products for startups and scale-ups. I care about the details that make software feel effortless: clear structure, thoughtful interaction, and performance that holds up on real devices.',
    'Most of my work happens in TypeScript and React, with a soft spot for design systems, accessibility, and the bridge between design and engineering. Outside of work you’ll find me hiking, sketching interfaces, or tinkering with side projects.',
  ],
}

export const stats = [
  { value: '8+', label: 'Years experience' },
  { value: '40+', label: 'Projects shipped' },
  { value: '5', label: 'Engineers mentored' },
]

export const facts = [
  { label: 'Location', value: 'Berlin, Germany' },
  { label: 'Experience', value: '8+ years' },
  { label: 'Focus', value: 'Frontend & design systems' },
  { label: 'Languages', value: 'English, German' },
  { label: 'Availability', value: 'Open to new work' },
]

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const experiences: Experience[] = [
  {
    id: 'northwind',
    role: 'Senior Frontend Engineer',
    company: 'Northwind Labs',
    location: 'Berlin, DE · Remote',
    start: '2022',
    end: 'Present',
    summary:
      'Frontend lead for a B2B analytics platform used by more than 30,000 people every week.',
    highlights: [
      'Designed and shipped a shared component library across four product teams, cutting UI build time by roughly 40%.',
      'Improved the main dashboard’s Largest Contentful Paint from 4.1s to 2.3s through code splitting, image strategy, and rendering fixes.',
      'Introduced Playwright end-to-end tests and a CI quality gate, reducing production regressions by 60%.',
      'Mentored five engineers and ran a fortnightly frontend guild focused on accessibility and performance.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Vite', 'Playwright', 'Figma'],
  },
  {
    id: 'brightside',
    role: 'Frontend Engineer',
    company: 'Brightside',
    location: 'Amsterdam, NL',
    start: '2019',
    end: '2022',
    summary:
      'Built customer-facing tools for a fintech platform serving small businesses across Europe.',
    highlights: [
      'Led the migration of a legacy JavaScript codebase to TypeScript, establishing types for 120+ API endpoints.',
      'Rebuilt the onboarding flow, lifting completion rates by 18% and halving time-to-first-value.',
      'Worked with design to take the product through WCAG 2.1 AA audits and fixed the highest-impact issues.',
      'Reduced the production bundle by 30% with route-level splitting and smarter dependency choices.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Jest', 'Storybook'],
  },
  {
    id: 'studio-kite',
    role: 'Web Developer',
    company: 'Studio Kite',
    location: 'Utrecht, NL',
    start: '2017',
    end: '2019',
    summary:
      'Agency role delivering marketing sites and content platforms for cultural and nonprofit clients.',
    highlights: [
      'Delivered 20+ responsive websites, from concept and CMS setup through launch and handover.',
      'Created a reusable WordPress theme and block toolkit that cut project setup time by a week.',
      'Added motion and interaction polish while keeping pages accessible and fast on low-end phones.',
    ],
    stack: ['JavaScript', 'WordPress', 'SCSS', 'PHP', 'GSAP'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Frameworks & libraries',
    skills: ['React', 'Next.js', 'Vue', 'Node.js', 'Express', 'GraphQL'],
  },
  {
    title: 'Tooling & testing',
    skills: ['Vite', 'Vitest', 'Playwright', 'ESLint', 'GitHub Actions', 'Docker'],
  },
  {
    title: 'Craft',
    skills: [
      'Design systems',
      'Accessibility',
      'Responsive design',
      'Performance',
      'Figma',
      'Prototyping',
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'pulse',
    title: 'Pulse',
    description:
      'A real-time analytics dashboard with live charts, saved views, and shareable reports. Built for teams that want signals without the spreadsheet archaeology.',
    year: '2024',
    tags: ['React', 'TypeScript', 'WebSocket', 'D3'],
    url: 'https://github.com/jordanavery/pulse',
  },
  {
    id: 'atlas',
    title: 'Atlas UI',
    description:
      'An open-source component library built on accessible primitives, with themed tokens, Storybook docs, and an opinionated approach to composition.',
    year: '2023',
    tags: ['React', 'Radix UI', 'Storybook', 'a11y'],
    url: 'https://github.com/jordanavery/atlas-ui',
  },
  {
    id: 'trailmap',
    title: 'Trailmap',
    description:
      'A hiking route planner that stitches together open map data, elevation profiles, and offline-friendly exports for the trail.',
    year: '2022',
    tags: ['Next.js', 'Mapbox', 'PostgreSQL'],
    url: 'https://github.com/jordanavery/trailmap',
  },
  {
    id: 'scribble',
    title: 'Scribble',
    description:
      'A local-first collaborative notes editor with offline persistence, presence, and a small plugin API for custom blocks.',
    year: '2021',
    tags: ['React', 'Yjs', 'IndexedDB'],
    url: 'https://github.com/jordanavery/scribble',
  },
]

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@jordanavery',
    href: 'https://github.com/jordanavery',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/jordanavery',
    href: 'https://www.linkedin.com/in/jordanavery',
    icon: 'linkedin',
  },
]
