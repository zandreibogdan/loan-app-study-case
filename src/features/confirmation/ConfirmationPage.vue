<script setup lang="ts">
/**
 * ConfirmationPage — final success screen after signing.
 *
 * Summarises the selected loan, states next steps, and repeats the legal
 * reminder. Falls back to a guard if the user lands here without signing.
 */
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppAlert, AppBadge, AppButton, AppCard } from '@/design-system/components';
import { formatCurrency, formatPercent } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';
import { useApplicationStore } from '@/features/loan-application/store/application-store';
import { useOffersStore } from '@/features/offer-comparison/store/offers-store';

const application = useApplicationStore();
const offers = useOffersStore();
const router = useRouter();
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();

const offer = computed(() => offers.selectedOffer);
const isSigned = computed(() => application.status === 'signed');

function startOver() {
  application.reset();
  offers.reset();
  router.push('/');
}
</script>

<template>
  <div class="confirm">
    <AppAlert v-if="!isSigned || !offer" tone="info" :title="t('confirmation.guard.title')">
      <p>{{ t('confirmation.guard.body') }}</p>
      <AppButton variant="secondary" @click="router.push('/dashboard')">{{ t('common.toMyPages') }}</AppButton>
    </AppAlert>

    <template v-else>
      <div class="confirm__hero">
        <span class="confirm__check" aria-hidden="true">✓</span>
        <h1>{{ t('confirmation.title') }}</h1>
        <p>{{ t('confirmation.signedWith', { lender: offer.lenderName }) }}</p>
        <AppBadge tone="success">{{ t('confirmation.signedBadge') }}</AppBadge>
      </div>

      <AppCard elevated class="confirm__card">
        <template #header><h2>{{ t('confirmation.summaryTitle') }}</h2></template>
        <dl class="confirm__summary">
          <div><dt>{{ t('finance.lender') }}</dt><dd>{{ offer.lenderName }}</dd></div>
          <div><dt>{{ t('finance.amount') }}</dt><dd>{{ formatCurrency(offer.amount) }}</dd></div>
          <div><dt>{{ t('finance.term') }}</dt><dd>{{ formatYears(offer.durationYears) }}</dd></div>
          <div><dt>{{ t('finance.monthlyCost') }}</dt><dd>{{ formatCurrency(offer.monthlyCost) }}</dd></div>
          <div><dt>{{ t('finance.effectiveRate') }}</dt><dd>{{ formatPercent(offer.effectiveRate) }}</dd></div>
          <div><dt>{{ t('finance.totalCost') }}</dt><dd>{{ formatCurrency(offer.totalCost) }}</dd></div>
        </dl>
      </AppCard>

      <AppCard class="confirm__card">
        <template #header><h2>{{ t('confirmation.nextSteps.title') }}</h2></template>
        <ol class="confirm__steps">
          <li>{{ t('confirmation.nextSteps.step1') }}</li>
          <li>{{ t('confirmation.nextSteps.step2') }}</li>
          <li>{{ t('confirmation.nextSteps.step3') }}</li>
        </ol>
      </AppCard>

      <AppAlert tone="warning" :title="t('confirmation.reminder.title')">
        {{ t('confirmation.reminder.body') }}
      </AppAlert>

      <div class="confirm__actions">
        <AppButton variant="secondary" @click="startOver">{{ t('confirmation.restart') }}</AppButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.confirm__hero {
  text-align: center;
  display: grid;
  gap: var(--space-3);
  justify-items: center;
  margin-bottom: var(--space-6);
}
.confirm__check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background: var(--color-success);
  color: var(--color-text-inverse);
  font-size: var(--font-size-2xl);
}
.confirm__card {
  margin-bottom: var(--space-5);
}
.confirm__summary {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3) var(--space-6);
}
.confirm__summary > div {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
}
.confirm__summary dt {
  color: var(--color-text-muted);
}
.confirm__summary dd {
  margin: 0;
  font-weight: var(--font-weight-semibold);
}
.confirm__steps {
  margin: 0;
  padding-left: var(--space-5);
  display: grid;
  gap: var(--space-2);
}
.confirm__actions {
  margin-top: var(--space-5);
  display: flex;
  justify-content: center;
}
@media (max-width: 540px) {
  .confirm__summary {
    grid-template-columns: 1fr;
  }
}
</style>
