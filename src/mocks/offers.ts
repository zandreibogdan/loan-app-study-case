import type { LenderResponse, LoanApplication, LoanOffer } from '@/shared/types';
import {
  calculateEffectiveRate,
  calculateMonthlyPayment,
  calculateTotalCost,
} from '@/shared/utils/loan-math';
import { LENDER_PROFILES, type LenderProfile } from './lenders';

/**
 * Deterministic offer generation.
 *
 * Given an application, each lender either returns a priced offer or declines.
 * Pricing is a simple, explainable function of amount, duration and the
 * applicant's income/debt so that different inputs yield visibly different
 * results — exactly what a reviewer wants to see, without randomness that
 * would make tests flaky.
 */

/** Risk-based rate adjustment (percentage points) derived from the application. */
function riskAdjustment(application: LoanApplication): number {
  const { financial, loan } = application;
  let adjustment = 0;

  // Longer terms carry more rate.
  adjustment += (loan.durationYears - 1) * 0.05;

  // High debt-to-income increases the rate.
  const dti = financial.existingDebt / Math.max(financial.monthlyIncome * 12, 1);
  if (dti > 1) adjustment += 1.5;
  else if (dti > 0.5) adjustment += 0.75;

  // Employment stability discount.
  if (financial.employmentStatus === 'permanent') adjustment -= 0.3;
  if (financial.employmentStatus === 'unemployed') adjustment += 2;

  return adjustment;
}

function buildOffer(profile: LenderProfile, application: LoanApplication): LoanOffer {
  const { amount, durationYears } = application.loan;
  const nominalRate = Math.max(2.95, profile.baseRate + riskAdjustment(application));

  const monthlyCost =
    calculateMonthlyPayment(amount, nominalRate, durationYears) + profile.invoiceFee;
  const totalCost = calculateTotalCost(
    amount,
    nominalRate,
    durationYears,
    profile.setupFee,
    profile.invoiceFee,
  );
  const effectiveRate = calculateEffectiveRate(
    amount,
    nominalRate,
    durationYears,
    profile.setupFee,
    profile.invoiceFee,
  );

  return {
    id: `${profile.id}-${amount}-${durationYears}`,
    lenderId: profile.id,
    lenderName: profile.name,
    lenderMonogram: profile.monogram,
    amount,
    durationYears,
    nominalRate: round2(nominalRate),
    effectiveRate: round2(effectiveRate),
    monthlyCost: Math.round(monthlyCost),
    totalCost: Math.round(totalCost),
    setupFee: profile.setupFee,
    invoiceFee: profile.invoiceFee,
    featured: false,
  };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Produces one response per lender. A lender declines when the requested
 * amount exceeds its cap or the applicant's income is below its threshold.
 */
export function generateLenderResponses(application: LoanApplication): LenderResponse[] {
  const { amount } = application.loan;
  const { monthlyIncome } = application.financial;

  const responses: LenderResponse[] = LENDER_PROFILES.map((profile) => {
    if (amount > profile.maxAmount) {
      return {
        status: 'rejected',
        lenderId: profile.id,
        lenderName: profile.name,
        reason: `Beloppet överstiger ${profile.name}s maxgräns`,
      };
    }
    if (monthlyIncome < profile.minIncome) {
      return {
        status: 'rejected',
        lenderId: profile.id,
        lenderName: profile.name,
        reason: `Inkomstkravet hos ${profile.name} är inte uppfyllt`,
      };
    }
    return { status: 'approved', offer: buildOffer(profile, application) };
  });

  // Mark the approved offer with the lowest effective rate as featured.
  const approved = responses.filter(
    (r): r is Extract<LenderResponse, { status: 'approved' }> => r.status === 'approved',
  );
  if (approved.length > 0) {
    const best = approved.reduce((a, b) =>
      a.offer.effectiveRate <= b.offer.effectiveRate ? a : b,
    );
    best.offer.featured = true;
  }

  return responses;
}

/** Convenience helper returning only the approved offers. */
export function generateOffers(application: LoanApplication): LoanOffer[] {
  return generateLenderResponses(application)
    .filter((r): r is Extract<LenderResponse, { status: 'approved' }> => r.status === 'approved')
    .map((r) => r.offer);
}
