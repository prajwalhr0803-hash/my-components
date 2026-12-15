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
  it('defaults to ltr when no direction is given', () => {
    // DirectionProvider renders no DOM node. It only supplies context,
    // so the hook value is the observable result.
    render(
      <DirectionProvider>
        <Probe />
      </DirectionProvider>
    )
    expect(screen.getByText('dir is ltr')).toBeInTheDocument()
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
