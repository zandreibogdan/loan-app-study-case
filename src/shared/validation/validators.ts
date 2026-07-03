/**
 * Small, dependency-free validation toolkit.
 *
 * Rather than pull in a schema library, the demo uses tiny composable rule
 * functions. Each rule returns an error message string or `null`. This keeps
 * the bundle small and the validation logic fully typed and unit-testable.
 * In a larger app this could be swapped for Zod/Valibot behind the same
 * `FieldErrors` contract.
 */

export type ValidationRule<T> = (value: T) => string | null;

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export function required(message = 'This field is required'): ValidationRule<unknown> {
  return (value) => {
    if (value === null || value === undefined || value === '') return message;
    return null;
  };
}

export function minValue(min: number, message?: string): ValidationRule<number> {
  return (value) =>
    value < min ? (message ?? `The value must be at least ${min}`) : null;
}

export function maxValue(max: number, message?: string): ValidationRule<number> {
  return (value) =>
    value > max ? (message ?? `The value must be at most ${max}`) : null;
}

export function isEmail(message = 'Enter a valid email address'): ValidationRule<string> {
  // Intentionally simple; good enough for a demo and avoids false negatives.
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return (value) => (pattern.test(value) ? null : message);
}

export function isSwedishPhone(
  message = 'Enter a valid phone number',
): ValidationRule<string> {
  const digits = (v: string) => v.replace(/[\s-]/g, '');
  const pattern = /^(\+46|0)7\d{8}$/;
  return (value) => (pattern.test(digits(value)) ? null : message);
}

export function mustBeTrue(message: string): ValidationRule<boolean> {
  return (value) => (value === true ? null : message);
}

/** Runs a set of rules and returns the first error encountered, or null. */
export function runRules<T>(value: T, rules: ValidationRule<T>[]): string | null {
  for (const rule of rules) {
    const error = rule(value);
    if (error) return error;
  }
  return null;
}
