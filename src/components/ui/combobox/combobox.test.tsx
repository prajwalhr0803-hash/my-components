/**
 * combobox tests.
 * Checks typing filter and selection callback.
 * Run: npx vitest run src/components/ui/combobox/combobox.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from './combobox'

const fruits = ['Apple', 'Pear', 'Plum']

describe('Combobox', () => {
  it('filters items while typing and selects on click', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Combobox onValueChange={onValueChange}>
        <ComboboxInput placeholder="Pick a fruit" />
        <ComboboxContent>
          <ComboboxList>
            {fruits.map((fruit) => (
              <ComboboxItem key={fruit} value={fruit}>{fruit}</ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
    const input = screen.getByPlaceholderText('Pick a fruit')
    await user.click(input)
    await user.type(input, 'Ap')
    const option = await screen.findByRole('option', { name: 'Apple' })
    await user.click(option)
    // The callback receives the selected value as its first argument.
    expect(onValueChange).toHaveBeenCalledWith('Apple', expect.anything())
  })
})
