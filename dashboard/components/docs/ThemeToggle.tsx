'use client';

import { useDocsTheme } from '@/hooks/use-docs-theme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useDocsTheme();
  return (
    <button
      type="button"
      className="mdv-theme-toggle"
      onClick={toggleTheme}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
