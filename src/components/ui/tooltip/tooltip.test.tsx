/**
 * tooltip tests.
 * Checks open tooltip content and its trigger.
 * Run: npx vitest run src/components/ui/tooltip/tooltip.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

describe('Tooltip', () => {
  it('shows hint text when open', async () => {
    render(
      <TooltipProvider delay={0}>
        <Tooltip defaultOpen>
          <TooltipTrigger render={<button type="button" />}>Hover me</TooltipTrigger>
          <TooltipContent>Helpful hint</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
    expect(await screen.findByText('Helpful hint')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hover me' })).toBeInTheDocument()
  })
})
