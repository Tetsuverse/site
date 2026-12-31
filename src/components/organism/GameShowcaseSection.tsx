'use client';

import { AnimatedTabs, type TabItem } from '@/components/molecule/AnimatedTabs';
import { GameCard } from '@/components/molecule/GameCard';
import type { Game } from '@/types/database';
import { useI18n } from '@/i18n/I18nProvider';

interface GamesShowcaseSectionProps {
  games: Game[];
}

export function GamesShowcaseSection({ games }: GamesShowcaseSectionProps) {
  const { t } = useI18n();
  const releasedGames = games.filter(
    (g) => g.status === 'released' || g.status === 'early_access'
  );
  const upcomingGames = games.filter(
    (g) => g.status === 'in_development' || g.status === 'coming_soon'
  );

  const renderGrid = (list: Game[], emptyMessage: string) => {
    if (list.length === 0) {
      return (
        <div className="tetsu-metal-card p-12 text-center">
          <p className="font-mono text-sm uppercase tracking-wider text-tetsu-muted">
            {emptyMessage}
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    );
  };

  const tabs: TabItem[] = [
    {
      id: 'all',
      label: t('home.allTitles'),
      badge: games.length,
      content: renderGrid(games, t('home.noTitles')),
    },
    {
      id: 'available',
      label: t('home.available'),
      badge: releasedGames.length,
      content: renderGrid(releasedGames, t('home.noAvailable')),
    },
    {
      id: 'upcoming',
      label: t('home.inDevelopment'),
      badge: upcomingGames.length,
      content: renderGrid(upcomingGames, t('home.noDevelopment')),
    },
  ];

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-tetsu-accent">
            {t('home.portfolio')}
          </span>
          <h2 className="mt-1 font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-tetsu-text">
            {t('home.universes')}
          </h2>
        </div>
        <p className="max-w-md text-sm text-tetsu-muted">
          {t('home.catalogDescription')}
        </p>
      </div>

      <AnimatedTabs tabs={tabs} layoutId="home-games-tabs" />
    </section>
  );
}
