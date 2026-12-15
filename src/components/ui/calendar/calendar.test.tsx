/**
 * calendar tests.
 * Checks month rendering and the onSelect callback.
 * Run: npx vitest run src/components/ui/calendar/calendar.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Calendar } from './calendar'

describe('Calendar', () => {
  it('renders the month grid for the selected date', () => {
    render(<Calendar mode="single" selected={new Date(2026, 0, 15)} />)
    expect(screen.getByText('January 2026')).toBeInTheDocument()
    expect(screen.getAllByText('15').length).toBeGreaterThan(0)
  })

  it('reports the clicked day through onSelect', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Calendar mode="single" selected={new Date(2026, 0, 15)} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: /20/ }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
