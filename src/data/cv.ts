export type NavItem = {
  id: string
  label: string
}

export type Experience = {
  id: string
  role: string
  company: string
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
  tags: string[]
}

export const profile = {
  name: 'Alfonso Corona Ramirez',
  displayName: 'Alfonso Corona',
  initials: 'AC',
  role: 'Desarrollador Full Stack',
  email: 'coronaalfonsor@gmail.com',
  phone: '55 4110 7345',
  tagline:
    'Especializado en crear experiencias digitales con HTML, CSS, JavaScript, TypeScript, React, PHP y LitElement.',
  currently: 'Desarrollador Frontend Semi Senior en SNGULAR',
  summary: [
    'Desarrollador Full Stack con 5 años de experiencia en desarrollo web. Me especializo en crear experiencias digitales con HTML, CSS, JavaScript, TypeScript, React, PHP y LitElement.',
    'He trabajado en el sector bancario y colaboro en proyectos creativos y multidisciplinarios. Busco soluciones que mejoren la usabilidad, la accesibilidad y la estética web, con compromiso por la mejora continua y la adopción de nuevas tecnologías.',
  ],
}

export const stats = [
  { value: '5', label: 'Años de experiencia' },
  { value: '5', label: 'Empresas' },
  { value: '3', label: 'Proyectos destacados' },
]

export const profileBullets = [
  'Desarrollador Full Stack con 5 años de experiencia en desarrollo web.',
  'Especializado en la creación de experiencias digitales excepcionales con HTML, CSS, JavaScript, TypeScript, React, PHP y LitElement.',
  'Experiencia en el sector bancario.',
  'Apasionado por colaborar en proyectos creativos y multidisciplinarios, enfocado en soluciones innovadoras que promuevan la usabilidad, accesibilidad y estética web.',
  'Comprometido con la mejora continua y la adopción de las últimas tecnologías para contribuir a un entorno digital funcional y atractivo.',
]

export const certifications = [
  { name: 'Scrum Team Member', issuer: 'Scrum.org' },
  { name: 'LitElement', issuer: 'Web Components Development' },
]

export const facts = [
  { label: 'Experiencia', value: '5 años' },
  { label: 'Especialidad', value: 'Desarrollo Full Stack' },
  { label: 'Sector', value: 'Banca' },
  { label: 'Formación', value: 'Ingeniería en Computación, UNAM' },
  { label: 'Idiomas', value: 'Español nativo · Inglés B2' },
  { label: 'Certificaciones', value: 'Scrum Team Member · LitElement' },
]

export const education = {
  degree: 'Ingeniería en Computación',
  school: 'FES Aragón, UNAM',
  period: '2015 – 2021',
}

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B2 (Upper Intermediate)' },
]

export const navItems: NavItem[] = [
  { id: 'about', label: 'Sobre mí' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'contact', label: 'Contacto' },
]

