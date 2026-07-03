<script setup lang="ts">
/** Simple 404 page with a route back home. */
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppButton } from '@/design-system/components';

const { t } = useI18n();
</script>

<template>
  <div class="not-found">
    <p class="not-found__code" aria-hidden="true">404</p>
    <h1>{{ t('notFound.title') }}</h1>
    <p>{{ t('notFound.body') }}</p>
    <RouterLink to="/">
      <AppButton>{{ t('common.toHome') }}</AppButton>
    </RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  display: grid;
  gap: var(--space-3);
  justify-items: center;
  padding: var(--space-8) 0;
}
.not-found__code {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-brand-600);
  margin: 0;
}
</style>
