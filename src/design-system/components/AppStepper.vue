<script setup lang="ts">
/**
 * AppStepper — progress indicator for the multi-step form.
 *
 * Rendered as an ordered list so the sequence is conveyed semantically. The
 * current step uses aria-current="step", and status is expressed with text
 * ("Klart"/"Aktuellt steg") in addition to colour/shape.
 */
import { useI18n } from 'vue-i18n';

export interface Step {
  key: string;
  label: string;
}

defineProps<{ steps: Step[]; currentIndex: number }>();
const { t } = useI18n();
</script>

<template>
  <nav :aria-label="t('a11y.applicationSteps')">
    <ol class="app-stepper">
      <li
        v-for="(step, index) in steps"
        :key="step.key"
        class="app-stepper__item"
        :class="{
          'app-stepper__item--done': index < currentIndex,
          'app-stepper__item--current': index === currentIndex,
        }"
        :aria-current="index === currentIndex ? 'step' : undefined"
      >
        <span class="app-stepper__marker" aria-hidden="true">
          <span v-if="index < currentIndex">✓</span>
          <span v-else>{{ index + 1 }}</span>
        </span>
        <span class="app-stepper__label">
          {{ step.label }}
          <span v-if="index < currentIndex" class="sr-only">{{ t('a11y.stepDone') }}</span>
          <span v-else-if="index === currentIndex" class="sr-only">{{ t('a11y.stepCurrent') }}</span>
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.app-stepper {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
}
.app-stepper__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}
.app-stepper__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  border: 2px solid var(--color-border-strong);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  flex: 0 0 auto;
}
.app-stepper__item--done {
  color: var(--color-success);
}
.app-stepper__item--done .app-stepper__marker {
  background: var(--color-success);
  border-color: var(--color-success);
  color: var(--color-text-inverse);
}
.app-stepper__item--current {
  color: var(--color-brand-700);
  font-weight: var(--font-weight-semibold);
}
.app-stepper__item--current .app-stepper__marker {
  border-color: var(--color-brand-600);
  color: var(--color-brand-700);
}
</style>
