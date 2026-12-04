import { useState } from 'react';
import { MoonIcon } from '@heroicons/react/16/solid';
import { SunIcon } from '@heroicons/react/24/outline';
import { NavLink } from 'react-router';

export function Header() {
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3"
      >
        <NavLink
          to="/"
          className="text-lg font-semibold text-gray-950 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
        >
          alllx
        </NavLink>

        <div className="flex items-center gap-2">
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/contact-form', label: 'Contact Form', end: false },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="cursor-pointer rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? (
              <SunIcon className="size-6 text-white-500" />
            ) : (
              <MoonIcon className="size-6 text-black-500" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
