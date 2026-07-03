<script setup lang="ts">
/**
 * OfferCard — presents a single lender offer.
 *
 * Pure presentation. Emits `select` and lets the page own the selection logic
 * and API call. The nominal vs effective rate are clearly labelled and
 * separated so the user understands the difference.
 */
import { useI18n } from 'vue-i18n';
import { AppBadge, AppButton, AppCard } from '@/design-system/components';
import type { LoanOffer } from '@/shared/types';
import { formatCurrency, formatPercent } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';

defineProps<{ offer: LoanOffer; selected?: boolean }>();
defineEmits<{ (e: 'select', offerId: string): void }>();
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();
</script>

<template>
  <AppCard
    elevated
    :class="['offer', { 'offer--featured': offer.featured, 'offer--selected': selected }]"
  >
    <div class="offer__head">
      <div class="offer__lender">
        <span class="offer__monogram" aria-hidden="true">{{ offer.lenderMonogram }}</span>
        <div>
          <h3 class="offer__name">{{ offer.lenderName }}</h3>
          <p class="offer__term">{{ formatYears(offer.durationYears) }} · {{ formatCurrency(offer.amount) }}</p>
        </div>
      </div>
      <AppBadge v-if="offer.featured" tone="brand">{{ t('offers.card.recommended') }}</AppBadge>
    </div>

    <dl class="offer__figures">
      <div class="offer__figure offer__figure--primary">
        <dt>{{ t('finance.monthlyCost') }}</dt>
        <dd>{{ formatCurrency(offer.monthlyCost) }}</dd>
      </div>
      <div class="offer__figure">
        <dt>{{ t('finance.effectiveRate') }}</dt>
        <dd>{{ formatPercent(offer.effectiveRate) }}</dd>
      </div>
      <div class="offer__figure">
        <dt>{{ t('finance.nominalRate') }}</dt>
        <dd>{{ formatPercent(offer.nominalRate) }}</dd>
      </div>
      <div class="offer__figure">
        <dt>{{ t('finance.totalCost') }}</dt>
        <dd>{{ formatCurrency(offer.totalCost) }}</dd>
      </div>
    </dl>

    <ul class="offer__fees">
      <li>
        {{ t('offers.card.setupFee') }}
        <strong>{{ offer.setupFee > 0 ? formatCurrency(offer.setupFee) : t('common.none') }}</strong>
      </li>
      <li>
        {{ t('offers.card.invoiceFee') }}
        <strong>{{ offer.invoiceFee > 0 ? t('offers.card.perMonth', { amount: formatCurrency(offer.invoiceFee) }) : t('common.none') }}</strong>
      </li>
    </ul>

    <AppButton
      :variant="selected ? 'secondary' : 'primary'"
      block
      @click="$emit('select', offer.id)"
    >
      {{ selected ? t('offers.card.selected') : t('offers.card.select') }}
    </AppButton>
  </AppCard>
</template>

<style scoped>
.offer {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
}
.offer--featured {
  border: 2px solid var(--color-brand-500);
}
.offer--selected {
  border: 2px solid var(--color-success);
}
.offer__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}
.offer__lender {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}
.offer__monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-md);
  background: var(--color-brand-50);
  color: var(--color-brand-700);
  font-weight: var(--font-weight-bold);
}
.offer__name {
  margin: 0;
  font-size: var(--font-size-lg);
}
.offer__term {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.offer__figures {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin: 0;
}
.offer__figure dt {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.offer__figure dd {
  margin: var(--space-1) 0 0;
  font-weight: var(--font-weight-semibold);
}
.offer__figure--primary dd {
  color: var(--color-brand-700);
  font-size: var(--font-size-xl);
}
.offer__fees {
  list-style: none;
  margin: 0;
  padding: var(--space-3) 0 0;
  border-top: 1px solid var(--color-border);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  display: grid;
  gap: var(--space-1);
}
</style>
