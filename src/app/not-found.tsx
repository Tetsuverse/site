'use client';

import Link from 'next/link';
import { Button } from '@/components/atom/Button';
import { useI18n } from '@/i18n/I18nProvider';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <main className="min-h-screen bg-tetsu-bg flex flex-col items-center justify-center px-6 text-center pt-20">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-tetsu-accent">
        {t('notFound.signalLost')}
      </span>
      <h1 className="mt-2 font-display text-6xl md:text-8xl font-bold uppercase text-tetsu-text">
        {t('notFound.title')}
      </h1>
      <p className="mt-4 max-w-md text-sm text-tetsu-muted">
        {t('notFound.description')}
      </p>
      <Link href="/" className="mt-8">
        <Button size="lg">{t('notFound.returnHome')}</Button>
      </Link>
    </main>
  );
}
