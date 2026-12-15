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
    // defaultMonth sets the displayed month. selected alone does not.
    render(
      <Calendar
        mode="single"
        selected={new Date(2026, 0, 15)}
        defaultMonth={new Date(2026, 0, 15)}
      />
    )
    // The caption renders month and year as separate text nodes.
    expect(screen.getByText(/January/)).toBeInTheDocument()
    expect(screen.getAllByText('15').length).toBeGreaterThan(0)
  })

  it('reports the clicked day through onSelect', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Calendar
        mode="single"
        selected={new Date(2026, 0, 15)}
        defaultMonth={new Date(2026, 0, 15)}
        onSelect={onSelect}
      />
    )
    // Day buttons exist for adjacent months too. Pick January 20 exactly.
    const dayButtons = screen.getAllByRole('button', { name: /January 20/ })
    await user.click(dayButtons[0])
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
