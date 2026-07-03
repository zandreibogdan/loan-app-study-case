<script setup lang="ts" generic="T extends string">
/**
 * AppRadioGroup — accessible radio group using a <fieldset>/<legend>.
 *
 * The fieldset semantics give screen readers the group label automatically,
 * and native radios provide arrow-key navigation for free.
 */
import { computed } from 'vue';
import { useFieldId } from '@/shared/composables/useFieldId';
import AppErrorMessage from './AppErrorMessage.vue';

interface Option {
  value: T;
  label: string;
  description?: string;
}

const props = defineProps<{
  modelValue: T | undefined;
  legend: string;
  options: Option[];
  error?: string;
  required?: boolean;
}>();

const emit = defineEmits<{ (e: 'update:modelValue', value: T): void }>();

const { id, errorId, describedBy } = useFieldId('radio', {
  hasError: computed(() => !!props.error),
});
</script>

<template>
  <fieldset class="app-radio" :aria-invalid="error ? 'true' : undefined" :aria-describedby="describedBy">
    <legend class="app-radio__legend">
      {{ legend }}
      <span v-if="required" class="app-radio__required" aria-hidden="true">*</span>
    </legend>
    <div class="app-radio__options">
      <label v-for="opt in options" :key="opt.value" class="app-radio__option">
        <input
          type="radio"
          :name="id"
          :value="opt.value"
          :checked="modelValue === opt.value"
          @change="emit('update:modelValue', opt.value)"
        />
        <span class="app-radio__text">
          <span class="app-radio__label">{{ opt.label }}</span>
          <span v-if="opt.description" class="app-radio__description">{{ opt.description }}</span>
        </span>
      </label>
    </div>
    <AppErrorMessage :id="errorId" :message="error" />
  </fieldset>
</template>

<style scoped>
.app-radio {
  border: none;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}
.app-radio__legend {
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--space-3);
  padding: 0;
}
.app-radio__required {
  color: var(--color-danger);
}
.app-radio__options {
  display: grid;
  gap: var(--space-2);
}
.app-radio__option {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.app-radio__option:has(input:checked) {
  border-color: var(--color-brand-600);
  background: var(--color-brand-50);
}
.app-radio__option input {
  margin-top: 0.2em;
  accent-color: var(--color-brand-600);
}
.app-radio__text {
  display: flex;
  flex-direction: column;
}
.app-radio__description {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
</style>
