<script setup lang="ts">
/**
 * Step 5 — review before submission.
 *
 * Presents a read-only summary grouped by section, each with an "Ändra" button
 * that jumps back to the relevant step so the user can edit without losing
 * progress.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { AppButton } from '@/design-system/components';
import { formatCurrency } from '@/shared/utils/currency';
import { useI18nFormat } from '@/i18n/format';
import { useApplicationStore } from '../store/application-store';

const store = useApplicationStore();
const d = computed(() => store.draft);
const { t } = useI18n();
const { years: formatYears } = useI18nFormat();

interface Row {
  label: string;
  value: string;
}

const loanRows = computed<Row[]>(() => [
  { label: t('loanApplication.review.labels.amount'), value: formatCurrency(d.value.loan.amount ?? 0) },
  { label: t('loanApplication.review.labels.term'), value: formatYears(d.value.loan.durationYears ?? 0) },
  {
    label: t('loanApplication.review.labels.purpose'),
    value: d.value.loan.purpose ? t(`enums.loanPurpose.${d.value.loan.purpose}`) : t('loanApplication.review.empty'),
  },
]);

const financialRows = computed<Row[]>(() => [
  {
    label: t('loanApplication.review.labels.employment'),
    value: d.value.financial.employmentStatus
      ? t(`enums.employmentStatus.${d.value.financial.employmentStatus}`)
      : t('loanApplication.review.empty'),
  },
  { label: t('loanApplication.review.labels.income'), value: formatCurrency(d.value.financial.monthlyIncome ?? 0) },
  {
    label: t('loanApplication.review.labels.housing'),
    value: d.value.financial.housingType
      ? t(`enums.housingType.${d.value.financial.housingType}`)
      : t('loanApplication.review.empty'),
  },
  { label: t('loanApplication.review.labels.existingDebt'), value: formatCurrency(d.value.financial.existingDebt ?? 0) },
]);

const contactRows = computed<Row[]>(() => [
  {
    label: t('loanApplication.review.labels.name'),
    value: `${d.value.contact.firstName ?? ''} ${d.value.contact.lastName ?? ''}`.trim() || t('loanApplication.review.empty'),
  },
  { label: t('loanApplication.review.labels.email'), value: d.value.contact.email || t('loanApplication.review.empty') },
  { label: t('loanApplication.review.labels.phone'), value: d.value.contact.phone || t('loanApplication.review.empty') },
  { label: t('loanApplication.review.labels.age'), value: d.value.contact.age ? formatYears(d.value.contact.age) : t('loanApplication.review.empty') },
]);

const sections = computed(() => [
  { title: t('loanApplication.review.sections.loan'), stepIndex: 0, rows: loanRows.value },
  { title: t('loanApplication.review.sections.financial'), stepIndex: 1, rows: financialRows.value },
  { title: t('loanApplication.review.sections.contact'), stepIndex: 2, rows: contactRows.value },
]);
</script>

<template>
  <div class="review">
    <section v-for="section in sections" :key="section.title" class="review__section">
      <div class="review__section-head">
        <h3 class="review__section-title">{{ section.title }}</h3>
        <AppButton variant="ghost" @click="store.goToStep(section.stepIndex)">
          {{ t('common.change') }}
          <span class="sr-only">{{ section.title }}</span>
        </AppButton>
      </div>
      <dl class="review__list">
        <div v-for="row in section.rows" :key="row.label" class="review__row">
          <dt>{{ row.label }}</dt>
          <dd>{{ row.value }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.review {
  display: grid;
  gap: var(--space-5);
}
.review__section {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}
.review__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}
.review__section-title {
  margin: 0;
  font-size: var(--font-size-lg);
}
.review__list {
  margin: 0;
  display: grid;
  gap: var(--space-2);
}
.review__row {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
}
.review__row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.review__row dt {
  color: var(--color-text-muted);
}
.review__row dd {
  margin: 0;
  font-weight: var(--font-weight-medium);
  text-align: right;
}
</style>
