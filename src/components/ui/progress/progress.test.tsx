/**
 * progress tests.
 * Checks the progressbar role and aria value attributes.
 * Run: npx vitest run src/components/ui/progress/progress.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Progress, ProgressLabel, ProgressValue } from './progress'

describe('Progress', () => {
  it('reports the value to assistive tech', () => {
    render(
      <Progress value={60}>
        <ProgressLabel>Uploading</ProgressLabel>
        <ProgressValue />
      </Progress>
    )
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '60')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })
})
