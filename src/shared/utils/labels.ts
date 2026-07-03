import type {
  EmploymentStatus,
  HousingType,
  LoanPurpose,
  OfferSortKey,
} from '@/shared/types';

/**
 * Ordered lists of enum values.
 *
 * The human-readable copy lives in the i18n message bundles under the `enums.*`
 * and `offers.sortBy.*` namespaces; components translate a value with
 * `t('enums.loanPurpose.' + value)`. Keeping the *order* here (rather than in
 * translations) means the option ordering is defined once and stays consistent
 * across every locale.
 */

export const loanPurposeKeys: LoanPurpose[] = [
  'consolidate',
  'home_improvement',
  'vehicle',
  'travel',
  'education',
  'other',
];

export const employmentStatusKeys: EmploymentStatus[] = [
  'permanent',
  'temporary',
  'self_employed',
  'student',
  'retired',
  'unemployed',
];

export const housingTypeKeys: HousingType[] = [
  'own_house',
  'own_apartment',
  'rental',
  'living_with_others',
];

export const offerSortKeys: OfferSortKey[] = [
  'monthlyCost',
  'effectiveRate',
  'totalCost',
  'durationYears',
];
