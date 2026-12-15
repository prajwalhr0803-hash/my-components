/**
 * item tests.
 * Checks item slots and outline/sm variant attributes.
 * Run: npx vitest run src/components/ui/item/item.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BellIcon } from 'lucide-react'

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from './item'
import { Button } from '@/components/ui/button'

describe('Item', () => {
  it('renders media, title, description, and actions', () => {
    render(
      <ItemGroup>
        <Item variant="outline" size="sm">
          <ItemMedia variant="icon"><BellIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Notification</ItemTitle>
            <ItemDescription>You have a new message.</ItemDescription>
          </ItemContent>
          <ItemActions><Button size="sm">Open</Button></ItemActions>
        </Item>
      </ItemGroup>
    )
    expect(screen.getByText('Notification')).toBeInTheDocument()
    expect(screen.getByText('You have a new message.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()
    const item = screen.getByText('Notification').closest('[data-slot="item"]')
    expect(item).toHaveAttribute('data-variant', 'outline')
    expect(item).toHaveAttribute('data-size', 'sm')
  })
})
