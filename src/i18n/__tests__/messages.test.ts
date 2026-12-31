import { describe, expect, it } from 'vitest';
import { getMessage, messages, type Locale } from '@/i18n/messages';

function leafPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key)
  );
}

describe('i18n messages', () => {
  it('keeps the same translation keys in every supported locale', () => {
    const locales = Object.keys(messages) as Locale[];
    const expectedPaths = leafPaths(messages['pt-BR']).sort();

    for (const locale of locales) {
      expect(leafPaths(messages[locale]).sort()).toEqual(expectedPaths);
    }
  });

  it('interpolates values into localized messages', () => {
    expect(getMessage('en', 'account.activeConnections', { count: 3 })).toBe(
      'Active Connections (3)'
    );
  });
});