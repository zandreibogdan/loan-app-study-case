import { computed, type ComputedRef } from 'vue';

/**
 * Generates stable, unique ids for form controls and wires up the
 * `aria-describedby` string from optional hint/error elements.
 *
 * Centralising this avoids every field component re-implementing the same
 * (error-prone) accessibility plumbing.
 */

let counter = 0;

interface FieldIdOptions {
  hasError?: ComputedRef<boolean>;
  hasHint?: ComputedRef<boolean>;
}

export function useFieldId(prefix: string, options: FieldIdOptions = {}) {
  const uid = ++counter;
  const id = `${prefix}-${uid}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy = computed(() => {
    const parts: string[] = [];
    if (options.hasHint?.value) parts.push(hintId);
    if (options.hasError?.value) parts.push(errorId);
    return parts.length ? parts.join(' ') : undefined;
  });

  return { id, errorId, hintId, describedBy };
}
