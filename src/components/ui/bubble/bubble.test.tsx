/**
 * bubble tests.
 * Checks bubble content and reactions slots.
 * Run: npx vitest run src/components/ui/bubble/bubble.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from './bubble'

describe('Bubble', () => {
  it('renders message text in the bubble content', () => {
    render(
      <BubbleGroup>
        <Bubble variant="secondary" align="end">
          <BubbleContent>Hello there</BubbleContent>
        </Bubble>
      </BubbleGroup>
    )
    expect(screen.getByText('Hello there')).toBeInTheDocument()
    const bubble = screen.getByText('Hello there').closest('[data-slot="bubble"]')
    expect(bubble).not.toBeNull()
  })

  it('renders reactions below the bubble', () => {
    render(
      <Bubble>
        <BubbleContent>Thanks</BubbleContent>
        <BubbleReactions side="bottom" align="end">Liked</BubbleReactions>
      </Bubble>
    )
    expect(screen.getByText('Liked')).toBeInTheDocument()
  })
})
