<script setup lang="ts">
/**
 * AppSkeleton — loading placeholder.
 *
 * Marked aria-hidden and paired with an sr-only "Laddar…" by callers so the
 * animation is decorative for assistive tech while sighted users see a shape.
 */
withDefaults(defineProps<{ width?: string; height?: string; radius?: string }>(), {
  width: '100%',
  height: '1rem',
  radius: 'var(--radius-sm)',
});
</script>

<template>
  <span
    class="app-skeleton"
    :style="{ width, height, borderRadius: radius }"
    aria-hidden="true"
  />
</template>

<style scoped>
.app-skeleton {
  display: block;
  background: linear-gradient(
    90deg,
    var(--color-surface-alt) 25%,
    var(--color-border) 37%,
    var(--color-surface-alt) 63%
  );
  background-size: 400% 100%;
  animation: app-skeleton-shimmer 1.4s ease infinite;
}
@keyframes app-skeleton-shimmer {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}
</style>
