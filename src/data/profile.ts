import type {
  CertificationItem,
  ExperienceItem,
  LocalizedText,
  SkillGroup
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Fernando Daniel Tolentino Uribe',
  shortName: 'Fernando Tolentino',
  initials: 'FT',
  email: 'ferchoesty@gmail.com',
  githubUrl: 'https://github.com/ferchoesty-max',
  githubHandle: 'ferchoesty-max',
  location: {
    es: 'Salamanca, Guanajuato, México',
    en: 'Salamanca, Guanajuato, Mexico'
  } satisfies LocalizedText,
  availability: {
    es: 'Disponible para prácticas profesionales y roles Jr. Full-Stack / Backend',
    en: 'Open to internships and Junior Full-Stack / Backend roles'
  } satisfies LocalizedText,
  headline: {
    es: 'Ingeniero de Software en formación enfocado en sistemas web full-stack, APIs seguras y nube.',
    en: 'Computer Systems Engineering student building full-stack web systems, secure APIs, and cloud services.'
  } satisfies LocalizedText,
  summary: {
    es: 'Estudiante de 7mo semestre de Ingeniería en Sistemas Computacionales en la Universidad de Guanajuato (DICIS). Diseño y construyo aplicaciones en producción con TypeScript, React, Nuxt, Node.js, Python y PHP, respaldadas por PostgreSQL, Supabase, pruebas automatizadas e integración continua.',
    en: '7th-semester Computer Systems Engineering student at the University of Guanajuato (DICIS). I design and ship full-stack applications with TypeScript, React, Nuxt, Node.js, Python, and PHP backed by PostgreSQL, Supabase, automated test suites, and CI pipelines.'
  } satisfies LocalizedText,
  cvFiles: {
    es: '/cv/CV_Fernando_Tolentino_ES.pdf',
    en: '/cv/CV_Fernando_Tolentino_EN.pdf'
  },
  education: {
    degree: {
      es: 'Licenciatura en Ingeniería en Sistemas Computacionales',
      en: 'B.S. in Computer Systems Engineering'
    } satisfies LocalizedText,
    institution: {
      es: 'Universidad de Guanajuato, Campus Irapuato-Salamanca (DICIS)',
      en: 'University of Guanajuato, Irapuato-Salamanca Campus (DICIS)'
    } satisfies LocalizedText,
    period: {
      es: '2023 - 2027 (7mo semestre en curso)',
      en: '2023 - 2027 (7th semester in progress)'
    } satisfies LocalizedText,
    coursework: {
      es: 'Arquitectura de Software, Cómputo en la Nube, Redes de Computadoras, Seguridad en Redes, Sistemas de Información, Microcontroladores y Robótica Móvil.',
      en: 'Software Architecture, Cloud Computing, Computer Networks, Network Security, Information Systems, Microcontrollers, and Mobile Robotics.'
    } satisfies LocalizedText
  },
  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' }
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: {
        es: 'Avanzado (C1) · Lectura, redacción técnica y tutoría',
        en: 'Advanced (C1) · Fluent technical writing and tutoring'
      }
    }
  ] as const
};

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'pixel-voxel',
    role: {
      es: 'Desarrollador Frontend y Consultor Web (Freelance)',
      en: 'Frontend Developer & Web Consultant (Freelance)'
    },
    organization: {
      es: 'Pixel & Voxel (Estudio de Grabado Láser e Impresión 3D)',
      en: 'Pixel & Voxel (Laser Engraving & 3D Printing Studio)'
    },
    period: {
      es: 'Octubre 2026 - Presente',
      en: 'October 2026 - Present'
    },
    location: 'Salamanca, Guanajuato',
    bullets: {
      es: [
        'Rediseño de la plataforma comercial del taller con Next.js, React, TypeScript y Tailwind CSS, integrando catálogo real de corte láser, sublimación e impresión 3D.',
        'Implementación de flujos directos de cotización con componentes vectoriales propios e integración con WhatsApp.'
      ],
      en: [
        'Redesigned the studio commercial web platform using Next.js, React, TypeScript, and Tailwind CSS with real laser-engraving, sublimation, and 3D-printing catalogs.',
        'Built direct customer quotation flows with custom SVG components and WhatsApp integration.'
      ]
    }
  },
  {
    id: 'tutor-it',
    role: {
      es: 'Tutor de Programación, Informática e Inglés / Soporte TI',
      en: 'Programming, CS & English Tutor / IT Support'
    },
    organization: {
      es: 'Modalidad Particular / Independiente',
      en: 'Independent / Private Practice'
    },
    period: {
      es: 'Enero 2024 - Presente',
      en: 'January 2024 - Present'
    },
    location: 'Salamanca, Guanajuato',
    bullets: {
      es: [
        'Planes de estudio prácticos en lógica computacional, algoritmos y estructuras de datos con Python y C para estudiantes de bachillerato y universidad.',
        'Asesoría en inglés técnico e intermedio con 100% de aprobación académica, además de soporte preventivo, hardware y configuración dual Arch Linux / Windows 11.'
      ],
      en: [
        'Designed hands-on study plans covering computational logic, algorithms, and data structures in Python and C for high school and university students.',
        'Coached students in intermediate and technical English with a 100% exam pass rate, alongside PC hardware diagnostics and Arch Linux / Windows 11 setups.'
      ]
    }
  }
];

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'big-school-ia',
    title: {
      es: 'Iniciación al Desarrollo con IA (Agentes)',
      en: 'AI Development Foundations (Coding with AI Agents)'
    },
    issuer: 'BIG school & MoureDev',
    date: { es: 'Sep 2026', en: 'Sep 2026' }
  },
  {
    id: 'santander-prompting',
    title: {
      es: 'Prompting Responsable con IA',
      en: 'Responsible Prompting with AI'
    },
    issuer: 'Santander Open Academy & Microsoft',
    date: { es: 'Sep 2026', en: 'Sep 2026' }
  },
  {
    id: 'aws-cloud',
    title: {
      es: 'Generative AI for Executives & Job Roles in the Cloud',
      en: 'Generative AI for Executives & Job Roles in the Cloud'
    },
    issuer: 'AWS Training & Certification',
    date: { es: 'Sep 2026', en: 'Sep 2026' }
  },
  {
    id: 'slim-tech',
    title: {
      es: 'Técnico en Instalación de Cómputo y Técnico en Informática',
      en: 'PC Hardware & IT Technician'
    },
    issuer: 'Fundación Carlos Slim',
    date: { es: '2026', en: '2026' },
    detail: { es: '103 h (9.11/10) y 91 h (8.83/10)', en: '103 hrs (9.11/10) & 91 hrs (8.83/10)' }
  },
  {
    id: 'ug-sed',
    title: {
      es: 'Compiladores y Certificación de Calidad',
      en: 'Compilers & Quality Certification'
    },
    issuer: 'Universidad de Guanajuato (SED)',
    date: { es: 'Dic 2025', en: 'Dec 2025' },
    detail: { es: '18 h y 25 h', en: '18 hrs & 25 hrs' }
  }
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    label: { es: 'Lenguajes', en: 'Languages' },
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'C / C++', 'PHP 8.3', 'HTML5 / CSS3', 'Bash']
  },
  {
    id: 'backend-cloud',
    label: { es: 'Backend, Cloud y Datos', en: 'Backend, Cloud & Data' },
    items: ['Node.js', 'Express 5', 'Flask', 'PostgreSQL 17', 'Supabase', 'Cloud Firestore', 'SQLite 3', 'REST & SSE', 'JWT', 'Zod']
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    items: ['React 19', 'Next.js', 'Nuxt 4', 'Vue 3', 'Tailwind CSS v4', 'Vite', 'Pinia', 'CSS Modules']
  },
  {
    id: 'devops-testing',
    label: { es: 'DevOps, Testing y Sistemas', en: 'DevOps, Testing & Systems' },
    items: ['Docker & Compose', 'GitHub Actions', 'Vitest & Supertest', 'Playwright', 'Render & Vercel', 'Arch Linux', 'Git / gh CLI', 'Wireshark / Webots']
  }
];
