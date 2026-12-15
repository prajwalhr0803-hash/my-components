/**
 * skeleton tests.
 * Checks the placeholder renders and merges className.
 * Run: npx vitest run src/components/ui/skeleton/skeleton.test.tsx
 */
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Skeleton } from './skeleton'

describe('Skeleton', () => {
  it('renders a placeholder block and merges className', () => {
    render(<Skeleton className="skeleton-row" />)
    const el = document.querySelector('[data-slot="skeleton"]')
    expect(el).not.toBeNull()
    expect(el?.className).toContain('skeleton-row')
    expect(el?.className).toContain('animate-pulse')
  })
})
