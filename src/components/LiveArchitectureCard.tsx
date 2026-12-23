import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

type DiagramTab = 'labcontrol' | 'cloud' | 'quality';

interface DiagramNode {
  title: string;
  sub: string;
  icons: readonly string[];
  badge: string;
}

interface DiagramSpec {
  id: DiagramTab;
  tabLabel: Record<Locale, string>;
  endpoint: string;
  metric: Record<Locale, string>;
  nodes: readonly [DiagramNode, DiagramNode, DiagramNode];
  footerNote: Record<Locale, string>;
}

const DIAGRAMS: readonly DiagramSpec[] = [
  {
    id: 'labcontrol',
    tabLabel: { es: 'LabControl UG', en: 'LabControl UG' },
    endpoint: 'GET /api/eventos · SSE live',
    metric: { es: '205 tests · 94.96% cov', en: '205 tests · 94.96% cov' },
    nodes: [
      {
        title: 'Cliente QR + Admin',
        sub: 'React 19 · Vite · Lazy routes',
        icons: ['React', 'Vite'],
        badge: 'SPA'
      },
      {
        title: 'API & SSE Stream',
        sub: 'Express 5 · Zod · JWT · PDFKit',
        icons: ['Express', 'Node.js', 'Zod'],
        badge: 'API'
      },
      {
        title: 'Persistencia + RLS',
        sub: 'Supabase · PostgreSQL · Render',
        icons: ['Supabase', 'PostgreSQL', 'Render'],
        badge: 'DB'
      }
    ],
    footerNote: {
      es: 'En producción demo: /auth-lab-dicis-0',
      en: 'Live demo: /auth-lab-dicis-0'
    }
  },
  {
    id: 'cloud',
    tabLabel: { es: 'Cloud & APIs', en: 'Cloud & APIs' },
    endpoint: 'Multi-stack · Docker + Cloud',
    metric: { es: 'TS + Python + PHP 8', en: 'TS + Python + PHP 8' },
    nodes: [
      {
        title: 'Frontend Tipado',
        sub: 'Next.js 16 · Nuxt 4 · Tailwind',
        icons: ['Next.js', 'Nuxt 4', 'Tailwind CSS'],
        badge: 'UI'
      },
      {
        title: 'Servicios & Contratos',
        sub: 'TypeScript · Flask · PHP 8',
        icons: ['TypeScript', 'Python', 'Flask'],
        badge: 'SVC'
      },
      {
        title: 'Datos & Contenedores',
        sub: 'Postgres · Firestore · Docker',
        icons: ['PostgreSQL', 'Firebase', 'Docker'],
        badge: 'CLOUD'
      }
    ],
    footerNote: {
      es: 'GradeCloud, AulaMentor AI, CloudBudget y FilaCero',
      en: 'GradeCloud, AulaMentor AI, CloudBudget & FilaCero'
    }
  },
  {
    id: 'quality',
    tabLabel: { es: 'CI/CD & Testing', en: 'CI/CD & Testing' },
    endpoint: 'GitHub Actions · Auto-deploy',
    metric: { es: 'Lint + Typecheck + E2E', en: 'Lint + Typecheck + E2E' },
    nodes: [
      {
        title: 'Git & Control Estricto',
        sub: 'Conventional Commits · gh CLI',
        icons: ['Git', 'GitHub'],
        badge: 'GIT'
      },
      {
        title: 'Suites Automatizadas',
        sub: 'Vitest · Supertest · Playwright',
        icons: ['Vitest', 'Playwright'],
        badge: 'QA'
      },
      {
        title: 'Pipeline & Deploy',
        sub: 'GitHub Actions · Vercel · Render',
        icons: ['GitHub Actions', 'Vercel', 'Render'],
        badge: 'CD'
      }
    ],
    footerNote: {
      es: 'Entorno diario en Arch Linux + verificación headless',
      en: 'Daily Arch Linux workflow + automated CI checks'
    }
  }
];

export function LiveArchitectureCard({ locale }: { locale: Locale }) {
  const [activeTab, setActiveTab] = useState<DiagramTab>('labcontrol');
  const current = DIAGRAMS.find((d) => d.id === activeTab) ?? DIAGRAMS[0]!;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="spotlight-card bg-obsidian-grid w-full min-w-0 overflow-hidden rounded-2xl border border-line bg-surface p-4 text-ink sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span className="font-mono-tech text-[11px] font-medium text-accent">
            {current.endpoint}
          </span>
        </div>

        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-line bg-bg px-2.5 py-1 text-[11px] font-medium text-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-accent-2" aria-hidden="true" />
          {current.metric[locale]}
        </span>
      </div>

      <div
        className="mt-4 flex flex-wrap gap-1.5 rounded-xl border border-line bg-bg p-1"
        role="tablist"
        aria-label={locale === 'es' ? 'Vistas de arquitectura' : 'Architecture views'}
      >
        {DIAGRAMS.map((tab) => {
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex-1 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                selected ? 'text-accent-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="arch-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-accent"
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{tab.tabLabel[locale]}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 space-y-2.5"
        >
          {current.nodes.map((node, idx) => (
            <div key={node.title}>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-bg px-4 py-3 transition-colors hover:border-line-strong">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex shrink-0 items-center -space-x-1.5">
                    {node.icons.map((iconName) => (
                      <span
                        key={iconName}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface-2 p-1.5"
                        title={iconName}
                      >
                        <TechIcon name={iconName} size={18} />
                      </span>
                    ))}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-ink">{node.title}</div>
                    <div className="font-mono-tech truncate text-[11px] text-muted">{node.sub}</div>
                  </div>
                </div>
                <span className="font-mono-tech shrink-0 rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-[10px] font-semibold text-accent-2">
                  {node.badge}
                </span>
              </div>

              {idx < current.nodes.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                    <line x1="12" y1="0" x2="12" y2="18" stroke="currentColor" strokeWidth="2" className="text-line-strong" />
                    <line x1="12" y1="0" x2="12" y2="18" stroke="currentColor" strokeWidth="2" className="flow-wire text-accent" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <span className="font-mono-tech text-[11px] text-muted">
          {current.footerNote[locale]}
        </span>
        <a
          href="https://labcontrol-ug-demo.onrender.com/auth-lab-dicis-0"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          <span>{locale === 'es' ? 'Abrir demo' : 'Open demo'}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
