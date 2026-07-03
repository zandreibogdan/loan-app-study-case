<script setup lang="ts">
/**
 * AppCurrencyInput — numeric input that displays Swedish-formatted kronor
 * while emitting a plain number to the model.
 *
 * The display value is derived from the model, and typing is parsed back to a
 * number, so the source of truth stays numeric (important for validation and
 * calculations). inputmode="numeric" gives mobile users a number pad.
 */
import { computed } from 'vue';
import { useFieldId } from '@/shared/composables/useFieldId';
import { formatCurrency, parseCurrencyInput } from '@/shared/utils/currency';
import AppErrorMessage from './AppErrorMessage.vue';

const props = defineProps<{
  modelValue: number | undefined;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}>();

const emit = defineEmits<{ (e: 'update:modelValue', value: number): void; (e: 'blur'): void }>();

const { id, describedBy, errorId, hintId } = useFieldId('currency', {
  hasError: computed(() => !!props.error),
  hasHint: computed(() => !!props.hint),
});

// Show a formatted value only when we have a real number; keep the field empty
// otherwise so the placeholder/label reads naturally.
const displayValue = computed(() =>
  props.modelValue === undefined || Number.isNaN(props.modelValue)
    ? ''
    : formatCurrency(props.modelValue),
);

function onInput(event: Event) {
  emit('update:modelValue', parseCurrencyInput((event.target as HTMLInputElement).value));
}
</script>

<template>
  <div class="app-field">
    <label :for="id" class="app-field__label">
      {{ label }}
      <span v-if="required" class="app-field__required" aria-hidden="true">*</span>
    </label>
    <p v-if="hint" :id="hintId" class="app-field__hint">{{ hint }}</p>
    <input
      :id="id"
      class="app-field__control"
      :class="{ 'app-field__control--error': error }"
      type="text"
      inputmode="numeric"
      :value="displayValue"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      @input="onInput"
      @blur="emit('blur')"
    />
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
