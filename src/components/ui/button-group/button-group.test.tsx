/**
 * button-group tests.
 * Checks grouping and orientation attributes.
 * Run: npx vitest run src/components/ui/button-group/button-group.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Button } from '@/components/ui/button'
import { ButtonGroup } from './button-group'

describe('ButtonGroup', () => {
  it('joins buttons in one group', () => {
    render(
      <ButtonGroup orientation="horizontal">
        <Button>Left</Button>
        <Button>Right</Button>
      </ButtonGroup>
    )
    expect(screen.getByRole('button', { name: 'Left' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Right' })).toBeInTheDocument()
    const group = screen.getByRole('button', { name: 'Left' }).closest('[data-slot="button-group"]')
    expect(group).toHaveAttribute('data-orientation', 'horizontal')
  })

  it('supports vertical orientation', () => {
    render(
      <ButtonGroup orientation="vertical">
        <Button>Top</Button>
      </ButtonGroup>
    )
    const group = screen.getByRole('button', { name: 'Top' }).closest('[data-slot="button-group"]')
    expect(group).toHaveAttribute('data-orientation', 'vertical')
  })
})
