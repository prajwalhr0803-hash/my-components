/**
 * command tests.
 * Checks filtering, empty state, and item selection.
 * Run: npx vitest run src/components/ui/command/command.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'

describe('Command', () => {
  it('filters items and shows the empty state', async () => {
    const user = userEvent.setup()
    render(
      <Command>
        <CommandInput placeholder="Search commands" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Fruit">
            <CommandItem>Apple</CommandItem>
            <CommandItem>Pear</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    expect(screen.getByText('Apple')).toBeInTheDocument()
    await user.type(screen.getByPlaceholderText('Search commands'), 'zzz')
    expect(screen.getByText('No results found.')).toBeInTheDocument()
  })

  it('calls onSelect when an item is clicked', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Command>
        <CommandList>
          <CommandGroup>
            <CommandItem onSelect={onSelect}>Save</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    await user.click(screen.getByText('Save'))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
