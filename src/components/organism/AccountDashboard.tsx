'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link2, Unlink, LogOut, Gamepad2, Check } from 'lucide-react';
import type { LinkedAccount, LinkedProvider, UserProfile } from '@/types/database';
import {
  linkExternalAccount,
  signOutUser,
  unlinkExternalAccount,
} from '@/lib/services/auth';
import { Button } from '@/components/atom/Button';

interface AccountDashboardProps {
  profile: UserProfile;
  initialLinks: LinkedAccount[];
}

const PROVIDERS: { id: LinkedProvider; label: string; placeholder: string }[] = [
  { id: 'tcg_game', label: 'Project Iron: TCG (UID In-Game)', placeholder: 'Ex: TCG-992810' },
  { id: 'discord', label: 'Discord', placeholder: 'Ex: usuario#0001 ou ID' },
  { id: 'steam', label: 'Steam ID', placeholder: 'Ex: 76561198000000000' },
  { id: 'epic', label: 'Epic Games', placeholder: 'Ex: EpicDisplayName' },
];

export function AccountDashboard({ profile, initialLinks }: AccountDashboardProps) {
  const router = useRouter();
  const [links, setLinks] = useState<LinkedAccount[]>(initialLinks);
  const [selectedProvider, setSelectedProvider] = useState<LinkedProvider>('tcg_game');
  const [externalId, setExternalId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeProviderConfig =
    PROVIDERS.find((p) => p.id === selectedProvider) ?? PROVIDERS[0];

  const handleLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!externalId.trim()) return;

    setIsSubmitting(true);
    const { data, error } = await linkExternalAccount(
      profile.id,
      selectedProvider,
      externalId
    );
    setIsSubmitting(false);

    if (!error && data) {
      setLinks((prev) => [
        data,
        ...prev.filter((item) => item.provider !== selectedProvider),
      ]);
      setExternalId('');
    }
  };

  const handleUnlink = async (id: string) => {
    const { error } = await unlinkExternalAccount(id);
    if (!error) {
      setLinks((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleLogout = async () => {
    await signOutUser();
    router.push('/login');
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-5xl px-6 pt-28 pb-24 space-y-8">
      {/* Cabeçalho do Perfil Único */}
      <div className="tetsu-metal-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-l-tetsu-accent">
        <div>
          <div className="inline-flex items-center gap-2 bg-tetsu-accent/15 border border-tetsu-accent/40 px-2.5 py-0.5 font-mono text-xs text-tetsu-accent">
            <span>{profile.tetsu_id}</span>
          </div>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold uppercase text-tetsu-text">
            {profile.username}
          </h1>
          <p className="text-sm text-tetsu-muted">{profile.email}</p>
        </div>

        <Button variant="secondary" size="sm" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          <span>Encerrar Sessão</span>
        </Button>
      </div>

      {/* Área de Vínculo com Jogos e Plataformas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Formulário de Vínculo */}
        <form
          onSubmit={handleLink}
          className="tetsu-metal-card lg:col-span-5 p-6 space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-tetsu-accent" />
            <h2 className="font-display text-xl font-bold uppercase text-tetsu-text">
              Vincular Conta / Jogo
            </h2>
          </div>
          <p className="text-xs text-tetsu-muted leading-relaxed">
            Criou uma conta direto dentro de um jogo da Tetsuverse? Insira seu UID ou código de vínculo para sincronizar seu progresso.
          </p>

          <div>
            <label htmlFor="provider-select" className="block font-mono text-xs uppercase text-tetsu-muted">
              Jogo ou Plataforma
            </label>
            <select
              id="provider-select"
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value as LinkedProvider)}
              className="mt-1.5 w-full bg-tetsu-bg border border-tetsu-border px-3.5 py-2.5 text-sm text-tetsu-text focus:border-tetsu-accent focus:outline-none"
            >
              {PROVIDERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="external-uid" className="block font-mono text-xs uppercase text-tetsu-muted">
              UID / Código de Vínculo
            </label>
            <input
              id="external-uid"
              type="text"
              required
              value={externalId}
              onChange={(e) => setExternalId(e.target.value)}
              placeholder={activeProviderConfig.placeholder}
              className="mt-1.5 w-full bg-tetsu-bg border border-tetsu-border px-3.5 py-2.5 text-sm text-tetsu-text focus:border-tetsu-accent focus:outline-none"
            />
          </div>

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Sincronizar Vínculo
          </Button>
        </form>

        {/* Lista de Contas Conectadas */}
        <div className="tetsu-metal-card lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-tetsu-accent" />
            <h2 className="font-display text-xl font-bold uppercase text-tetsu-text">
              Conexões Ativas ({links.length})
            </h2>
          </div>

          {links.length === 0 ? (
            <div className="border border-dashed border-tetsu-border p-8 text-center">
              <p className="font-mono text-xs uppercase text-tetsu-muted">
                Nenhuma conta externa vinculada ao seu Tetsu ID ainda.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {links.map((link) => {
                const providerInfo = PROVIDERS.find((p) => p.id === link.provider);
                return (
                  <li
                    key={link.id}
                    className="flex items-center justify-between border border-tetsu-border bg-tetsu-bg/70 p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span className="font-display text-base font-bold uppercase text-tetsu-text">
                          {providerInfo?.label ?? link.provider}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-tetsu-muted">
                        ID: {link.external_account_id}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUnlink(link.id)}
                      aria-label={`Desvincular ${providerInfo?.label ?? link.provider}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/30 transition-colors cursor-pointer"
                    >
                      <Unlink className="h-3.5 w-3.5" />
                      <span>Desvincular</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
