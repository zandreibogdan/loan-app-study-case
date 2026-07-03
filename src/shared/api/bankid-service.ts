import type { BankIdSession } from '@/shared/types';
import { generateId, simulateRequest, type ApiOptions } from './http';

/**
 * Mocked BankID service.
 *
 * A real integration would live behind this exact interface: the UI polls
 * `getStatus` after `start`, and never talks to BankID directly. Isolating it
 * here means the signing screen contains only presentation + polling logic.
 * NOTE: This is entirely simulated. No real BankID, certificates, or identity
 * verification are involved.
 */

export interface StartSignOptions extends ApiOptions {
  /** Simulate a specific outcome for demoing error/timeout branches. */
  scenario?: 'success' | 'timeout' | 'error';
}

export async function startSign(options: StartSignOptions = {}): Promise<BankIdSession> {
  const session: BankIdSession = {
    orderRef: generateId('order'),
    status: 'pending',
    qrData: `bankid.mock.${generateId('qr')}`,
  };
  return simulateRequest(session, { delayMs: 500, ...options });
}

/**
 * Advances a mock signing session. In this simulation the caller passes how
 * many polls have elapsed; success resolves after a couple of polls unless a
 * failing scenario is requested.
 */
export async function pollSignStatus(
  session: BankIdSession,
  pollCount: number,
  scenario: StartSignOptions['scenario'] = 'success',
): Promise<BankIdSession> {
  if (scenario === 'error') {
    return simulateRequest({ ...session, status: 'failed' as const }, { delayMs: 800 });
  }
  if (scenario === 'timeout') {
    // Never completes; the UI enforces a timeout after N polls.
    return simulateRequest({ ...session, status: 'pending' as const }, { delayMs: 800 });
  }
  const status = pollCount >= 2 ? ('complete' as const) : ('pending' as const);
  return simulateRequest({ ...session, status }, { delayMs: 800 });
}
