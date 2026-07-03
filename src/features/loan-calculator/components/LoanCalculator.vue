<script setup lang="ts">
/**
 * LoanCalculator — interactive preview widget for the landing page.
 *
 * Presentation only: all math comes from the `useLoanCalculator` composable.
 * The sliders are native range inputs (accessible + keyboard-operable) with
 * linked number outputs.
 */
import { useI18n } from 'vue-i18n';
import { AppCard } from '@/design-system/components';
import { formatCurrency, formatPercent } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';
import { useLoanCalculator } from '../composables/useLoanCalculator';

const { amount, years, representativeRate, monthlyCost, totalCost, totalInterest, limits } =
  useLoanCalculator();
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();
</script>

<template>
  <AppCard elevated class="calculator">
    <h3 class="calculator__title">{{ t('calculator.title') }}</h3>
    <p class="calculator__disclaimer">
      {{ t('calculator.disclaimer', { rate: formatPercent(representativeRate) }) }}
    </p>

    <div class="calculator__control">
      <label :for="'calc-amount'" class="calculator__label">
        {{ t('calculator.amount') }}
        <output class="calculator__value">{{ formatCurrency(amount) }}</output>
      </label>
      <input
        id="calc-amount"
        v-model.number="amount"
        type="range"
        :min="limits.minAmount"
        :max="limits.maxAmount"
        :step="5000"
      />
    </div>

    <div class="calculator__control">
      <label :for="'calc-years'" class="calculator__label">
        {{ t('calculator.term') }}
        <output class="calculator__value">{{ formatYears(years) }}</output>
      </label>
      <input
        id="calc-years"
        v-model.number="years"
        type="range"
        :min="limits.minDurationYears"
        :max="limits.maxDurationYears"
        :step="1"
      />
    </div>

    <dl class="calculator__results">
      <div class="calculator__result">
        <dt>{{ t('finance.monthlyCost') }}</dt>
        <dd class="calculator__result-primary">{{ formatCurrency(monthlyCost) }}</dd>
      </div>
      <div class="calculator__result">
        <dt>{{ t('finance.totalCost') }}</dt>
        <dd>{{ formatCurrency(totalCost) }}</dd>
      </div>
      <div class="calculator__result">
        <dt>{{ t('finance.totalInterest') }}</dt>
        <dd>{{ formatCurrency(totalInterest) }}</dd>
      </div>
    </dl>
  </AppCard>
</template>

<style scoped>
.calculator__title {
  margin-bottom: var(--space-1);
}
.calculator__disclaimer {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-5);
}
.calculator__control {
  margin-bottom: var(--space-5);
}
.calculator__label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--space-2);
}
.calculator__value {
  font-weight: var(--font-weight-semibold);
  color: var(--color-brand-700);
}
.calculator__control input[type='range'] {
  width: 100%;
  accent-color: var(--color-brand-600);
}
.calculator__results {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
  margin: 0;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}
.calculator__result dt {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.calculator__result dd {
  margin: var(--space-1) 0 0;
  font-weight: var(--font-weight-semibold);
}
.calculator__result-primary {
  color: var(--color-brand-700);
  font-size: var(--font-size-lg);
}
@media (max-width: 540px) {
  .calculator__results {
    grid-template-columns: 1fr;
  }
}
</style>
