<script setup lang="ts">
/** AppCheckbox — labelled checkbox with accessible error wiring. */
import { computed } from 'vue';
import { useFieldId } from '@/shared/composables/useFieldId';
import AppErrorMessage from './AppErrorMessage.vue';

const props = defineProps<{ modelValue: boolean; error?: string }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>();

const { id, describedBy, errorId } = useFieldId('checkbox', {
  hasError: computed(() => !!props.error),
});

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).checked);
}
</script>

<template>
  <div class="app-checkbox">
    <div class="app-checkbox__row">
      <input
        :id="id"
        type="checkbox"
        class="app-checkbox__input"
        :checked="modelValue"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        @change="onChange"
      />
      <label :for="id" class="app-checkbox__label"><slot /></label>
    </div>
    <AppErrorMessage :id="errorId" :message="error" />
  </div>
</template>

<style scoped>
.app-checkbox__row {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}
.app-checkbox__input {
  margin-top: 0.2em;
  width: 1.15rem;
  height: 1.15rem;
  flex: 0 0 auto;
  accent-color: var(--color-brand-600);
}
.app-checkbox__label {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-base);
}
</style>
