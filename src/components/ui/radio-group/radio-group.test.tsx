/**
 * radio-group tests.
 * Checks default selection, label click, and value callback.
 * Run: npx vitest run src/components/ui/radio-group/radio-group.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from './radio-group'

describe('RadioGroup', () => {
  it('selects the clicked option and reports the value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <RadioGroup defaultValue="card" onValueChange={onValueChange} aria-label="Payment">
        <div>
          <RadioGroupItem value="card" id="pay-card" />
          <Label htmlFor="pay-card">Card</Label>
        </div>
        <div>
          <RadioGroupItem value="cash" id="pay-cash" />
          <Label htmlFor="pay-cash">Cash</Label>
        </div>
      </RadioGroup>
    )
    expect(screen.getByRole('radio', { name: 'Card' })).toHaveAttribute('aria-checked', 'true')
    await user.click(screen.getByText('Cash'))
    expect(screen.getByRole('radio', { name: 'Cash' })).toHaveAttribute('aria-checked', 'true')
    expect(onValueChange).toHaveBeenCalledWith('cash', expect.anything())
  })
})
