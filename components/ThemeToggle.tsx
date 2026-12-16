import { CircleHalfIcon, MoonIcon, SunIcon } from '@phosphor-icons/react/ssr';

import Tooltip from '~/components/Tooltip';
import { FOCUS_ACTIVE_CLASSES } from '~/utils/style';
import { tw } from '~/utils/tailwind';
import { toggleTheme } from '~/utils/theme';

export default function ThemeToggle() {
  return (
    <Tooltip content="Toggle theme" sideOffset={0} placement="right">
      <button
        type="button"
        aria-label="Cycle color theme"
        onClick={toggleTheme}
        className={tw(
          'text-muted inline-flex size-10 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0',
          'hover:text-pencil',
          FOCUS_ACTIVE_CLASSES
        )}>
        <CircleHalfIcon
          size={20}
          className="theme-toggle-icon theme-toggle-icon-automatic transition-colors"
          aria-hidden="true"
        />
        <SunIcon size={20} className="theme-toggle-icon theme-toggle-icon-light transition-colors" aria-hidden="true" />
        <MoonIcon size={20} className="theme-toggle-icon theme-toggle-icon-dark transition-colors" aria-hidden="true" />
      </button>
    </Tooltip>
  );
}
