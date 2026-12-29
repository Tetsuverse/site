import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Navbar } from '@/components/organism/Navbar';
import { getCurrentUserProfile } from '@/lib/services/auth';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

vi.mock('@/lib/services/auth', () => ({
  getCurrentUserProfile: vi.fn(),
}));

vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
  },
}));

describe('Navbar Organism', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve exibir o botão Tetsu ID apontando para /login quando deslogado', async () => {
    vi.mocked(getCurrentUserProfile).mockResolvedValue(null);

    render(<Navbar />);

    const loginLink = await screen.findByRole('link', { name: /tetsu id/i });
    expect(loginLink).toHaveAttribute('href', '/login');
  });

  it('deve exibir o codinome e o Tetsu ID apontando para /account quando logado', async () => {
    vi.mocked(getCurrentUserProfile).mockResolvedValue({
      id: 'user-1',
      tetsu_id: '#TV-62565',
      username: 'Hiromura',
      email: 'hiromura@tetsuverse.com',
      created_at: '2026-01-01T00:00:00Z',
    });

    render(<Navbar />);

    const accountLink = await screen.findByRole('link', { name: /hiromura/i });
    expect(accountLink).toHaveAttribute('href', '/account');
    expect(screen.getByText('#TV-62565')).toBeInTheDocument();
  });
});
