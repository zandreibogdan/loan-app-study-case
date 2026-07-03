<script setup lang="ts">
/**
 * LanguageSwitcher — a compact dropdown for switching the active locale.
 *
 * Uses `useI18n()` for reactive locale access. Persists the choice in
 * `localStorage` so it survives page refreshes.
 */
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { SUPPORTED_LOCALES, LOCALE_LABELS, type AppLocale } from '@/i18n';

const { locale } = useI18n();

const STORAGE_KEY = 'app-locale';

function setLocale(loc: AppLocale) {
  locale.value = loc;
  localStorage.setItem(STORAGE_KEY, loc);
}

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY) as AppLocale | null;
  if (saved && SUPPORTED_LOCALES.includes(saved)) {
    locale.value = saved;
  }
});
</script>

<template>
  <label class="lang-switcher">
    <span class="sr-only">{{ $t('nav.language') }}</span>
    <select
      :value="locale"
      @change="setLocale(($event.target as HTMLSelectElement).value as AppLocale)"
    >
      <option v-for="loc in SUPPORTED_LOCALES" :key="loc" :value="loc">
        {{ LOCALE_LABELS[loc] }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.lang-switcher select {
  appearance: none;
  -webkit-appearance: none;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-2) var(--space-3);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L2 4h8z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right var(--space-2) center;
  padding-right: var(--space-6);
}
.lang-switcher select:hover {
  border-color: var(--color-brand-500);
}
.lang-switcher select:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
</style>
