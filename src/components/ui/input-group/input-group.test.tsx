/**
 * input-group tests.
 * Checks add-ons, typing inside the group, and the inner button.
 * Run: npx vitest run src/components/ui/input-group/input-group.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SearchIcon } from 'lucide-react'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from './input-group'

describe('InputGroup', () => {
  it('accepts typing and fires the addon button', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <InputGroup>
        <InputGroupAddon align="inline-start"><SearchIcon /></InputGroupAddon>
        <InputGroupInput placeholder="Search docs" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={onClick}>Go</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    )
    const input = screen.getByPlaceholderText('Search docs')
    await user.type(input, 'vite')
    expect(input).toHaveValue('vite')
    await user.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
