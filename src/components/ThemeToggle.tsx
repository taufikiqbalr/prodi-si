'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Scheme = 'light' | 'dark';

function getSystemScheme(): Scheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveScheme(): Scheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // storage blocked
  }
  return getSystemScheme();
}

export function ThemeToggle() {
  const [renderedScheme, setRenderedScheme] = useState<Scheme>('light');

  useEffect(() => {
    const sync = () => setRenderedScheme(getEffectiveScheme());
    sync();

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMqChange = () => sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', e.newValue ?? 'light dark');
        sync();
      }
    };

    mq.addEventListener('change', onMqChange);
    window.addEventListener('storage', onStorage);
    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const handleToggle = () => {
    const current = getEffectiveScheme();
    const target: Scheme = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        if (meta) meta.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        if (meta) meta.setAttribute('content', target);
      }
    } catch {
      if (meta) meta.setAttribute('content', target);
    }

    setRenderedScheme(target);
  };

  const label = renderedScheme === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    >
      {renderedScheme === 'dark' ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );
}
