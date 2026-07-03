<script setup lang="ts">
/**
 * OfferControls — sort + filter toolbar for the comparison list.
 *
 * Emits changes upward; the store owns the actual sort/filter state so the
 * derived `visibleOffers` stays a single source of truth.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { AppCheckbox, AppSelect } from '@/design-system/components';
import type { OfferFilters, OfferSortKey } from '@/shared/types';
import { offerSortKeys } from '@/shared/utils/labels';

defineProps<{ sortKey: OfferSortKey; filters: OfferFilters }>();
const emit = defineEmits<{
  (e: 'update:sortKey', key: OfferSortKey): void;
  (e: 'update:filters', filters: Partial<OfferFilters>): void;
}>();
const { t } = useI18n();

const sortOptions = computed(() =>
  offerSortKeys.map((value) => ({ value, label: t(`offers.sortBy.${value}`) })),
);
</script>

<template>
  <div class="controls">
    <div class="controls__sort">
      <AppSelect
        :model-value="sortKey"
        :label="t('offers.sortLabel')"
        :options="sortOptions"
        @update:model-value="emit('update:sortKey', $event)"
      />
    </div>
    <div class="controls__filter">
      <AppCheckbox
        :model-value="filters.noFeesOnly"
        @update:model-value="emit('update:filters', { noFeesOnly: $event })"
      >
        {{ t('offers.filterNoFees') }}
      </AppCheckbox>
    </div>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--space-5);
  padding: var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
.controls__sort {
  min-width: 14rem;
}
.controls__filter {
  padding-bottom: var(--space-2);
}
</style>
