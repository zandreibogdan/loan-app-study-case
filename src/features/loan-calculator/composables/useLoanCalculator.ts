import { computed, ref, type Ref } from 'vue';
import { LOAN_LIMITS, calculateMonthlyPayment, calculateTotalCost } from '@/shared/utils/loan-math';

/**
 * Reactive loan calculator.
 *
 * Pure math lives in `loan-math`; this composable just wires it to reactive
 * inputs and exposes derived `computed` values. Because the heavy lifting is in
 * pure functions, the calculation itself is unit-tested independently of Vue.
 *
 * `representativeRate` is a fixed indicative rate used purely for the preview
 * calculator — real pricing comes from lender offers after applying.
 */
export interface LoanCalculatorOptions {
  initialAmount?: number;
  initialYears?: number;
  representativeRate?: number;
}

export function useLoanCalculator(options: LoanCalculatorOptions = {}) {
  const amount: Ref<number> = ref(options.initialAmount ?? 150_000);
  const years: Ref<number> = ref(options.initialYears ?? 5);
  const representativeRate = options.representativeRate ?? 6.95;

  const monthlyCost = computed(() =>
    Math.round(calculateMonthlyPayment(amount.value, representativeRate, years.value)),
  );

  const totalCost = computed(() =>
    Math.round(calculateTotalCost(amount.value, representativeRate, years.value)),
  );

  const totalInterest = computed(() => totalCost.value - amount.value);

  return {
    amount,
    years,
    representativeRate,
    monthlyCost,
    totalCost,
    totalInterest,
    limits: LOAN_LIMITS,
  };
}
