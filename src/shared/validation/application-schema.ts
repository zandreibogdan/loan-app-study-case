import type {
  ContactDetails,
  DraftApplication,
  FinancialDetails,
  LoanDetails,
} from '@/shared/types';
import { LOAN_LIMITS } from '@/shared/utils/loan-math';
import { t } from '@/i18n';
import {
  isEmail,
  isSwedishPhone,
  maxValue,
  minValue,
  mustBeTrue,
  required,
  runRules,
  type FieldErrors,
  type ValidationRule,
} from './validators';

/** Business rule thresholds, referenced by both validation and the UI copy. */
export const ELIGIBILITY = {
  minAge: 18,
  minMonthlyIncome: 15_000,
} as const;

export function validateLoanStep(loan: Partial<LoanDetails>): FieldErrors<LoanDetails> {
  const errors: FieldErrors<LoanDetails> = {};

  const amountError = runRules(loan.amount ?? NaN, [
    (v) => (Number.isFinite(v) ? null : t('loanApplication.amount.error.required')),
    minValue(LOAN_LIMITS.minAmount, t('loanApplication.amount.error.min', { min: LOAN_LIMITS.minAmount })) as ValidationRule<number>,
    maxValue(LOAN_LIMITS.maxAmount, t('loanApplication.amount.error.max', { max: LOAN_LIMITS.maxAmount })) as ValidationRule<number>,
  ]);
  if (amountError) errors.amount = amountError;

  const durationError = runRules(loan.durationYears ?? NaN, [
    (v) => (Number.isFinite(v) ? null : t('loanApplication.duration.error.required')),
    minValue(LOAN_LIMITS.minDurationYears, t('loanApplication.duration.error.min', { min: LOAN_LIMITS.minDurationYears })) as ValidationRule<number>,
    maxValue(LOAN_LIMITS.maxDurationYears, t('loanApplication.duration.error.max', { max: LOAN_LIMITS.maxDurationYears })) as ValidationRule<number>,
  ]);
  if (durationError) errors.durationYears = durationError;

  const purposeError = required(t('loanApplication.purpose.error.required'))(loan.purpose);
  if (purposeError) errors.purpose = purposeError;

  return errors;
}

export function validateFinancialStep(
  financial: Partial<FinancialDetails>,
): FieldErrors<FinancialDetails> {
  const errors: FieldErrors<FinancialDetails> = {};

  const employmentError = required(t('loanApplication.employment.error.required'))(financial.employmentStatus);
  if (employmentError) errors.employmentStatus = employmentError;

  const incomeError = runRules(financial.monthlyIncome ?? NaN, [
    (v) => (Number.isFinite(v) ? null : t('loanApplication.income.error.required')),
    minValue(
      ELIGIBILITY.minMonthlyIncome,
      t('loanApplication.income.error.min', { min: ELIGIBILITY.minMonthlyIncome }),
    ) as ValidationRule<number>,
  ]);
  if (incomeError) errors.monthlyIncome = incomeError;

  const housingError = required(t('loanApplication.housing.error.required'))(financial.housingType);
  if (housingError) errors.housingType = housingError;

  const debtError = runRules(financial.existingDebt ?? NaN, [
    (v) => (Number.isFinite(v) ? null : t('loanApplication.existingDebt.error.required')),
    minValue(0, t('loanApplication.existingDebt.error.min')) as ValidationRule<number>,
  ]);
  if (debtError) errors.existingDebt = debtError;

  return errors;
}

export function validateContactStep(
  contact: Partial<ContactDetails>,
): FieldErrors<ContactDetails> {
  const errors: FieldErrors<ContactDetails> = {};

  const firstNameError = required(t('loanApplication.firstName.error.required'))(contact.firstName);
  if (firstNameError) errors.firstName = firstNameError;
  const lastNameError = required(t('loanApplication.lastName.error.required'))(contact.lastName);
  if (lastNameError) errors.lastName = lastNameError;

  const emailError = runRules(contact.email ?? '', [
    required(t('loanApplication.email.error.required')) as ValidationRule<string>,
    isEmail(t('loanApplication.email.error.invalid')),
  ]);
  if (emailError) errors.email = emailError;

  const phoneError = runRules(contact.phone ?? '', [
    required(t('loanApplication.phone.error.required')) as ValidationRule<string>,
    isSwedishPhone(t('loanApplication.phone.error.invalid')),
  ]);
  if (phoneError) errors.phone = phoneError;

  const ageError = runRules(contact.age ?? NaN, [
    (v) => (Number.isFinite(v) ? null : t('loanApplication.age.error.required')),
    minValue(ELIGIBILITY.minAge, t('loanApplication.age.error.min', { min: ELIGIBILITY.minAge })) as ValidationRule<number>,
    maxValue(120, t('loanApplication.age.error.max')) as ValidationRule<number>,
  ]);
  if (ageError) errors.age = ageError;

  return errors;
}

export function validateConsentStep(draft: DraftApplication): FieldErrors<{
  creditCheck: boolean;
  termsAccepted: boolean;
}> {
  const errors: FieldErrors<{ creditCheck: boolean; termsAccepted: boolean }> = {};
  const creditError = mustBeTrue(t('loanApplication.consent.creditCheck.error'))(draft.consent.creditCheck);
  if (creditError) errors.creditCheck = creditError;
  const termsError = mustBeTrue(t('loanApplication.consent.terms.error'))(draft.consent.termsAccepted);
  if (termsError) errors.termsAccepted = termsError;
  return errors;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
