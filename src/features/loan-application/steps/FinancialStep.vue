<script setup lang="ts">
/** Step 2 — employment, income, housing and existing debt. */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { AppCurrencyInput, AppSelect } from '@/design-system/components';
import { employmentStatusKeys, housingTypeKeys } from '@/shared/utils/labels';
import { useApplicationStore } from '../store/application-store';

defineProps<{ errors: Record<string, string | undefined> }>();

const store = useApplicationStore();
const { t } = useI18n();

const employmentOptions = computed(() =>
  employmentStatusKeys.map((value) => ({ value, label: t(`enums.employmentStatus.${value}`) })),
);

const housingOptions = computed(() =>
  housingTypeKeys.map((value) => ({ value, label: t(`enums.housingType.${value}`) })),
);
</script>

<template>
  <div class="step">
    <AppSelect
      v-model="store.draft.financial.employmentStatus"
      :label="t('loanApplication.employment.label')"
      :options="employmentOptions"
      required
      :error="errors.employmentStatus"
    />

    <AppCurrencyInput
      v-model="store.draft.financial.monthlyIncome"
      :label="t('loanApplication.income.label')"
      :hint="t('loanApplication.income.hint')"
      required
      :error="errors.monthlyIncome"
    />

    <AppSelect
      v-model="store.draft.financial.housingType"
      :label="t('loanApplication.housing.label')"
      :options="housingOptions"
      required
      :error="errors.housingType"
    />

    <AppCurrencyInput
      v-model="store.draft.financial.existingDebt"
      :label="t('loanApplication.existingDebt.label')"
      :hint="t('loanApplication.existingDebt.hint')"
      :error="errors.existingDebt"
    />
  </div>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-5);
}
</style>
