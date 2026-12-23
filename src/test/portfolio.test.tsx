import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { DESIGN_CREDITS } from '../data/copy';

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

  it('ordena los proyectos en vivo primero y usa las rutas oficiales de demo', () => {
    const labcontrol = PROJECTS.find((p) => p.id === 'labcontrol-ug');
    const filacero = PROJECTS.find((p) => p.id === 'filacero');

    expect(labcontrol).toBeDefined();
    expect(labcontrol?.status).toBe('live');
    expect(labcontrol?.demoUrl).toBe('https://labcontrol-ug-demo.onrender.com/auth-lab-dicis-0');
    expect(labcontrol?.secondaryDemoUrl).toBe('https://labcontrol-ug-demo.onrender.com/mesa/MESA-01');

    expect(filacero).toBeDefined();
    expect(filacero?.status).toBe('live');
    expect(filacero?.categories).toContain('live');
    expect(filacero?.demoUrl).toBe('https://filacero-demo.vercel.app');
    expect(filacero?.repoUrl).toBe('https://github.com/ferchoesty-max/filacero-demo');

    const firstRepoIdx = PROJECTS.findIndex((p) => p.status !== 'live');
    expect(firstRepoIdx).toBeGreaterThan(0);
    for (let i = 0; i < firstRepoIdx; i++) {
      expect(PROJECTS[i]?.status).toBe('live');
    }
    expect(PROJECTS[0]?.id).toBe('filacero');
  });

  it('mantiene el orden de los proyectos en vivo', () => {
    expect(PROJECTS.slice(0, 5).map((p) => p.id)).toEqual([
      'filacero',
      'cloudbudget',
      'aulamentor-ai',
      'pixel-voxel',
      'labcontrol-ug'
    ]);
  });

  it('apunta a rutas validas para ambos CVs en PDF', () => {
    expect(PROFILE.cvFiles.es).toBe('/cv/CV_Fernando_Tolentino_ES.pdf');
    expect(PROFILE.cvFiles.en).toBe('/cv/CV_Fernando_Tolentino_EN.pdf');
  });
});

