/**
 * Mock transport helpers.
 *
 * The whole API layer is isolated here so that swapping the mocks for a real
 * `fetch`-based client later is a localised change — the stores and UI only
 * depend on the exported service functions, never on this transport.
 */

export interface ApiOptions {
  /** Override the simulated latency (ms). */
  delayMs?: number;
  /** Force a failure to exercise error states in the UI. */
  shouldFail?: boolean;
}

const DEFAULT_DELAY = 700;

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Resolves after a simulated network delay, optionally rejecting. */
export function simulateRequest<T>(payload: T, options: ApiOptions = {}): Promise<T> {
  const { delayMs = DEFAULT_DELAY, shouldFail = false } = options;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new ApiError('Ett fel uppstod vid anrop till tjänsten. Försök igen.'));
      } else {
        resolve(payload);
      }
    }, delayMs);
  });
}

/** Small id generator good enough for mock records. */
export function generateId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}
