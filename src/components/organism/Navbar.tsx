'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { User, Sparkles } from 'lucide-react';
import { Button } from '@/components/atom/Button';

const NAV_LINKS = [
  { href: '/', label: 'Universo & Jogos' },
  { href: '/about', label: 'A Publisher' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-tetsu-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Marca Tetsuverse com referência ao Kanji 鉄 (Tetsu) */}
        <Link href="/" className="group flex items-center gap-3 focus:outline-none">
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

        {/* Links de Navegação com Indicador Deslizante */}
        <nav aria-label="Navegação Principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 font-display text-sm font-semibold uppercase tracking-widest transition-colors ${
                  isActive ? 'text-tetsu-text' : 'text-tetsu-muted hover:text-tetsu-text'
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

        {/* Acesso à Conta Única Tetsuverse */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="secondary" size="sm">
              <User className="h-4 w-4 text-tetsu-accent" />
              <span>Tetsu ID</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
