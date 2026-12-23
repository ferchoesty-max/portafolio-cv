import type { Locale, ProjectFilter, ProjectStatus } from '../types/portfolio';

export const UI_COPY = {
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' },
    experience: { es: 'Trayectoria', en: 'Experience' },
    skills: { es: 'Stack', en: 'Skills' },
    contact: { es: 'Contacto', en: 'Contact' },
    downloadCv: { es: 'CV PDF', en: 'Resume PDF' },
    menuOpen: { es: 'Abrir menú de navegación', en: 'Open navigation menu' },
    menuClose: { es: 'Cerrar menú de navegación', en: 'Close navigation menu' }
  },
  hero: {
    viewProjects: { es: 'Explorar proyectos', en: 'Explore projects' },
    downloadCv: { es: 'Descargar CV (ES)', en: 'Download Resume (EN)' },
    snapshotLabel: { es: 'FICHA DE INGENIERÍA', en: 'ENGINEERING SNAPSHOT' },
    liveFlagship: { es: 'Despliegue activo en producción demo', en: 'Live demo deployed' },
    openLiveDemo: { es: 'Abrir LabControl UG', en: 'Open LabControl UG' },
    metrics: [
      {
        value: '205',
        label: { es: 'Pruebas API automatizadas (LabControl)', en: 'Automated API tests (LabControl)' }
      },
      {
        value: '4',
        label: { es: 'Lenguajes en producción (TS, Python, PHP, C++)', en: 'Languages shipped (TS, Python, PHP, C++)' }
      },
      {
        value: 'C1',
        label: { es: 'Inglés técnico avanzado y tutoría', en: 'Advanced technical English & tutoring' }
      },
      {
        value: '7mo',
        label: { es: 'Semestre Ing. en Sistemas (UG DICIS)', en: 'Semester B.S. Computer Systems (UG)' }
      }
    ]
  },
  about: {
    eyebrow: { es: 'SOBRE MÍ', en: 'ABOUT ME' },
    heading: { es: 'Sobre mí', en: 'About me' }
  },
  projects: {
    eyebrow: { es: 'PORTAFOLIO DE INGENIERÍA', en: 'ENGINEERING PORTFOLIO' },
    heading: { es: 'Sistemas construidos y en evolución', en: 'Systems shipped & in active polish' },
    subheading: {
      es: 'Cada tarjeta indica mi rol real, el stack técnico y el estado actual del proyecto.',
      en: 'Each card states my actual role, technical stack, and current release status.'
    },
    filters: [
      { id: 'all', label: { es: 'Todos', en: 'All' } },
      { id: 'live', label: { es: 'En vivo', en: 'Live demo' } },
      { id: 'fullstack', label: { es: 'Full-Stack', en: 'Full-Stack' } },
      { id: 'cloud', label: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' } },
      { id: 'systems', label: { es: 'Sistemas y Datos', en: 'Systems & Data' } }
    ] as readonly { id: ProjectFilter; label: Record<Locale, string> }[],
    statusLabels: {
      live: { es: 'En vivo', en: 'Live demo' },
      in_polish: { es: 'En pulido final', en: 'In final polish' },
      repository: { es: 'Código en GitHub', en: 'On GitHub' }
    } satisfies Record<ProjectStatus, Record<Locale, string>>,
    roleLabel: { es: 'Rol:', en: 'Role:' },
    demoBtn: { es: 'Demo en vivo', en: 'Live demo' },
    repoBtn: { es: 'Repositorio', en: 'GitHub Repo' },
    privateRepoNote: { es: 'Repositorio privado (cliente real)', en: 'Private repository (client project)' },
    emptyState: { es: 'No hay proyectos en esta categoría.', en: 'No projects match this filter.' }
  },
  experience: {
    eyebrow: { es: 'TRAYECTORIA Y FORMACIÓN', en: 'EXPERIENCE & EDUCATION' },
    heading: { es: 'Experiencia práctica, docencia y base académica', en: 'Hands-on experience, teaching & academics' },
    workTitle: { es: 'Experiencia', en: 'Experience' },
    educationTitle: { es: 'Formación Académica', en: 'Education' },
    certsTitle: { es: 'Certificaciones y Cursos', en: 'Certifications & Training' }
  },
  skills: {
    eyebrow: { es: 'CAPACIDADES TÉCNICAS', en: 'TECHNICAL CAPABILITIES' },
    heading: { es: 'Stack de desarrollo, nube y sistemas', en: 'Development, cloud & systems stack' },
    languagesTitle: { es: 'Idiomas', en: 'Languages' }
  },
  contact: {
    eyebrow: { es: 'CONTACTO DIRECTO', en: 'DIRECT CONTACT' },
    heading: {
      es: '¿Buscas talento Jr. Full-Stack o practicante de ingeniería?',
      en: 'Looking for a Software Engineering intern or Jr. Full-Stack developer?'
    },
    subheading: {
      es: 'Descarga mi CV actualizado en español o inglés, revisa el código en GitHub o escríbeme directo por correo.',
      en: 'Download my latest resume in English or Spanish, browse my repositories on GitHub, or reach out directly via email.'
    },
    copyEmail: { es: 'Copiar correo', en: 'Copy email' },
    copiedEmail: { es: 'Correo copiado', en: 'Email copied' },
    sendEmail: { es: 'Enviar correo', en: 'Send email' },
    cvEs: { es: 'CV Español (PDF)', en: 'Resume ES (PDF)' },
    cvEn: { es: 'CV Inglés (PDF)', en: 'Resume EN (PDF)' },
    rights: {
      es: 'Construido con React 19, TypeScript estrictamente tipado y Tailwind CSS v4.',
      en: 'Built with React 19, strict TypeScript, and Tailwind CSS v4.'
    },
    credits: {
      es: 'Diseño adaptado de dos archivos de Figma Community con licencia CC BY 4.0:',
      en: 'Design adapted from two Figma Community files licensed under CC BY 4.0:'
    },
    licenseLabel: { es: 'Licencia CC BY 4.0', en: 'CC BY 4.0 license' }
  }
} as const;

export const DESIGN_CREDITS = {
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  files: [
    { title: 'Developer Portfolio Design', url: 'https://www.figma.com/design/L5fjm2u1Hzm74G4tmXwORg/Developer-Portfolio-Design--Community-' },
    { title: 'Digital Agency Company Website UI Design Template in Dark Theme', url: 'https://www.figma.com/design/qmEptXXYVhM4WyQUn9zkRg/Digital-Agency-Company-Website-UI-Design-Template-in-Dark-Theme---FREE-Editable----Community-' }
  ]
} as const;
