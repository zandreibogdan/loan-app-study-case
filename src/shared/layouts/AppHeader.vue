<script setup lang="ts">
/** Global site header with primary navigation. */
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import LanguageSwitcher from './LanguageSwitcher.vue';

const { t } = useI18n();
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand" :aria-label="t('a11y.brandHome')">
        <span class="app-header__logo" aria-hidden="true">LS</span>
        <span class="app-header__name">{{ t('common.brandName') }}</span>
      </RouterLink>
      <nav :aria-label="t('a11y.mainNavigation')">
        <ul class="app-header__nav">
          <li><RouterLink to="/">{{ t('nav.home') }}</RouterLink></li>
          <li><RouterLink to="/dashboard">{{ t('nav.myPages') }}</RouterLink></li>
          <li>
            <RouterLink to="/apply" class="app-header__cta">{{ t('nav.applyNow') }}</RouterLink>
          </li>
          <li class="app-header__lang">
            <LanguageSwitcher />
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}
.app-header__inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}
.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
  color: var(--color-text);
  text-decoration: none;
}
.app-header__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-md);
  background: var(--color-brand-600);
  color: var(--color-text-inverse);
  font-size: var(--font-size-sm);
}
.app-header__nav {
  list-style: none;
  display: flex;
  align-items: center;
  gap: var(--space-5);
  margin: 0;
  padding: 0;
}
.app-header__nav a {
  color: var(--color-text);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
}
.app-header__nav a.router-link-active:not(.app-header__cta) {
  color: var(--color-brand-700);
}
.app-header__cta {
  background: var(--color-brand-600);
  color: var(--color-text-inverse) !important;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
}
@media (max-width: 540px) {
  .app-header__name {
    display: none;
  }
  .app-header__nav {
    gap: var(--space-3);
  }
}
.app-header__lang {
  margin-left: var(--space-2);
}
</style>
