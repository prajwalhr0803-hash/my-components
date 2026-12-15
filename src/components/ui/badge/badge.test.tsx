/**
 * badge tests.
 * Checks label text and variant classes.
 * Run: npx vitest run src/components/ui/badge/badge.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Badge } from './badge'

describe('Badge', () => {
  it('renders its label with the default variant', () => {
    render(<Badge>New</Badge>)
    const badge = screen.getByText('New')
    expect(badge).toBeInTheDocument()
    expect(badge.className).toContain('bg-primary')
  })

  it('applies the outline variant classes', () => {
    render(<Badge variant="outline">Draft</Badge>)
    expect(screen.getByText('Draft').className).toContain('border-border')
  })
})
