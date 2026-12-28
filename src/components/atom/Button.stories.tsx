import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atom/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: (
      <>
        <span>Visitar Site Oficial</span>
        <ArrowUpRight className="h-4 w-4" />
      </>
    ),
    variant: 'primary',
    size: 'md',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Tetsu ID',
    variant: 'secondary',
    size: 'sm',
  },
};

export const Loading: Story = {
  args: {
    children: 'Sincronizando',
    isLoading: true,
  },
};
