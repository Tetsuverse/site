'use client';

import { AnimatedTabs, type TabItem } from '@/components/molecule/AnimatedTabs';
import { GameCard } from '@/components/molecule/GameCard';
import type { Game } from '@/types/database';

interface GamesShowcaseSectionProps {
  games: Game[];
}

export function GamesShowcaseSection({ games }: GamesShowcaseSectionProps) {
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
      label: 'Todos os Títulos',
      badge: games.length,
      content: renderGrid(games, 'Nenhum título cadastrado no catálogo ainda.'),
    },
    {
      id: 'available',
      label: 'Disponíveis',
      badge: releasedGames.length,
      content: renderGrid(releasedGames, 'Novos lançamentos em preparação na forja.'),
    },
    {
      id: 'upcoming',
      label: 'Em Desenvolvimento',
      badge: upcomingGames.length,
      content: renderGrid(upcomingGames, 'Nenhum título em desenvolvimento listado.'),
    },
  ];

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-tetsu-accent">
            {"// Portfólio Oficial"}
          </span>
          <h2 className="mt-1 font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-tetsu-text">
            Nossos Universos
          </h2>
        </div>
        <p className="max-w-md text-sm text-tetsu-muted">
          Selecione um título para acessar seu portal dedicado, acompanhar novidades e vincular sua Tetsu ID.
        </p>
      </div>

      <AnimatedTabs tabs={tabs} layoutId="home-games-tabs" />
    </section>
  );
}
