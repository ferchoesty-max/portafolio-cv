import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';
import type { Locale } from './types/portfolio';

export default function App() {
  const [locale, setLocale] = useState<Locale>('es');

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />
      <main>
        <Hero locale={locale} />
        <ProjectsSection locale={locale} />
        <ExperienceSection locale={locale} />
        <SkillsSection locale={locale} />
      </main>
      <ContactFooter locale={locale} />
    </div>
  );
}
