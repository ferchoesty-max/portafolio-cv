# Portafolio-CV | Fernando Daniel Tolentino Uribe

**Demo en vivo (Vercel):** [portafolio-cv1.vercel.app](https://portafolio-cv1.vercel.app)

Portafolio técnico bilingüe (ES / EN) y currículum web de **Fernando Daniel Tolentino Uribe**, estudiante de 7mo semestre de Ingeniería en Sistemas Computacionales en la Universidad de Guanajuato (DICIS).

## Stack

- **Frontend:** React 19, TypeScript (strict), Tailwind CSS v4, Vite, Lucide Icons
- **Calidad:** ESLint, TypeScript `noEmit`, Vitest + Testing Library
- **CI/CD y Hosting:** GitHub Actions + Vercel

## Estructura principal

```
.
├── public/
│   ├── cv/          CVs descargables en PDF (ES y EN)
│   └── favicon.svg
├── src/
│   ├── components/  Navbar, Hero, ProjectsSection, ExperienceSection, SkillsSection, ContactFooter
│   ├── data/        Datos bilingües tipados (profile.ts, projects.ts, copy.ts)
│   ├── test/        Pruebas automatizadas con Vitest y Testing Library
│   └── types/       Tipos estrictos de dominio (portfolio.ts)
└── vercel.json      Cabeceras de seguridad y rewrites SPA
```

## Scripts locales

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```

## Actualizar proyectos al cerrar cada sprint

Edita `src/data/projects.ts` para cambiar el `status` (`live`, `in_polish`, `repository`), añadir `demoUrl` tras el deploy y actualizar los highlights verificables.

## Créditos de diseño

El rediseño de 2026 adapta dos archivos de Figma Community publicados bajo la [licencia CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):

- [Developer Portfolio Design](https://www.figma.com/design/L5fjm2u1Hzm74G4tmXwORg/Developer-Portfolio-Design--Community-)
- [Digital Agency Company Website UI Design Template in Dark Theme](https://www.figma.com/design/qmEptXXYVhM4WyQUn9zkRg/Digital-Agency-Company-Website-UI-Design-Template-in-Dark-Theme---FREE-Editable----Community-)

Se cambiaron el diseño, la disposición, los colores, la tipografía y el contenido.
