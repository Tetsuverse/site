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
      slug: 'bestial',
      title: 'Bestial',
      tagline: 'Os Deuses jogam e os homens são as peças.',
      description:
        'Aposte no seu Campeão, controle o tabuleiro de 5 slots com geometria de xadrez e domine o Cofre de Moedas antes que suas peças descubram que nunca tiveram escolha.',
      genre: ['TCG Tático', 'Geometria de Xadrez', 'PvP Rollback'],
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
