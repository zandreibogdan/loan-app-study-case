import { onBeforeUnmount, ref } from 'vue';
import type { BankIdSession, BankIdStatus } from '@/shared/types';
import { pollSignStatus, startSign, type StartSignOptions } from '@/shared/api';
import { APP_CONFIG } from '@/app/app.config';

/**
 * Drives the mocked BankID signing lifecycle.
 *
 * The polling loop, timeout handling and cleanup live here so the page stays
 * declarative. In production the same shape would poll a real collect endpoint;
 * only the service implementation would change, not this composable's contract.
 */
export function useBankIdSigning() {
  const status = ref<BankIdStatus>('idle');
  const session = ref<BankIdSession | null>(null);
  const pollCount = ref(0);

  let timer: ReturnType<typeof setTimeout> | null = null;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  async function start(scenario: StartSignOptions['scenario'] = 'success') {
    clearTimer();
    pollCount.value = 0;
    status.value = 'starting';
    try {
      session.value = await startSign({ scenario });
      status.value = 'pending';
      poll(scenario);
    } catch {
      status.value = 'failed';
    }
  }

  async function poll(scenario: StartSignOptions['scenario']) {
    if (!session.value) return;

    // Enforce a client-side timeout so a never-completing session doesn't hang.
    if (pollCount.value >= APP_CONFIG.bankIdMaxPolls) {
      status.value = 'timeout';
      return;
    }

    pollCount.value += 1;
    try {
      const updated = await pollSignStatus(session.value, pollCount.value, scenario);
      session.value = updated;
      if (updated.status === 'complete') {
        status.value = 'complete';
        return;
      }
      if (updated.status === 'failed') {
        status.value = 'failed';
        return;
      }
      // Still pending — schedule the next poll.
      timer = setTimeout(() => poll(scenario), 900);
    } catch {
      status.value = 'failed';
    }
  }

  function cancel() {
    clearTimer();
    status.value = 'cancelled';
  }

  function reset() {
    clearTimer();
    status.value = 'idle';
    session.value = null;
    pollCount.value = 0;
  }

  // Always clean up the timer if the component unmounts mid-flow.
  onBeforeUnmount(clearTimer);

  return { status, session, pollCount, start, cancel, reset };
}
