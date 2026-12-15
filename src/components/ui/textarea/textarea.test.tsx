/**
 * textarea tests.
 * Checks multi-line typing including the Enter key.
 * Run: npx vitest run src/components/ui/textarea/textarea.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Textarea } from './textarea'

describe('Textarea', () => {
  it('accepts multi-line typed text', async () => {
    const user = userEvent.setup()
    render(<Textarea placeholder="Your message" rows={4} />)
    const box = screen.getByPlaceholderText('Your message')
    await user.type(box, 'line one{enter}line two')
    expect(box).toHaveValue('line one\nline two')
  })
})
