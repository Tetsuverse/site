'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { User, Menu, X } from 'lucide-react';
import { Button } from '@/components/atom/Button';
import { supabase } from '@/lib/supabase';
import { getCurrentUserProfile } from '@/lib/services/auth';
import type { UserProfile } from '@/types/database';

const NAV_LINKS = [
  { href: '/', label: 'Universo & Jogos' },
  { href: '/about', label: 'A Publisher' },
];

export function Navbar() {
  const pathname = usePathname();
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
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="tetsu-chamfer flex h-10 w-10 items-center justify-center bg-tetsu-surface-elevated border border-tetsu-border group-hover:border-tetsu-accent transition-colors">
            <span className="font-display text-xl font-bold text-tetsu-accent">鉄</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl font-bold tracking-widest text-tetsu-text leading-none">
              TETSU<span className="text-tetsu-accent">VERSE</span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.25em] text-tetsu-muted uppercase">
              Interactive Publisher
            </span>
          </div>
        </Link>

        {/* Links Desktop */}
        <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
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
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-tetsu-accent shadow-[0_0_10px_var(--color-tetsu-accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Botão Tetsu ID Reativo com Avatar + Menu Mobile */}
        <div className="flex items-center gap-3">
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
                <span className="max-w-[110px] truncate">{profile.username}</span>
                <span className="hidden sm:inline font-mono text-[10px] text-tetsu-accent">
                  {profile.tetsu_id}
                </span>
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="secondary" size="sm">
                <User className="h-4 w-4 text-tetsu-accent" />
                <span>Tetsu ID</span>
              </Button>
            </Link>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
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
          aria-label="Navegação Mobile"
          className="md:hidden border-t border-tetsu-border bg-tetsu-bg/95 px-6 py-4 space-y-3"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-display text-base font-semibold uppercase tracking-widest text-tetsu-text hover:text-tetsu-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}