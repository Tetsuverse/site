'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { getMessage, messages, type Locale, type MessageKey, type MessageParams } from '@/i18n/messages';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, params?: MessageParams) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'pt-BR',
  setLocale: () => undefined,
  t: (key, params) => getMessage('pt-BR', key, params),
});

const LOCALE_STORAGE_KEY = 'tetsuverse-locale';
const LOCALE_CHANGE_EVENT = 'tetsuverse-locale-change';

function readLocale(): Locale {
  const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return storedLocale && storedLocale in messages ? storedLocale as Locale : 'pt-BR';
}

function subscribeToLocale(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
  };
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocale, readLocale, (): Locale => 'pt-BR');
  const pathname = usePathname();
  const t = (key: MessageKey, params?: MessageParams) => getMessage(locale, key, params);

  useEffect(() => {
    document.documentElement.lang = locale;
    const pageKey = pathname === '/about'
      ? 'about'
      : pathname === '/login' || pathname === '/register'
        ? 'auth'
        : pathname === '/account'
          ? 'account'
          : 'home';
    document.title = getMessage(locale, `metadata.${pageKey}Title` as MessageKey);
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = getMessage(locale, `metadata.${pageKey}Description` as MessageKey);
    }
  }, [locale, pathname]);

  const setLocale = (nextLocale: Locale) => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };
  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}