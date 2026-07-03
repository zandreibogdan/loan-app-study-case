import type { DraftApplication, LoanApplication } from '@/shared/types';

/** A blank draft used to initialise the multi-step form store. */
export function createEmptyDraft(): DraftApplication {
  return {
    loan: {
      amount: 150_000,
      durationYears: 5,
      purpose: undefined,
    },
    financial: {
      employmentStatus: undefined,
      monthlyIncome: undefined,
      housingType: undefined,
      existingDebt: 0,
    },
    contact: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      age: undefined,
    },
    consent: {
      creditCheck: false,
      termsAccepted: false,
    },
  };
}

/**
 * A fully populated sample application. Used by tests and as a convenient
 * "demo autofill" so reviewers can reach later steps quickly.
 */
export function createSampleApplication(): LoanApplication {
  return {
    loan: { amount: 250_000, durationYears: 7, purpose: 'consolidate' },
    financial: {
      employmentStatus: 'permanent',
      monthlyIncome: 38_000,
      housingType: 'own_apartment',
      existingDebt: 60_000,
    },
    contact: {
      firstName: 'Alex',
      lastName: 'Andersson',
      email: 'alex.andersson@example.com',
      phone: '0701234567',
      age: 34,
    },
    consent: { creditCheck: true, termsAccepted: true },
  };
}
