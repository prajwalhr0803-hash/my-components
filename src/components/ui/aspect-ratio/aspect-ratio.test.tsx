/**
 * aspect-ratio tests.
 * Checks the ratio style and children rendering.
 * Run: npx vitest run src/components/ui/aspect-ratio/aspect-ratio.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { AspectRatio } from './aspect-ratio'

describe('AspectRatio', () => {
  it('keeps the given ratio and renders children', () => {
    render(
      <AspectRatio ratio={16 / 9}>
        <div>Video</div>
      </AspectRatio>
    )
    const box = screen.getByText('Video').parentElement
    expect(box).toHaveAttribute('data-slot', 'aspect-ratio')
    expect((box as HTMLElement).style.aspectRatio).toContain('16')
  })
})
