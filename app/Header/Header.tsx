import {useEffect, useState} from 'react';
import {MoonIcon} from '@heroicons/react/16/solid';
import {ComputerDesktopIcon, SunIcon} from '@heroicons/react/24/outline';
import {NavLink} from 'react-router';
import heroImage from '../images/hero.jpeg';

type Theme = 'light' | 'dark';
type ThemePreference = Theme | 'system';

export function Header() {
  const [theme, setTheme] = useState<Theme>('light');
  const [themePreference, setThemePreference] = useState<ThemePreference>('system');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    function getSavedTheme(): Theme | null {
      const savedTheme = localStorage.getItem('theme');
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null;
    }
    function applyTheme(savedTheme = getSavedTheme()) {
      const preference: ThemePreference = savedTheme ?? 'system';
      const nextTheme: Theme =
        preference === 'system' ? (colorScheme.matches ? 'dark' : 'light') : preference;
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
      setThemePreference(preference);
    }
    function handleColorSchemeChange() {
      if (!getSavedTheme()) {
        applyTheme();
      }
    }
    function handleStorageChange(event: StorageEvent) {
      if (event.key === 'theme' || event.key === null) {
        applyTheme(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
      }
    }

    applyTheme();
    colorScheme.addEventListener('change', handleColorSchemeChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      colorScheme.removeEventListener('change', handleColorSchemeChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 224);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('theme', nextTheme);
    setTheme(nextTheme);
    setThemePreference(nextTheme);
  }

  function useSystemTheme() {
    const nextTheme: Theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.removeItem('theme');
    setTheme(nextTheme);
    setThemePreference('system');
  }

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur dark:bg-gray-950/95"
      >
        <div
          className={`mx-auto flex max-w-4xl items-center justify-between gap-1 border-b border-gray-200 px-4 transition-[padding] duration-200 motion-reduce:transition-none ${
            isScrolled ? 'py-2' : 'py-3'
          }`}
        >
          <NavLink
            to="/"
            className={`font-semibold text-gray-950 hover:text-blue-600 dark:text-white dark:hover:text-blue-400 text-nowrap transition-[font-size] duration-200 motion-reduce:transition-none ${
              isScrolled ? 'text-xl' : 'text-2xl'
            }`}
          >
            {Array.from('alllx').map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="inline-block transition-transform duration-200 hover:scale-150 hover:translate-y-[-4px] motion-reduce:transition-none"
              >
                {letter}
              </span>
            ))}
          </NavLink>

          <div className="flex items-center gap-2 max-[450px]:gap-1">
            {[
              {to: '/', label: 'Home', end: true},
              {to: '/experience', label: 'Experience', end: false},
              {to: '/contact', label: 'Contact', end: false},
            ].map(({to, label, end}) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({isActive}) =>
                  `rounded-md px-3 max-[450px]:px-2 text-sm font-medium transition-[padding,color,background-color] duration-200 motion-reduce:transition-none ${
                    isScrolled ? 'py-1' : 'py-2'
                  } ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-1 max-[450px]:gap-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className={`cursor-pointer rounded-md px-3 max-[450px]:px-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-[padding] duration-200 motion-reduce:transition-none ${
                isScrolled ? 'py-1' : 'py-2'
              }`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <SunIcon className="size-5 text-white-500" />
              ) : (
                <MoonIcon className="size-5 text-black-500" />
              )}
            </button>
            <button
              type="button"
              onClick={useSystemTheme}
              aria-label="Use system theme"
              aria-pressed={themePreference === 'system'}
              className={`cursor-pointer rounded-md px-3 max-[450px]:px-2 text-sm font-medium transition-[padding,color,background-color] duration-200 motion-reduce:transition-none ${
                isScrolled ? 'py-1' : 'py-2'
              } ${
                themePreference === 'system'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
              }`}
              title="Use system theme"
            >
              <ComputerDesktopIcon className="size-5" />
            </button>
          </div>
        </div>
      </nav>
      <div className="mx-auto flex max-w-4xl">
        <img
          src={heroImage}
          alt="hero image"
          className="block h-auto w-full dark:mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        />
      </div>
    </>
  );
}
