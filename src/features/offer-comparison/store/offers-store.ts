import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { LoanApplication, LoanOffer, OfferFilters, OfferSortKey } from '@/shared/types';
import { fetchOffers, selectOffer } from '@/shared/api';
import { processOffers } from '@/shared/utils/offer-utils';
import { t } from '@/i18n';

/**
 * Owns the offers lifecycle: loading, the raw result set, the user's
 * sort/filter preferences and the selected offer.
 *
 * Sorting and filtering are derived via `computed` from pure functions, so the
 * raw `offers` array is never mutated and re-computation only happens when a
 * dependency actually changes.
 */
export const useOffersStore = defineStore('offers', () => {
  const offers = ref<LoanOffer[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const hasLoaded = ref(false);
  const selectedOfferId = ref<string | null>(null);

  const sortKey = ref<OfferSortKey>('monthlyCost');
  const filters = ref<OfferFilters>({ noFeesOnly: false });

  const visibleOffers = computed(() => processOffers(offers.value, filters.value, sortKey.value));

  const selectedOffer = computed(
    () => offers.value.find((o) => o.id === selectedOfferId.value) ?? null,
  );

  /** True once loading finished with zero offers — an "all declined" state. */
  const allDeclined = computed(() => hasLoaded.value && offers.value.length === 0);

  async function load(application: LoanApplication, options?: { shouldFail?: boolean }) {
    isLoading.value = true;
    error.value = null;
    try {
      offers.value = await fetchOffers(application, options);
      hasLoaded.value = true;
    } catch (e) {
      error.value = e instanceof Error ? e.message : t('offers.error.loadFailed');
    } finally {
      isLoading.value = false;
    }
  }

  async function choose(offerId: string) {
    await selectOffer(offerId);
    selectedOfferId.value = offerId;
  }

  function setSortKey(key: OfferSortKey) {
    sortKey.value = key;
  }

  function setFilters(next: Partial<OfferFilters>) {
    filters.value = { ...filters.value, ...next };
  }

  function reset() {
    offers.value = [];
    isLoading.value = false;
    error.value = null;
    hasLoaded.value = false;
    selectedOfferId.value = null;
    sortKey.value = 'monthlyCost';
    filters.value = { noFeesOnly: false };
  }

  return {
    offers,
    isLoading,
    error,
    hasLoaded,
    allDeclined,
    selectedOfferId,
    selectedOffer,
    sortKey,
    filters,
    visibleOffers,
    load,
    choose,
    setSortKey,
    setFilters,
    reset,
  };
});
