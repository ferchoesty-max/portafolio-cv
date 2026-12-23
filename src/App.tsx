import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { StatementMoment } from './components/StatementMoment';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import type { Locale, Project, Theme } from './types/portfolio';

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access failures in restricted environments
  }
  return 'dark';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('es');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failures in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-bg text-ink">
        <ScrollProgress />
        <Navbar
          locale={locale}
          theme={theme}
          onToggleLocale={toggleLocale}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main>
          <Hero locale={locale} />
          <StatementMoment locale={locale} />
          <ProjectsSection locale={locale} onSelectProject={setSelectedProject} />
          <SkillsSection locale={locale} />
          <ExperienceSection locale={locale} />
        </main>
        <ContactFooter locale={locale} />

        <ProjectModal
          project={selectedProject}
          locale={locale}
          onClose={() => setSelectedProject(null)}
        />
        <CommandPalette
          open={paletteOpen}
          locale={locale}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onToggleLocale={toggleLocale}
          onToggleTheme={toggleTheme}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
