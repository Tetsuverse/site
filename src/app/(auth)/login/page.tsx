import type { Metadata } from 'next';
import { AuthPortalForm } from '@/components/organism/AuthPortalForm';

export const metadata: Metadata = {
  title: 'Tetsu ID | Acesso Unificado',
  description: 'Entre ou crie sua conta única Tetsuverse para sincronizar seus jogos.',
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-tetsu-bg flex items-center justify-center px-6 pt-24 pb-12">
      <AuthPortalForm />
    </main>
  );
}