describe('Interactividad, iconos oficiales y overlays en App', () => {
  it('renderiza iconos SVG oficiales locales de marcas reales', () => {
    const { container } = render(<App />);
    const officialIcons = container.querySelectorAll('img[src^="/icons/"]');
    expect(officialIcons.length).toBeGreaterThan(15);
  });

  it('renderiza en español por defecto y cambia a ingles al pulsar el selector', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(PROFILE.fullName);
    expect(screen.getByRole('heading', { name: /Sistemas construidos y en evolución/i })).toBeInTheDocument();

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

  it('cambia entre pestañas de arquitectura en el diagrama del Hero', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('Cliente QR + Admin')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Cloud & APIs' }));
    expect(await screen.findByText('Frontend Tipado')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'CI/CD & Testing' }));
    expect(await screen.findByText('Suites Automatizadas')).toBeInTheDocument();
  });

  it('filtra proyectos por categoria y abre/cierra el modal de arquitectura', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'GradeCloud' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'En vivo' }));
    expect(screen.getByRole('heading', { name: 'LabControl UG' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'GradeCloud' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Todos' }));
    expect(screen.getByRole('heading', { name: 'GradeCloud' })).toBeInTheDocument();

    const inspectButtons = screen.getAllByRole('button', { name: /Ver arquitectura/i });
    expect(inspectButtons[0]).toBeDefined();
    await user.click(inspectButtons[0]!);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('filtra todas las categorias de proyectos incluyendo Sistemas y Datos', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Sistemas y Datos' }));
    expect(screen.getByRole('heading', { name: /Cine Regina/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'GradeCloud' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cloud & DevOps' }));
    expect(screen.getByRole('heading', { name: 'CloudBudget' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Full-Stack' }));
    expect(screen.getByRole('heading', { name: 'FilaCero' })).toBeInTheDocument();
  });

  it('cambia entre modo claro y oscuro desde la barra superior y desde Command Palette', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const lightButtons = screen.getAllByRole('button', { name: /Cambiar a modo claro/i });
    expect(lightButtons[0]).toBeDefined();
    await user.click(lightButtons[0]!);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');

    const darkButtons = screen.getAllByRole('button', { name: /Cambiar a modo oscuro/i });
    await user.click(darkButtons[0]!);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');

    const paletteButtons = screen.getAllByRole('button', { name: /Abrir buscador rápido/i });
    await user.click(paletteButtons[0]!);
    const dialog = await screen.findByRole('dialog');
    const paletteThemeBtn = within(dialog).getByRole('button', { name: /Cambiar a modo claro/i });
    await user.click(paletteThemeBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('abre el Command Palette y filtra comandos', async () => {
    const user = userEvent.setup();
    render(<App />);

    const paletteButtons = screen.getAllByRole('button', { name: /Abrir buscador rápido/i });
    expect(paletteButtons[0]).toBeDefined();
    await user.click(paletteButtons[0]!);

    const searchInput = await screen.findByPlaceholderText(/Buscar proyectos, CV PDF/i);
    expect(searchInput).toBeInTheDocument();

    await user.type(searchInput, 'GradeCloud');
    expect(screen.getByText(/Proyectos · /i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByPlaceholderText(/Buscar proyectos, CV PDF/i)).not.toBeInTheDocument();
    });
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

  it('activa Contacto en la barra superior al llegar al fondo de la pagina', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Navegación principal/i });
    const contactoLink = within(nav).getByRole('link', { name: 'Contacto' });
    const proyectosLink = within(nav).getByRole('link', { name: 'Proyectos' });

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 3200,
      configurable: true
    });
    Object.defineProperty(window, 'innerHeight', {
      value: 900,
      configurable: true
    });
    Object.defineProperty(window, 'scrollY', {
      value: 2300,
      configurable: true
    });

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(contactoLink).toHaveAttribute('aria-current', 'location');

    await user.click(proyectosLink);
    expect(proyectosLink).toHaveAttribute('aria-current', 'location');
    expect(contactoLink).not.toHaveAttribute('aria-current', 'location');
  });

  it('renderiza las tarjetas en orden con sus enlaces de demo correctos', () => {
    render(<App />);

    const section = document.getElementById('proyectos');
    expect(section).not.toBeNull();

    const titles = within(section!)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent);
    expect(titles.slice(0, 5)).toEqual(['FilaCero', 'CloudBudget', 'AulaMentor AI', 'Pixel & Voxel', 'LabControl UG']);

    const hrefs = within(section!)
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'));
    for (const project of PROJECTS) {
      if (project.demoUrl) {
        expect(hrefs).toContain(project.demoUrl);
      }
    }
    expect(hrefs).toContain('https://labcontrol-ug-demo.onrender.com/auth-lab-dicis-0');
    expect(hrefs).not.toContain('https://labcontrol-ug-demo.onrender.com');
    expect(hrefs).not.toContain('https://labcontrol-ug-demo.onrender.com/');
  });

  it('abre en modo oscuro por defecto sin preferencia guardada', () => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');

    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('acredita los archivos de Figma y la licencia CC BY 4.0 en el pie', () => {
    render(<App />);

    const footer = document.getElementById('contacto');
    expect(footer).not.toBeNull();

    const hrefs = within(footer!)
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(DESIGN_CREDITS.licenseUrl);
    for (const file of DESIGN_CREDITS.files) {
      expect(hrefs).toContain(file.url);
    }
  });

  it('respeta el orden de secciones en la barra de navegacion', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: /Navegación principal/i });
    const sectionNames = within(nav)
      .getAllByRole('link')
      .map((a) => a.textContent?.trim() ?? '')
      .filter((name) => ['Proyectos', 'Stack', 'Trayectoria', 'Contacto'].includes(name));

    expect(sectionNames).toEqual(['Proyectos', 'Stack', 'Trayectoria', 'Contacto']);
  });
});
