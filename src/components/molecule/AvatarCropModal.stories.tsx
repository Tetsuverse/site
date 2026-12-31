import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn } from 'storybook/test';
import { AvatarCropModal } from './AvatarCropModal';

const meta = {
  component: AvatarCropModal,
  args: {
    imageSrc: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect width="300" height="300" fill="%23ff5e1a"/%3E%3C/svg%3E',
    onClose: fn(),
    onConfirm: fn(async () => undefined),
  },
} satisfies Meta<typeof AvatarCropModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Fechar janela' }));
    await expect(args.onClose).toHaveBeenCalled();
  },
};