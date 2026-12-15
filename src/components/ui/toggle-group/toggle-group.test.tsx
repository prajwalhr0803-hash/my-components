/**
 * toggle-group tests.
 * Checks single-selection behavior in the group.
 * Run: npx vitest run src/components/ui/toggle-group/toggle-group.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { ToggleGroup, ToggleGroupItem } from './toggle-group'

describe('ToggleGroup', () => {
  it('selects one item in single mode', async () => {
    const user = userEvent.setup()
    render(
      <ToggleGroup defaultValue={['left']} aria-label="Alignment">
        <ToggleGroupItem value="left" aria-label="Align left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center">Center</ToggleGroupItem>
      </ToggleGroup>
    )
    expect(screen.getByRole('button', { name: 'Align left' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Align center' }))
    expect(screen.getByRole('button', { name: 'Align center' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Align left' })).toHaveAttribute('aria-pressed', 'false')
  })
})
