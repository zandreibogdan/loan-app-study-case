<script setup lang="ts">
/** Global footer including the required non-advice / demo disclaimer. */
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner">
      <p class="app-footer__disclaimer">
        <strong>{{ t('footer.disclaimerLabel') }}</strong> {{ t('footer.disclaimer') }}
      </p>
      <p class="app-footer__meta">{{ t('footer.meta', { year: new Date().getFullYear() }) }}</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: var(--space-8);
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}
.app-footer__inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}
.app-footer__disclaimer {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  max-width: 60ch;
}
.app-footer__meta {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  margin-bottom: 0;
}
</style>
