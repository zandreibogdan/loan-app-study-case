import type { LoanApplication, LoanOffer, SubmittedApplication } from '@/shared/types';
import { generateOffers } from '@/mocks/offers';
import { t } from '@/i18n';
import { ApiError, generateId, simulateRequest, type ApiOptions } from './http';

/**
 * Loan application service (mocked).
 *
 * This is the seam a real backend would plug into. The stores call these
 * functions and remain unaware that the data is generated client-side.
 */

export async function submitApplication(
  application: LoanApplication,
  options?: ApiOptions,
): Promise<SubmittedApplication> {
  const record: SubmittedApplication = {
    id: generateId('app'),
    status: 'processing',
    submittedAt: new Date().toISOString(),
    application,
  };
  return simulateRequest(record, { delayMs: 900, ...options });
}

/**
 * Fetches offers for a submitted application. Throws if no lender approves,
 * which the UI surfaces as a "rejected" state.
 */
export async function fetchOffers(
  application: LoanApplication,
  options?: ApiOptions,
): Promise<LoanOffer[]> {
  const offers = generateOffers(application);
  if (offers.length === 0 && !options?.shouldFail) {
    // Simulate the "all lenders declined" outcome distinctly from a network error.
    return simulateRequest<LoanOffer[]>([], { delayMs: 1200, ...options });
  }
  return simulateRequest(offers, { delayMs: 1200, ...options });
}

export async function selectOffer(offerId: string, options?: ApiOptions): Promise<{ offerId: string }> {
  if (!offerId) {
    throw new ApiError(t('offers.error.noneSelected'));
  }
  return simulateRequest({ offerId }, { delayMs: 500, ...options });
}
