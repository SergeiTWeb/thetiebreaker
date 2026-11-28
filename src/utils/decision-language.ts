import { DecisionModel } from '../types/decision';

type Language = 'en' | 'ru';

const NON_CONTENT_KEYS = new Set([
  'id',
  'optionId',
  'type',
  'quadrant',
  'createdAt',
  'contentLanguage',
]);

function countLetters(value: unknown, key = ''): { latin: number; cyrillic: number } {
  if (NON_CONTENT_KEYS.has(key)) return { latin: 0, cyrillic: 0 };

  if (typeof value === 'string') {
    return {
      latin: (value.match(/[a-z]/gi) || []).length,
      cyrillic: (value.match(/[а-яё]/gi) || []).length,
    };
  }

  if (Array.isArray(value)) {
    return value.reduce(
      (total, item) => {
        const count = countLetters(item);
        return { latin: total.latin + count.latin, cyrillic: total.cyrillic + count.cyrillic };
      },
      { latin: 0, cyrillic: 0 }
    );
  }

  if (value && typeof value === 'object') {
    return Object.entries(value).reduce(
      (total, [childKey, childValue]) => {
        const count = countLetters(childValue, childKey);
        return { latin: total.latin + count.latin, cyrillic: total.cyrillic + count.cyrillic };
      },
      { latin: 0, cyrillic: 0 }
    );
  }

  return { latin: 0, cyrillic: 0 };
}

export function inferDecisionLanguage(
  decision: Partial<DecisionModel>,
  fallback: Language
): Language {
  if (decision.contentLanguage === 'en' || decision.contentLanguage === 'ru') {
    return decision.contentLanguage;
  }

  const counts = countLetters(decision);
  if (counts.cyrillic === counts.latin) return fallback;
  return counts.cyrillic > counts.latin ? 'ru' : 'en';
}
