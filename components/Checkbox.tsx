import { CheckIcon } from '@phosphor-icons/react/ssr';

import { tw } from '~/utils/tailwind';

type Props = {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
  name?: string;
  className?: string;
};

export default function Checkbox({ name, checked, label, onChange, className }: Props) {
  return (
    <label
      className={tw(
        'group text-foreground hover:text-muted flex cursor-pointer items-center gap-2.5 text-[13px] font-light transition-colors',
        className
      )}>
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        name={name}
        onChange={event => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={tw(
          'border-border/80 bg-content dark:bg-body flex size-5 shrink-0 items-center justify-center rounded-md border text-transparent transition',
          'group-hover:border-border peer-checked:border-accent/30 peer-checked:bg-accent/15 peer-checked:text-accent',
          'peer-focus-visible:border-accent/60 peer-focus-visible:ring-accent/40 peer-focus-visible:ring-2'
        )}>
        <CheckIcon weight="bold" />
      </span>
      <span className="leading-snug select-none">{label}</span>
    </label>
  );
}
