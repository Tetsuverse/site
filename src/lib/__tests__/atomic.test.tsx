import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '@/components/atom/Button';
import { AnimatedTabs } from '@/components/molecule/AnimatedTabs';
import { GameCard } from '@/components/molecule/GameCard';
import { GameGridSkeleton } from '@/components/molecule/GameCardSkeleton';
import type { Game } from '@/types/database';

const mockGame: Game = {
  id: '1',
  slug: 'bestial',
  title: 'Bestial',
  tagline: 'Os Deuses jogam e os homens são as peças.',
  description: 'Aposte no seu Campeão, controle o tabuleiro de 5 slots com geometria de xadrez e domine o Cofre de Moedas antes que suas peças descubram que nunca tiveram escolha.',
  genre: ['TCG Tático', 'Geometria de Xadrez', 'PvP Rollback'],
  status: 'in_development',
  external_url: 'https://tetsuverse.com',
  theme_color: '#FF5E1A',
  cover_image_url: 'https://example.com',
  banner_image_url: 'https://example.com',
  is_featured: true,
  display_order: 1,
  created_at: '2026-01-01T00:00:00Z',
};

describe('Atomic & Molecular Components', () => {
  it('Button deve disparar onClick e bloquear quando isLoading for true', () => {
    const handleClick = vi.fn();
    const { rerender } = render(
      <Button onClick={handleClick}>Explorar</Button>
    );

    const button = screen.getByRole('button', { name: /explorar/i });
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button onClick={handleClick} isLoading>
        Carregando
      </Button>
    );
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('AnimatedTabs deve alternar o conteúdo de forma fluida sem recarregar', async () => {
    const tabs = [
      { id: 'all', label: 'Todos os Jogos', content: <div>Lista Completa</div> },
      { id: 'dev', label: 'Em Desenvolvimento', content: <div>Projetos Futuros</div> },
    ];

    render(<AnimatedTabs tabs={tabs} />);

    expect(screen.getByText('Lista Completa')).toBeInTheDocument();

    const secondTab = screen.getByRole('tab', { name: /em desenvolvimento/i });
    fireEvent.click(secondTab);

    expect(await screen.findByText('Projetos Futuros')).toBeInTheDocument();
    expect(secondTab).toHaveAttribute('aria-selected', 'true');
  });

  it('GameCard deve renderizar os dados do jogo e apontar para o site externo em nova aba', () => {
    render(<GameCard game={mockGame} />);

    const link = screen.getByRole('link', { name: /bestial/i });
    expect(link).toHaveAttribute('href', 'https://tetsuverse.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('Em Desenvolvimento')).toBeInTheDocument();
  });

  it('GameGridSkeleton deve renderizar a quantidade exata de placeholders', () => {
    render(<GameGridSkeleton count={4} />);
    expect(screen.getAllByTestId('game-card-skeleton')).toHaveLength(4);
  });
});
