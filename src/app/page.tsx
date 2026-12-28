import { Suspense } from 'react';
import { getAllGames } from '@/lib/services/games';
import { HeroCarousel } from '@/components/organism/HeroCarousel';
import { GamesShowcaseSection } from '@/components/organism//GameShowcaseSection';
import { GameGridSkeleton } from '@/components/molecule/GameCardSkeleton';
import type { Game } from '@/types/database';
export const revalidate = 60;

const FALLBACK_GAMES: Game[] = [
  {
    id: 'fallback-tcg',
    slug: 'tetsu-tcg',
    title: 'Project Iron: TCG',
    tagline: 'Forje seu deck. Domine a arena.',
    description:
      'Um card game competitivo tático onde cada carta é forjada para sinergias de alto impacto e partidas rápidas.',
    genre: ['Card Game', 'Estratégia', 'PvP'],
    status: 'in_development',
    external_url: 'https://tetsuverse.com',
    theme_color: '#FF5E1A',
    cover_image_url:
      'https://unsplash.com',
    banner_image_url:
      'https://unsplash.com',
    is_featured: true,
    display_order: 1,
    created_at: '2026-01-01T00:00:00Z',
  },
];

async function HomeContent() {
  const dbGames = await getAllGames();
  const games = dbGames.length > 0 ? dbGames : FALLBACK_GAMES;
  const featuredGames = games.filter((g) => g.is_featured);

  return (
    <>
      <HeroCarousel games={featuredGames.length > 0 ? featuredGames : games} />
      <GamesShowcaseSection games={games} />
    </>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-tetsu-bg">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 pt-32">
            <GameGridSkeleton count={3} />
          </div>
        }
      >
        <HomeContent />
      </Suspense>
    </main>
  );
}
