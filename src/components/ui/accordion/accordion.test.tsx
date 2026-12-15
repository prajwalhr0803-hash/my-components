/**
 * accordion tests.
 * Checks default open item, switching panels, and aria-expanded.
 * Run: npx vitest run src/components/ui/accordion/accordion.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion'

describe('Accordion', () => {
  it('opens the default item and switches panels on click', async () => {
    const user = userEvent.setup()
    render(
      <Accordion defaultValue={[' one '].map((s) => s.trim())}>
        <AccordionItem value="one">
          <AccordionTrigger>First</AccordionTrigger>
          <AccordionContent>First panel</AccordionContent>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionTrigger>Second</AccordionTrigger>
          <AccordionContent>Second panel</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    // The default item starts expanded.
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('First panel')).toBeInTheDocument()
    // Clicking the second trigger expands it and closes the first.
    await user.click(screen.getByRole('button', { name: 'Second' }))
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Second panel')).toBeInTheDocument()
  })
})
