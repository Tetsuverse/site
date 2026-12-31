'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AnimatedTabs } from '@/components/molecule/AnimatedTabs';
import { Button } from '@/components/atom/Button';
import { signInWithEmail, signUpWithEmail } from '@/lib/services/auth';
import { useI18n } from '@/i18n/I18nProvider';

export function AuthPortalForm() {
  const { t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const { error } = await signInWithEmail(email, password);
    setIsLoading(false);

    if (error) {
      setErrorMsg(t('auth.genericError'));
      return;
    }

    router.push('/account');
    router.refresh();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const { data, error } = await signUpWithEmail(email, password, username);
    setIsLoading(false);

    if (error) {
      setErrorMsg(t('auth.genericError'));
      return;
    }

    if (data.session) {
      router.push('/account');
      router.refresh();
    } else {
      setSuccessMsg(t('auth.registrationSuccess'));
    }
  };

  const feedbackBanner = (
    <>
      {errorMsg && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-2 border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          <span>{errorMsg}</span>
        </div>
      )}
      {successMsg && (
        <div
          role="status"
          className="mb-4 flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}
    </>
  );

  const inputClass =
    'mt-1.5 w-full bg-tetsu-bg border border-tetsu-border px-3.5 py-2.5 text-sm text-tetsu-text placeholder:text-tetsu-muted/50 focus:border-tetsu-accent focus:outline-none transition-colors';

  const tabs = [
    {
      id: 'login',
      label: t('auth.loginTab'),
      content: (
        <form onSubmit={handleLogin} className="space-y-4">
          {feedbackBanner}
          <div>
            <label htmlFor="login-email" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('auth.emailLabel')}
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('auth.emailPlaceholder')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('auth.password')}
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
              className={inputClass}
            />
          </div>

          <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
            {t('auth.signIn')}
          </Button>
        </form>
      ),
    },
    {
      id: 'register',
      label: t('auth.registerTab'),
      content: (
        <form onSubmit={handleRegister} className="space-y-4">
          {feedbackBanner}
          <div>
            <label htmlFor="reg-username" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('auth.username')}
            </label>
            <input
              id="reg-username"
              type="text"
              required
              minLength={3}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t('auth.usernamePlaceholder')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('auth.email')}
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('auth.emailPlaceholder')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="block font-mono text-xs uppercase text-tetsu-muted">
              {t('auth.passwordHint')}
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth.passwordPlaceholder')}
              className={inputClass}
            />
          </div>

          <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
            {t('auth.createAccount')}
          </Button>
        </form>
      ),
    },
  ];

  return (
    <div className="tetsu-metal-card w-full max-w-md p-7 md:p-8 rounded-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="tetsu-chamfer flex h-11 w-11 items-center justify-center bg-tetsu-surface-elevated border border-tetsu-border">
          <Shield className="h-5 w-5 text-tetsu-accent" />
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-tetsu-accent">
            {t('auth.portalLabel')}
          </span>
          <h1 className="font-display text-2xl font-bold uppercase text-tetsu-text">
            {t('auth.portalTitle')}
          </h1>
        </div>
      </div>

      <AnimatedTabs
        tabs={tabs}
        layoutId="auth-portal-tabs"
        onTabChange={() => {
          setErrorMsg(null);
          setSuccessMsg(null);
        }}
      />
    </div>
  );
}
