/**
 * dropdown-menu tests.
 * Checks open menu items and the item click callback.
 * Run: npx vitest run src/components/ui/dropdown-menu/dropdown-menu.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu'

describe('DropdownMenu', () => {
  it('shows items when open and fires item click', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={onSelect}>Edit</DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
    const item = await screen.findByText('Edit')
    expect(screen.getByText('Duplicate')).toBeInTheDocument()
    await user.click(item)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
