import { ArrowDownRight, ArrowUpRight, FileDown, Github, Mail, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import type { Locale } from '../types/portfolio';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  return (
    <section id="inicio" className="bg-grid-editorial border-b border-slate-200/80 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <span>{PROFILE.availability[locale]}</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
            {PROFILE.fullName}
          </h1>

          <p className="mt-4 text-lg font-semibold text-slate-800 sm:text-xl">
            {PROFILE.headline[locale]}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {PROFILE.summary[locale]}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-500" aria-hidden="true" />
              {PROFILE.location[locale]}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              github.com/{PROFILE.githubHandle}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <span>{UI_COPY.hero.viewProjects[locale]}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvFiles[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50"
            >
              <FileDown className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>{UI_COPY.hero.downloadCv[locale]}</span>
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span className="font-mono-tech text-xs font-semibold tracking-wider text-slate-600">
                  {UI_COPY.hero.snapshotLabel[locale]}
                </span>
              </div>
              <span className="font-mono-tech rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                DICIS · UG
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3.5">
              {UI_COPY.hero.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
                >
                  <div className="font-display text-2xl font-extrabold text-slate-950">
                    {metric.value}
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-600">
                    {metric.label[locale]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  {UI_COPY.hero.liveFlagship[locale]}
                </span>
                <span className="font-mono-tech text-[11px] font-medium text-slate-600">
                  v1.0.0
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-slate-900">
                LabControl UG · Render + Supabase
              </p>

              <a
                href="https://labcontrol-ug-demo.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900"
              >
                <span>{UI_COPY.hero.openLiveDemo[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
