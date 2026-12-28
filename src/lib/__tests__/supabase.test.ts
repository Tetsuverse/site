import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('Supabase Client Configuration', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('deve exportar a instância do cliente quando as variáveis de ambiente estão definidas', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'chave-anon-teste';

    const { supabase } = await import('@/lib/supabase');
    expect(supabase).toBeDefined();
    expect(typeof supabase.from).toBe('function');
  });

  it('deve lançar erro se as variáveis de ambiente estiverem ausentes', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    await expect(import('@/lib/supabase')).rejects.toThrow(
      'As variáveis NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY não foram definidas no .env.local'
    );
  });
});
