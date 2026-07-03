import { useI18n } from 'vue-i18n';

/**
 * Small i18n-aware formatting helpers for values that need
 * grammar-sensitive rendering (e.g. singular/plural year labels).
 *
 * Kept separate from number/currency formatting (`shared/utils/currency`),
 * which is locale-based Intl formatting rather than translated copy.
 */
export function useI18nFormat() {
  const { t } = useI18n();

  /** Renders a year count with correct singular/plural wording. */
  const years = (count: number): string =>
    t(count === 1 ? 'finance.year' : 'finance.years', { count });

  return { years };
}
