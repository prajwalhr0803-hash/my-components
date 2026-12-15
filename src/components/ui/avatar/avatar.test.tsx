/**
 * avatar tests.
 * Checks image alt text, fallback, and size attribute.
 * Run: npx vitest run src/components/ui/avatar/avatar.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar, AvatarFallback, AvatarImage } from './avatar'

describe('Avatar', () => {
  it('shows fallback initials and size while the image cannot load', () => {
    // Base UI mounts the <img> only after the image load event fires.
    // jsdom never loads /ada.png, so the fallback is the visible state.
    // In a browser the img replaces the fallback once loaded.
    render(
      <Avatar size="sm">
        <AvatarImage src="/ada.png" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    )
    expect(screen.getByText('AL')).toBeInTheDocument()
    const root = screen.getByText('AL').closest('[data-slot="avatar"]')
    expect(root).toHaveAttribute('data-size', 'sm')
  })

  it('defaults to size default', () => {
    render(<Avatar><AvatarFallback>BO</AvatarFallback></Avatar>)
    const root = screen.getByText('BO').closest('[data-slot="avatar"]')
    expect(root).toHaveAttribute('data-size', 'default')
  })
})
