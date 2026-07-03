import { describe, expect, it } from 'vitest';
import { canTransition, transition } from '@/shared/utils/application-status';

describe('application status state machine', () => {
  it('allows the happy-path transitions', () => {
    expect(canTransition('draft', 'submitted')).toBe(true);
    expect(canTransition('submitted', 'processing')).toBe(true);
    expect(canTransition('processing', 'offers_ready')).toBe(true);
    expect(canTransition('offers_ready', 'offer_selected')).toBe(true);
    expect(canTransition('offer_selected', 'signed')).toBe(true);
  });

  it('allows rejection from processing and going back to re-pick an offer', () => {
    expect(canTransition('processing', 'rejected')).toBe(true);
    expect(canTransition('offer_selected', 'offers_ready')).toBe(true);
  });

  it('forbids illegal jumps', () => {
    expect(canTransition('draft', 'signed')).toBe(false);
    expect(canTransition('signed', 'draft')).toBe(false);
    expect(canTransition('rejected', 'offers_ready')).toBe(false);
  });

  it('transition returns the target for a legal move', () => {
    expect(transition('draft', 'submitted')).toBe('submitted');
  });

  it('transition throws for an illegal move', () => {
    expect(() => transition('draft', 'signed')).toThrowError(/Otillåten statusövergång/);
  });
});

//test
