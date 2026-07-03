<script setup lang="ts">
/** AppCard — neutral surface container with optional title/header slot. */
withDefaults(defineProps<{ as?: string; padded?: boolean; elevated?: boolean }>(), {
  as: 'div',
  padded: true,
  elevated: false,
});
</script>

<template>
  <component
    :is="as"
    :class="['app-card', { 'app-card--padded': padded, 'app-card--elevated': elevated }]"
  >
    <header v-if="$slots.header" class="app-card__header">
      <slot name="header" />
    </header>
    <slot />
  </component>
</template>

<style scoped>
.app-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.app-card--padded {
  padding: var(--space-5);
}
.app-card--elevated {
  box-shadow: var(--shadow-md);
  border-color: transparent;
}
.app-card__header {
  margin-bottom: var(--space-4);
}
</style>
