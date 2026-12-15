/**
 * avatar tests.
 * Checks image alt text, fallback, and size attribute.
 * Run: npx vitest run src/components/ui/avatar/avatar.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar, AvatarFallback, AvatarImage } from './avatar'

describe('Avatar', () => {
  it('renders image with alt text and fallback initials', () => {
    render(
      <Avatar size="sm">
        <AvatarImage src="/ada.png" alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    )
    const img = screen.getByAltText('Ada Lovelace')
    expect(img).toHaveAttribute('src', '/ada.png')
    const root = img.closest('[data-slot="avatar"]')
    expect(root).toHaveAttribute('data-size', 'sm')
    expect(screen.getByText('AL')).toBeInTheDocument()
  })

  it('defaults to size default', () => {
    render(<Avatar><AvatarFallback>BO</AvatarFallback></Avatar>)
    const root = screen.getByText('BO').closest('[data-slot="avatar"]')
    expect(root).toHaveAttribute('data-size', 'default')
  })
})
