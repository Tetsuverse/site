'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AccountDashboard } from '@/components/organism/AccountDashboard';
import { getCurrentUserProfile, getLinkedAccounts } from '@/lib/services/auth';
import type { LinkedAccount, UserProfile } from '@/types/database';

export default function AccountPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [links, setLinks] = useState<LinkedAccount[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      const userProfile = await getCurrentUserProfile();
      if (!userProfile) {
        router.replace('/login');
        return;
      }
      const userLinks = await getLinkedAccounts(userProfile.id);
      setProfile(userProfile);
      setLinks(userLinks);
      setIsLoading(false);
    }
    loadSession();
  }, [router]);

  if (isLoading || !profile) {
    return (
      <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 space-y-6 animate-pulse">
        <div className="h-32 bg-tetsu-surface-elevated rounded-sm" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 h-72 bg-tetsu-surface-elevated rounded-sm" />
          <div className="lg:col-span-7 h-72 bg-tetsu-surface-elevated rounded-sm" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-tetsu-bg">
      <AccountDashboard profile={profile} initialLinks={links} />
    </main>
  );
}
