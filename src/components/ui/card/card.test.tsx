/**
 * card tests.
 * Checks all card slots and className merging.
 * Run: npx vitest run src/components/ui/card/card.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'

describe('Card', () => {
  it('renders all slots', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Deploy</CardTitle>
          <CardDescription>Production environment</CardDescription>
        </CardHeader>
        <CardContent>Build finished.</CardContent>
        <CardFooter>Done</CardFooter>
      </Card>
    )
    expect(screen.getByText('Deploy')).toBeInTheDocument()
    expect(screen.getByText('Production environment')).toBeInTheDocument()
    expect(screen.getByText('Build finished.')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('merges a custom className onto the root', () => {
    render(<Card className="my-card-class"><CardContent>x</CardContent></Card>)
    const root = screen.getByText('x').closest('[data-slot="card"]')
    expect(root?.className).toContain('my-card-class')
  })
})
