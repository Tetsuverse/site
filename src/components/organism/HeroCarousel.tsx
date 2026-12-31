'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Game } from '@/types/database';
import { Button } from '@/components/atom/Button';
import { useI18n } from '@/i18n/I18nProvider';
import { localizeFallbackGame } from '@/i18n/gameCopy';

interface HeroCarouselProps {
  games: Game[];
}

export function HeroCarousel({ games }: HeroCarouselProps) {
  const { locale, t } = useI18n();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (games.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % games.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [games.length]);

  if (games.length === 0) return null;

  const activeGame = localizeFallbackGame(games[currentIndex], locale);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % games.length);
  };

  return (
    <section
      aria-label={t('home.featuredGames')}
      className="relative h-[85vh] min-h-150 w-full overflow-hidden bg-tetsu-bg pt-20"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGame.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={activeGame.banner_image_url}
            alt={activeGame.title}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-tetsu-bg via-tetsu-bg/75 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-tetsu-bg via-transparent to-tetsu-bg/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGame.id}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 border border-white/15 bg-tetsu-surface/80 backdrop-blur-md px-3 py-1 font-mono text-xs uppercase tracking-widest">
              <span
                className="h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: activeGame.theme_color }}
              />
              <span>{t('home.heroLabel', { number: `0${currentIndex + 1}` })}</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-tetsu-text leading-[0.95]">
              {activeGame.title}
            </h1>

            <p
              className="mt-3 font-display text-xl md:text-2xl font-semibold uppercase tracking-wide"
              style={{ color: activeGame.theme_color }}
            >
              {activeGame.tagline}
            </p>

            <p className="mt-4 text-base md:text-lg text-tetsu-muted leading-relaxed max-w-xl">
              {activeGame.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={activeGame.external_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" accentColor={activeGame.theme_color}>
                  <span>{t('home.visitOfficial')}</span>
                  <ArrowUpRight className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {games.length > 1 && (
          <div className="absolute bottom-10 left-6 right-6 mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3">
              {games.map((game, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={game.id}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={t('home.selectGame', { title: game.title })}
                    className={`group relative h-14 w-24 md:w-32 overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-white scale-105 shadow-lg'
                        : 'border-white/20 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={game.cover_image_url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    {isSelected && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-1"
                        style={{ backgroundColor: game.theme_color }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label={t('home.previousGame')}
                className="flex h-11 w-11 items-center justify-center border border-tetsu-border bg-tetsu-surface/80 text-tetsu-text hover:border-tetsu-accent transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label={t('home.nextGame')}
                className="flex h-11 w-11 items-center justify-center border border-tetsu-border bg-tetsu-surface/80 text-tetsu-text hover:border-tetsu-accent transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
