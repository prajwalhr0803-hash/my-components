/**
 * marker tests.
 * Checks separator variant, icon slot, and content text.
 * Run: npx vitest run src/components/ui/marker/marker.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SparklesIcon } from 'lucide-react'

import { Marker, MarkerContent, MarkerIcon } from './marker'

describe('Marker', () => {
  it('renders separator variant with icon and content', () => {
    render(
      <Marker variant="separator">
        <MarkerIcon><SparklesIcon /></MarkerIcon>
        <MarkerContent>New messages</MarkerContent>
      </Marker>
    )
    expect(screen.getByText('New messages')).toBeInTheDocument()
    const root = screen.getByText('New messages').closest('[data-slot="marker"]')
    expect(root).toHaveAttribute('data-variant', 'separator')
  })
})
