import type { LoanOffer, OfferFilters, OfferSortKey } from '@/shared/types';

/**
 * Pure offer sorting and filtering.
 *
 * Kept as pure functions (rather than store methods) so they are trivial to
 * unit test and can be composed inside a `computed`. All comparisons are
 * ascending because for every current sort key "lower is better" for the user.
 */

export function sortOffers(offers: readonly LoanOffer[], key: OfferSortKey): LoanOffer[] {
  // Copy first — never mutate the source array (Pinia state / props).
  return [...offers].sort((a, b) => a[key] - b[key]);
}

export function filterOffers(
  offers: readonly LoanOffer[],
  filters: OfferFilters,
): LoanOffer[] {
  return offers.filter((offer) => {
    if (filters.maxMonthlyCost !== undefined && offer.monthlyCost > filters.maxMonthlyCost) {
      return false;
    }
    if (filters.maxEffectiveRate !== undefined && offer.effectiveRate > filters.maxEffectiveRate) {
      return false;
    }
    if (filters.noFeesOnly && (offer.setupFee > 0 || offer.invoiceFee > 0)) {
      return false;
    }
    return true;
  });
}

/** Convenience: filter then sort in one pass for the comparison view. */
export function processOffers(
  offers: readonly LoanOffer[],
  filters: OfferFilters,
  sortKey: OfferSortKey,
): LoanOffer[] {
  return sortOffers(filterOffers(offers, filters), sortKey);
}
