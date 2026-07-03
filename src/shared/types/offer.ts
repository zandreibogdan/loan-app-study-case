/** Types describing lenders and the offers they return. */

export interface Lender {
  id: string;
  /** Clearly fictional lender name. */
  name: string;
  /** Short tagline shown in the UI. */
  tagline: string;
  /** Two-letter monogram used as a lightweight logo placeholder. */
  monogram: string;
}

export interface LoanOffer {
  id: string;
  lenderId: string;
  lenderName: string;
  lenderMonogram: string;
  /** Principal offered (usually equals the requested amount). */
  amount: number;
  durationYears: number;
  /** Nominal annual interest rate as a percentage, e.g. 6.95. */
  nominalRate: number;
  /** Effective annual rate including fees, as a percentage. */
  effectiveRate: number;
  /** Monthly payment in SEK (rounded). */
  monthlyCost: number;
  /** Total amount repaid over the full term in SEK. */
  totalCost: number;
  /** One-time setup/arrangement fee in SEK. */
  setupFee: number;
  /** Recurring per-invoice/administration fee in SEK. */
  invoiceFee: number;
  /** Whether the platform highlights this as a recommended offer. */
  featured: boolean;
}

/** A lender either returns an offer or declines the application. */
export type LenderResponse =
  | { status: 'approved'; offer: LoanOffer }
  | { status: 'rejected'; lenderId: string; lenderName: string; reason: string };

export type OfferSortKey = 'monthlyCost' | 'effectiveRate' | 'totalCost' | 'durationYears';

export interface OfferFilters {
  /** Maximum acceptable monthly cost (SEK). Undefined = no limit. */
  maxMonthlyCost?: number;
  /** Maximum acceptable effective rate (%). Undefined = no limit. */
  maxEffectiveRate?: number;
  /** Only show offers without any fees. */
  noFeesOnly: boolean;
}
