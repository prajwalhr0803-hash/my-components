/**
 * empty tests.
 * Checks empty-state header slots and the icon media variant.
 * Run: npx vitest run src/components/ui/empty/empty.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FolderOpenIcon } from 'lucide-react'

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from './empty'

describe('Empty', () => {
  it('renders icon media, title, and description', () => {
    render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon"><FolderOpenIcon /></EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Create your first project to get started.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
    expect(screen.getByText('No projects yet')).toBeInTheDocument()
    expect(screen.getByText(/Create your first project/)).toBeInTheDocument()
    // EmptyMedia renders with data-slot="empty-icon".
    const media = screen.getByText('No projects yet').closest('[data-slot="empty"]')?.querySelector('[data-slot="empty-icon"]')
    expect(media).toHaveAttribute('data-variant', 'icon')
  })
})
