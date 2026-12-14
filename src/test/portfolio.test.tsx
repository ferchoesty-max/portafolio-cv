import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

describe('Integridad de datos del portafolio', () => {
  it('incluye titulos y resumenes bilingues no vacios en todos los proyectos', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(5);

    for (const project of PROJECTS) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.subtitle.es.trim().length).toBeGreaterThan(0);
      expect(project.subtitle.en.trim().length).toBeGreaterThan(0);
      expect(project.summary.es.trim().length).toBeGreaterThan(0);
      expect(project.summary.en.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);

      if (project.repoUrl) {
        expect(project.repoUrl).toMatch(/^https:\/\//);
      }
      if (project.demoUrl) {
        expect(project.demoUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it('mantiene LabControl UG destacado en vivo con la URL verificada de Render', () => {
    const labcontrol = PROJECTS.find((p) => p.id === 'labcontrol-ug');
    expect(labcontrol).toBeDefined();
    expect(labcontrol?.status).toBe('live');
    expect(labcontrol?.featured).toBe(true);
    expect(labcontrol?.demoUrl).toBe('https://labcontrol-ug-demo.onrender.com');
  });

  it('apunta a rutas validas para ambos CVs en PDF', () => {
    expect(PROFILE.cvFiles.es).toBe('/cv/CV_Fernando_Tolentino_ES.pdf');
    expect(PROFILE.cvFiles.en).toBe('/cv/CV_Fernando_Tolentino_EN.pdf');
  });
});

describe('Interactividad y cambio de idioma en App', () => {
  it('renderiza en español por defecto y cambia a ingles al pulsar EN', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(PROFILE.fullName);
    expect(screen.getByRole('heading', { name: /Sistemas construidos y en evolución/i })).toBeInTheDocument();

    const downloadHero = screen.getByRole('link', { name: /Descargar CV \(ES\)/i });
    expect(downloadHero).toHaveAttribute('href', '/cv/CV_Fernando_Tolentino_ES.pdf');

    const toggleButtons = screen.getAllByRole('button', { name: /Switch language to English/i });
    const firstToggle = toggleButtons[0];
    expect(firstToggle).toBeDefined();
    await user.click(firstToggle!);

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('heading', { name: /Systems shipped & in active polish/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download Resume \(EN\)/i })).toHaveAttribute(
      'href',
      '/cv/CV_Fernando_Tolentino_EN.pdf'
    );
  });

  it('filtra los proyectos por categoria y restaura al seleccionar Todos', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'GradeCloud' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'En vivo' }));
    expect(screen.getByRole('heading', { name: 'LabControl UG' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'GradeCloud' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Todos' }));
    expect(screen.getByRole('heading', { name: 'GradeCloud' })).toBeInTheDocument();
  });

  it('copia el correo al portapapeles y muestra confirmacion visual', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });

    render(<App />);

    await user.click(screen.getByRole('button', { name: /Copiar correo/i }));
    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    expect(screen.getByRole('button', { name: /Correo copiado/i })).toBeInTheDocument();
  });
});
