import { describe, expect, it } from 'vitest';
import {
  validateContactStep,
  validateFinancialStep,
  validateLoanStep,
  validateConsentStep,
  hasErrors,
} from '@/shared/validation/application-schema';
import { createSampleApplication } from '@/mocks/application';

describe('validateLoanStep', () => {
  it('rejects amounts outside the allowed range', () => {
    expect(validateLoanStep({ amount: 5_000, durationYears: 5, purpose: 'other' }).amount).toBeDefined();
    expect(validateLoanStep({ amount: 900_000, durationYears: 5, purpose: 'other' }).amount).toBeDefined();
  });

  it('rejects durations outside the allowed range', () => {
    expect(
      validateLoanStep({ amount: 100_000, durationYears: 25, purpose: 'other' }).durationYears,
    ).toBeDefined();
  });

  it('requires a purpose', () => {
    expect(validateLoanStep({ amount: 100_000, durationYears: 5 }).purpose).toBeDefined();
  });

  it('passes for a valid loan step', () => {
    expect(hasErrors(validateLoanStep({ amount: 100_000, durationYears: 5, purpose: 'consolidate' }))).toBe(
      false,
    );
  });
});

describe('validateFinancialStep', () => {
  it('enforces the minimum income threshold', () => {
    const errors = validateFinancialStep({
      employmentStatus: 'permanent',
      monthlyIncome: 10_000,
      housingType: 'rental',
      existingDebt: 0,
    });
    expect(errors.monthlyIncome).toBeDefined();
  });

  it('rejects negative debt', () => {
    const errors = validateFinancialStep({
      employmentStatus: 'permanent',
      monthlyIncome: 30_000,
      housingType: 'rental',
      existingDebt: -1,
    });
    expect(errors.existingDebt).toBeDefined();
  });
});

describe('validateContactStep', () => {
  it('enforces the minimum age of 18', () => {
    const errors = validateContactStep({
      firstName: 'A',
      lastName: 'B',
      email: 'a@b.se',
      phone: '0701234567',
      age: 17,
    });
    expect(errors.age).toBeDefined();
  });

  it('validates email and phone formats', () => {
    const errors = validateContactStep({
      firstName: 'A',
      lastName: 'B',
      email: 'not-an-email',
      phone: '123',
      age: 30,
    });
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });
});

describe('validateConsentStep', () => {
  it('requires both consents to be accepted', () => {
    const errors = validateConsentStep({
      loan: {},
      financial: {},
      contact: {},
      consent: { creditCheck: false, termsAccepted: false },
    });
    expect(errors.creditCheck).toBeDefined();
    expect(errors.termsAccepted).toBeDefined();
  });
});

describe('full sample application', () => {
  it('passes every step validation', () => {
    const app = createSampleApplication();
    expect(hasErrors(validateLoanStep(app.loan))).toBe(false);
    expect(hasErrors(validateFinancialStep(app.financial))).toBe(false);
    expect(hasErrors(validateContactStep(app.contact))).toBe(false);
    expect(
      hasErrors(
        validateConsentStep({
          loan: app.loan,
          financial: app.financial,
          contact: app.contact,
          consent: app.consent,
        }),
      ),
    ).toBe(false);
  });
});
