import { describe, expect, it } from 'vitest';
import { generateLenderResponses, generateOffers } from '@/mocks/offers';
import { createSampleApplication } from '@/mocks/application';
import type { LoanApplication } from '@/shared/types';

describe('generateOffers', () => {
  it('returns offers for a qualifying application', () => {
    const offers = generateOffers(createSampleApplication());
    expect(offers.length).toBeGreaterThan(0);
  });

  it('marks exactly one offer as featured (the best effective rate)', () => {
    const offers = generateOffers(createSampleApplication());
    const featured = offers.filter((o) => o.featured);
    expect(featured).toHaveLength(1);
    const bestRate = Math.min(...offers.map((o) => o.effectiveRate));
    expect(featured[0].effectiveRate).toBe(bestRate);
  });

  it('produces different pricing for different durations', () => {
    const base = createSampleApplication();
    const shortTerm = generateOffers({ ...base, loan: { ...base.loan, durationYears: 2 } });
    const longTerm = generateOffers({ ...base, loan: { ...base.loan, durationYears: 15 } });
    expect(shortTerm[0].monthlyCost).not.toBe(longTerm[0].monthlyCost);
  });
});

describe('generateLenderResponses', () => {
  it('rejects lenders when the amount exceeds their cap', () => {
    const app: LoanApplication = {
      ...createSampleApplication(),
      loan: { amount: 800_000, durationYears: 10, purpose: 'other' },
    };
    const responses = generateLenderResponses(app);
    // Vardagslån caps at 150 000 and must therefore reject this application.
    const vardagslan = responses.find((r) =>
      r.status === 'rejected' ? r.lenderId === 'vardagslan' : false,
    );
    expect(vardagslan?.status).toBe('rejected');
  });

  it('rejects lenders when income is below their threshold', () => {
    const app: LoanApplication = {
      ...createSampleApplication(),
      financial: { ...createSampleApplication().financial, monthlyIncome: 15_000 },
    };
    const responses = generateLenderResponses(app);
    const rejected = responses.filter((r) => r.status === 'rejected');
    expect(rejected.length).toBeGreaterThan(0);
  });
});
