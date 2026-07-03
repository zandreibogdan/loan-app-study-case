<script setup lang="ts">
/**
 * DashboardPage — the mocked "Mina sidor".
 *
 * Shows the application status, a timeline and the clear next action. When the
 * application is being processed it kicks off the (mock) offer fetch and moves
 * the status to `offers_ready` or `rejected`. The offer fetch is triggered here
 * because the dashboard is where the user waits for results.
 */
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  AppAlert,
  AppBadge,
  AppButton,
  AppCard,
  AppSkeleton,
} from '@/design-system/components';
import { formatCurrency } from '@/shared/utils/currency';
import { useApplicationStore } from '@/features/loan-application/store/application-store';
import { useOffersStore } from '@/features/offer-comparison/store/offers-store';
import StatusTimeline from './components/StatusTimeline.vue';

const application = useApplicationStore();
const offers = useOffersStore();
const router = useRouter();
const { t } = useI18n();

const hasApplication = computed(() => application.submitted !== null);

const statusTone = computed(() => {
  switch (application.status) {
    case 'rejected':
      return 'danger';
    case 'signed':
      return 'success';
    case 'offers_ready':
    case 'offer_selected':
      return 'brand';
    default:
      return 'info';
  }
});

async function loadOffersIfNeeded() {
  if (application.status !== 'processing' || !application.submitted) return;
  await offers.load(application.submitted.application);
  if (offers.error) return; // keep processing state; user can retry
  application.setStatus(offers.allDeclined ? 'rejected' : 'offers_ready');
}

onMounted(loadOffersIfNeeded);

function goToOffers() {
  router.push('/offers');
}
</script>

<template>
  <div class="dashboard">
    <h1>{{ t('dashboard.title') }}</h1>

    <!-- Empty state: no application submitted yet. -->
    <AppCard v-if="!hasApplication" elevated class="dashboard__empty">
      <h2>{{ t('dashboard.empty.title') }}</h2>
      <p>{{ t('dashboard.empty.body') }}</p>
      <AppButton @click="router.push('/apply')">{{ t('dashboard.empty.action') }}</AppButton>
    </AppCard>

    <template v-else>
      <div class="dashboard__grid">
        <AppCard elevated>
          <template #header>
            <div class="dashboard__status-head">
              <h2>{{ t('dashboard.statusTitle') }}</h2>
              <AppBadge :tone="statusTone">{{ t(`enums.applicationStatus.${application.status}`) }}</AppBadge>
            </div>
          </template>
          <StatusTimeline :status="application.status" />
        </AppCard>

        <AppCard elevated>
          <template #header><h2>{{ t('dashboard.nextStepTitle') }}</h2></template>

          <div v-if="application.status === 'processing'" class="dashboard__loading">
            <p>{{ t('dashboard.processing') }}</p>
            <AppSkeleton height="3rem" />
            <AppSkeleton height="3rem" />
            <AppSkeleton height="3rem" />
            <span class="sr-only" role="status">{{ t('a11y.loadingOffers') }}</span>
          </div>

          <AppAlert v-else-if="offers.error" tone="error" :title="t('dashboard.errorTitle')">
            <p>{{ offers.error }}</p>
            <AppButton variant="secondary" @click="loadOffersIfNeeded">{{ t('common.tryAgain') }}</AppButton>
          </AppAlert>

          <AppAlert
            v-else-if="application.status === 'rejected'"
            tone="warning"
            :title="t('dashboard.rejected.title')"
          >
            {{ t('dashboard.rejected.body') }}
          </AppAlert>

          <div v-else-if="application.status === 'offers_ready'" class="dashboard__ready">
            <p>
              {{ t('dashboard.ready.summary', { count: offers.offers.length, amount: formatCurrency(Math.min(...offers.offers.map((o) => o.monthlyCost))) }) }}
            </p>
            <AppButton @click="goToOffers">{{ t('dashboard.ready.action') }}</AppButton>
          </div>

          <div v-else-if="application.status === 'offer_selected'" class="dashboard__ready">
            <p>{{ t('dashboard.selected.body') }}</p>
            <AppButton @click="router.push('/sign')">{{ t('dashboard.selected.action') }}</AppButton>
          </div>

          <div v-else-if="application.status === 'signed'" class="dashboard__ready">
            <p>{{ t('dashboard.signed.body') }}</p>
            <AppButton variant="secondary" @click="router.push('/confirmation')">
              {{ t('dashboard.signed.action') }}
            </AppButton>
          </div>
        </AppCard>
      </div>
    </template>
  </div>
</template>

<style scoped>
.dashboard__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
  margin-top: var(--space-5);
}
.dashboard__status-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.dashboard__status-head h2,
.dashboard__grid h2 {
  margin: 0;
  font-size: var(--font-size-lg);
}
.dashboard__empty {
  margin-top: var(--space-5);
  text-align: center;
  display: grid;
  gap: var(--space-3);
  justify-items: center;
}
.dashboard__loading {
  display: grid;
  gap: var(--space-3);
}
.dashboard__ready {
  display: grid;
  gap: var(--space-4);
  justify-items: start;
}
@media (max-width: 720px) {
  .dashboard__grid {
    grid-template-columns: 1fr;
  }
}
</style>
