import { Suspense } from 'react';
import { getAllGames } from '@/lib/services/games';
import { HeroCarousel } from '@/components/organism/HeroCarousel';
import { GamesShowcaseSection } from '@/components/organism//GameShowcaseSection';
import { GameGridSkeleton } from '@/components/molecule/GameCardSkeleton';
import type { Game } from '@/types/database';

const FALLBACK_GAMES: Game[] = [
  {
    id: 'fallback-tcg',
    slug: 'bestial',
    title: 'Bestial',
    tagline: 'Os Deuses jogam e os homens são as peças.',
    description:
      'Aposte no seu Campeão, controle o tabuleiro de 5 slots com geometria de xadrez e domine o Cofre de Moedas antes que suas peças descubram que nunca tiveram escolha.',
    genre: ['TCG Tático', 'Geometria de Xadrez', 'PvP Rollback'],
    status: 'in_development',
    external_url: 'https://tetsuverse.com',
    theme_color: '#FF5E1A',
    cover_image_url: '/images/games/tcg-cover.png',
    banner_image_url: '/images/games/tcg-banner.png',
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
