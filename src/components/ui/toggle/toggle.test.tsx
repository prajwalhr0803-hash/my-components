/**
 * toggle tests.
 * Checks pressed toggling, callback, and variant attributes.
 * Run: npx vitest run src/components/ui/toggle/toggle.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Toggle } from './toggle'

describe('Toggle', () => {
  it('toggles pressed state and reports it', async () => {
    const user = userEvent.setup()
    const onPressedChange = vi.fn()
    render(
      <Toggle aria-label="Bold" onPressedChange={onPressedChange}>
        B
      </Toggle>
    )
    const toggle = screen.getByRole('button', { name: 'Bold' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('applies outline and sm variant classes', () => {
    render(<Toggle variant="outline" size="sm" aria-label="Italic">I</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Italic' })
    // Toggle exposes variants only through classes (no data attributes).
    expect(toggle.className).toContain('border-input')
    expect(toggle.className).toContain('h-7')
  })
})
