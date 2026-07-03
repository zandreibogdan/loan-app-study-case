/**
 * Application-wide configuration constants.
 *
 * Centralising these here (rather than sprinkling literals across features)
 * makes it obvious what is tunable and keeps the demo's "brand" in one place.
 */
export const APP_CONFIG = {
  name: 'LånSmart',
  /** Indicative rate used only by the marketing calculator preview. */
  representativeRate: 6.95,
  /** How long the mocked BankID flow waits before timing out (polls). */
  bankIdMaxPolls: 6,
} as const;
