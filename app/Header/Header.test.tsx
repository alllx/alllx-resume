import {act, cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router';
import {Header} from './Header';

type Theme = 'light' | 'dark';

function mockSystemTheme(initialTheme: Theme) {
  let matches = initialTheme === 'dark';
  let changeListener: (() => void) | undefined;
  const mediaQuery = {
    get matches() {
      return matches;
    },
    addEventListener: vi.fn((_type: 'change', listener: () => void) => {
      changeListener = listener;
    }),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList;

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQuery),
  );

  return (theme: Theme) => {
    matches = theme === 'dark';
    act(() => changeListener?.());
  };
}

let setSystemTheme: (theme: Theme) => void;

function renderHeader(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  setSystemTheme = mockSystemTheme('light');
});

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.theme;
  localStorage.removeItem('theme');
  vi.unstubAllGlobals();
});

describe('Header', () => {
  it('renders the site link and main navigation links', () => {
    renderHeader();

    expect(screen.getByRole('link', {name: 'alllx'}).getAttribute('href')).toBe('/');
    expect(screen.getByRole('link', {name: 'Home'}).getAttribute('href')).toBe('/');
    expect(screen.getByRole('link', {name: 'Experience'}).getAttribute('href')).toBe('/experience');
    expect(screen.getByRole('link', {name: 'Contact'}).getAttribute('href')).toBe('/contact');
    expect(screen.getByRole('navigation', {name: 'Main navigation'})).toBeTruthy();
  });

  it('keeps the navigation sticky and compacts it after scrolling past the threshold', () => {
    renderHeader();

    const navigation = screen.getByRole('navigation', {name: 'Main navigation'});
    const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');

    expect(navigation.className).toContain('sticky');
    expect(screen.getByRole('link', {name: 'alllx'}).className).toContain('text-2xl');

    try {
      Object.defineProperty(window, 'scrollY', {configurable: true, value: 224});
      fireEvent.scroll(window);

      expect(screen.getByRole('link', {name: 'alllx'}).className).toContain('text-2xl');

      Object.defineProperty(window, 'scrollY', {configurable: true, value: 225});
      fireEvent.scroll(window);

      expect(screen.getByRole('link', {name: 'alllx'}).className).toContain('text-xl');

      Object.defineProperty(window, 'scrollY', {configurable: true, value: 0});
      fireEvent.scroll(window);

      expect(screen.getByRole('link', {name: 'alllx'}).className).toContain('text-2xl');
    } finally {
      if (originalScrollY) {
        Object.defineProperty(window, 'scrollY', originalScrollY);
      } else {
        Reflect.deleteProperty(window, 'scrollY');
      }
    }
  });

  it('marks the current route as active', () => {
    renderHeader('/contact');

    expect(screen.getByRole('link', {name: 'Contact'}).className).toContain(
      'bg-blue-600 text-white',
    );
    expect(screen.getByRole('link', {name: 'Home'}).className).not.toContain('bg-blue-600');
  });

  it('toggles between light and dark themes', () => {
    renderHeader();

    expect(screen.getByRole('button', {name: 'Use system theme', pressed: true})).toBeTruthy();

    fireEvent.click(screen.getByRole('button', {name: 'Switch to dark theme'}));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', {name: 'Use system theme', pressed: false})).toBeTruthy();

    fireEvent.click(screen.getByRole('button', {name: 'Switch to light theme'}));

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
  });

  it('returns to the system theme when the system button is clicked', () => {
    setSystemTheme('dark');
    localStorage.setItem('theme', 'light');

    renderHeader();

    expect(document.documentElement.dataset.theme).toBe('light');
    fireEvent.click(screen.getByRole('button', {name: 'Use system theme'}));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBeNull();
    expect(screen.getByRole('button', {name: 'Use system theme', pressed: true})).toBeTruthy();
  });

  it('restores a saved theme on render', () => {
    localStorage.setItem('theme', 'dark');

    renderHeader();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', {name: 'Use system theme', pressed: false})).toBeTruthy();
  });

  it('follows and responds to the system theme when there is no saved preference', () => {
    setSystemTheme('dark');

    renderHeader();

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', {name: 'Use system theme', pressed: true})).toBeTruthy();

    setSystemTheme('light');

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('button', {name: 'Use system theme', pressed: true})).toBeTruthy();
  });

  it('keeps a manual override and returns to the system preference when toggled back', () => {
    renderHeader();

    fireEvent.click(screen.getByRole('button', {name: 'Switch to dark theme'}));

    expect(localStorage.getItem('theme')).toBe('dark');

    setSystemTheme('dark');

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    setSystemTheme('light');
    fireEvent.click(screen.getByRole('button', {name: 'Use system theme'}));

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBeNull();
  });
});
