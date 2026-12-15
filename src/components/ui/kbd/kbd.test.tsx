/**
 * kbd tests.
 * Checks key label text and the kbd slot.
 * Run: npx vitest run src/components/ui/kbd/kbd.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Kbd, KbdGroup } from './kbd'

describe('Kbd', () => {
  it('renders key labels in a group', () => {
    render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    )
    expect(screen.getByText('Ctrl')).toBeInTheDocument()
    expect(screen.getByText('K')).toBeInTheDocument()
    expect(screen.getByText('Ctrl')).toHaveAttribute('data-slot', 'kbd')
  })
})
