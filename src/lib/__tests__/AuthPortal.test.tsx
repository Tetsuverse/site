import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AuthPortalForm } from '@/components/organism/AuthPortalForm';
import { AccountDashboard } from '@/components/organism/AccountDashboard';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
}));

describe('Auth & Account Linking Organisms', () => {
  it('AuthPortalForm deve alternar entre Acessar Conta e Forjar Tetsu ID', async () => {
    render(<AuthPortalForm />);

    expect(screen.getByRole('button', { name: /entrar no ecossistema/i })).toBeInTheDocument();

    const registerTab = screen.getByRole('tab', { name: /forjar tetsu id/i });
    fireEvent.click(registerTab);

    expect(await screen.findByLabelText(/codinome/i)).toBeInTheDocument();
  });

  it('AccountDashboard deve exibir o Tetsu ID do jogador e conexões vinculadas', () => {
    render(
      <AccountDashboard
        profile={{
          id: 'user-1',
          tetsu_id: '#TV-77410',
          username: 'Hiromura',
          email: 'hiromura@tetsuverse.com',
          created_at: '2026-01-01T00:00:00Z',
        }}
        initialLinks={[
          {
            id: 'link-1',
            user_id: 'user-1',
            provider: 'tcg_game',
            external_account_id: 'TCG-102938',
            linked_at: '2026-01-01T00:00:00Z',
          },
        ]}
      />
    );

    expect(screen.getByText('#TV-77410')).toBeInTheDocument();
    expect(screen.getByText('Hiromura')).toBeInTheDocument();
    expect(screen.getByText('ID: TCG-102938')).toBeInTheDocument();
  });
});
