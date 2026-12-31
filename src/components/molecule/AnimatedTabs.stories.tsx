import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { AnimatedTabs } from './AnimatedTabs';

const meta = {
  component: AnimatedTabs,
  args: {
    tabs: [
      { id: 'worlds', label: 'Worlds', content: <p>World catalog</p> },
      { id: 'updates', label: 'Updates', content: <p>Latest updates</p> },
    ],
    onTabChange: fn(),
  },
} satisfies Meta<typeof AnimatedTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Updates' }));
    await expect(canvas.getByText('Latest updates')).toBeInTheDocument();
    await expect(args.onTabChange).toHaveBeenCalledWith('updates');
  },
};