import { describe, expect, it } from 'vitest';
import {
  calculateEffectiveRate,
  calculateMonthlyPayment,
  calculateTotalCost,
  isAmountWithinLimits,
  isDurationWithinLimits,
} from '@/shared/utils/loan-math';

describe('calculateMonthlyPayment', () => {
  it('computes a standard annuity payment', () => {
    // 100 000 kr over 10 years at 6% -> ~1110 kr/month (known annuity result).
    const payment = calculateMonthlyPayment(100_000, 6, 10);
    expect(payment).toBeCloseTo(1110.21, 1);
  });

  it('handles the zero-interest case as straight-line repayment', () => {
    // 120 000 over 10 years (120 months) at 0% = exactly 1000/month.
    expect(calculateMonthlyPayment(120_000, 0, 10)).toBe(1000);
  });

  it('returns 0 for a non-positive duration', () => {
    expect(calculateMonthlyPayment(100_000, 6, 0)).toBe(0);
  });

  it('scales with principal', () => {
    const small = calculateMonthlyPayment(50_000, 6, 5);
    const large = calculateMonthlyPayment(100_000, 6, 5);
    expect(large).toBeCloseTo(small * 2, 5);
  });
});

describe('calculateTotalCost', () => {
  it('adds interest, invoice fees and the setup fee', () => {
    const total = calculateTotalCost(100_000, 6, 10, 500, 30);
    // Total must exceed the principal and include 120 * 30 in fees + 500 setup.
    expect(total).toBeGreaterThan(100_000 + 500 + 120 * 30);
  });

  it('equals principal + fees when interest is zero', () => {
    const total = calculateTotalCost(120_000, 0, 10, 0, 0);
    expect(total).toBe(120_000);
  });
});

describe('calculateEffectiveRate', () => {
  it('roughly equals the nominal rate when there are no fees', () => {
    const nominal = 6;
    const effective = calculateEffectiveRate(100_000, nominal, 10, 0, 0);
    // Compounded monthly, the effective rate is slightly above nominal.
    expect(effective).toBeGreaterThan(nominal);
    expect(effective).toBeLessThan(nominal + 0.5);
  });

  it('is higher than nominal when fees are added', () => {
    const noFees = calculateEffectiveRate(100_000, 6, 5, 0, 0);
    const withFees = calculateEffectiveRate(100_000, 6, 5, 500, 30);
    expect(withFees).toBeGreaterThan(noFees);
  });
});

describe('limit guards', () => {
  it('validates amount bounds', () => {
    expect(isAmountWithinLimits(10_000)).toBe(true);
    expect(isAmountWithinLimits(800_000)).toBe(true);
    expect(isAmountWithinLimits(9_999)).toBe(false);
    expect(isAmountWithinLimits(800_001)).toBe(false);
  });

  it('validates duration bounds', () => {
    expect(isDurationWithinLimits(1)).toBe(true);
    expect(isDurationWithinLimits(20)).toBe(true);
    expect(isDurationWithinLimits(0)).toBe(false);
    expect(isDurationWithinLimits(21)).toBe(false);
  });
});
