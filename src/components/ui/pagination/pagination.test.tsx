/**
 * pagination tests.
 * Checks previous/next hrefs and aria-current on the active page.
 * Run: npx vitest run src/components/ui/pagination/pagination.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './pagination'

describe('Pagination', () => {
  it('renders page links and marks the active page', () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem><PaginationPrevious href="/page-1" /></PaginationItem>
          <PaginationItem><PaginationLink href="/page-1">1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="/page-2" isActive>2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationNext href="/page-3" /></PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    // PaginationLink renders an anchor through Button, so Base UI keeps
    // role="button" on the anchor. Query by that role, check href on it.
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toHaveAttribute('href', '/page-1')
    const active = screen.getByRole('button', { name: '2' })
    expect(active).toHaveAttribute('aria-current', 'page')
    expect(active).toHaveAttribute('href', '/page-2')
    expect(screen.getByRole('button', { name: 'Go to next page' })).toHaveAttribute('href', '/page-3')
  })
})
