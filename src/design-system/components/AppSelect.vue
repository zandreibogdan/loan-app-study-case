<script setup lang="ts" generic="T extends string">
/**
 * AppSelect — labelled native <select>.
 *
 * Uses the native control on purpose: it is fully accessible, keyboard-usable
 * and mobile-friendly out of the box, which beats a custom dropdown for a
 * forms-heavy product.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useFieldId } from '@/shared/composables/useFieldId';
import AppErrorMessage from './AppErrorMessage.vue';

interface Option {
  value: T;
  label: string;
}

const props = defineProps<{
  modelValue: T | undefined;
  label: string;
  options: Option[];
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
}>();

const emit = defineEmits<{ (e: 'update:modelValue', value: T): void; (e: 'blur'): void }>();
const { t } = useI18n();

const { id, describedBy, errorId, hintId } = useFieldId('select', {
  hasError: computed(() => !!props.error),
  hasHint: computed(() => !!props.hint),
});

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value as T);
}
</script>

<template>
  <div class="app-field">
    <label :for="id" class="app-field__label">
      {{ label }}
      <span v-if="required" class="app-field__required" aria-hidden="true">*</span>
    </label>
    <p v-if="hint" :id="hintId" class="app-field__hint">{{ hint }}</p>
    <select
      :id="id"
      class="app-field__control"
      :class="{ 'app-field__control--error': error }"
      :value="modelValue ?? ''"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @change="onChange"
      @blur="emit('blur')"
    >
      <option value="" disabled>{{ placeholder ?? t('common.selectPlaceholder') }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <AppErrorMessage :id="errorId" :message="error" />
  </div>
</template>

<style scoped>
.app-field {
  display: flex;
  flex-direction: column;
}
.app-field__label {
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--space-2);
}
.app-field__required {
  color: var(--color-danger);
}
.app-field__hint {
  margin: 0 0 var(--space-2);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
.app-field__control {
  font: inherit;
  padding: var(--space-3);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
}
.app-field__control--error {
  border-color: var(--color-danger);
}
</style>
