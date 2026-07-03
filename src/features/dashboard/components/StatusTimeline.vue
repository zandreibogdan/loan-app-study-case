<script setup lang="ts">
/**
 * StatusTimeline — vertical tracker of the application lifecycle.
 *
 * Derives the visual state of each milestone from the current status. Each item
 * states its state in text ("Klart"/"Pågår") as well as via the marker, so it
 * doesn't rely on colour alone.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ApplicationStatus } from '@/shared/types';

const props = defineProps<{ status: ApplicationStatus }>();
const { t } = useI18n();

interface Milestone {
  key: string;
  labelKey: string;
  reachedAt: ApplicationStatus[];
  activeAt: ApplicationStatus[];
}

const milestones: Milestone[] = [
  { key: 'submitted', labelKey: 'dashboard.timeline.submitted', reachedAt: ['submitted', 'processing', 'offers_ready', 'offer_selected', 'signed', 'rejected'], activeAt: ['submitted'] },
  { key: 'processing', labelKey: 'dashboard.timeline.processing', reachedAt: ['processing', 'offers_ready', 'offer_selected', 'signed', 'rejected'], activeAt: ['processing'] },
  { key: 'offers', labelKey: 'dashboard.timeline.offers', reachedAt: ['offers_ready', 'offer_selected', 'signed'], activeAt: ['offers_ready'] },
  { key: 'selected', labelKey: 'dashboard.timeline.selected', reachedAt: ['offer_selected', 'signed'], activeAt: ['offer_selected'] },
  { key: 'signed', labelKey: 'dashboard.timeline.signed', reachedAt: ['signed'], activeAt: ['signed'] },
];

function stateFor(m: Milestone): 'done' | 'active' | 'upcoming' {
  if (m.activeAt.includes(props.status)) return 'active';
  if (m.reachedAt.includes(props.status)) return 'done';
  return 'upcoming';
}

const items = computed(() => milestones.map((m) => ({ ...m, state: stateFor(m) })));
</script>

<template>
  <ol class="timeline">
    <li v-for="item in items" :key="item.key" class="timeline__item" :class="`timeline__item--${item.state}`">
      <span class="timeline__marker" aria-hidden="true">
        <span v-if="item.state === 'done'">✓</span>
      </span>
      <span class="timeline__content">
        <span class="timeline__label">{{ t(item.labelKey) }}</span>
        <span class="timeline__state">
          <template v-if="item.state === 'done'">{{ t('dashboard.timeline.state.done') }}</template>
          <template v-else-if="item.state === 'active'">{{ t('dashboard.timeline.state.active') }}</template>
          <template v-else>{{ t('dashboard.timeline.state.upcoming') }}</template>
        </span>
      </span>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
}
.timeline__item {
  display: flex;
  gap: var(--space-3);
  padding-bottom: var(--space-5);
  position: relative;
}
.timeline__item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 0.85rem;
  top: 1.75rem;
  bottom: 0;
  width: 2px;
  background: var(--color-border);
}
.timeline__marker {
  z-index: 1;
  flex: 0 0 auto;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  border: 2px solid var(--color-border-strong);
  background: var(--color-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  font-size: var(--font-size-sm);
}
.timeline__item--done .timeline__marker {
  background: var(--color-success);
  border-color: var(--color-success);
}
.timeline__item--active .timeline__marker {
  border-color: var(--color-brand-600);
  box-shadow: var(--focus-ring);
}
.timeline__content {
  display: flex;
  flex-direction: column;
}
.timeline__label {
  font-weight: var(--font-weight-medium);
}
.timeline__state {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.timeline__item--upcoming .timeline__label {
  color: var(--color-text-muted);
}
</style>
