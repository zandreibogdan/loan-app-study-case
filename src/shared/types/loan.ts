/**
 * Core domain types for the loan comparison platform.
 *
 * These types are the shared contract between the mock API layer, the Pinia
 * stores, validation, and the UI. Keeping them in one place (rather than
 * inlining shapes in components) is what makes refactors safe and predictable.
 */

export type LoanPurpose =
  | 'consolidate' // consolidate existing loans/debts
  | 'home_improvement'
  | 'vehicle'
  | 'travel'
  | 'education'
  | 'other';

export type EmploymentStatus =
  | 'permanent'
  | 'temporary'
  | 'self_employed'
  | 'student'
  | 'retired'
  | 'unemployed';

export type HousingType = 'own_house' | 'own_apartment' | 'rental' | 'living_with_others';

/** Details about the loan the applicant wants. */
export interface LoanDetails {
  /** Requested principal in SEK. */
  amount: number;
  /** Repayment duration in years. */
  durationYears: number;
  purpose: LoanPurpose;
}

/** Financial + employment situation used for eligibility. */
export interface FinancialDetails {
  employmentStatus: EmploymentStatus;
  /** Gross monthly income in SEK. */
  monthlyIncome: number;
  housingType: HousingType;
  /** Total outstanding debt in SEK (0 if none). */
  existingDebt: number;
}

/** Contact + identity information. */
export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** Applicant age in years (used for the 18+ eligibility rule). */
  age: number;
}

export interface Consent {
  creditCheck: boolean;
  termsAccepted: boolean;
}

/** The full application as assembled across the multi-step form. */
export interface LoanApplication {
  loan: LoanDetails;
  financial: FinancialDetails;
  contact: ContactDetails;
  consent: Consent;
}

/** A partial application while the user is still filling the form in. */
export type DraftApplication = {
  loan: Partial<LoanDetails>;
  financial: Partial<FinancialDetails>;
  contact: Partial<ContactDetails>;
  consent: Consent;
};

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'processing'
  | 'offers_ready'
  | 'offer_selected'
  | 'signed'
  | 'rejected';

/** Server-side representation returned after submission. */
export interface SubmittedApplication {
  id: string;
  status: ApplicationStatus;
  submittedAt: string;
  application: LoanApplication;
}
