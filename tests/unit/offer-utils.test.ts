import { describe, expect, it } from 'vitest';
import { filterOffers, processOffers, sortOffers } from '@/shared/utils/offer-utils';
import type { LoanOffer } from '@/shared/types';

function makeOffer(overrides: Partial<LoanOffer>): LoanOffer {
  return {
    id: 'x',
    lenderId: 'l',
    lenderName: 'Test',
    lenderMonogram: 'TT',
    amount: 100_000,
    durationYears: 5,
    nominalRate: 6,
    effectiveRate: 6.2,
    monthlyCost: 2000,
    totalCost: 120_000,
    setupFee: 0,
    invoiceFee: 0,
    featured: false,
    ...overrides,
  };
}

const offers: LoanOffer[] = [
  makeOffer({ id: 'a', monthlyCost: 2200, effectiveRate: 7.1, totalCost: 130_000, setupFee: 500 }),
  makeOffer({ id: 'b', monthlyCost: 1900, effectiveRate: 6.4, totalCost: 121_000, invoiceFee: 29 }),
  makeOffer({ id: 'c', monthlyCost: 2050, effectiveRate: 5.9, totalCost: 125_000 }),
];

describe('sortOffers', () => {
  it('sorts ascending by monthly cost', () => {
    expect(sortOffers(offers, 'monthlyCost').map((o) => o.id)).toEqual(['b', 'c', 'a']);
  });

  it('sorts ascending by effective rate', () => {
    expect(sortOffers(offers, 'effectiveRate').map((o) => o.id)).toEqual(['c', 'b', 'a']);
  });

  it('does not mutate the input array', () => {
    const original = offers.map((o) => o.id);
    sortOffers(offers, 'totalCost');
    expect(offers.map((o) => o.id)).toEqual(original);
  });
});

describe('filterOffers', () => {
  it('filters by max monthly cost', () => {
    const result = filterOffers(offers, { noFeesOnly: false, maxMonthlyCost: 2000 });
    expect(result.map((o) => o.id)).toEqual(['b']);
  });

  it('filters to fee-free offers only', () => {
    const result = filterOffers(offers, { noFeesOnly: true });
    expect(result.map((o) => o.id)).toEqual(['c']);
  });

  it('returns all offers when no constraints are set', () => {
    expect(filterOffers(offers, { noFeesOnly: false })).toHaveLength(3);
  });
});

describe('processOffers', () => {
  it('filters then sorts in a single pass', () => {
    const result = processOffers(offers, { noFeesOnly: false, maxEffectiveRate: 7 }, 'effectiveRate');
    expect(result.map((o) => o.id)).toEqual(['c', 'b']);
  });
});