export const experiences: Experience[] = [
  {
    id: 'sngular',
    role: 'Desarrollador Frontend Semi Senior',
    company: 'SNGULAR',
    start: 'Febrero 2025',
    end: 'Actualidad',
    summary: 'Desarrollo frontend en proyectos de alta escala.',
    highlights: [
      'Aplicación, modificación y comprensión de procesos para la creación e implementación de APIs REST.',
      'Colaboración con equipos de UX/UI para la creación de plantillas en Figma y su posterior implementación mediante un catálogo de componentes reutilizables.',
      'Migración de componentes basados en Polymer a LitElement, modernizando la arquitectura del frontend.',
      'Creación de nuevos componentes LitElement siguiendo estándares de Web Components.',
      'Elaboración de pruebas unitarias y documentación técnica.',
    ],
    stack: ['NodeJS', 'ReactJS', 'Microservicios', 'LitElement'],
  },
  {
    id: 'babel',
    role: 'Desarrollador Frontend',
    company: 'BABEL',
    start: 'Septiembre 2023',
    end: 'Diciembre 2024',
    summary:
      'Desarrollo frontend con JavaScript y LitElement en proyectos del sector bancario.',
    highlights: [
      'Aplicación, modificación y comprensión de procesos para la creación e implementación de APIs.',
    ],
    stack: [
      'NodeJS',
      'PostgreSQL',
      'PHP',
      'ReactJS',
      'Laravel',
      'MySQL',
      'Microservicios',
      'LitElement',
    ],
  },
  {
    id: 'cobama',
    role: 'Desarrollador Fullstack',
    company: 'COBAMA',
    start: 'Junio 2023',
    end: 'Septiembre 2023',
    summary: 'Desarrollo fullstack de bases de datos, CRM y módulos web.',
    highlights: [
      'Administración de bases de datos con PostgreSQL.',
      'Creación y mantenimiento de Stored Procedures (SP).',
      'Mantenimiento de CRM y creación de módulos con CodeIgniter4 y PHP puro.',
      'Creación y mantenimiento de componentes React y PHP.',
      'Modificaciones en sitios desarrollados con Python y Django.',
    ],
    stack: ['NodeJS', 'PHP', 'CodeIgniter', 'PostgreSQL', 'Microservicios', 'AWS', 'Python'],
  },
  {
    id: 'seccion-15',
    role: 'Desarrollador Fullstack',
    company: 'SECCIÓN 15',
    start: 'Mayo 2022',
    end: 'Julio 2023',
    summary: 'Desarrollo fullstack de plataformas web y módulos para sitios existentes.',
    highlights: [
      'Integración de módulos en páginas web basadas en PHP, jQuery, DataTables y Bootstrap, mejorando rendimiento y mantenibilidad.',
      'Desarrollo de plataformas web con React, Express, Node.js y MongoDB, incluyendo gestión de correos, reconocimiento facial en vivo y consumo de APIs en Google Cloud.',
    ],
    stack: [
      'JavaScript',
      'NodeJS',
      'PHP',
      'ReactJS',
      'MySQL',
      'ExpressJS',
      'Laravel',
      'HTML',
      'GCP',
      'Python',
      'AWS',
    ],
  },
  {
    id: 'gesdes',
    role: 'Becario de Desarrollo Fullstack',
    company: 'GESDES',
    start: 'Octubre 2021',
    end: 'Enero 2022',
    summary: 'Becario de desarrollo fullstack en mantenimiento de plataformas y bases de datos.',
    highlights: [
      'Mantenimiento de plataformas existentes desarrolladas en CodeIgniter4 y Laravel 8.',
      'Administración de bases de datos con MySQL y PostgreSQL.',
    ],
    stack: ['CodeIgniter', 'Laravel', 'MySQL', 'PostgreSQL'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Lenguajes',
    skills: ['JavaScript', 'TypeScript', 'PHP', 'HTML'],
  },
  {
    title: 'Frameworks',
    skills: [
      'React',
      'CodeIgniter',
      'Laravel',
      'ExpressJS',
      'Bootstrap',
      'LitElement',
      'NodeJS',
      'NestJS',
      'NextJS',
    ],
  },
  {
    title: 'Herramientas de desarrollo',
    skills: ['Jira', 'Postman', 'Insomnia', 'Bruno', 'AWS', 'GCP'],
  },
  {
    title: 'Control de versiones',
    skills: ['Git', 'Bitbucket', 'GitHub'],
  },
  {
    title: 'Metodologías ágiles',
    skills: ['SCRUM'],
  },
  {
    title: 'Idiomas',
    skills: ['Español nativo', 'Inglés B2'],
  },
]

export const projects: Project[] = [
  {
    id: 'android-react',
    title: 'Aplicaciones híbridas Android-React',
    description:
      'Desarrollo de módulos frontend y componentes basados en JavaScript y TypeScript para una plataforma híbrida montada sobre un WebView de Android, incluyendo consumo e implementación de APIs privadas y públicas.',
    tags: ['JavaScript', 'TypeScript', 'Android', 'WebView', 'APIs'],
  },
  {
    id: 'ventas',
    title: 'Plataforma de ventas con gestión de usuarios',
    description:
      'Creación de nuevos módulos basados en PHP y HTML con Bootstrap, incorporando elementos interactivos orientados a la experiencia del cliente.',
    tags: ['PHP', 'HTML', 'Bootstrap'],
  },
  {
    id: 'votaciones',
    title: 'Plataforma de votaciones en tiempo real',
    description:
      'Planeación, desarrollo e implementación de plataforma con frontend en React y backend en ExpressJS, consumo de servicios de GCP y reconocimiento facial en tiempo real.',
    tags: ['React', 'ExpressJS', 'GCP', 'Reconocimiento facial'],
  },
]
