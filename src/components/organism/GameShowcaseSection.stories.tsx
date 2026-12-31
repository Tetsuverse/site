import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import { GamesShowcaseSection } from './GameShowcaseSection';
import type { Game } from '@/types/database';

const games: Game[] = [{
  id: 'bestial', slug: 'bestial', title: 'Bestial', tagline: 'A tactical contest',
  description: 'Command the board and challenge the gods.', genre: ['Tactical TCG'],
  status: 'released', external_url: 'https://tetsuverse.com', theme_color: '#FF5E1A',
  cover_image_url: '/images/games/tcg-cover.png', banner_image_url: '/images/games/tcg-banner.png',
  is_featured: true, display_order: 1, created_at: '2026-01-01T00:00:00Z',
}];

const meta = {
  component: GamesShowcaseSection,
  args: { games },
} satisfies Meta<typeof GamesShowcaseSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Em Desenvolvimento' }));
    await expect(canvas.getByText('Nenhum título em desenvolvimento listado.')).toBeInTheDocument();
  },
};