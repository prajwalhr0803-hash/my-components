/**
 * slider tests.
 * Checks aria-valuenow and keyboard arrow movement.
 * Run: npx vitest run src/components/ui/slider/slider.test.tsx
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Slider } from './slider'

describe('Slider', () => {
  it('reports the value and moves with the keyboard', async () => {
    const user = userEvent.setup()
    render(<Slider defaultValue={[40]} aria-label="Volume" />)
    // aria-label lands on the slider group. The thumb is a visually hidden
    // range input in jsdom (size is 0), so queries must include hidden nodes.
    const thumb = screen.getByRole('slider', { hidden: true })
    expect(thumb).toHaveAttribute('aria-valuenow', '40')
    thumb.focus()
    await user.keyboard('{ArrowRight}')
    expect(thumb).toHaveAttribute('aria-valuenow', '41')
  })
})
