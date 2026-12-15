/**
 * checkbox tests.
 * Checks toggling, the change callback, and disabled state.
 * Run: npx vitest run src/components/ui/checkbox/checkbox.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from './checkbox'

describe('Checkbox', () => {
  it('toggles checked state on click and reports it', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Agree" onCheckedChange={onCheckedChange} />)
    const box = screen.getByRole('checkbox', { name: 'Agree' })
    expect(box).toHaveAttribute('aria-checked', 'false')
    await user.click(box)
    expect(box).toHaveAttribute('aria-checked', 'true')
    expect(onCheckedChange).toHaveBeenCalled()
  })

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup()
    render(<Checkbox aria-label="Locked" disabled />)
    const box = screen.getByRole('checkbox', { name: 'Locked' })
    await user.click(box)
    expect(box).toHaveAttribute('aria-checked', 'false')
  })
})
