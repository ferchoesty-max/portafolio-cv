import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin = '';
  readonly thresholds: readonly number[] = [];
  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  unobserve() {}
}

class MockResizeObserver implements ResizeObserver {
  disconnect() {}
  observe() {}
  unobserve() {}
}

if (typeof window !== 'undefined') {
  window.IntersectionObserver = window.IntersectionObserver ?? MockIntersectionObserver;
  window.ResizeObserver = window.ResizeObserver ?? MockResizeObserver;
  Element.prototype.scrollIntoView = Element.prototype.scrollIntoView ?? vi.fn();
  if (!window.matchMedia) {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    }));
  }
}

afterEach(() => {
  cleanup();
  document.documentElement.classList.remove('dark');
  window.localStorage.clear();
});
