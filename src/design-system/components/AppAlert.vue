<script setup lang="ts">
/**
 * AppAlert — banner for info/success/warning/error messages.
 *
 * Uses role="alert" for error/warning (assertive) and role="status" otherwise
 * so screen readers get the right urgency. A leading symbol reinforces meaning
 * without relying on colour.
 */
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{ tone?: 'info' | 'success' | 'warning' | 'error'; title?: string }>(),
  { tone: 'info' },
);

const role = computed(() => (props.tone === 'error' || props.tone === 'warning' ? 'alert' : 'status'));
const symbol = computed(
  () => ({ info: 'i', success: '✓', warning: '!', error: '!' })[props.tone],
);
</script>

<template>
  <div :class="['app-alert', `app-alert--${tone}`]" :role="role">
    <span class="app-alert__icon" aria-hidden="true">{{ symbol }}</span>
    <div class="app-alert__body">
      <p v-if="title" class="app-alert__title">{{ title }}</p>
      <div class="app-alert__content"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.app-alert {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
}
.app-alert__icon {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  color: var(--color-text-inverse);
  font-weight: var(--font-weight-bold);
}
.app-alert__title {
  margin: 0 0 var(--space-1);
  font-weight: var(--font-weight-semibold);
}
.app-alert__content {
  font-size: var(--font-size-sm);
}
.app-alert--info {
  background: var(--color-info-bg);
  border-color: var(--color-info);
  color: var(--color-text);
}
.app-alert--info .app-alert__icon {
  background: var(--color-info);
}
.app-alert--success {
  background: var(--color-success-bg);
  border-color: var(--color-success);
}
.app-alert--success .app-alert__icon {
  background: var(--color-success);
}
.app-alert--warning {
  background: var(--color-warning-bg);
  border-color: var(--color-warning);
}
.app-alert--warning .app-alert__icon {
  background: var(--color-warning);
}
.app-alert--error {
  background: var(--color-danger-bg);
  border-color: var(--color-danger);
}
.app-alert--error .app-alert__icon {
  background: var(--color-danger);
}
</style>
