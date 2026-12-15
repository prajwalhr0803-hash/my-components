/**
 * input tests.
 * Checks typing and the disabled attribute.
 * Run: npx vitest run src/components/ui/input/input.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Input } from './input'

describe('Input', () => {
  it('accepts typed text', async () => {
    const user = userEvent.setup()
    render(<Input placeholder="Your name" />)
    const input = screen.getByPlaceholderText('Your name')
    await user.type(input, 'Ada')
    expect(input).toHaveValue('Ada')
  })

  it('renders disabled state', () => {
    render(<Input placeholder="Locked" disabled />)
    expect(screen.getByPlaceholderText('Locked')).toBeDisabled()
  })
})
