import { supabase } from '../supabase';
import type { Game } from '../../types/database';

export async function getAllGames(): Promise<Game[]> {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Erro ao buscar jogos:', error.message);
    return [];
  }

  return data ?? [];
}

export async function getFeaturedGames(): Promise<Game[]> {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('is_featured', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Erro ao buscar jogos em destaque:', error.message);
    return [];
  }

  return data ?? [];
}
