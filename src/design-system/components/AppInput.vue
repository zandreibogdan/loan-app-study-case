<script setup lang="ts">
/**
 * AppInput — labelled text/number input with accessible error wiring.
 *
 * Every input has an explicit <label for>, and errors/hints are linked via
 * aria-describedby + aria-invalid so assistive tech announces them correctly.
 */
import { computed } from 'vue';
import { useFieldId } from '@/shared/composables/useFieldId';
import AppErrorMessage from './AppErrorMessage.vue';

const props = withDefaults(
  defineProps<{
    modelValue: string | number | undefined;
    label: string;
    type?: string;
    hint?: string;
    error?: string;
    placeholder?: string;
    inputmode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'email';
    autocomplete?: string;
    required?: boolean;
    disabled?: boolean;
  }>(),
  { type: 'text', required: false, disabled: false },
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'blur'): void;
}>();

const { id, describedBy, errorId, hintId } = useFieldId('input', {
  hasError: computed(() => !!props.error),
  hasHint: computed(() => !!props.hint),
});

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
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
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :inputmode="inputmode"
      :autocomplete="autocomplete"
      :required="required"
      :disabled="disabled"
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
.app-field__control:disabled {
  background: var(--color-surface-alt);
  cursor: not-allowed;
}
.app-field__control--error {
  border-color: var(--color-danger);
}
</style>
