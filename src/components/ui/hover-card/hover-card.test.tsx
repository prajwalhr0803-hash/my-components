/**
 * hover-card tests.
 * Checks that open hover card content renders.
 * Run: npx vitest run src/components/ui/hover-card/hover-card.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card'

describe('HoverCard', () => {
  it('shows card content when open', async () => {
    render(
      <HoverCard defaultOpen>
        <HoverCardTrigger href="/ada">@ada</HoverCardTrigger>
        <HoverCardContent>Ada Lovelace — wrote the first algorithm.</HoverCardContent>
      </HoverCard>
    )
    expect(await screen.findByText(/Ada Lovelace/)).toBeInTheDocument()
  })
})
