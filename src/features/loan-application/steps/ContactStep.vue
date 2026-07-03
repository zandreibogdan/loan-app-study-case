<script setup lang="ts">
/** Step 3 — contact details and age (used for the 18+ eligibility rule). */
import { useI18n } from 'vue-i18n';
import { AppInput } from '@/design-system/components';
import { useApplicationStore } from '../store/application-store';

defineProps<{ errors: Record<string, string | undefined> }>();

const store = useApplicationStore();
const { t } = useI18n();
</script>

<template>
  <div class="step">
    <div class="step__row">
      <AppInput
        v-model="store.draft.contact.firstName"
        :label="t('loanApplication.firstName.label')"
        autocomplete="given-name"
        required
        :error="errors.firstName"
      />
      <AppInput
        v-model="store.draft.contact.lastName"
        :label="t('loanApplication.lastName.label')"
        autocomplete="family-name"
        required
        :error="errors.lastName"
      />
    </div>

    <AppInput
      v-model="store.draft.contact.email"
      :label="t('loanApplication.email.label')"
      type="email"
      inputmode="email"
      autocomplete="email"
      required
      :error="errors.email"
    />

    <AppInput
      v-model="store.draft.contact.phone"
      :label="t('loanApplication.phone.label')"
      type="tel"
      inputmode="tel"
      autocomplete="tel"
      :hint="t('loanApplication.phone.hint')"
      required
      :error="errors.phone"
    />

    <AppInput
      :model-value="store.draft.contact.age"
      :label="t('loanApplication.age.label')"
      type="number"
      inputmode="numeric"
      required
      :error="errors.age"
      @update:model-value="store.draft.contact.age = $event === '' ? undefined : Number($event)"
    />
  </div>
</template>

<style scoped>
.step {
  display: grid;
  gap: var(--space-5);
}
.step__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}
@media (max-width: 540px) {
  .step__row {
    grid-template-columns: 1fr;
  }
}
</style>
