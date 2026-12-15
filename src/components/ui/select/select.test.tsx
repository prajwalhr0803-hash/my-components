/**
 * select tests.
 * Checks trigger opens the list and selection fires the callback.
 * Run: npx vitest run src/components/ui/select/select.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'

const fruits = ['Apple', 'Pear']

describe('Select', () => {
  it('opens on trigger click and reports the chosen item', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select onValueChange={onValueChange}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit} value={fruit}>{fruit}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
    await user.click(screen.getByRole('combobox', { name: 'Fruit' }))
    const item = await screen.findByRole('option', { name: 'Pear' })
    await user.click(item)
    expect(onValueChange).toHaveBeenCalledWith('Pear', expect.anything())
  })
})
