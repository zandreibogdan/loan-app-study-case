<script setup lang="ts">
/**
 * DefaultLayout — page chrome shared by every route.
 *
 * Includes a "skip to content" link (first focusable element) so keyboard and
 * screen-reader users can bypass the header, and a single <main id="main"> so
 * heading hierarchy starts fresh on each page.
 */
import { useI18n } from 'vue-i18n';
import AppHeader from './AppHeader.vue';
import AppFooter from './AppFooter.vue';

const { t } = useI18n();
</script>

<template>
  <div class="layout">
    <a class="layout__skip-link" href="#main">{{ t('a11y.skipToContent') }}</a>
    <AppHeader />
    <main id="main" class="layout__main" tabindex="-1">
      <div class="layout__container">
        <slot />
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.layout__main {
  flex: 1;
  outline: none;
}
.layout__container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
  width: 100%;
}
.layout__skip-link {
  position: absolute;
  left: var(--space-3);
  top: -3rem;
  background: var(--color-brand-600);
  color: var(--color-text-inverse);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
  transition: top var(--transition-base);
  z-index: 200;
}
.layout__skip-link:focus {
  top: var(--space-3);
}
</style>
