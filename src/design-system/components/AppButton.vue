<script setup lang="ts">
/**
 * AppButton — the single button primitive for the whole app.
 *
 * Domain-agnostic on purpose: it knows about variants and loading state, not
 * about loans. This is what keeps the design system reusable.
 */
import { computed } from 'vue';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    loading?: boolean;
    block?: boolean;
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
    loading: false,
    block: false,
  },
);

const isDisabled = computed(() => props.disabled || props.loading);
</script>

<template>
  <button
    :type="type"
    :class="['app-button', `app-button--${variant}`, { 'app-button--block': block }]"
    :disabled="isDisabled"
    :aria-busy="loading"
  >
    <span v-if="loading" class="app-button__spinner" aria-hidden="true" />
    <span :class="{ 'app-button__label--loading': loading }"><slot /></span>
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-5);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  font-family: inherit;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background-color var(--transition-base),
    border-color var(--transition-base),
    color var(--transition-base);
}

.app-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.app-button--block {
  width: 100%;
}

.app-button--primary {
  background-color: var(--color-brand-600);
  color: var(--color-text-inverse);
}
.app-button--primary:not(:disabled):hover {
  background-color: var(--color-brand-700);
}

.app-button--secondary {
  background-color: var(--color-surface);
  border-color: var(--color-border-strong);
  color: var(--color-text);
}
.app-button--secondary:not(:disabled):hover {
  background-color: var(--color-surface-alt);
}

.app-button--ghost {
  background-color: transparent;
  color: var(--color-brand-600);
}
.app-button--ghost:not(:disabled):hover {
  background-color: var(--color-brand-50);
}

.app-button--danger {
  background-color: var(--color-danger);
  color: var(--color-text-inverse);
}

.app-button__spinner {
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: app-button-spin 0.7s linear infinite;
}

.app-button__label--loading {
  opacity: 0.85;
}

@keyframes app-button-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
