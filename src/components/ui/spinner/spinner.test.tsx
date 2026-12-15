/**
 * spinner tests.
 * Checks the status role and Loading label.
 * Run: npx vitest run src/components/ui/spinner/spinner.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Spinner } from './spinner'

describe('Spinner', () => {
  it('announces Loading to assistive tech', () => {
    render(<Spinner />)
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })
})
