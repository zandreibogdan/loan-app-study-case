<script setup lang="ts">
/**
 * LoanApplicationPage — orchestrates the multi-step form.
 *
 * Responsibilities kept here (and out of the step components):
 * - which step is visible (from the store)
 * - when to reveal validation errors (only after a step is "attempted")
 * - the accessible error summary + focus management
 * - navigation and submission wiring
 *
 * Step components stay dumb: they render fields + the errors passed to them.
 */
import { computed, nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppAlert, AppButton, AppCard, AppStepper } from '@/design-system/components';
import { hasErrors } from '@/shared/validation/application-schema';
import { createSampleApplication } from '@/mocks/application';
import { useApplicationStore, STEP_ORDER } from './store/application-store';
import LoanStep from './steps/LoanStep.vue';
import FinancialStep from './steps/FinancialStep.vue';
import ContactStep from './steps/ContactStep.vue';
import ConsentStep from './steps/ConsentStep.vue';
import ReviewStep from './steps/ReviewStep.vue';

const store = useApplicationStore();
const router = useRouter();
const { t } = useI18n();

const steps = computed(() => [
  { key: 'loan', label: t('loanApplication.steps.loan') },
  { key: 'financial', label: t('loanApplication.steps.financial') },
  { key: 'contact', label: t('loanApplication.steps.contact') },
  { key: 'consent', label: t('loanApplication.steps.consent') },
  { key: 'review', label: t('loanApplication.steps.review') },
]);

// Track which steps the user has tried to advance past, so errors only appear
// after an interaction rather than on first render.
const attempted = ref<Set<number>>(new Set());
const summaryRef = ref<HTMLElement | null>(null);

const currentErrors = computed(() => store.errorsForStep(store.currentStep));
const showErrors = computed(() => attempted.value.has(store.currentStepIndex));
const displayedErrors = computed(() => (showErrors.value ? currentErrors.value : {}));
const errorMessages = computed(() =>
  showErrors.value ? Object.values(currentErrors.value).filter((v): v is string => !!v) : [],
);

async function focusSummary() {
  await nextTick();
  summaryRef.value?.focus();
}

function markAttempted() {
  attempted.value = new Set(attempted.value).add(store.currentStepIndex);
}

async function onNext() {
  markAttempted();
  if (hasErrors(currentErrors.value)) {
    await focusSummary();
    return;
  }
  store.next();
}

async function onSubmit() {
  // Mark every input step attempted so any missing fields surface at once.
  attempted.value = new Set(STEP_ORDER.map((_, i) => i));
  if (!store.canSubmit) {
    await focusSummary();
    return;
  }
  await store.submit();
  if (!store.submitError) {
    router.push('/dashboard');
  }
}

function fillSample() {
  store.loadDraft(createSampleApplication());
}
</script>

<template>
  <div class="apply">
    <div class="apply__head">
      <h1>{{ t('loanApplication.title') }}</h1>
      <AppButton variant="ghost" @click="fillSample">{{ t('loanApplication.fillSample') }}</AppButton>
    </div>

    <AppStepper :steps="steps" :current-index="store.currentStepIndex" class="apply__stepper" />

    <AppCard elevated class="apply__card">
      <h2 class="apply__step-title">{{ steps[store.currentStepIndex].label }}</h2>

      <!-- Accessible error summary: focusable region announced on failed advance. -->
      <div
        v-if="errorMessages.length"
        ref="summaryRef"
        tabindex="-1"
        class="apply__summary"
      >
        <AppAlert tone="error" :title="t('loanApplication.errorSummaryTitle')">
          <ul class="apply__summary-list">
            <li v-for="msg in errorMessages" :key="msg">{{ msg }}</li>
          </ul>
        </AppAlert>
      </div>

      <LoanStep v-if="store.currentStep === 'loan'" :errors="displayedErrors" />
      <FinancialStep v-else-if="store.currentStep === 'financial'" :errors="displayedErrors" />
      <ContactStep v-else-if="store.currentStep === 'contact'" :errors="displayedErrors" />
      <ConsentStep v-else-if="store.currentStep === 'consent'" :errors="displayedErrors" />
      <ReviewStep v-else />

      <AppAlert v-if="store.submitError" tone="error" class="apply__submit-error">
        {{ store.submitError }}
      </AppAlert>

      <div class="apply__nav">
        <AppButton
          v-if="!store.isFirstStep"
          variant="secondary"
          :disabled="store.isSubmitting"
          @click="store.back()"
        >
          {{ t('common.back') }}
        </AppButton>
        <span class="apply__nav-spacer" />
        <AppButton v-if="!store.isLastStep" @click="onNext">{{ t('common.continue') }}</AppButton>
        <AppButton v-else :loading="store.isSubmitting" @click="onSubmit">
          {{ t('loanApplication.submit.button') }}
        </AppButton>
      </div>
    </AppCard>
  </div>
</template>

<style scoped>
.apply__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.apply__stepper {
  margin: var(--space-4) 0 var(--space-6);
}
.apply__step-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-5);
}
.apply__summary {
  margin-bottom: var(--space-5);
  outline: none;
}
.apply__summary-list {
  margin: 0;
  padding-left: var(--space-5);
}
.apply__submit-error {
  margin-top: var(--space-5);
}
.apply__nav {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
.apply__nav-spacer {
  flex: 1;
}
</style>
