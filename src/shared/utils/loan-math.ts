/**
 * Pure loan mathematics.
 *
 * All functions here are pure and framework-agnostic so they can be unit
 * tested in isolation and reused by the calculator, the mock lenders, and the
 * offer views. This is deliberately kept out of components: business math is a
 * domain concern, not a rendering concern.
 */

/** Domain constraints, referenced by validation and UI controls alike. */
export const LOAN_LIMITS = {
  minAmount: 10_000,
  maxAmount: 800_000,
  minDurationYears: 1,
  maxDurationYears: 20,
} as const;

/**
 * Standard annuity (fixed-payment) monthly cost.
 *
 * monthlyPayment = P * r / (1 - (1 + r)^-n)
 * where r = monthly rate, n = number of months.
 *
 * Handles the zero-interest edge case (straight-line repayment).
 */
export function calculateMonthlyPayment(
  principal: number,
  annualRatePercent: number,
  durationYears: number,
): number {
  const months = durationYears * 12;
  if (months <= 0) return 0;

  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, -months);
  return (principal * monthlyRate) / (1 - factor);
}

/**
 * Total repaid over the term, including a per-month invoice fee and a one-time
 * setup fee. Setup fees are commonly financed but here we simply add them to
 * the total cost for transparency.
 */
export function calculateTotalCost(
  principal: number,
  annualRatePercent: number,
  durationYears: number,
  setupFee = 0,
  monthlyInvoiceFee = 0,
): number {
  const months = durationYears * 12;
  const monthlyPayment = calculateMonthlyPayment(principal, annualRatePercent, durationYears);
  return monthlyPayment * months + monthlyInvoiceFee * months + setupFee;
}

/**
 * Approximate effective annual interest rate (APR) from the true monthly cost
 * including fees. We solve for the monthly rate that equates the present value
 * of payments to the principal using bisection — robust and dependency-free.
 *
 * Returns an annual percentage. This is an approximation suitable for a demo;
 * a production system would follow the exact regulatory APR formula.
 */
export function calculateEffectiveRate(
  principal: number,
  annualNominalRatePercent: number,
  durationYears: number,
  setupFee = 0,
  monthlyInvoiceFee = 0,
): number {
  const months = durationYears * 12;
  if (months <= 0 || principal <= 0) return 0;

  const baseMonthly = calculateMonthlyPayment(principal, annualNominalRatePercent, durationYears);
  const monthlyPayment = baseMonthly + monthlyInvoiceFee;
  // The lender effectively advances (principal - setupFee) if the fee is paid
  // upfront out of the disbursed amount.
  const netPrincipal = principal - setupFee;
  if (netPrincipal <= 0) return annualNominalRatePercent;

  const presentValue = (monthlyRate: number): number => {
    if (monthlyRate === 0) return monthlyPayment * months;
    return (monthlyPayment * (1 - Math.pow(1 + monthlyRate, -months))) / monthlyRate;
  };

  let low = 0;
  let high = 1; // 100% monthly is a generous upper bound
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const pv = presentValue(mid);
    if (pv > netPrincipal) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const monthlyRate = (low + high) / 2;
  // Convert the monthly rate to an effective annual rate (compounded).
  return (Math.pow(1 + monthlyRate, 12) - 1) * 100;
}

export function isAmountWithinLimits(amount: number): boolean {
  return amount >= LOAN_LIMITS.minAmount && amount <= LOAN_LIMITS.maxAmount;
}

export function isDurationWithinLimits(years: number): boolean {
  return years >= LOAN_LIMITS.minDurationYears && years <= LOAN_LIMITS.maxDurationYears;
}
