import { messages, type Locale } from '@/i18n/messages';
import type { Game } from '@/types/database';

export function localizeFallbackGame(game: Game, locale: Locale): Game {
  if (game.id !== 'fallback-tcg') return game;

  const copy = messages[locale].fallbackGame;
  return {
    ...game,
    tagline: copy.tagline,
    description: copy.description,
    genre: [...copy.genres],
  };
}