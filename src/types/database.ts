export type GameStatus = 'released' | 'early_access' | 'in_development' | 'coming_soon';

export interface Game {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  genre: string[];
  status: GameStatus;
  external_url: string;
  theme_color: string;
  cover_image_url: string;
  banner_image_url: string;
  logo_image_url?: string;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface UserProfile {
  id: string; // Mesmo ID do Supabase Auth
  tetsu_id: string; // Ex: #TV-84920 (ID público estilo HoYoverse/Riot)
  username: string;
  email: string;
  avatar_url?: string;
  created_at: string;
}

export type LinkedProvider = 'tcg_game' | 'steam' | 'discord' | 'google' | 'epic';

export interface LinkedAccount {
  id: string;
  user_id: string;
  provider: LinkedProvider;
  external_account_id: string;
  external_username?: string;
  linked_at: string;
}
