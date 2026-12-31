import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import Day00 from './index.svelte';

test('counts up to the maximum and stops', async () => {
  const user = userEvent.setup();
  render(Day00, { max: 2 });
  const button = screen.getByRole<HTMLButtonElement>('button');

  await user.click(button);
  expect(button.textContent?.trim()).toBe('1 of 2');
  expect(screen.getByTestId('progress-label').textContent).toBe('50%');

  await user.click(button);
  expect(button.disabled).toBe(true);
});
