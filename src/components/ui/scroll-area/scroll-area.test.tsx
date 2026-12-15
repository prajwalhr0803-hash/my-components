/**
 * scroll-area tests.
 * Checks scroll container content renders.
 * Run: npx vitest run src/components/ui/scroll-area/scroll-area.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ScrollArea } from './scroll-area'

describe('ScrollArea', () => {
  it('renders scrollable content', () => {
    render(
      <ScrollArea className="h-32">
        <p>Scrollable line one</p>
        <p>Scrollable line two</p>
      </ScrollArea>
    )
    expect(screen.getByText('Scrollable line one')).toBeInTheDocument()
    expect(screen.getByText('Scrollable line two')).toBeInTheDocument()
    const area = screen.getByText('Scrollable line one').closest('[data-slot="scroll-area"]')
    expect(area).not.toBeNull()
  })
})
