import { describe, expect, it } from 'vitest';
import { formatCurrency, formatPercent, parseCurrencyInput } from '@/shared/utils/currency';

// The sv-SE locale uses a non-breaking space as the thousands separator, so we
// normalise whitespace before asserting on the grouped output.
const normalize = (s: string) => s.replace(/\u00a0/g, ' ');

describe('formatCurrency', () => {
  it('formats with Swedish grouping and a kr suffix', () => {
    expect(normalize(formatCurrency(250_000))).toBe('250 000 kr');
  });

  it('rounds to whole kronor', () => {
    expect(normalize(formatCurrency(1234.56))).toBe('1 235 kr');
  });

  it('handles invalid input gracefully', () => {
    expect(formatCurrency(NaN)).toBe('– kr');
  });
});

describe('formatPercent', () => {
  it('formats with two decimals and a comma separator', () => {
    expect(formatPercent(6.95)).toBe('6,95 %');
  });
});

describe('parseCurrencyInput', () => {
  it('strips formatting and returns a number', () => {
    expect(parseCurrencyInput('250 000 kr')).toBe(250000);
  });

  it('returns 0 for empty input', () => {
    expect(parseCurrencyInput('')).toBe(0);
  });
});
