<script setup lang="ts">
/**
 * Step 4 — consent and the legal/compliance warning.
 *
 * The warning is placed immediately before the consent checkboxes so the user
 * reads the implications right where they act on them.
 */
import { useI18n } from 'vue-i18n';
import { AppAlert, AppCheckbox } from '@/design-system/components';
import { useApplicationStore } from '../store/application-store';

defineProps<{ errors: Record<string, string | undefined> }>();

const store = useApplicationStore();
const { t } = useI18n();
</script>

<template>
  <div class="step">
    <AppAlert tone="warning" :title="t('loanApplication.consent.warningTitle')">
      <p class="step__warning-text">
        {{ t('loanApplication.consent.warningText') }}
      </p>
    </AppAlert>

    <AppCheckbox v-model="store.draft.consent.creditCheck" :error="errors.creditCheck">
      {{ t('loanApplication.consent.creditCheck.label') }}
    </AppCheckbox>

    <AppCheckbox v-model="store.draft.consent.termsAccepted" :error="errors.termsAccepted">
      {{ t('loanApplication.consent.terms.label') }}
    </AppCheckbox>
  </div>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-5);
}
.step__warning-text {
  margin: 0;
}
</style>
