const STORAGE_KEY = 'optik_astra_try_on_slugs';
export const MAX_TRY_ON_ITEMS = 4;

function emitChange(slugs: string[]): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('try-on-list-changed', { detail: { slugs } }));
}

export function getTryOnSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.length > 0)
      .slice(0, MAX_TRY_ON_ITEMS);
  } catch {
    return [];
  }
}

function saveTryOnSlugs(slugs: string[]): string[] {
  const unique = Array.from(new Set(slugs)).slice(0, MAX_TRY_ON_ITEMS);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }
  emitChange(unique);
  return unique;
}

export function toggleTryOnSlug(slug: string): { slugs: string[]; added: boolean; limitReached: boolean } {
  const current = getTryOnSlugs();
  if (current.includes(slug)) {
    const next = saveTryOnSlugs(current.filter((s) => s !== slug));
    return { slugs: next, added: false, limitReached: false };
  }
  if (current.length >= MAX_TRY_ON_ITEMS) {
    return { slugs: current, added: false, limitReached: true };
  }
  const next = saveTryOnSlugs([...current, slug]);
  return { slugs: next, added: true, limitReached: false };
}

export function removeTryOnSlug(slug: string): string[] {
  const current = getTryOnSlugs();
  return saveTryOnSlugs(current.filter((s) => s !== slug));
}

export function clearTryOnSlugs(): string[] {
  return saveTryOnSlugs([]);
}
