/**
 * popover tests.
 * Checks open popover header slots render.
 * Run: npx vitest run src/components/ui/popover/popover.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from './popover'

describe('Popover', () => {
  it('shows title and description when open', () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open popover</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the size.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    )
    expect(screen.getByText('Dimensions')).toBeInTheDocument()
    expect(screen.getByText('Set the size.')).toBeInTheDocument()
  })
})
