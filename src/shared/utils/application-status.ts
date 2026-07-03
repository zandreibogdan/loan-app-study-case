import type { ApplicationStatus } from '@/shared/types';

/**
 * Application status state machine.
 *
 * Encoding the allowed transitions as data (rather than scattered `if`s in the
 * store) makes the flow explicit, prevents illegal jumps, and is trivially
 * unit-testable. The store delegates every status change to `transition`.
 */
const ALLOWED_TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  draft: ['submitted'],
  submitted: ['processing', 'rejected'],
  processing: ['offers_ready', 'rejected'],
  offers_ready: ['offer_selected', 'rejected'],
  offer_selected: ['signed', 'offers_ready'], // allow going back to re-pick
  signed: [],
  rejected: [],
};

export function canTransition(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

/**
 * Returns the next status if the transition is legal, otherwise throws. The
 * throw is intentional: an illegal transition is a programming error we want
 * surfaced in development and tests, not silently ignored.
 */
export function transition(
  from: ApplicationStatus,
  to: ApplicationStatus,
): ApplicationStatus {
  if (!canTransition(from, to)) {
    throw new Error(`Otillåten statusövergång: ${from} → ${to}`);
  }
  return to;
}
