import { Code2, Cpu, FileCheck2, Shield, Sparkles } from 'lucide-react';

interface IconMeta {
  src: string;
  darkInvert?: boolean;
  thinBoost?: boolean;
  darkRing?: boolean;
  darkHalo?: boolean;
  wide?: boolean;
}

const ICON_MAP: Record<string, IconMeta> = {
  typescript: { src: '/icons/typescript.svg' },
  javascript: { src: '/icons/javascript.svg' },
  'javascript (es6+)': { src: '/icons/javascript.svg' },
  python: { src: '/icons/python.svg' },
  php: { src: '/icons/php.svg', wide: true },
  'php 8': { src: '/icons/php.svg', wide: true },
  'php 8.3': { src: '/icons/php.svg', wide: true },
  'php 8.5': { src: '/icons/php.svg', wide: true },
  'c / c++': { src: '/icons/c-plusplus.svg' },
  'c++': { src: '/icons/c-plusplus.svg' },
  bash: { src: '/icons/bash.svg' },
  'html5 / css3': { src: '/icons/html.svg' },
  html5: { src: '/icons/html.svg' },
  css3: { src: '/icons/css.svg' },
  react: { src: '/icons/react.svg' },
  'react 19': { src: '/icons/react.svg' },
  'next.js': { src: '/icons/nextjs.svg', darkRing: true },
  'next.js 16': { src: '/icons/nextjs.svg', darkRing: true },
  'nuxt 4': { src: '/icons/nuxt.svg', wide: true },
  nuxt: { src: '/icons/nuxt.svg', wide: true },
  'vue 3': { src: '/icons/vue.svg' },
  vue: { src: '/icons/vue.svg' },
  'tailwind css': { src: '/icons/tailwindcss.svg', wide: true },
  'tailwind css 4': { src: '/icons/tailwindcss.svg', wide: true },
  'tailwind css v4': { src: '/icons/tailwindcss.svg', wide: true },
  vite: { src: '/icons/vitejs.svg', wide: true },
  'node.js': { src: '/icons/nodejs.svg' },
  'express 5': { src: '/icons/express.svg', darkInvert: true, thinBoost: true, wide: true },
  express: { src: '/icons/express.svg', darkInvert: true, thinBoost: true, wide: true },
  flask: { src: '/icons/flask.svg', darkInvert: true },
  postgresql: { src: '/icons/postgres.svg' },
  'postgresql 17': { src: '/icons/postgres.svg' },
  supabase: { src: '/icons/supabase.svg' },
  firebase: { src: '/icons/firebase.svg' },
  firestore: { src: '/icons/firebase.svg' },
  'cloud firestore': { src: '/icons/firebase.svg' },
  'firebase auth': { src: '/icons/firebase.svg' },
  sqlite: { src: '/icons/sqlite.svg', darkHalo: true, wide: true },
  'sqlite 3': { src: '/icons/sqlite.svg', darkHalo: true, wide: true },
  docker: { src: '/icons/docker.svg', wide: true },
  'docker compose': { src: '/icons/docker.svg', wide: true },
  'docker & compose': { src: '/icons/docker.svg', wide: true },
  github: { src: '/icons/github.svg', darkInvert: true },
  'github actions': { src: '/icons/github-actions.svg' },
  vitest: { src: '/icons/vitest.svg' },
  'vitest & supertest': { src: '/icons/vitest.svg' },
  playwright: { src: '/icons/playwright.svg', wide: true },
  vercel: { src: '/icons/vercel.svg', darkInvert: true },
  'render & vercel': { src: '/icons/vercel.svg', darkInvert: true },
  render: { src: '/icons/render.svg', darkInvert: true },
  aws: { src: '/icons/aws.svg', wide: true },
  'arch linux': { src: '/icons/archlinux.svg' },
  linux: { src: '/icons/linux-tux.svg' },
  zod: { src: '/icons/zod.svg' },
  'zod 4': { src: '/icons/zod.svg' },
  git: { src: '/icons/git-icon.svg' },
  'git / gh cli': { src: '/icons/git-icon.svg' },
  pdf: { src: '/icons/pdf2.svg' }
};

interface TechIconProps {
  name: string;
  size?: number;
  surface?: 'auto' | 'light' | 'dark';
  className?: string;
}

export function TechIcon({ name, size = 18, surface = 'auto', className = '' }: TechIconProps) {
  const key = name.trim().toLowerCase();
  const meta = ICON_MAP[key];

  if (!meta) {
    if (key.includes('jwt') || key.includes('pydantic')) {
      return <Shield style={{ width: size, height: size }} className={`shrink-0 text-blue-600 dark:text-blue-400 ${className}`} aria-hidden="true" />;
    }
    if (key.includes('pdf')) {
      return <FileCheck2 style={{ width: size, height: size }} className={`shrink-0 text-rose-600 dark:text-rose-400 ${className}`} aria-hidden="true" />;
    }
    if (key.includes('esp32') || key.includes('webots')) {
      return <Cpu style={{ width: size, height: size }} className={`shrink-0 text-amber-600 dark:text-amber-400 ${className}`} aria-hidden="true" />;
    }
    if (key.includes('rest') || key.includes('sse')) {
      return <Sparkles style={{ width: size, height: size }} className={`shrink-0 text-emerald-600 dark:text-emerald-400 ${className}`} aria-hidden="true" />;
    }
    return <Code2 style={{ width: size, height: size }} className={`shrink-0 text-slate-500 dark:text-slate-400 ${className}`} aria-hidden="true" />;
  }

  const width = meta.wide ? Math.round(size * 1.45) : size;
  const invertClass = !meta.darkInvert
    ? ''
    : surface === 'dark'
      ? meta.thinBoost
        ? 'brightness-0 invert drop-shadow-[0_0_0.5px_rgba(255,255,255,0.95)]'
        : 'brightness-0 invert'
      : surface === 'auto'
        ? meta.thinBoost
          ? 'dark:brightness-0 dark:invert dark:drop-shadow-[0_0_0.5px_rgba(255,255,255,0.95)]'
          : 'dark:brightness-0 dark:invert'
        : '';
  const ringClass = meta.darkRing
    ? surface === 'dark'
      ? 'rounded-full ring-1 ring-slate-500/80'
      : surface === 'auto'
        ? 'rounded-full dark:ring-1 dark:ring-slate-500/80'
        : ''
    : '';
  const haloClass = meta.darkHalo
    ? surface === 'dark'
      ? 'rounded bg-slate-100 px-1 py-0.5'
      : surface === 'auto'
        ? 'dark:rounded dark:bg-slate-100 dark:px-1 dark:py-0.5'
        : ''
    : '';

  return (
    <img
      src={meta.src}
      alt=""
      aria-hidden="true"
      width={width}
      height={size}
      style={{ width: meta.wide ? 'auto' : size, height: size, maxWidth: width }}
      className={`shrink-0 object-contain select-none ${invertClass} ${ringClass} ${haloClass} ${className}`}
      loading="lazy"
    />
  );
}
