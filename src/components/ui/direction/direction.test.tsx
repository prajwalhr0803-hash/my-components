/**
 * direction tests.
 * Checks the dir attribute and the useDirection hook.
 * Run: npx vitest run src/components/ui/direction/direction.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DirectionProvider, useDirection } from './direction'

// Probe reads the context value that DirectionProvider supplies.
// useDirection returns the direction string itself ("ltr" | "rtl").
function Probe() {
  const dir = useDirection()
  return <span>dir is {dir}</span>
}

describe('Direction', () => {
  it('sets dir=rtl on the wrapper element', () => {
    const { container } = render(
      <DirectionProvider direction="rtl">
        <div>content</div>
      </DirectionProvider>
    )
    expect(container.firstElementChild).toHaveAttribute('dir', 'rtl')
  })

  it('exposes the direction through useDirection', () => {
    render(
      <DirectionProvider direction="rtl">
        <Probe />
      </DirectionProvider>
    )
    expect(screen.getByText('dir is rtl')).toBeInTheDocument()
  })
})
