import { useEffect, useState } from 'react';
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
import type { Locale, Project } from './types/portfolio';

export default function App() {
  const [locale, setLocale] = useState<Locale>('es');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <Navbar
        locale={locale}
        onToggleLocale={toggleLocale}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <main>
        <Hero locale={locale} />
        <StatementMoment locale={locale} />
        <ProjectsSection locale={locale} onSelectProject={setSelectedProject} />
        <ExperienceSection locale={locale} />
        <SkillsSection locale={locale} />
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
        onClose={() => setPaletteOpen(false)}
        onToggleLocale={toggleLocale}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
