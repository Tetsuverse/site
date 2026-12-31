'use client';

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Game } from '@/types/database';
import { useI18n } from '@/i18n/I18nProvider';
import { localizeFallbackGame } from '@/i18n/gameCopy';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const { locale, t } = useI18n();
  const localizedGame = localizeFallbackGame(game, locale);
  const statusKey = {
    released: 'status.released',
    early_access: 'status.earlyAccess',
    in_development: 'status.inDevelopment',
    coming_soon: 'status.comingSoon',
  } as const;

  return (
    <motion.a
      href={game.external_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('gameCard.openOfficial', { title: game.title })}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      style={{ '--game-accent': game.theme_color } as React.CSSProperties}
      className="tetsu-metal-card group relative flex flex-col overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-(--game-accent)"
    >

      <div className="relative aspect-16/10 w-full overflow-hidden bg-tetsu-bg">
        <img
          src={game.cover_image_url}
          alt={t('gameCard.coverArt', { title: game.title })}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#10131A] via-[#10131A]/30 to-transparent" />

        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-tetsu-bg/85 backdrop-blur-md border border-tetsu-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-tetsu-text">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: game.theme_color }}
          />
          {t(statusKey[game.status])}
        </span>

        <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center bg-tetsu-bg/80 backdrop-blur-md border border-tetsu-border text-tetsu-text transition-colors group-hover:border-(--game-accent) group-hover:text-(--game-accent)">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {localizedGame.genre.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-wider text-tetsu-muted bg-tetsu-surface-elevated px-2 py-0.5 border border-tetsu-border/60"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold uppercase tracking-wide text-tetsu-text group-hover:text-(--game-accent) transition-colors">
            {game.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-tetsu-muted/90">
            {localizedGame.tagline}
          </p>
          <p className="mt-2.5 line-clamp-2 text-sm text-tetsu-muted leading-relaxed">
            {localizedGame.description}
          </p>
        </div>

        <div className="mt-5 pt-3 border-t border-tetsu-border/60 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-tetsu-muted group-hover:text-tetsu-text transition-colors">
          <span>{t('gameCard.openPortal')}</span>
          <span
            className="h-0.5 w-8 transition-all duration-300 group-hover:w-14"
            style={{ backgroundColor: game.theme_color }}
          />
        </div>
      </div>
    </motion.a>
  );
}
