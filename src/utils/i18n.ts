import translations from '../data/translations.json';

type Lang = 'en' | 'id';

/**
 * Get a translated UI string by dot-notation key.
 * e.g. t('splash.tagline', 'en') → "we are all wanderers"
 */
export function t(key: string, lang: Lang = 'en'): string {
  const keys = key.split('.');
  let result: any = translations;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return key; // fallback to key if not found
    }
  }

  if (result && typeof result === 'object' && lang in result) {
    return result[lang];
  }

  return typeof result === 'string' ? result : key;
}

/**
 * Get localized content from a bilingual data field.
 * Handles both plain strings (legacy) and { en, id } objects.
 */
export function localize(field: string | { en: string; id: string }, lang: Lang = 'en'): string {
  if (typeof field === 'string') {
    return field;
  }
  return field[lang] || field.en || '';
}

/**
 * Get the current language from a lang attribute or default.
 */
export function getLang(lang?: string): Lang {
  if (lang === 'id') return 'id';
  return 'en';
}
