'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link2, LogOut, Gamepad2, Check, Camera, User } from 'lucide-react';
import type { LinkedAccount, LinkedProvider, UserProfile } from '@/types/database';
import {
  linkExternalAccount,
  signOutUser,
  unlinkExternalAccount,
  uploadUserAvatar,
} from '@/lib/services/auth';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/atom/Button';
import { AvatarCropModal } from '@/components/molecule/AvatarCropModal';
import { useI18n } from '@/i18n/I18nProvider';

interface AccountDashboardProps {
  profile: UserProfile;
  initialLinks: LinkedAccount[];
}

const PROVIDERS: { id: LinkedProvider; labelKey: string; placeholderKey: string }[] = [
  { id: 'tcg_game', labelKey: 'account.tcgProvider', placeholderKey: 'account.linkPlaceholder' },
  { id: 'discord', labelKey: 'Discord', placeholderKey: 'account.discordPlaceholder' },
  { id: 'steam', labelKey: 'Steam ID', placeholderKey: 'account.steamPlaceholder' },
  { id: 'epic', labelKey: 'Epic Games', placeholderKey: 'account.epicPlaceholder' },
];

export function AccountDashboard({ profile, initialLinks }: AccountDashboardProps) {
  const { t } = useI18n();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(profile.avatar_url);
  const [selectedImageSrc, setSelectedImageSrc] = useState<string | null>(null);

  const [links, setLinks] = useState<LinkedAccount[]>(initialLinks);
  const [selectedProvider, setSelectedProvider] = useState<LinkedProvider>('tcg_game');
  const [externalId, setExternalId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeProviderConfig =
    PROVIDERS.find((p) => p.id === selectedProvider) ?? PROVIDERS[0];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setSelectedImageSrc(objectUrl);
    e.target.value = '';
  };

  const handleConfirmAvatar = async (croppedBlob: Blob) => {
    const publicUrl = await uploadUserAvatar(profile.id, croppedBlob);
    if (publicUrl) {
      setAvatarUrl(publicUrl);
      await supabase.auth.refreshSession();
    }
  };

  const handleCloseModal = () => {
    if (selectedImageSrc) {
      URL.revokeObjectURL(selectedImageSrc);
    }
    setSelectedImageSrc(null);
  };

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
      {/* Cabeçalho do Perfil Único com Avatar Editável */}
      <div className="tetsu-metal-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-l-tetsu-accent">
        <div className="flex items-center gap-5">
          {/* Avatar Interativo */}
          <div className="relative group">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label={t('account.changeAvatar')}
              className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-tetsu-border bg-tetsu-surface-elevated group-hover:border-tetsu-accent transition-colors cursor-pointer flex items-center justify-center"
            >
              {avatarUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={avatarUrl}
                  alt={t('account.avatarAlt', { username: profile.username })}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-9 w-9 text-tetsu-muted" />
              )}

              <span className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="h-5 w-5 text-tetsu-accent" />
              </span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileSelect}
              className="hidden"
              data-testid="avatar-file-input"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-tetsu-accent/15 border border-tetsu-accent/40 px-2.5 py-0.5 font-mono text-xs text-tetsu-accent">
              <span>{profile.tetsu_id}</span>
            </div>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold uppercase text-tetsu-text">
              {profile.username}
            </h1>
            <p className="text-sm text-tetsu-muted">{profile.email}</p>
          </div>
        </div>

        <Button variant="secondary" size="sm" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          <span>{t('account.signOut')}</span>
        </Button>
      </div>

      {/* Modal de Recorte */}
      {selectedImageSrc && (
        <AvatarCropModal
          imageSrc={selectedImageSrc}
          onClose={handleCloseModal}
          onConfirm={handleConfirmAvatar}
        />
      )}

      {/* Área de Vínculo com Jogos e Plataformas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleLink}
          className="tetsu-metal-card lg:col-span-5 p-6 space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-tetsu-accent" />
            <h2 className="font-display text-xl font-bold uppercase text-tetsu-text">
              {t('account.linkTitle')}
            </h2>
          </div>
          <p className="text-xs text-tetsu-muted leading-relaxed">
            {t('account.linkDescription')}
          </p>

          <div>
            <label htmlFor="provider-select" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('account.gameOrPlatform')}
            </label>
            <select
              id="provider-select"
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value as LinkedProvider)}
              className="mt-1.5 w-full bg-tetsu-bg border border-tetsu-border px-3.5 py-2.5 text-sm text-tetsu-text focus:border-tetsu-accent focus:outline-none"
            >
              {PROVIDERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.labelKey.includes('.') ? t(p.labelKey as Parameters<typeof t>[0]) : p.labelKey}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="external-uid" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('account.linkCode')}
            </label>
            <input
              id="external-uid"
              type="text"
              required
              value={externalId}
              onChange={(e) => setExternalId(e.target.value)}
              placeholder={t(activeProviderConfig.placeholderKey as Parameters<typeof t>[0])}
              className="mt-1.5 w-full bg-tetsu-bg border border-tetsu-border px-3.5 py-2.5 text-sm text-tetsu-text focus:border-tetsu-accent focus:outline-none"
            />
          </div>

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            {t('account.syncLink')}
          </Button>
        </form>

        <div className="tetsu-metal-card lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-tetsu-accent" />
            <h2 className="font-display text-xl font-bold uppercase text-tetsu-text">
              {t('account.activeConnections', { count: links.length })}
            </h2>
          </div>

          {links.length === 0 ? (
            <div className="border border-dashed border-tetsu-border p-8 text-center">
              <p className="font-mono text-xs uppercase text-tetsu-muted">
                {t('account.noConnections')}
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
                          {providerInfo?.labelKey.includes('.')
                            ? t(providerInfo.labelKey as Parameters<typeof t>[0])
                            : providerInfo?.labelKey ?? link.provider}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-tetsu-muted">
                        {t('account.accountId', { id: link.external_account_id })}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUnlink(link.id)}
                      aria-label={t('account.unlinkAccount', {
                        provider: providerInfo?.labelKey.includes('.')
                          ? t(providerInfo.labelKey as Parameters<typeof t>[0])
                          : providerInfo?.labelKey ?? link.provider,
                      })}
                      className="flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/30 transition-colors cursor-pointer"
                    >
                      {t('account.unlink')}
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