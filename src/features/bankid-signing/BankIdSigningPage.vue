<script setup lang="ts">
/**
 * BankIdSigningPage — simulated BankID signing.
 *
 * Demonstrates the four key states (loading, pending/QR, error/timeout,
 * success) plus desktop/mobile instructions. The scenario buttons exist purely
 * to let a reviewer exercise each branch; a real integration would have none.
 * NOTE: No real BankID is used anywhere.
 */
import { computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppAlert, AppButton, AppCard } from '@/design-system/components';
import { formatCurrency } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';
import { useApplicationStore } from '@/features/loan-application/store/application-store';
import { useOffersStore } from '@/features/offer-comparison/store/offers-store';
import { useBankIdSigning } from './composables/useBankIdSigning';

const application = useApplicationStore();
const offers = useOffersStore();
const router = useRouter();
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();
const { status, pollCount, start, cancel, reset } = useBankIdSigning();

const selected = computed(() => offers.selectedOffer);

// When signing completes, advance the application and move to confirmation.
watch(status, (value) => {
  if (value === 'complete') {
    if (application.status === 'offer_selected') {
      application.setStatus('signed');
    }
    // Small delay so the success state is briefly visible.
    setTimeout(() => router.push('/confirmation'), 800);
  }
});
</script>

<template>
  <div class="sign">
    <h1>{{ t('bankid.signing.title') }}</h1>

    <AppAlert v-if="!selected" tone="info" :title="t('bankid.noOffer.title')">
      <p>{{ t('bankid.noOffer.body') }}</p>
      <AppButton variant="secondary" @click="router.push('/offers')">{{ t('bankid.noOffer.action') }}</AppButton>
    </AppAlert>

    <div v-else class="sign__grid">
      <AppCard elevated>
        <template #header><h2>{{ t('bankid.cardTitle') }}</h2></template>

        <!-- Idle: instructions + start -->
        <div v-if="status === 'idle' || status === 'cancelled'" class="sign__panel">
          <p>{{ t('bankid.intro', { lender: selected.lenderName }) }}</p>
          <div class="sign__instructions">
            <p><strong>{{ t('bankid.instructions.desktopLabel') }}</strong> {{ t('bankid.instructions.desktop') }}</p>
            <p><strong>{{ t('bankid.instructions.mobileLabel') }}</strong> {{ t('bankid.instructions.mobile') }}</p>
          </div>
          <p class="sign__note">
            {{ t('bankid.scenarioNote') }}
          </p>
          <div class="sign__scenarios">
            <AppButton @click="start('success')">{{ t('bankid.scenario.success') }}</AppButton>
            <AppButton variant="secondary" @click="start('timeout')">{{ t('bankid.scenario.timeout') }}</AppButton>
            <AppButton variant="secondary" @click="start('error')">{{ t('bankid.scenario.error') }}</AppButton>
          </div>
        </div>

        <!-- Starting / pending: QR + spinner -->
        <div v-else-if="status === 'starting' || status === 'pending'" class="sign__panel">
          <div class="sign__qr" role="img" :aria-label="t('a11y.bankIdQrCode')">
            <div class="sign__qr-grid">
              <span v-for="n in 64" :key="n" :data-on="(n * pollCount + n) % 3 === 0" />
            </div>
          </div>
          <p role="status" class="sign__status-text">
            <span class="sign__spinner" aria-hidden="true" />
            {{ t('bankid.waiting') }}
          </p>
          <AppButton variant="ghost" @click="cancel">{{ t('bankid.cancel') }}</AppButton>
        </div>

        <!-- Success -->
        <AppAlert v-else-if="status === 'complete'" tone="success" :title="t('bankid.complete.title')">
          {{ t('bankid.complete.body') }}
        </AppAlert>

        <!-- Timeout -->
        <div v-else-if="status === 'timeout'" class="sign__panel">
          <AppAlert tone="warning" :title="t('bankid.timeout.title')">
            {{ t('bankid.timeout.body') }}
          </AppAlert>
          <AppButton @click="start('success')">{{ t('common.tryAgain') }}</AppButton>
        </div>

        <!-- Error -->
        <div v-else-if="status === 'failed'" class="sign__panel">
          <AppAlert tone="error" :title="t('bankid.failed.title')">
            {{ t('bankid.failed.body') }}
          </AppAlert>
          <div class="sign__scenarios">
            <AppButton @click="start('success')">{{ t('common.tryAgain') }}</AppButton>
            <AppButton variant="ghost" @click="reset">{{ t('bankid.cancel') }}</AppButton>
          </div>
        </div>
      </AppCard>

      <AppCard>
        <template #header><h2>{{ t('bankid.summaryTitle') }}</h2></template>
        <dl class="sign__summary">
          <div><dt>{{ t('finance.lender') }}</dt><dd>{{ selected.lenderName }}</dd></div>
          <div><dt>{{ t('finance.amount') }}</dt><dd>{{ formatCurrency(selected.amount) }}</dd></div>
          <div><dt>{{ t('finance.monthlyCost') }}</dt><dd>{{ formatCurrency(selected.monthlyCost) }}</dd></div>
          <div><dt>{{ t('finance.term') }}</dt><dd>{{ formatYears(selected.durationYears) }}</dd></div>
        </dl>
      </AppCard>
    </div>
  </div>
</template>

<style scoped>
.sign__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: var(--space-5);
  margin-top: var(--space-5);
}
.sign__panel {
  display: grid;
  gap: var(--space-4);
  justify-items: start;
}
.sign__instructions {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.sign__note {
  font-size: var(--font-size-sm);
}
.sign__scenarios {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
.sign__qr {
  width: 12rem;
  height: 12rem;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}
.sign__qr-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  width: 100%;
  height: 100%;
}
.sign__qr-grid span {
  background: var(--color-surface-alt);
  border-radius: 1px;
}
.sign__qr-grid span[data-on='true'] {
  background: var(--color-text);
}
.sign__status-text {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.sign__spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--color-brand-600);
  border-right-color: transparent;
  border-radius: 50%;
  animation: sign-spin 0.7s linear infinite;
}
.sign__summary {
  margin: 0;
  display: grid;
  gap: var(--space-2);
}
.sign__summary > div {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
}
.sign__summary dt {
  color: var(--color-text-muted);
}
.sign__summary dd {
  margin: 0;
  font-weight: var(--font-weight-medium);
}
@keyframes sign-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 720px) {
  .sign__grid {
    grid-template-columns: 1fr;
  }
}
</style>
