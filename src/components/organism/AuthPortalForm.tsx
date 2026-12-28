'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AnimatedTabs } from '@/components/molecule/AnimatedTabs';
import { Button } from '@/components/atom/Button';
import { signInWithEmail, signUpWithEmail } from '@/lib/services/auth';

export function AuthPortalForm() {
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
      setErrorMsg(error.message);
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
      setErrorMsg(error.message);
      return;
    }

    if (data.session) {
      router.push('/account');
      router.refresh();
    } else {
      setSuccessMsg('Tetsu ID forjado com sucesso! Verifique seu e-mail para ativar a conta.');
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
      label: 'Acessar Conta',
      content: (
        <form onSubmit={handleLogin} className="space-y-4">
          {feedbackBanner}
          <div>
            <label htmlFor="login-email" className="block font-mono text-xs uppercase text-tetsu-muted">
              E-mail Tetsu ID
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jogador@tetsuverse.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block font-mono text-xs uppercase text-tetsu-muted">
              Senha
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>

          <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
            Entrar no Ecossistema
          </Button>
        </form>
      ),
    },
    {
      id: 'register',
      label: 'Forjar Tetsu ID',
      content: (
        <form onSubmit={handleRegister} className="space-y-4">
          {feedbackBanner}
          <div>
            <label htmlFor="reg-username" className="block font-mono text-xs uppercase text-tetsu-muted">
              Codinome (Username)
            </label>
            <input
              id="reg-username"
              type="text"
              required
              minLength={3}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="IronCommander"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block font-mono text-xs uppercase text-tetsu-muted">
              E-mail
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jogador@tetsuverse.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="block font-mono text-xs uppercase text-tetsu-muted">
              Senha (mín. 6 caracteres)
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>

          <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
            Criar Tetsu ID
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
            Single Sign-On // Publisher
          </span>
          <h1 className="font-display text-2xl font-bold uppercase text-tetsu-text">
            Portal Tetsu ID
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
