'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { User, Menu, X } from 'lucide-react';
import { Button } from '@/components/atom/Button';
import { LanguageSelector } from '@/components/molecule/LanguageSelector';
import { useI18n } from '@/i18n/I18nProvider';
import { supabase } from '@/lib/supabase';
import { getCurrentUserProfile } from '@/lib/services/auth';
import type { UserProfile } from '@/types/database';

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useI18n();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function syncProfile() {
      const userProfile = await getCurrentUserProfile();
      if (isMounted) {
        setProfile(userProfile);
        setIsCheckingAuth(false);
      }
    }

    syncProfile();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        if (isMounted) {
          setProfile(null);
          setIsCheckingAuth(false);
        }
        return;
      }
      syncProfile();
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-tetsu-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Marca Tetsuverse */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/images/brand/tetsuverse-icon.png"
            alt={t('navbar.logoAlt')}
            className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <img
            src="/images/brand/tetsuverse-logo.png"
            alt=""
            className="h-16 w-auto object-contain"
          />
        </Link>


        {/* Links Desktop */}
        <nav aria-label={t('navbar.mainNavigation')} className="hidden md:flex items-center gap-8">
          {[
            { href: '/', label: t('navbar.home') },
            { href: '/about', label: t('navbar.about') },
          ].map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 font-display text-sm font-semibold uppercase tracking-widest transition-colors ${isActive ? 'text-tetsu-text' : 'text-tetsu-muted hover:text-tetsu-text'
                  }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-tetsu-accent shadow-[0_0_10px_var(--color-tetsu-accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Botão Tetsu ID Reativo com Avatar + Menu Mobile */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <LanguageSelector locale={locale} label={t('language')} onChange={setLocale} />
          </div>
          {isCheckingAuth ? (
            <div
              aria-hidden="true"
              className="h-9 w-28 bg-tetsu-surface-elevated animate-pulse rounded-xs"
            />
          ) : profile ? (
            <Link href="/account">
              <Button variant="secondary" size="sm" className="border-tetsu-accent/50 pl-2">
                {profile.avatar_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={profile.avatar_url}
                    alt=""
                    className="h-6 w-6 rounded-full object-cover border border-tetsu-accent"
                  />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-emerald-400 ml-1" />
                )}
                <span className="max-w-27.5 truncate">{profile.username}</span>
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="secondary" size="sm">
                <User className="h-4 w-4 text-tetsu-accent" />
                <span>{t('navbar.account')}</span>
              </Button>
            </Link>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? t('navbar.closeMenu') : t('navbar.openMenu')}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex md:hidden h-9 w-9 items-center justify-center border border-tetsu-border bg-tetsu-surface-elevated text-tetsu-text"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Dropdown Mobile */}
      {mobileMenuOpen && (
        <nav
          aria-label={t('navbar.mobileNavigation')}
          className="md:hidden border-t border-tetsu-border bg-tetsu-bg/95 px-6 py-4 space-y-3"
        >
          {[
            { href: '/', label: t('navbar.home') },
            { href: '/about', label: t('navbar.about') },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-display text-base font-semibold uppercase tracking-widest text-tetsu-text hover:text-tetsu-accent"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 md:hidden">
            <LanguageSelector locale={locale} label={t('language')} onChange={setLocale} />
          </div>
        </nav>
      )}
    </header>
  );
}