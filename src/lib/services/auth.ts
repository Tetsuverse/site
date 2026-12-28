import { supabase } from '@/lib/supabase';
import type { LinkedAccount, LinkedProvider, UserProfile } from '@/types/database';

export async function signUpWithEmail(email: string, password: string, username: string) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  });
}

export async function signInWithEmail(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signOutUser() {
  return supabase.auth.signOut();
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) return null;
  return data;
}

export async function getLinkedAccounts(userId: string): Promise<LinkedAccount[]> {
  const { data, error } = await supabase
    .from('linked_accounts')
    .select('*')
    .eq('user_id', userId)
    .order('linked_at', { ascending: false });

  if (error) return [];
  return data ?? [];
}

export async function linkExternalAccount(
  userId: string,
  provider: LinkedProvider,
  externalAccountId: string,
  externalUsername?: string
) {
  return supabase
    .from('linked_accounts')
    .upsert(
      {
        user_id: userId,
        provider,
        external_account_id: externalAccountId.trim(),
        external_username: externalUsername?.trim() || undefined,
      },
      { onConflict: 'user_id,provider' }
    )
    .select()
    .single();
}

export async function unlinkExternalAccount(linkId: string) {
  return supabase.from('linked_accounts').delete().eq('id', linkId);
}
