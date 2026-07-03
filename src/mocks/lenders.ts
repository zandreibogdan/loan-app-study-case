import type { Lender } from '@/shared/types';

/**
 * Fictional lenders used by the mock API.
 *
 * All names are invented for this case study and do not represent real banks
 * or lenders. Each carries pricing parameters that the offer generator uses to
 * produce differentiated, deterministic offers.
 */

export interface LenderProfile extends Lender {
  /** Base nominal annual rate before risk adjustments (%). */
  baseRate: number;
  /** One-time setup fee in SEK. */
  setupFee: number;
  /** Recurring monthly invoice fee in SEK. */
  invoiceFee: number;
  /** Maximum amount this lender will lend (SEK). */
  maxAmount: number;
  /** Minimum monthly income required (SEK) for this lender to approve. */
  minIncome: number;
}

export const LENDER_PROFILES: readonly LenderProfile[] = [
  {
    id: 'nordkredit',
    name: 'Nordkredit',
    tagline: 'Låg fast ränta för trygga budgetar',
    monogram: 'NK',
    baseRate: 5.95,
    setupFee: 0,
    invoiceFee: 0,
    maxAmount: 800_000,
    minIncome: 22_000,
  },
  {
    id: 'flexbank',
    name: 'FlexBank',
    tagline: 'Flexibel återbetalning utan startavgift',
    monogram: 'FB',
    baseRate: 6.75,
    setupFee: 0,
    invoiceFee: 29,
    maxAmount: 500_000,
    minIncome: 18_000,
  },
  {
    id: 'sparlanet',
    name: 'Sparlånet',
    tagline: 'Enkelt lån för vardagens projekt',
    monogram: 'SP',
    baseRate: 7.45,
    setupFee: 495,
    invoiceFee: 19,
    maxAmount: 350_000,
    minIncome: 16_000,
  },
  {
    id: 'kapitalo',
    name: 'Kapitalo',
    tagline: 'Snabbt besked för större belopp',
    monogram: 'KA',
    baseRate: 6.25,
    setupFee: 295,
    invoiceFee: 0,
    maxAmount: 800_000,
    minIncome: 25_000,
  },
  {
    id: 'vardagslan',
    name: 'Vardagslån',
    tagline: 'Lån anpassat för mindre behov',
    monogram: 'VL',
    baseRate: 8.95,
    setupFee: 0,
    invoiceFee: 39,
    maxAmount: 150_000,
    minIncome: 15_000,
  },
];
