/**
 * alert tests.
 * Checks text slots and the destructive variant classes.
 * Run: npx vitest run src/components/ui/alert/alert.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Alert, AlertDescription, AlertTitle } from './alert'

describe('Alert', () => {
  it('renders title and description with the default variant', () => {
    render(
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>You can add components to your app.</AlertDescription>
      </Alert>
    )
    expect(screen.getByText('Heads up')).toBeInTheDocument()
    expect(screen.getByText(/You can add components/)).toBeInTheDocument()
  })

  it('applies destructive variant classes', () => {
    render(<Alert variant="destructive"><AlertTitle>Error</AlertTitle></Alert>)
    const root = screen.getByText('Error').closest('[data-slot="alert"]')
    expect(root?.className).toContain('text-destructive')
  })
})
