/**
 * table tests.
 * Checks table semantics: column headers and cells.
 * Run: npx vitest run src/components/ui/table/table.test.tsx
 */
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table'

describe('Table', () => {
  it('renders headers and cells as a real table', () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV-001</TableCell>
            <TableCell>Paid</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    expect(screen.getByRole('columnheader', { name: 'Invoice' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'INV-001' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Paid' })).toBeInTheDocument()
  })
})
