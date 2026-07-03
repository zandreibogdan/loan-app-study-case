import { createI18n } from 'vue-i18n';
import en from './locales/en.json';
import sv from './locales/sv.json';

/**
 * Internationalisation setup.
 *
 * English is the default language, with Swedish also available. Additional
 * locales can be added by dropping a new JSON file in `locales/` and
 * registering it in the `messages` map below.
 *
 * We use the Composition API mode (`legacy: false`) so components access
 * translations via `useI18n()` and non-component code (stores, validation,
 * services) can use the exported `t` helper bound to the global scope.
 */

export const SUPPORTED_LOCALES = ['en', 'sv'] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = 'en';

/** Human-readable labels for each locale, shown in the language switcher. */
export const LOCALE_LABELS: Record<AppLocale, string> = {
  en: 'English',
  sv: 'Svenska',
};

/** Shape of a locale message bundle. `en` is the source of truth. */
export type MessageSchema = typeof en;

export const i18n = createI18n<[MessageSchema], AppLocale>({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    en,
    sv,
  },
});

/**
 * Translation function for use outside of Vue components (stores, validation
 * schema, API services). Inside components, prefer `const { t } = useI18n()`.
 */
export const t = i18n.global.t;
