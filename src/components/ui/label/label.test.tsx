/**
 * label tests.
 * Checks htmlFor binding focuses the input on click.
 * Run: npx vitest run src/components/ui/label/label.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Input } from '@/components/ui/input'
import { Label } from './label'

describe('Label', () => {
  it('focuses the linked input when clicked', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" placeholder="you@example.com" />
      </div>
    )
    await user.click(screen.getByText('Email'))
    expect(screen.getByPlaceholderText('you@example.com')).toHaveFocus()
  })
})
