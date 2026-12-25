import type { Project } from '../types/portfolio';

// Orden coherente: proyectos en vivo primero (del sprint más reciente al primero),
// seguidos de proyectos de repositorio.
export const PROJECTS: readonly Project[] = [
  {
    id: 'filacero',
    title: 'FilaCero',
    subtitle: {
      es: 'Sistema de gestión de turnos y ventanillas en PHP 8.5 y PostgreSQL',
      en: 'Digital queue and service-desk turn management system in PHP 8.5 & PostgreSQL'
    },
    role: {
      es: 'Co-autor del proyecto en equipo y líder de la edición portafolio v1.1',
      en: 'Team project co-author & portfolio edition v1.1 lead'
    },
    summary: {
      es: 'Ordena la fila en ventanillas escolares con kiosco de folios, QR privado por ticket, pantalla pública de sala, panel de operador y métricas diarias sobre PostgreSQL en Neon desplegado en Vercel.',
      en: 'Streamlines campus service queues with a ticket kiosk, private per-ticket QR codes, a live waiting-room display, an operator desk, and daily metrics backed by Neon PostgreSQL on Vercel.'
    },
    highlights: {
      es: [
        'Cola atómica con FOR UPDATE SKIP LOCKED, sesiones en Postgres y migraciones automáticas con pg_advisory_xact_lock',
        'Seguridad: CSP estricta sin CDN ni inline, bloqueo persistente de login, rate limit y acceso demo de un clic sin contraseñas',
        'QR SVG desde el servidor con token aleatorio, gráficas SVG accesibles, exportación CSV segura y jornada demo diaria por cron',
        '36 pruebas en PHPUnit (451 aserciones), PHPStan nivel 5, smoke tests, Tailwind 4 compilado y CI en GitHub Actions'
      ],
      en: [
        'Atomic queue using FOR UPDATE SKIP LOCKED, Postgres-backed sessions, and auto-migrations guarded by pg_advisory_xact_lock',
        'Security: strict CSP without CDN or inline scripts, persistent login lockout, rate limiting, and passwordless one-click demo access',
        'Server-side SVG QR with random tracking tokens, accessible SVG charts, formula-safe CSV export, and daily cron demo workday',
        '36 PHPUnit tests (451 assertions), PHPStan level 5, smoke checks, compiled Tailwind 4, and GitHub Actions CI'
      ]
    },
    stack: ['PHP 8.5', 'PostgreSQL', 'Neon', 'Tailwind CSS 4', 'PHPUnit', 'PHPStan', 'GitHub Actions', 'Vercel'],
    status: 'live',
    categories: ['live', 'fullstack', 'cloud'],
    repoUrl: 'https://github.com/ferchoesty-max/filacero-demo',
    demoUrl: 'https://filacero-demo.vercel.app'
  },
  {
    id: 'cloudbudget',
    title: 'CloudBudget',
    subtitle: {
      es: 'Finanzas personales en la nube con presupuestos, metas, gráficas SVG y PWA',
      en: 'Cloud personal finance app with budgets, savings goals, SVG charts, and PWA'
    },
    role: {
      es: 'Co-autor del proyecto en equipo y líder de la edición portafolio v1.0',
      en: 'Team project co-author & portfolio edition v1.0 lead'
    },
    summary: {
      es: 'Nacido como proyecto en equipo en Cómputo en la Nube y endurecido en una edición portafolio independiente con JWT obligatorio, aislamiento por usuario, PostgreSQL 17 en Supabase, CI real, gráficas SVG accesibles y despliegue dual en Vercel.',
      en: 'Built originally as a Cloud Computing team project and hardened into a standalone portfolio edition with mandatory JWT auth, per-user isolation, PostgreSQL 17 on Supabase, real CI, accessible SVG charts, and dual Vercel deployment.'
    },
    highlights: {
      es: [
        'Seguridad: JWT obligatorio en rutas de datos, aislamiento A vs B, demo aislada sin contraseñas fijas, rate limit estricto, HSTS, CSP y Permissions-Policy',
        'Funciones completas: gráficas SVG accesibles con tabla de respaldo, alertas al 80%/100%, metas de ahorro, recurrentes idempotentes, importación CSV y reporte PDF en el navegador',
        'Calidad e infraestructura: CI en GitHub Actions con Postgres 17, Vitest, Playwright E2E, OpenAPI 3.1 en /api/docs, logs JSON, Docker multi-stage no root y despliegue en Vercel + Supabase',
        'Experiencia y diseño: modo claro/oscuro sin parpadeo, fuentes autoalojadas, diálogos accesibles propios y PWA con service worker que no cachea datos de la API'
      ],
      en: [
        'Security: mandatory JWT on data routes, strict user A vs B isolation, passwordless isolated demo endpoint, strict rate limiting, HSTS, CSP, and Permissions-Policy',
        'Full features: accessible SVG charts with fallback tables, 80%/100% budget alerts, savings goals, idempotent recurring templates, CSV import, and client-side PDF export',
        'Quality & infra: GitHub Actions CI with Postgres 17, Vitest, Playwright E2E, OpenAPI 3.1 at /api/docs, JSON logs, non-root multi-stage Docker, and Vercel + Supabase hosting',
        'UX & design: flicker-free light/dark theme, self-hosted fonts, custom accessible confirm dialogs, and a PWA whose service worker never caches API responses'
      ]
    },
    stack: ['Nuxt 4', 'Express 5', 'PostgreSQL', 'Supabase', 'Docker', 'Vitest', 'Playwright', 'GitHub Actions', 'Vercel'],
    status: 'live',
    categories: ['live', 'fullstack', 'cloud'],
    repoUrl: 'https://github.com/ferchoesty-max/cloudbudget-demo',
    demoUrl: 'https://cloudbudget-demo.vercel.app'
  },
  {
    id: 'aulamentor-ai',
    title: 'AulaMentor AI',
    subtitle: {
      es: 'Plataforma educativa adaptativa con analítica docente y backend Python',
      en: 'Adaptive learning platform with teacher analytics and Python API'
    },
    role: {
      es: 'Arquitecto Full-Stack y Líder de Backend',
      en: 'Full-Stack Architect & Backend Lead'
    },
    summary: {
      es: 'Monorepo políglota con frontend Nuxt 4 y API en Flask + Pydantic sobre Cloud Firestore, con motor de preguntas adaptativo, gestión de cursos y tablero de avance grupal.',
      en: 'Polyglot monorepo combining a Nuxt 4 web app with a Flask + Pydantic backend on Cloud Firestore, featuring an adaptive exam engine and group analytics.'
    },
    highlights: {
      es: [
        'Demo pública de un clic (Estudiante y Docente) mediante custom tokens de Firebase Auth sin contraseñas en el repositorio',
        'Motor adaptativo con retroalimentación determinista bajo demanda, sets de práctica de 3 preguntas y resumen ejecutivo grupal + CSV',
        'Seguridad reforzada: cierre de auto-escalación de rol, reglas Firestore allow write: if false y límites diarios/ráfaga',
        '59 pruebas en pytest (87.09% cobertura), Vitest, CI en GitHub Actions y despliegue dual (API + Web) en Vercel'
      ],
      en: [
        'One-click public demo (Student and Teacher) powered by Firebase Auth custom tokens with zero passwords in source control',
        'Adaptive engine with deterministic on-demand explanations, 3-question practice sets, zero-PII group summary, and CSV export',
        'Hardened security: closed teacher role self-escalation, strict Firestore allow write: if false rules, and daily/burst limits',
        '59 pytest tests (87.09% coverage), Vitest checks, GitHub Actions CI, and dual API + Web deployment on Vercel'
      ]
    },
    stack: ['Nuxt 4', 'Python', 'Flask', 'Pydantic', 'Firestore', 'Firebase Auth', 'Pytest', 'Vercel'],
    status: 'live',
    categories: ['live', 'fullstack', 'cloud'],
    repoUrl: 'https://github.com/ferchoesty-max/aulamentor-ai-demo',
    demoUrl: 'https://aulamentor-ai.vercel.app'
  },
  {
    id: 'pixel-voxel',
    title: 'Pixel & Voxel',
    subtitle: {
      es: 'Plataforma web comercial para estudio de grabado láser e impresión 3D',
      en: 'Commercial web platform for a laser engraving and 3D printing studio'
    },
    role: {
      es: 'Desarrollador Frontend y Consultor Web (Freelance)',
      en: 'Freelance Frontend Developer & Web Consultant'
    },
    summary: {
      es: 'Sitio comercial con catálogo dinámico en TypeScript, galería con fotografía real del taller, SEO local estructurado y flujo directo de cotización hacia WhatsApp.',
      en: 'Commercial site featuring a typed product catalog, real workshop photography gallery, structured local SEO, and direct WhatsApp quotation workflows.'
    },
    highlights: {
      es: [
        'Migrado a Next.js 16 y React 19 con catálogo, galería y datos del negocio desacoplados en src/data',
        '19 fotografías reales en WebP (< 200 KB) con lightbox accesible y modal de cotización con trampa de foco',
        'WCAG AA, SEO local JSON-LD y Lighthouse móvil: Performance 96, Accessibility 100, Best Practices 100 y SEO 100',
        '11 pruebas automatizadas en Vitest + Testing Library integradas en GitHub Actions CI y despliegue en Vercel'
      ],
      en: [
        'Upgraded to Next.js 16 and React 19 with typed catalog, gallery, and business modules in src/data',
        '19 real workshop WebP photos (< 200 KB) with keyboard-accessible lightbox and focus-trapped quote modal',
        'WCAG AA compliance, local JSON-LD SEO, and mobile Lighthouse scores: 96 Performance, 100 A11y/Best Practices/SEO',
        '11 automated Vitest & Testing Library checks running in GitHub Actions CI, deployed on Vercel'
      ]
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Vercel'],
    status: 'live',
    categories: ['live', 'fullstack'],
    demoUrl: 'https://pixel-and-voxel.vercel.app'
  },
  {
    id: 'labcontrol-ug',
    title: 'LabControl UG',
    subtitle: {
      es: 'Control y bitácora en tiempo real para laboratorios universitarios (Servicio Social DICIS)',
      en: 'Real-time university lab workstation and equipment management system'
    },
    role: {
      es: 'Co-autor de arquitectura y mantenedor del fork v1.0.0',
      en: 'Architecture co-author & fork v1.0.0 maintainer'
    },
    summary: {
      es: 'Digitaliza el préstamo de mesas e instrumentos de medición mediante QR por mesa, checklist de entrada/salida, NIP con hash, corte automático por bloque horario y exportación de bitácoras a PDF firmadas.',
      en: 'Replaces paper lab logs with QR-based workstation check-ins, equipment checklists, hashed PIN locks, scheduled class-block cutoffs, and digitally signed PDF log exports.'
    },
    highlights: {
      es: [
        'Tiempo real por SSE (/api/eventos) con reconexión automática sin polling',
        'NIP de 4 dígitos con hash + salt, Zod, Helmet, CORS y rate limiting por IP',
        '205 pruebas automatizadas en Vitest + Supertest (94.96% de cobertura) y CI en GitHub Actions',
        'Frontend React 19 con lazy loading por rutas y sistema visual Swiss Modernism 2.0',
        'Acceso demo de un clic en solo lectura protegido en backend (403) y RLS de Supabase, sin contraseñas fijas'
      ],
      en: [
        'Server-Sent Events (SSE) live updates across admin and student views without polling',
        'Hashed 4-digit session PINs, strict Supabase RLS, Zod validation, Helmet, and rate limiting',
        '205 automated backend tests with Vitest & Supertest (94.96% coverage) and GitHub Actions CI',
        'Code-split React 19 frontend with Swiss Modernism 2.0 design tokens and PDF export',
        'Passwordless one-click read-only demo access enforced in backend middleware (403) and Supabase RLS'
      ]
    },
    stack: ['React 19', 'Vite', 'Express 5', 'Supabase', 'PostgreSQL', 'PDFKit', 'Vitest', 'Render'],
    status: 'live',
    categories: ['live', 'fullstack', 'cloud'],
    repoUrl: 'https://github.com/ferchoesty-max/LabControl-UG',
    demoUrl: 'https://labcontrol-ug-demo.onrender.com/auth-lab-dicis-0',
    demoLabel: {
      es: 'Panel de administración',
      en: 'Admin panel'
    },
    secondaryDemoUrl: 'https://labcontrol-ug-demo.onrender.com/mesa/MESA-01',
    secondaryDemoLabel: {
      es: 'Vista QR Alumno (Mesa 01)',
      en: 'Student QR View (Desk 01)'
    }
  },
  {
    id: 'gradecloud',
    title: 'GradeCloud',
    subtitle: {
      es: 'Monorepo académico en TypeScript con PostgreSQL 17 y Docker Compose',
      en: 'TypeScript academic monorepo with PostgreSQL 17 and Docker Compose'
    },
    role: {
      es: 'Autor principal',
      en: 'Lead Author'
    },
    summary: {
      es: 'API REST tipada con Express 5, pool transaccional en PostgreSQL 17 y Zod 4, acompañada de cliente Nuxt 4, pruebas HTTP en Vitest/Supertest y smoke test E2E en CI.',
      en: 'Typed Express 5 REST API with PostgreSQL 17 connection pooling and Zod 4 validation, paired with a Nuxt 4 SPA, Vitest/Supertest suites, and CI smoke tests.'
    },
    highlights: {
      es: [
        'Esquema SQL versionado (schema.sql, seed.sql) sobre PostgreSQL 17 en Docker Compose',
        'Pruebas de integración HTTP (4/4) y pipeline completo en GitHub Actions'
      ],
      en: [
        'Versioned SQL schema and seed scripts running on Docker Compose PostgreSQL 17',
        'HTTP integration tests (4/4 passing) and end-to-end smoke checks in CI'
      ]
    },
    stack: ['TypeScript', 'Express 5', 'Nuxt 4', 'PostgreSQL 17', 'Docker Compose', 'Zod 4', 'Vitest'],
    status: 'repository',
    categories: ['fullstack', 'cloud'],
    repoUrl: 'https://github.com/ferchoesty-max/gradecloud'
  },
  {
    id: 'cine-regina-systems',
    title: 'Sistema Cine Regina',
    subtitle: {
      es: 'Sistema de información web para un cine con Flask, SQLite y JavaScript',
      en: 'Web information system for a movie theater with Flask, SQLite, and JavaScript'
    },
    role: {
      es: 'Autor principal',
      en: 'Lead Author'
    },
    summary: {
      es: 'Proyecto de la materia Sistemas de Información (UG, DICIS): taquilla con mapa de butacas y boletos con folio, dulcería con descuento automático de inventario, reporte de fallas por sala y panel gerencial con indicadores en tiempo real.',
      en: 'Built for the Information Systems course (UG, DICIS): ticketing with a seat map and numbered tickets, a concession stand that deducts inventory automatically, per-room incident reports, and a management dashboard with live metrics.'
    },
    highlights: {
      es: [
        'Base de datos SQLite normalizada de 14 tablas con llaves foráneas, 7 índices, 2 disparadores y la vista analítica vista_ocupacion_funciones',
        'Roles de cliente, staff y gerente con contraseñas en hash SHA-256 y tokens HMAC-SHA256 verificados en el servidor',
        'Arquitectura cliente servidor de tres capas: SPA en JavaScript nativo con Fetch API y API en Flask',
        'Script que reconstruye la base desde cero y corre 4 pruebas de integridad'
      ],
      en: [
        'Normalized 14-table SQLite database with foreign keys, 7 indexes, 2 triggers, and the vista_ocupacion_funciones analytics view',
        'Customer, staff, and manager roles with SHA-256 hashed passwords and server-verified HMAC-SHA256 tokens',
        'Three-tier client-server architecture: vanilla JavaScript SPA with the Fetch API and a Flask API',
        'Script that rebuilds the database from scratch and runs 4 integrity tests'
      ]
    },
    stack: ['SQLite 3', 'Python', 'Flask', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
    status: 'repository',
    categories: ['systems'],
    repoUrl: 'https://github.com/ferchoesty-max/sistema-cine-regina'
  }
];
