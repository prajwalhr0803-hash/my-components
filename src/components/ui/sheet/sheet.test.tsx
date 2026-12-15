/**
 * sheet tests.
 * Checks open side content and closed trigger rendering.
 * Run: npx vitest run src/components/ui/sheet/sheet.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './sheet'

describe('Sheet', () => {
  it('shows header content when open from the right', () => {
    render(
      <Sheet open>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>Recent activity.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    )
    expect(screen.getByText('Notifications')).toBeInTheDocument()
    expect(screen.getByText('Recent activity.')).toBeInTheDocument()
    const content = screen.getByText('Notifications').closest('[data-slot="sheet-content"]')
    expect(content).toHaveAttribute('data-side', 'right')
  })

  it('renders the trigger when closed', () => {
    render(
      <Sheet>
        <SheetTrigger>Open sheet</SheetTrigger>
        <SheetContent><SheetTitle>Notifications</SheetTitle></SheetContent>
      </Sheet>
    )
    expect(screen.getByRole('button', { name: 'Open sheet' })).toBeInTheDocument()
    expect(screen.queryByText('Notifications')).not.toBeInTheDocument()
  })
})
