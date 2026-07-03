/** Types for the mocked BankID signing flow. No real BankID is involved. */

export type BankIdStatus =
  | 'idle'
  | 'starting'
  | 'pending' // waiting for the user to sign in the (simulated) app
  | 'complete'
  | 'failed'
  | 'timeout'
  | 'cancelled';

export interface BankIdSession {
  orderRef: string;
  status: BankIdStatus;
  /** Rotating token shown as a QR payload placeholder. */
  qrData: string;
}
