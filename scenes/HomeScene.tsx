'use client';

import { useEffect } from 'react';

import Checkbox from '~/components/Checkbox';
import Select from '~/components/Select';
import ThemeToggle from '~/components/ThemeToggle';
import { CONTENT_WRAPPER_CLASSES } from '~/utils/style';
import { tw } from '~/utils/tailwind';
import { applyTheme } from '~/utils/theme';

export default function HomeScene() {
  useEffect(() => {
    const root = document.documentElement;
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');

    function syncSystemTheme(event: MediaQueryList | MediaQueryListEvent = colorScheme) {
      if ((root.dataset.themeMode ?? 'automatic') !== 'automatic') {
        return;
      }

      applyTheme('automatic', event.matches);
    }

    syncSystemTheme();
    colorScheme.addEventListener('change', syncSystemTheme);
    return () => colorScheme.removeEventListener('change', syncSystemTheme);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className={tw(
          CONTENT_WRAPPER_CLASSES,
          'border-border bg-background flex flex-1 flex-col gap-2 border-x px-6 py-4 max-sm:px-0'
        )}>
        <p className="font-slab text-lg font-semibold">Theme toggle</p>
        <div>
          <ThemeToggle />
        </div>
        <p className="font-slab text-lg font-semibold">Checkbox</p>
        <Checkbox checked label="Checkbox Checked" onChange={() => {}} />
        <Checkbox checked={false} label="Checkbox Unchecked" onChange={() => {}} />
        <p className="font-slab text-lg font-semibold">Select</p>
        <Select
          onChange={() => {}}
          options={[
            { label: 'One', value: '1' },
            { label: 'Two', value: '2' },
          ]}
          value="1"
        />
      </main>
    </div>
  );
}
