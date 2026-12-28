import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { GameCard } from './GameCard';

const meta: Meta<typeof GameCard> = {
  title: 'Molecule/GameCard',
  component: GameCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof GameCard>;

export const ProjectIronTCG: Story = {
  args: {
    game: {
      id: '1',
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
  },
};
