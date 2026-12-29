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

export async function uploadUserAvatar(userId: string, fileBlob: Blob): Promise<string | null> {
  const filePath = `${userId}/avatar-${Date.now()}.webp`;

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(filePath, fileBlob, {
      contentType: 'image/webp',
      upsert: true,
    });

  if (uploadError) {
    console.error('Erro ao subir avatar:', uploadError.message);
    return null;
  }

  const { data: publicUrlData } = supabase.storage
    .from('avatars')
    .getPublicUrl(filePath);

  const avatarUrl = publicUrlData.publicUrl;

  const { error: updateError } = await supabase
    .from('profiles')
    .update({ avatar_url: avatarUrl })
    .eq('id', userId);

  if (updateError) {
    console.error('Erro ao salvar URL do avatar no perfil:', updateError.message);
    return null;
  }

  return avatarUrl;
}

