import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { HeroCarousel } from './HeroCarousel';
import type { Game } from '@/types/database';

const games: Game[] = [
  {
    id: 'bestial', slug: 'bestial', title: 'Bestial', tagline: 'A tactical contest',
    description: 'Command the board and challenge the gods.', genre: ['Tactical TCG'],
    status: 'in_development', external_url: 'https://tetsuverse.com', theme_color: '#FF5E1A',
    cover_image_url: '/images/games/tcg-cover.png', banner_image_url: '/images/games/tcg-banner.png',
    is_featured: true, display_order: 1, created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'second-world', slug: 'second-world', title: 'Second World', tagline: 'A new frontier',
    description: 'Explore a world in the making.', genre: ['Adventure'], status: 'coming_soon',
    external_url: 'https://tetsuverse.com', theme_color: '#69D4C1',
    cover_image_url: '/images/games/tcg-cover.png', banner_image_url: '/images/games/tcg-banner.png',
    is_featured: true, display_order: 2, created_at: '2026-01-01T00:00:00Z',
  },
];

const meta = {
  component: HeroCarousel,
  args: { games },
} satisfies Meta<typeof HeroCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Próximo jogo' }));
    await expect(canvas.getByRole('heading', { name: 'Second World' })).toBeInTheDocument();
  },
};