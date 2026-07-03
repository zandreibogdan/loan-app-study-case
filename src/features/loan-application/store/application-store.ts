import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type {
  ApplicationStatus,
  DraftApplication,
  LoanApplication,
  SubmittedApplication,
} from '@/shared/types';
import { submitApplication } from '@/shared/api';
import { transition } from '@/shared/utils/application-status';
import { t } from '@/i18n';
import { createEmptyDraft } from '@/mocks/application';
import {
  hasErrors,
  validateConsentStep,
  validateContactStep,
  validateFinancialStep,
  validateLoanStep,
} from '@/shared/validation/application-schema';

/**
 * The single source of truth for the loan application flow.
 *
 * We keep this as a focused store — it owns the draft, the current step, the
 * submission lifecycle and the resulting record. Offer/BankID concerns live in
 * their own stores so this one does not become a god-object. State that is
 * purely local to a component (e.g. "is this field touched") stays in the
 * component, not here, to avoid unnecessary global state.
 */

export type StepKey = 'loan' | 'financial' | 'contact' | 'consent' | 'review';

export const STEP_ORDER: StepKey[] = ['loan', 'financial', 'contact', 'consent', 'review'];

export const useApplicationStore = defineStore('application', () => {
  const draft = ref<DraftApplication>(createEmptyDraft());
  const currentStepIndex = ref(0);
  const status = ref<ApplicationStatus>('draft');
  const submitted = ref<SubmittedApplication | null>(null);
  const isSubmitting = ref(false);
  const submitError = ref<string | null>(null);

  const currentStep = computed<StepKey>(() => STEP_ORDER[currentStepIndex.value]);
  const isFirstStep = computed(() => currentStepIndex.value === 0);
  const isLastStep = computed(() => currentStepIndex.value === STEP_ORDER.length - 1);

  /** Returns validation errors for a given step from the current draft. */
  function errorsForStep(step: StepKey) {
    switch (step) {
      case 'loan':
        return validateLoanStep(draft.value.loan);
      case 'financial':
        return validateFinancialStep(draft.value.financial);
      case 'contact':
        return validateContactStep(draft.value.contact);
      case 'consent':
        return validateConsentStep(draft.value);
      case 'review':
        return {};
    }
  }

  function isStepValid(step: StepKey): boolean {
    return !hasErrors(errorsForStep(step));
  }

  /** All steps except the review step must be valid to allow submission. */
  const canSubmit = computed(() =>
    STEP_ORDER.filter((s) => s !== 'review').every((s) => isStepValid(s)),
  );

  function goToStep(index: number) {
    if (index >= 0 && index < STEP_ORDER.length) {
      currentStepIndex.value = index;
    }
  }

  function next() {
    if (!isLastStep.value) currentStepIndex.value += 1;
  }

  function back() {
    if (!isFirstStep.value) currentStepIndex.value -= 1;
  }

  /** Assembles a complete, typed application from the (validated) draft. */
  function buildApplication(): LoanApplication {
    return draft.value as LoanApplication;
  }

  function reset() {
    draft.value = createEmptyDraft();
    currentStepIndex.value = 0;
    status.value = 'draft';
    submitted.value = null;
    submitError.value = null;
  }

  /** Convenience for demos/tests: prefill the whole draft. */
  function loadDraft(next: DraftApplication) {
    draft.value = next;
  }

  async function submit(options?: { shouldFail?: boolean }) {
    if (!canSubmit.value) {
      submitError.value = t('loanApplication.submit.incomplete');
      return;
    }
    isSubmitting.value = true;
    submitError.value = null;
    try {
      const record = await submitApplication(buildApplication(), options);
      submitted.value = record;
      // draft -> submitted -> processing (server starts processing immediately)
      status.value = transition('draft', 'submitted');
      status.value = transition(status.value, 'processing');
    } catch (error) {
      submitError.value =
        error instanceof Error ? error.message : t('common.errorGeneric');
    } finally {
      isSubmitting.value = false;
    }
  }

  /** Called by the offers store when results arrive / all lenders decline. */
  function setStatus(nextStatus: ApplicationStatus) {
    status.value = transition(status.value, nextStatus);
  }

  return {
    draft,
    currentStepIndex,
    currentStep,
    status,
    submitted,
    isSubmitting,
    submitError,
    isFirstStep,
    isLastStep,
    canSubmit,
    errorsForStep,
    isStepValid,
    goToStep,
    next,
    back,
    buildApplication,
    reset,
    loadDraft,
    submit,
    setStatus,
  };
});
