'use client';

import { LOCALES, type Locale } from '@/i18n/messages';

interface LanguageSelectorProps {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}

export function LanguageSelector({ locale, label, onChange }: LanguageSelectorProps) {
  return (
    <label className="flex items-center gap-2 border border-tetsu-border bg-tetsu-surface-elevated px-2.5 py-1.5 text-tetsu-muted focus-within:border-tetsu-accent">
      <span className="font-mono text-[10px] uppercase tracking-wider">{label}</span>
      <select
        aria-label={label}
        value={locale}
        onChange={(event) => onChange(event.target.value as Locale)}
        className="max-w-25 cursor-pointer bg-transparent font-display text-xs font-semibold uppercase text-tetsu-text outline-none"
      >
        {LOCALES.map((option) => (
          <option key={option.value} value={option.value} className="bg-tetsu-bg">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}