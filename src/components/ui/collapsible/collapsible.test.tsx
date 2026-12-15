/**
 * collapsible tests.
 * Checks expand and collapse through the trigger.
 * Run: npx vitest run src/components/ui/collapsible/collapsible.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

describe('Collapsible', () => {
  it('expands and collapses on trigger click', async () => {
    const user = userEvent.setup()
    render(
      <Collapsible>
        <CollapsibleTrigger>More info</CollapsibleTrigger>
        <CollapsibleContent>Hidden detail text</CollapsibleContent>
      </Collapsible>
    )
    const trigger = screen.getByRole('button', { name: 'More info' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Hidden detail text')).toBeInTheDocument()
  })
})
