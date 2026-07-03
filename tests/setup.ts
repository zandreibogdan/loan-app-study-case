import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/vue';
import { afterEach } from 'vitest';

// Importing i18n ensures the vue-i18n instance is initialised before any
// store or service that uses the exported `t` function is imported in tests.
import '@/i18n';

// Ensure the DOM is reset between component tests to avoid cross-test leakage.
afterEach(() => {
  cleanup();
});
