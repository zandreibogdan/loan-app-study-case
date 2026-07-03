<script setup lang="ts">
/**
 * OfferComparisonPage — list, sort, filter and select offers.
 *
 * Guards against direct navigation: if there are no offers loaded it points
 * the user back to the dashboard. Selecting an offer calls the store (mock API)
 * and advances the application status, then routes to signing.
 */
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppAlert, AppButton, AppSkeleton } from '@/design-system/components';
import { useApplicationStore } from '@/features/loan-application/store/application-store';
import { useOffersStore } from './store/offers-store';
import OfferCard from './components/OfferCard.vue';
import OfferControls from './components/OfferControls.vue';

const offers = useOffersStore();
const application = useApplicationStore();
const router = useRouter();
const { t } = useI18n();

const isSelecting = ref(false);
const selectError = ref<string | null>(null);

const hasOffers = computed(() => offers.offers.length > 0);
const noneMatchFilters = computed(() => hasOffers.value && offers.visibleOffers.length === 0);

async function onSelect(offerId: string) {
  isSelecting.value = true;
  selectError.value = null;
  try {
    await offers.choose(offerId);
    if (application.status === 'offers_ready') {
      application.setStatus('offer_selected');
    }
    router.push('/sign');
  } catch (e) {
    selectError.value = e instanceof Error ? e.message : t('offers.error.selectFailed');
  } finally {
    isSelecting.value = false;
  }
}
</script>

<template>
  <div class="offers">
    <h1>{{ t('offers.title') }}</h1>
    <p class="offers__intro">
      {{ t('offers.intro', { term: t('offers.introTerm') }) }}
    </p>

    <!-- Loading state -->
    <div v-if="offers.isLoading" class="offers__grid" aria-hidden="true">
      <AppSkeleton v-for="n in 3" :key="n" height="18rem" radius="var(--radius-lg)" />
    </div>
    <span v-if="offers.isLoading" class="sr-only" role="status">{{ t('a11y.loadingOffers') }}</span>

    <!-- Empty / guard state -->
    <AppAlert
      v-else-if="!hasOffers"
      tone="info"
      :title="t('offers.empty.title')"
    >
      <p>{{ t('offers.empty.body') }}</p>
      <AppButton variant="secondary" @click="router.push('/dashboard')">{{ t('common.toMyPages') }}</AppButton>
    </AppAlert>

    <template v-else>
      <OfferControls
        :sort-key="offers.sortKey"
        :filters="offers.filters"
        class="offers__controls"
        @update:sort-key="offers.setSortKey"
        @update:filters="offers.setFilters"
      />

      <AppAlert v-if="selectError" tone="error" class="offers__error">{{ selectError }}</AppAlert>

      <p class="offers__count" role="status">
        {{ t('offers.count', { visible: offers.visibleOffers.length, total: offers.offers.length }) }}
      </p>

      <AppAlert v-if="noneMatchFilters" tone="warning" :title="t('offers.noMatch.title')">
        {{ t('offers.noMatch.body') }}
      </AppAlert>

      <ul v-else class="offers__grid">
        <li v-for="offer in offers.visibleOffers" :key="offer.id">
          <OfferCard
            :offer="offer"
            :selected="offers.selectedOfferId === offer.id"
            @select="onSelect"
          />
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.offers__intro {
  max-width: 60ch;
  color: var(--color-text-muted);
}
.offers__controls {
  margin: var(--space-5) 0;
}
.offers__error {
  margin-bottom: var(--space-4);
}
.offers__count {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-4);
}
.offers__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr));
  gap: var(--space-5);
}
</style>
