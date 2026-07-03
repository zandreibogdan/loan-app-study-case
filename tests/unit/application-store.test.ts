import { beforeEach, describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useApplicationStore } from '@/features/loan-application/store/application-store';
import { createSampleApplication, createEmptyDraft } from '@/mocks/application';

describe('application store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('starts on the first step as a draft', () => {
    const store = useApplicationStore();
    expect(store.currentStep).toBe('loan');
    expect(store.status).toBe('draft');
    expect(store.isFirstStep).toBe(true);
  });

  it('does not allow submission with an empty draft', () => {
    const store = useApplicationStore();
    store.loadDraft(createEmptyDraft());
    expect(store.canSubmit).toBe(false);
  });

  it('allows submission once the draft is complete', () => {
    const store = useApplicationStore();
    store.loadDraft(createSampleApplication());
    expect(store.canSubmit).toBe(true);
    expect(store.isStepValid('loan')).toBe(true);
    expect(store.isStepValid('consent')).toBe(true);
  });

  it('navigates forward and back within bounds', () => {
    const store = useApplicationStore();
    expect(store.currentStepIndex).toBe(0);
    store.back(); // no-op at the first step
    expect(store.currentStepIndex).toBe(0);
    store.next();
    expect(store.currentStepIndex).toBe(1);
    store.goToStep(3);
    expect(store.currentStep).toBe('consent');
  });

  it('submits a valid application and transitions to processing', async () => {
    const store = useApplicationStore();
    store.loadDraft(createSampleApplication());
    await store.submit();
    expect(store.submitError).toBeNull();
    expect(store.submitted).not.toBeNull();
    expect(store.status).toBe('processing');
  });

  it('surfaces an error and stays in draft when submission fails', async () => {
    const store = useApplicationStore();
    store.loadDraft(createSampleApplication());
    await store.submit({ shouldFail: true });
    expect(store.submitError).not.toBeNull();
    expect(store.status).toBe('draft');
  });
});
