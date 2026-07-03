<script setup lang="ts">
/** AppBadge — small status/label pill. Tone maps to semantic status colours. */
withDefaults(
  defineProps<{ tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand' }>(),
  { tone: 'neutral' },
);
</script>

<template>
  <span :class="['app-badge', `app-badge--${tone}`]">
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0.15rem var(--space-3);
  border-radius: var(--radius-pill);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  line-height: 1.4;
  border: 1px solid transparent;
}
.app-badge--neutral {
  background: var(--color-surface-alt);
  color: var(--color-text-muted);
  border-color: var(--color-border);
}
.app-badge--success {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.app-badge--warning {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.app-badge--danger {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}
.app-badge--info {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.app-badge--brand {
  background: var(--color-brand-50);
  color: var(--color-brand-700);
}
</style>
