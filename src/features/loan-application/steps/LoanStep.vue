<script setup lang="ts">
/**
 * Step 1 — loan amount, duration and purpose.
 *
 * The step is a thin presentation layer: it binds design-system inputs to the
 * shared draft in the store and renders the errors the page passes down. No
 * validation logic lives here — that's owned by the validation schema.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { AppCurrencyInput, AppRadioGroup, AppSelect } from '@/design-system/components';
import { loanPurposeKeys } from '@/shared/utils/labels';
import { LOAN_LIMITS } from '@/shared/utils/loan-math';
import { formatCurrency } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';
import { useApplicationStore } from '../store/application-store';

// Errors are passed as a plain map so the page can hand any step's errors down
// without generic gymnastics; keys mirror the field names.
defineProps<{ errors: Record<string, string | undefined> }>();

const store = useApplicationStore();
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();

const purposeOptions = computed(() =>
  loanPurposeKeys.map((value) => ({ value, label: t(`enums.loanPurpose.${value}`) })),
);

const durationOptions = computed(() =>
  Array.from({ length: LOAN_LIMITS.maxDurationYears }, (_, i) => ({
    value: String(i + 1),
    label: formatYears(i + 1),
  })),
);
</script>

<template>
  <div class="step">
    <AppCurrencyInput
      v-model="store.draft.loan.amount"
      :label="t('loanApplication.amount.label')"
      :hint="t('loanApplication.amount.hint', { min: formatCurrency(LOAN_LIMITS.minAmount), max: formatCurrency(LOAN_LIMITS.maxAmount) })"
      required
      :error="errors.amount"
    />

    <AppSelect
      :model-value="store.draft.loan.durationYears ? String(store.draft.loan.durationYears) : undefined"
      :label="t('loanApplication.duration.label')"
      :options="durationOptions"
      required
      :error="errors.durationYears"
      @update:model-value="store.draft.loan.durationYears = Number($event)"
    />

    <AppRadioGroup
      v-model="store.draft.loan.purpose"
      :legend="t('loanApplication.purpose.label')"
      :options="purposeOptions"
      required
      :error="errors.purpose"
    />
  </div>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-5);
}
</style>
