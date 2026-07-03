<script setup lang="ts">
/**
 * AppErrorMessage — accessible inline field error.
 *
 * Rendered with role="alert" so screen readers announce it when it appears,
 * and paired with an icon + text so the error is never conveyed by colour
 * alone. The `id` is wired to the field's aria-describedby by the caller.
 */
defineProps<{ id?: string; message?: string }>();
</script>

<template>
  <p v-if="message" :id="id" class="app-error-message" role="alert">
    <span class="app-error-message__icon" aria-hidden="true">!</span>
    <span>{{ message }}</span>
  </p>
</template>

<style scoped>
.app-error-message {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  margin: var(--space-2) 0 0;
  color: var(--color-danger);
  font-size: var(--font-size-sm);
}

.app-error-message__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 1.15em;
  height: 1.15em;
  border-radius: 50%;
  background: var(--color-danger);
  color: var(--color-text-inverse);
  font-weight: var(--font-weight-bold);
  font-size: 0.75em;
  margin-top: 0.15em;
}
</style>
