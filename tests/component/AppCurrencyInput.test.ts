import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import AppCurrencyInput from '@/design-system/components/AppCurrencyInput.vue';

/**
 * Component test for a critical, accessibility-sensitive design-system input.
 * Verifies label association, Swedish formatting of the model value, numeric
 * emission on typing, and accessible error wiring (role=alert + aria-invalid).
 */
describe('AppCurrencyInput', () => {
  it('associates the label with the input', () => {
    render(AppCurrencyInput, {
      props: { modelValue: 0, label: 'Loan amount' },
    });
    const input = screen.getByLabelText('Loan amount');
    expect(input).toBeInTheDocument();
  });

  it('displays the model value using Swedish currency formatting', () => {
    render(AppCurrencyInput, {
      props: { modelValue: 250000, label: 'Loan amount' },
    });
    const input = screen.getByLabelText('Loan amount') as HTMLInputElement;
    expect(input.value.replace(/\u00a0/g, ' ')).toBe('250 000 kr');
  });

  it('emits a numeric value when the user types', async () => {
    const { emitted } = render(AppCurrencyInput, {
      props: { modelValue: undefined, label: 'Loan amount' },
    });
    const input = screen.getByLabelText('Loan amount');
    await userEvent.type(input, '5000');
    const events = emitted()['update:modelValue'] as unknown[][];
    expect(events).toBeTruthy();
    // Last emitted payload should be the parsed number.
    expect(events[events.length - 1][0]).toBe(5000);
  });

  it('renders an accessible error message and marks the field invalid', () => {
    render(AppCurrencyInput, {
      props: { modelValue: 0, label: 'Loan amount', error: 'Enter the loan amount you want' },
    });
    const input = screen.getByLabelText('Loan amount');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Enter the loan amount you want');
  });
});
